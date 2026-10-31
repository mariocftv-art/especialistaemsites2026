import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { MODELOS } from "@/lib/site/modelos";

const GATEWAY = "https://ai.gateway.lovable.dev/v1/chat/completions";

async function exigirAdmin(ctx: { supabase: any; userId: string }) {
  const { data } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (!data) throw new Error("Acesso restrito ao administrador.");
}

async function paraDataUrl(ref: string): Promise<string> {
  if (ref.startsWith("data:")) return ref;
  if (ref.startsWith("storage:")) {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.storage.from("sites").download(ref.slice(8));
    if (error || !data) throw new Error("Imagem não encontrada");
    const buf = Buffer.from(await data.arrayBuffer());
    return `data:${data.type || "image/jpeg"};base64,${buf.toString("base64")}`;
  }
  return ref;
}

async function chamar(body: Record<string, unknown>) {
  const key = process.env["LOVABLE_API_KEY"];
  if (!key) throw new Error("IA indisponível no momento.");
  const r = await fetch(GATEWAY, { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (r.status === 429) throw new Error("Muitas solicitações à IA. Aguarde um instante e tente de novo.");
  if (r.status === 402) throw new Error("Créditos de IA esgotados. Adicione créditos no workspace.");
  if (!r.ok) { console.error("AI error", r.status, await r.text()); throw new Error("A IA não conseguiu responder agora."); }
  return r.json();
}

const REGRAS = "Escreva em português do Brasil, com a voz do próprio negócio. Frases curtas e diretas. Nada de clichês ('experiência única', 'qualidade e excelência', 'venha conferir'), nada de emojis, nada de exageros.";

export const analisarEmpresa = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({
    prints: z.array(z.string()).max(10),
    cartao: z.array(z.string()).max(2).optional(),
    fotos: z.array(z.string()).max(20),
    nome: z.string().max(200).optional(),
    nicho: z.string().max(100).optional(),
    tipo: z.enum(["pedido", "agendamento"]),
  }).parse(d))
  .handler(async ({ data, context }) => {
    await exigirAdmin(context);
    const cartao = data.cartao ?? [];
    const imgs = await Promise.all([...data.prints, ...data.fotos.slice(0, 8), ...cartao].map(paraDataUrl));
    const content: any[] = [{
      type: "text",
      text: `Você recebe ${data.prints.length} prints do Google Maps de uma empresa local e depois ${Math.min(8, data.fotos.length)} fotos da empresa (na ordem enviada, índice começando em 0 nas fotos). Nome informado: ${data.nome || "(não informado)"}. Nicho: ${data.nicho || "(descobrir)"}. Tipo de site: ${data.tipo}.
Extraia TUDO que estiver visível nos prints (nome, categoria, endereço, telefone, horários, nota, total de avaliações, até 3 avaliações reais, produtos/serviços com preços visíveis). Não invente dados factuais que não aparecem; deixe vazio.
Depois escreva os textos do site. ${REGRAS}
Sugira o id do modelo visual mais adequado entre: ${MODELOS.map((m) => `${m.id} (${m.categoria}, fonte ${m.titulo})`).join(", ")}.${cartao.length ? `\nAs últimas ${cartao.length} imagens são o CARTÃO DE VISITA do cliente: leia nome, telefone, endereço, Instagram e slogan dele, e escolha o modelo cuja fonte e clima mais se parecem com o cartão. Devolva também cores_cartao com as 3 cores do cartão (c1 principal, c3 destaque, c2 fundo escuro) em hexadecimal.` : ""}
Para as fotos, sugira o índice da melhor para o topo (hero, até 2), para o sobre e para a galeria.`,
    }, ...imgs.map((u) => ({ type: "image_url", image_url: { url: u } }))];

    const tool = {
      type: "function",
      function: {
        name: "preencher_site",
        description: "Dados extraídos e textos do site",
        parameters: {
          type: "object",
          properties: {
            nome: { type: "string" }, nicho: { type: "string" }, endereco: { type: "string" }, telefone: { type: "string" },
            horarios: { type: "object", description: "Chaves '0'(domingo) a '6'(sábado); valor ['HH:MM','HH:MM'] ou null se fechado", additionalProperties: true },
            nota_google: { type: "number" }, total_avaliacoes: { type: "number" },
            avaliacoes: { type: "array", items: { type: "object", properties: { texto: { type: "string" }, autor: { type: "string" }, quando: { type: "string" }, estrelas: { type: "number" } }, required: ["texto", "autor"] } },
            descricao: { type: "string" },
            produtos: { type: "array", items: { type: "object", properties: { categoria: { type: "string" }, nome: { type: "string" }, descricao: { type: "string" }, preco: { type: "number" }, a_partir_de: { type: "boolean" } }, required: ["nome", "categoria"] } },
            slogan: { type: "string" }, frase_marca: { type: "string" }, sobre: { type: "string" },
            diferenciais: { type: "array", items: { type: "object", properties: { titulo: { type: "string" }, texto: { type: "string" } }, required: ["titulo", "texto"] } },
            perguntas: { type: "array", items: { type: "object", properties: { pergunta: { type: "string" }, resposta: { type: "string" } }, required: ["pergunta", "resposta"] } },
            titulos: { type: "object", properties: { catalogo: { type: "string" }, sub_catalogo: { type: "string" }, sobre: { type: "string" }, avaliacoes: { type: "string" }, final: { type: "string" }, texto_final: { type: "string" } } },
            modelo_visual: { type: "string" }, instagram: { type: "string" },
            cores_cartao: { type: "object", properties: { c1: { type: "string" }, c2: { type: "string" }, c3: { type: "string" } } },
            fotos_hero: { type: "array", items: { type: "number" } }, foto_sobre: { type: "number" }, fotos_galeria: { type: "array", items: { type: "number" } },
          },
          required: ["slogan", "frase_marca", "sobre", "diferenciais", "perguntas", "modelo_visual"],
        },
      },
    };
    const res = await chamar({
      model: "google/gemini-3-flash-preview",
      messages: [{ role: "user", content }],
      tools: [tool],
      tool_choice: { type: "function", function: { name: "preencher_site" } },
    });
    const args = res.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments;
    if (!args) throw new Error("A IA não retornou dados. Tente novamente.");
    return JSON.parse(args) as Record<string, any>;
  });

export const reescreverTexto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ secao: z.string().max(80), atual: z.string().max(4000), nome: z.string().max(200), nicho: z.string().max(100) }).parse(d))
  .handler(async ({ data, context }) => {
    await exigirAdmin(context);
    const res = await chamar({
      model: "google/gemini-3-flash-preview",
      messages: [
        { role: "system", content: `Você é redator de sites para negócios locais. ${REGRAS} Responda apenas com o novo texto, sem aspas.` },
        { role: "user", content: `Negócio: ${data.nome} (${data.nicho}). Reescreva o texto da seção "${data.secao}" mantendo o mesmo formato (se houver linhas com '|', mantenha 'Título|texto' por linha). Texto atual:\n${data.atual || "(vazio — crie um)"}` },
      ],
    });
    return { texto: String(res.choices?.[0]?.message?.content ?? "").trim() };
  });

