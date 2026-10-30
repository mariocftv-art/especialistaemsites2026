import { buscarTodos } from "@/lib/site/paginar";
import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { createClient } from "@supabase/supabase-js";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { getRequest } from "@tanstack/react-start/server";
import type { Database } from "@/integrations/supabase/types";
import type { SiteBundle } from "./tipos";

type Publico = SiteBundle & { origem: string };

function clientePublico() {
  return createClient<Database>(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
  });
}

function origemReq() {
  try { return new URL(getRequest().url).origin; } catch { return ""; }
}

async function montar(sb: ReturnType<typeof clientePublico>, site: Database["public"]["Tables"]["sites"]["Row"], origem: string): Promise<Publico> {
  const [p, a, f, q, t, pr] = await Promise.all([
    buscarTodos((de, ate) => sb.from("produtos").select("*").eq("site_id", site.id).eq("ativo", true).order("ordem").order("id").range(de, ate)).then((data) => ({ data })),
    sb.from("avaliacoes").select("*").eq("site_id", site.id),
    sb.from("fotos").select("*").eq("site_id", site.id).order("ordem"),
    sb.from("perguntas").select("*").eq("site_id", site.id).order("ordem"),
    sb.from("secoes_texto").select("*").eq("site_id", site.id),
    sb.from("promocoes").select("*").eq("site_id", site.id).order("criado_em", { ascending: false }),
  ]);
  return {
    origem, site,
    produtos: p.data ?? [], avaliacoes: a.data ?? [], fotos: f.data ?? [], perguntas: q.data ?? [],
    textos: Object.fromEntries((t.data ?? []).map((r) => [r.chave, r.valor])),
    promocoes: (pr.data ?? []).map((x) => ({ ...x, preco_promo: Number(x.preco_promo) })),
  };
}

/** Hosts that belong to the agency itself (painel + /s/:slug). */
export function ehHostPrincipal(host: string) {
  return !host || host === "localhost" || host.endsWith(".lovable.app") || host.endsWith(".lovableproject.com") || host.endsWith(".lovable.dev");
}

export function normalizarDominio(v: string) {
  return v.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/:\d+$/, "").replace(/^www\./, "");
}

export const getSitePublico = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ slug: z.string().min(1).max(120) }).parse(d))
  .handler(async ({ data }): Promise<Publico | null> => {
    const sb = clientePublico();
    const { data: site, error } = await sb.from("sites").select("*").eq("slug", data.slug).maybeSingle();
    if (error) throw new Error("Falha ao carregar o site");
    if (!site) return null;
    return montar(sb, site, origemReq());
  });

/** Returns the published site whose dominio_cliente matches the request host (with or without www). */
export const getSiteDoDominio = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ host: z.string().max(253).optional() }).parse(d ?? {}))
  .handler(async ({ data }): Promise<Publico | null> => {
    let host = data.host ?? "";
    if (!host) { try { host = new URL(getRequest().url).hostname; } catch { host = ""; } }
    const h = normalizarDominio(host);
    if (ehHostPrincipal(h) || !/^[a-z0-9.-]+$/.test(h)) return null;
    const sb = clientePublico();
    const { data: sites } = await sb.from("sites").select("*").or(`dominio_cliente.ilike.${h},dominio_cliente.ilike.www.${h},dominio_cliente.ilike.https://${h},dominio_cliente.ilike.https://www.${h}`).limit(1);
    const site = sites?.[0];
    if (!site) return null;
    return { ...(await montar(sb, site, origemReq())), naRaiz: true };
  });

export const siteQuery = (slug: string) =>
  queryOptions({
    queryKey: ["site-publico", slug],
    queryFn: async () => {
      const b = await getSitePublico({ data: { slug } });
      if (!b) throw notFound();
      return b;
    },
    staleTime: 60_000,
  });

export const dominioQuery = () =>
  queryOptions({
    queryKey: ["site-dominio"],
    queryFn: () => getSiteDoDominio({ data: { host: typeof window !== "undefined" ? window.location.hostname : undefined } }),
    staleTime: 5 * 60_000,
  });
