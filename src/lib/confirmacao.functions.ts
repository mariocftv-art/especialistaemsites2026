import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { confirmacaoValida } from "./confirmacao";

/** Server-side check: the caller's token must come from a recent password sign-in. */
export const verificarConfirmacao = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const amr = (context.claims as Record<string, unknown>)?.amr;
    return { ok: confirmacaoValida(amr, Math.floor(Date.now() / 1000)) };
  });