export const melhorarFoto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ ref: z.string().max(500), siteId: z.string().max(80), print: z.boolean().optional() }).parse(d))
  .handler(async ({ data, context }) => {
    await exigirAdmin(context);
    const url = await paraDataUrl(data.ref);
    const res = await chamar({
      model: "google/gemini-3.1-flash-image",
      modalities: ["image", "text"],
      messages: [{
        role: "user",
        content: [
          { type: "text", text: `${data.print ? "Esta imagem é um print do Google Maps. Recorte e remova toda a interface do aplicativo (barras, botões, textos da interface), mantendo só a foto. " : ""}Melhore nitidez, luz e cor de forma natural e profissional, como uma foto de catálogo. Não adicione elementos, textos ou pessoas. Mantenha o conteúdo real.` },
          { type: "image_url", image_url: { url } },
        ],
      }],
    });
    const out: string | undefined = res.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    if (!out?.startsWith("data:")) throw new Error("A IA não devolveu a foto melhorada.");
    const [meta, b64] = out.split(",");
    const mime = meta.match(/data:(.*?);/)?.[1] ?? "image/png";
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const path = `${data.siteId}/ia-${crypto.randomUUID()}.${mime.includes("png") ? "png" : "jpg"}`;
    const { error } = await supabaseAdmin.storage.from("sites").upload(path, Buffer.from(b64, "base64"), { contentType: mime });
    if (error) throw new Error("Falha ao salvar a foto melhorada.");
    return { ref: `storage:${path}`, original: data.ref };
  });

