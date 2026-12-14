import { createFileRoute } from "@tanstack/react-router";
import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { profissaoDe } from "@/lib/site/profissao";

// Ponte Atendente WhatsApp -> Especialista: cria prévias (status "previa") com
// modelos diferentes do segmento, logo e dados do cliente. Nunca publica,
// nunca transfere, site nasce sem dono (agência manda).
// Autenticação: segredo compartilhado no header x-atendente-secret. Guardamos
// só o SHA-256 do segredo (o valor vive como secret no Worker do atendente);
// se ATENDENTE_BRIDGE_SECRET existir no ambiente, ele tem prioridade.
const SECRET_HASH = "3a68a57f83578ab57d2134060e7edb3c1c7f44c33026880f0dba3031addc7cca";

const MODELOS_POR_PROFISSAO: Record<string, string[]> = {
  dentista: ["odonto", "sorriso", "vida", "limpo", "prime"],
  mecanica: ["oficina", "garagem", "urbano", "tech", "classico"],
  pintura: ["garagem", "oficina", "urbano", "prime", "classico"],
  beleza: ["navalha", "aurora", "glow", "zen", "floral"],
  comida: ["brasa", "nonna", "chapa", "boteco", "cafe"],
  confeitaria: ["doce", "cacau", "cafe", "floral", "limpo"],
  mercado: ["horta", "limpo", "verde", "sol", "classico"],
  pet: ["petshop", "patas", "verde", "kids", "limpo"],
  seguranca: ["tech", "classico", "urbano", "prime", "noite"],
  loja: ["moda", "limpo", "prime", "urbano", "sol"],
  servico: ["classico", "prime", "limpo", "urbano", "tech"],
  eletricista: ["tech", "urbano", "classico", "prime", "sol"],
  encanador: ["limpo", "tech", "classico", "urbano", "prime"],
  criador_ia: ["neon", "tech", "noite", "urbano", "prime"],
  design: ["aurora", "prime", "urbano", "limpo", "noite"],
};
const CORES: Record<string, string> = {
  azul: "#2563eb", vermelho: "#dc2626", verde: "#16a34a", dourado: "#c9a227",
  ouro: "#c9a227", preto: "#111111", branco: "#f8fafc", rosa: "#ec4899",
  roxo: "#7c3aed", laranja: "#ea580c", amarelo: "#eab308", marrom: "#92400e",
  cinza: "#64748b", turquesa: "#14b8a6",
};
const hits = new Map<string, { dia: string; n: number }>();

