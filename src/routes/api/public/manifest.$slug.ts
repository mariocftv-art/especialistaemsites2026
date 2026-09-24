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
        const { data: s } = await sb.from("sites").select("nome,slug,nicho,cor_principal,cor_fundo_escuro,logo_url,tipo").eq("slug", params.slug).maybeSingle();
        if (!s) return new Response("Not found", { status: 404 });
        const icon = s.logo_url ? (s.logo_url.startsWith("storage:") ? `/api/public/img/${s.logo_url.slice(8)}` : s.logo_url) : "/favicon.ico";
        const base = `/s/${s.slug}`;
        const manifest = {
          name: s.nome,
          short_name: s.nome.slice(0, 24),
          description: s.nicho,
          start_url: base,
          scope: base,
          display: "standalone",
          background_color: s.cor_fundo_escuro ?? "#111",
          theme_color: s.cor_principal ?? "#c0261e",
          icons: [
            { src: icon, sizes: "192x192", purpose: "any" },
            { src: icon, sizes: "512x512", purpose: "any" },
          ],
          shortcuts: [
            { name: s.tipo === "agendamento" ? "Agendar" : "Fazer pedido", url: `${base}/encomenda` },
            { name: "Cardápio da semana", url: `${base}#catalogo` },
          ],
        };
        return new Response(JSON.stringify(manifest), {
          headers: { "content-type": "application/manifest+json", "cache-control": "public, max-age=300" },
        });
      },
    },
  },
});
