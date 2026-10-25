import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const BASE_PUBLICA = "https://especialistaemsites2026.lovable.app";

/** Agency only: makes sure an account exists for this e-mail. New accounts get a link to create their password. */
export const garantirConta = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ email: z.string().trim().toLowerCase().email().max(255) }).parse(d))
  .handler(async ({ data, context }) => {
    const { data: admin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!admin) throw new Error("Somente a agência pode gerenciar donos.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.auth.admin.createUser({ email: data.email, email_confirm: true });
    if (error && !/registered|exists/i.test(error.message)) throw new Error("Não foi possível criar a conta.");
    const nova = !error;
    if (nova) await supabaseAdmin.auth.resetPasswordForEmail(data.email, { redirectTo: `${BASE_PUBLICA}/reset-password` });
    return { nova };
  });
