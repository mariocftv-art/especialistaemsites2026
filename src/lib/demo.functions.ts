import { buscarTodos } from "@/lib/site/paginar";
import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { createClient } from "@supabase/supabase-js";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { img, type SiteBundle } from "@/lib/site/tipos";

export type Estilo = "feminino" | "masculino" | "outro";
export interface CardDemo { id: string; nome: string; nicho: string; capa: string; externo: string | null; descricao: string; valor: import("./site/valorSite").ValorSite | null }
export interface Demo {
  ativa: boolean; titulo: string; subtitulo: string; assinatura: string;
  titulo_vantagens: string; titulo_como: string; titulo_inclui: string; titulo_final: string;
  texto_valores: string; texto_planos: string; whatsapp: string; cards: CardDemo[];
}

function cliente() {
  return createClient<Database>(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
  });
}

/** Message sent to the agency; always carries the exact model name. */
export const MSG_GERAL = "Olá! Vi a demonstração da Link MR Store e quero um site para o meu negócio. Pode me passar os valores e planos?";

export function mensagemDemo(nome: string) {
  return `Olá! Vi a demonstração da Link MR Store e quero um site como o ${nome}. Pode me passar os valores e planos?`;
}

export const getDemonstracao = createServerFn({ method: "GET" }).handler(async (): Promise<Demo | null> => {
  const sb = cliente();
  const { data: d } = await sb.from("demonstracao").select("*").eq("id", 1).maybeSingle();
  if (!d) return null;
  const base = { ativa: d.ativa, titulo: d.titulo, subtitulo: d.subtitulo, assinatura: d.assinatura, texto_valores: d.texto_valores, texto_planos: d.texto_planos, whatsapp: d.whatsapp, titulo_vantagens: d.titulo_vantagens, titulo_como: d.titulo_como, titulo_inclui: d.titulo_inclui, titulo_final: d.titulo_final };
  if (!d.ativa) return { ...base, cards: [] };
  const { data: itens } = await sb.from("demonstracao_sites").select("id,site_id,ordem,estilo").order("ordem").limit(10);
  const ids = (itens ?? []).map((i) => i.site_id);
  if (!ids.length) return { ...base, cards: [] };
  // Only sites the agency put in the demo; external cards are not readable by anon, so use the server client here.
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const [{ data: sites }, { data: valores }, { data: fotos }] = await Promise.all([
    supabaseAdmin.from("sites").select("id,nome,nicho,descricao,slogan,logo_url,miniatura_url,tipo_card,url_externa").in("id", ids),
    supabaseAdmin.from("site_valores").select("site_id,valor_real,valor_promocional,a_partir_de").in("site_id", ids),
    supabaseAdmin.from("fotos").select("site_id,url,tipo,ordem").in("site_id", ids).order("ordem"),
  ]);
  const cards: CardDemo[] = [];
  for (const i of itens ?? []) {
    const s = sites?.find((x) => x.id === i.site_id);
    if (!s) continue;
    const fs = (fotos ?? []).filter((f) => f.site_id === s.id);
    const f = fs.find((x) => x.tipo === "hero") ?? fs.find((x) => x.tipo === "galeria") ?? fs[0];
    const externo = s.tipo_card === "externo" && s.url_externa ? s.url_externa : null;
    const capa = s.miniatura_url ? img(s.miniatura_url) : f ? img(f.url) : s.logo_url ? img(s.logo_url)
      : externo ? `https://image.thum.io/get/width/800/crop/1000/${externo}` : "";
    cards.push({ id: i.id, nome: s.nome, nicho: s.nicho ?? "", capa, externo, descricao: s.slogan || s.descricao || "", valor: (valores ?? []).find((v) => v.site_id === s.id) ?? null });
  }
  return { ...base, cards };
});

/** Full site for the demo viewer, with agency-only and contact fields removed. */
export const getSiteDemo = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data }): Promise<(SiteBundle & { nome: string; whatsappAgencia: string; externo?: undefined }) | { externo: string; nome: string; whatsappAgencia: string } | null> => {
    const sb = cliente();
    const [{ data: d }, { data: item }] = await Promise.all([
      sb.from("demonstracao").select("ativa,whatsapp").eq("id", 1).maybeSingle(),
      sb.from("demonstracao_sites").select("site_id").eq("id", data.id).maybeSingle(),
    ]);
    if (!d?.ativa || !item) return null;
    const { data: site } = await sb.from("sites").select("*").eq("id", item.site_id).maybeSingle();
    if (!site) {
      // External cards are not anon-readable; the item is already confirmed as part of the demo, so read only name + address.
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: ext } = await supabaseAdmin.from("sites").select("nome,tipo_card,url_externa").eq("id", item.site_id).maybeSingle();
      return ext?.tipo_card === "externo" && ext.url_externa ? { externo: ext.url_externa, nome: ext.nome, whatsappAgencia: d.whatsapp } : null;
    }
    // External sites open framed inside the demo viewer, never in a new tab.
    if (site.tipo_card === "externo") return site.url_externa ? { externo: site.url_externa, nome: site.nome, whatsappAgencia: d.whatsapp } : null;
    const [p, a, f, q, t, pr] = await Promise.all([
      buscarTodos((de, ate) => sb.from("produtos").select("*").eq("site_id", site.id).eq("ativo", true).order("ordem").order("id").range(de, ate)).then((data) => ({ data })),
      sb.from("avaliacoes").select("*").eq("site_id", site.id),
      sb.from("fotos").select("*").eq("site_id", site.id).order("ordem"),
      sb.from("perguntas").select("*").eq("site_id", site.id).order("ordem"),
      sb.from("secoes_texto").select("*").eq("site_id", site.id),
    sb.from("promocoes").select("*").eq("site_id", site.id).order("criado_em", { ascending: false }),
    ]);
    const limpo = {
      ...site, slug: `demo-${data.id.slice(0, 8)}`, dominio_cliente: null, url_externa: null, url_publicada: null,
      whatsapp: "", instagram: null, telegram: null, facebook: null, status: site.status === "fechado" ? "fechado" : "publicado", fixado: false, eh_modelo: false, mostrar_personalizador: false,
    } as typeof site;
    if ("personalizacao" in limpo) (limpo as Record<string, unknown>).personalizacao = null;
    return {
      nome: site.nome, whatsappAgencia: d.whatsapp, site: limpo,
      produtos: p.data ?? [], avaliacoes: a.data ?? [], fotos: f.data ?? [], perguntas: q.data ?? [],
      textos: Object.fromEntries((t.data ?? []).map((r) => [r.chave, r.valor])),
    promocoes: (pr.data ?? []).map((x) => ({ ...x, preco_promo: Number(x.preco_promo) })),
    };
  });

export const demoQuery = () => queryOptions({ queryKey: ["demonstracao"], queryFn: () => getDemonstracao(), staleTime: 0 });
export const siteDemoQuery = (id: string) => queryOptions({
  queryKey: ["demonstracao-site", id],
  queryFn: async () => { const b = await getSiteDemo({ data: { id } }); if (!b) throw notFound(); return b; },
  staleTime: 0,
});