function autorizado(req: Request): boolean {
  const got = req.headers.get("x-atendente-secret") || "";
  if (!got) return false;
  const envSecret = process.env["ATENDENTE_BRIDGE_SECRET"];
  const esperado = envSecret
    ? createHash("sha256").update(envSecret).digest()
    : Buffer.from(SECRET_HASH, "hex");
  const recebido = createHash("sha256").update(got).digest();
  return esperado.length === recebido.length && timingSafeEqual(esperado, recebido);
}
const slugify = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "empresa";
const limpo = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export const Route = createFileRoute("/api/public/previa-atendente")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!autorizado(request)) return Response.json({ erro: "nao autorizado" }, { status: 401 });
        let body: Record<string, unknown>;
        try { body = await request.json(); } catch { return Response.json({ erro: "json invalido" }, { status: 400 }); }
        const empresa = limpo(body.empresa, 120);
        const segmento = limpo(body.segmento, 120);
        const telefone = limpo(body.telefone_cliente, 20).replace(/\D/g, "");
        if (!empresa || !segmento) return Response.json({ erro: "empresa e segmento sao obrigatorios" }, { status: 400 });

        // Rate limit simples por telefone/dia (melhor esforço, por instância).
        const dia = new Date().toISOString().slice(0, 10);
        const chave = telefone || "sem-telefone";
        const h = hits.get(chave);
        if (h?.dia === dia && h.n >= 6) return Response.json({ erro: "limite de previas do dia" }, { status: 429 });
        hits.set(chave, { dia, n: h?.dia === dia ? h.n + 1 : 1 });

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const prof = profissaoDe(segmento, empresa);
        const pedidos = Array.isArray(body.modelos_visuais)
          ? body.modelos_visuais.map((m) => limpo(m, 40)).filter(Boolean) : [];
        const quantidade = Math.max(1, Math.min(5, Number(body.quantidade) || 4));
        const modelos = (pedidos.length ? pedidos : MODELOS_POR_PROFISSAO[prof] || MODELOS_POR_PROFISSAO.servico)
          .slice(0, quantidade);

        // Site-modelo base do segmento (conteúdo/fotos de exemplo); fallback geral.
        let base: Record<string, unknown> | null = null;
        const porNicho = await supabaseAdmin.from("sites").select("*")
          .eq("eh_modelo", true).ilike("nicho", `%${segmento.split(/\s+/)[0]}%`).limit(1);
        base = (porNicho.data?.[0] as Record<string, unknown>) || null;
        if (!base) {
          const qualquer = await supabaseAdmin.from("sites").select("*").eq("eh_modelo", true).limit(1);
          base = (qualquer.data?.[0] as Record<string, unknown>) || null;
        }
        let filhos: Record<string, Record<string, unknown>[]> = {};
        if (base) {
          const id = String(base.id);
          const [p, a, f, q, t] = await Promise.all([
            supabaseAdmin.from("produtos").select("*").eq("site_id", id).order("ordem"),
            supabaseAdmin.from("avaliacoes").select("*").eq("site_id", id),
            supabaseAdmin.from("fotos").select("*").eq("site_id", id).order("ordem"),
            supabaseAdmin.from("perguntas").select("*").eq("site_id", id).order("ordem"),
            supabaseAdmin.from("secoes_texto").select("*").eq("site_id", id),
          ]);
          filhos = { produtos: p.data ?? [], avaliacoes: a.data ?? [], fotos: f.data ?? [],
            perguntas: q.data ?? [], secoes_texto: t.data ?? [] };
        }

        // Logo do cliente: sobe uma vez no bucket sites e reusa em todas as prévias.
        let logoUrl: string | null = null;
        const logo = body.logo as { base64?: string; mime?: string } | undefined;
        if (logo?.base64 && /^image\/(jpeg|png|webp)$/.test(logo.mime || "")) {
          const bytes = Buffer.from(logo.base64, "base64");
          if (bytes.length > 0 && bytes.length <= 5_000_000) {
            const ext = logo.mime === "image/png" ? "png" : logo.mime === "image/webp" ? "webp" : "jpg";
            const path = `atendente/${randomUUID()}.${ext}`;
            const up = await supabaseAdmin.storage.from("sites")
              .upload(path, bytes, { contentType: logo.mime, upsert: false });
            if (!up.error) logoUrl = `storage:${path}`;
          }
        }

        const contatos = limpo(body.contatos, 1500);
        const whatsapp = (contatos.match(/(?:\+?55)?\s*\(?\d{2}\)?\s*9?\d{4}[-\s]?\d{4}/)?.[0] || telefone).replace(/\D/g, "");
        const instagram = contatos.match(/@[\w.]+/)?.[0] || null;
        const cnpj = contatos.match(/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/)?.[0] || null;
        const coresTexto = limpo(body.cores, 300).toLowerCase();
        const coresAchadas = Object.keys(CORES).filter((c) => coresTexto.includes(c)).map((c) => CORES[c]);
        const objetivo = limpo(body.objetivo, 120);
        const idem = limpo(body.idempotency_key, 120) || randomUUID();
        const sufixo = createHash("sha256").update(idem).digest("hex").slice(0, 6);
        const origem = new URL(request.url).origin;

        const previas: { slug: string; url: string; modelo_visual: string }[] = [];
        for (const modelo of modelos) {
          const slug = `${slugify(empresa)}-${modelo}-${sufixo}`;
          const existente = await supabaseAdmin.from("sites").select("slug,modelo_visual").eq("slug", slug).maybeSingle();
          if (existente.data) {
            previas.push({ slug, url: `${origem}/s/${slug}`, modelo_visual: modelo });
            continue;
          }
          const novo = randomUUID();
          const { id: _i, criado_em: _c, atualizado_em: _a, ...camposBase } = (base || {}) as Record<string, unknown>;
          const linha: Record<string, unknown> = {
            ...camposBase, id: novo, slug, nome: empresa, nicho: segmento,
            status: "previa", eh_modelo: false, fixado: false,
            dominio_cliente: null, miniatura_url: null, og_image_url: null,
            modelo_visual: modelo, mostrar_personalizador: true,
            tipo: /vender|pedido/i.test(objetivo) ? "pedido" : (camposBase.tipo as string) || "agendamento",
            whatsapp: whatsapp || null, instagram, cnpj,
            dono_nome: limpo(body.nome_responsavel, 120) || null,
            dono_telefone: telefone || null,
            descricao: contatos || null,
          };
          if (logoUrl) linha.logo_url = logoUrl;
          if (coresAchadas[0]) linha.cor_principal = coresAchadas[0];
          if (coresAchadas[1]) linha.cor_destaque = coresAchadas[1];
          const ins = await supabaseAdmin.from("sites").insert(linha as never);
          if (ins.error) continue;
          const strip = (rows: Record<string, unknown>[]) =>
            rows.map(({ id: _x, criado_em: _cc, atualizado_em: _aa, ...rest }) => ({ ...rest, site_id: novo }));
          await Promise.all([
            filhos.produtos?.length ? supabaseAdmin.from("produtos").insert(strip(filhos.produtos).map((p, i) => ({ ...p, ordem: i })) as never) : null,
            filhos.avaliacoes?.length ? supabaseAdmin.from("avaliacoes").insert(strip(filhos.avaliacoes) as never) : null,
            filhos.fotos?.length ? supabaseAdmin.from("fotos").insert(strip(filhos.fotos) as never) : null,
            filhos.perguntas?.length ? supabaseAdmin.from("perguntas").insert(strip(filhos.perguntas).map((p, i) => ({ ...p, ordem: i })) as never) : null,
            supabaseAdmin.from("secoes_texto").insert([
              ...strip(filhos.secoes_texto || []),
              { site_id: novo, chave: "atendente_leva", valor: idem },
              { site_id: novo, chave: "atendente_modelo", valor: modelo },
            ] as never),
          ]);
          previas.push({ slug, url: `${origem}/s/${slug}`, modelo_visual: modelo });
        }
        if (!previas.length) return Response.json({ erro: "nao foi possivel criar as previas" }, { status: 500 });
        return Response.json({ previas, profissao: prof });
      },
    },
  },
});