/** Creates one product-specific catalog photo (no people, text or brands) and stores it for the site. */
export const gerarFotoProduto = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ siteId: z.string().uuid(), nome: z.string().min(1).max(160), categoria: z.string().max(120).optional() }).parse(d))
  .handler(async ({ data, context }) => {
    const { data: pode } = await context.supabase.rpc("pode_editar_site", { _site_id: data.siteId });
    if (!pode) throw new Error("Sem permissão para editar este site.");
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) throw new Error("IA indisponível no momento.");
    const prompt = `Professional product photo for a neighborhood grocery store catalog: ${data.nome}${data.categoria ? ` (category: ${data.categoria})` : ""}. Show only the generic product itself, realistic, appetizing, clean neutral background, soft natural light, square crop. Absolutely no people, no hands, no text, no letters, no words, no labels, no logos, no brand names, no price tags; plain unbranded packaging if packaging is needed.`;
    const r = await fetch("https://ai.gateway.lovable.dev/v1/images/generations", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "openai/gpt-image-2.5-sunburst", prompt, size: "1024x1024" }),
    });
    if (r.status === 429) throw new Error("Muitas solicitações à IA. Aguarde um instante e tente de novo.");
    if (r.status === 402) throw new Error("Créditos de IA esgotados. Adicione créditos no workspace.");
    if (!r.ok) { console.error("AI image error", r.status, await r.text()); throw new Error("A IA não conseguiu criar a foto agora."); }
    const j = (await r.json()) as { data?: { b64_json?: string }[] };
    const b64 = j.data?.[0]?.b64_json;
    if (!b64) throw new Error("A IA não devolveu a foto.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const path = `${data.siteId}/produto-${crypto.randomUUID()}.png`;
    const { error } = await supabaseAdmin.storage.from("sites").upload(path, Buffer.from(b64, "base64"), { contentType: "image/png" });
    if (error) throw new Error("Falha ao salvar a foto do produto.");
    return { ref: `storage:${path}` };
  });

/** Monta o pacote de textos de uma profissão que não está na lista fixa. Nunca inclui dado do cliente. */
export const gerarPacoteProfissao = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ nicho: z.string().trim().min(2).max(100) }).parse(d))
  .handler(async ({ data }) => {
    const campos = { menu: "", catalogo: "", subCatalogo: "", tituloFinal: "", textoFinal: "", botao: "", destaque: "", historia: "" };
    const tool = {
      type: "function",
      function: {
        name: "pacote", description: "Textos genéricos do site para a profissão",
        parameters: {
          type: "object", additionalProperties: false,
          required: ["tipo", "menu", "catalogo", "subCatalogo", "passos", "tituloFinal", "textoFinal", "botao", "destaque", "historia"],
          properties: {
            tipo: { type: "string", enum: ["pedido", "agendamento"], description: "pedido só se a profissão vende produtos para levar; serviços, visitas, consultas e orçamentos = agendamento" },
            menu: { type: "string", description: "1-2 palavras, item do menu da lista (ex.: Serviços, Tratamentos)" },
            catalogo: { type: "string", description: "título da lista de serviços/produtos" },
            subCatalogo: { type: "string", description: "frase citando os serviços típicos" },
            passos: { type: "array", minItems: 3, maxItems: 3, items: { type: "array", minItems: 2, maxItems: 2, items: { type: "string" } }, description: "3 passos [título, texto] de Como funciona; o último envia pelo WhatsApp" },
            tituloFinal: { type: "string" }, textoFinal: { type: "string" },
            botao: { type: "string", description: "botão principal, até 3 palavras (ex.: Agendar visita, Pedir orçamento, Agendar consulta)" },
            destaque: { type: "string", description: "diferencial curto e genérico" },
            historia: { type: "string", description: "uma frase genérica sobre o negócio" },
          },
        },
      },
    };
    const r = await chamar({
      model: "google/gemini-3-flash-preview",
      messages: [{ role: "user", content: `Profissão/ramo digitado pelo dono: "${data.nicho}". Descubra o que é essa profissão, os serviços típicos, como o cliente procura e como é o atendimento, e escreva os textos padrão do site. ${REGRAS} Nunca invente preço, telefone, endereço, nome ou depoimento. Nunca use texto de comida, marmitaria, cardápio ou pedido de comida se não for dessa profissão.` }],
      tools: [tool], tool_choice: { type: "function", function: { name: "pacote" } },
    });
    const args = JSON.parse(r.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments ?? "{}");
    const out: Record<string, string | string[][]> = { ...campos, ...args, nicho: data.nicho };
    out.botaoFechado = out.botao as string;
    return out;
  });
