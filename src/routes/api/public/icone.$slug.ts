import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

/** App icon built from the site's logo: square, brand background, safe padding (works as maskable). */
export const Route = createFileRoute("/api/public/icone/$slug")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const slug = params.slug.replace(/\.svg$/, "");
        const maskable = new URL(request.url).searchParams.get("m") === "1";
        const sb = createClient<Database>(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
          auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
        });
        const { data: s } = await sb.from("sites").select("nome,logo_url,cor_principal,cor_fundo_escuro,cores_extra").eq("slug", slug).maybeSingle();
        if (!s) return new Response("Not found", { status: 404 });
        const fundo = (s.cores_extra as { splash?: string } | null)?.splash || s.cor_fundo_escuro || "#1a1a1a";
        const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
        let miolo = `<text x="256" y="300" font-family="Arial, sans-serif" font-weight="900" font-size="150" text-anchor="middle" fill="#fff">${esc(s.nome.split(/\s+/).map((p) => p[0]).join("").slice(0, 3).toUpperCase())}</text>`;
        if (s.logo_url) {
          try {
            let blob: Blob | null = null;
            if (s.logo_url.startsWith("storage:")) {
              const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
              blob = (await supabaseAdmin.storage.from("sites").download(s.logo_url.slice(8))).data;
            } else { const r = await fetch(s.logo_url); if (r.ok) blob = await r.blob(); }
            if (blob) {
              const tipo = blob.type || "image/png";
              const b64 = Buffer.from(await blob.arrayBuffer()).toString("base64");
              const pad = maskable ? 102 : 40; const t = 512 - pad * 2;
              miolo = `<image href="data:${tipo};base64,${b64}" x="${pad}" y="${pad}" width="${t}" height="${t}" preserveAspectRatio="xMidYMid meet"/>`;
            }
          } catch { /* fallback to initials */ }
        }
        const raio = maskable ? 0 : 96;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><rect width="512" height="512" rx="${raio}" fill="${esc(fundo)}"/>${miolo}</svg>`;
        return new Response(svg, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=3600" } });
      },
    },
  },
});
