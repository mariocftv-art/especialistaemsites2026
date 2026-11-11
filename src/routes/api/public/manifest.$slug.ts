import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export const Route = createFileRoute("/api/public/manifest/$slug")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const sb = createClient<Database>(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
          auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
        });
        const { data: s } = await sb.from("sites").select("nome,slug,nicho,cor_principal,cor_fundo_escuro,cores_extra,logo_url,tipo").eq("slug", params.slug).maybeSingle();
        if (!s) return new Response("Not found", { status: 404 });
        const icone = `/api/public/icone/${s.slug}`;
        const base = `/s/${s.slug}`;
        const manifest = {
          name: s.nome,
          short_name: s.nome.slice(0, 24),
          description: s.nicho,
          id: base,
          start_url: `${base}?app=1`,
          scope: base,
          orientation: "portrait",
          lang: "pt-BR",
          display: "standalone",
          background_color: (s.cores_extra as { splash?: string } | null)?.splash ?? s.cor_fundo_escuro ?? "#111",
          theme_color: (s.cores_extra as { splash?: string } | null)?.splash ?? s.cor_fundo_escuro ?? "#111",
          icons: s.slug === "rosa-de-saron" ? [192, 512].flatMap((size) => [
            { src: `/icons/rosa-de-saron-${size}.png`, sizes: `${size}x${size}`, type: "image/png", purpose: "any" },
            { src: `/icons/rosa-de-saron-${size}-maskable.png`, sizes: `${size}x${size}`, type: "image/png", purpose: "maskable" },
          ]) : [
            { src: icone, sizes: "192x192", type: "image/svg+xml", purpose: "any" },
            { src: icone, sizes: "512x512", type: "image/svg+xml", purpose: "any" },
            { src: `${icone}?m=1`, sizes: "512x512", type: "image/svg+xml", purpose: "maskable" },
          ],
          shortcuts: [
            { name: s.tipo === "agendamento" ? "Agendar" : "Fazer pedido", url: `${base}/encomenda` },
            { name: s.tipo === "agendamento" ? "Serviços" : "Cardápio", url: `${base}#catalogo` },
          ],
        };
        return new Response(JSON.stringify(manifest), {
          headers: { "content-type": "application/manifest+json", "cache-control": "public, max-age=300" },
        });
      },
    },
  },
});
