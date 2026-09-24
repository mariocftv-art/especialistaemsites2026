import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { createClient } from "@supabase/supabase-js";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { getRequest } from "@tanstack/react-start/server";
import type { Database } from "@/integrations/supabase/types";
import type { SiteBundle } from "./tipos";

export const getSitePublico = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ slug: z.string().min(1).max(120) }).parse(d))
  .handler(async ({ data }): Promise<(SiteBundle & { origem: string }) | null> => {
    let origem = "";
    try { origem = new URL(getRequest().url).origin; } catch { /* ignore */ }
    const sb = createClient<Database>(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
      auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    });
    const { data: site, error } = await sb.from("sites").select("*").eq("slug", data.slug).maybeSingle();
    if (error) throw new Error("Falha ao carregar o site");
    if (!site) return null;
    const [p, a, f, q, t] = await Promise.all([
      sb.from("produtos").select("*").eq("site_id", site.id).eq("ativo", true).order("ordem"),
      sb.from("avaliacoes").select("*").eq("site_id", site.id),
      sb.from("fotos").select("*").eq("site_id", site.id).order("ordem"),
      sb.from("perguntas").select("*").eq("site_id", site.id).order("ordem"),
      sb.from("secoes_texto").select("*").eq("site_id", site.id),
    ]);
    return {
      origem,
      site,
      produtos: p.data ?? [],
      avaliacoes: a.data ?? [],
      fotos: f.data ?? [],
      perguntas: q.data ?? [],
      textos: Object.fromEntries((t.data ?? []).map((r) => [r.chave, r.valor])),
    };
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
