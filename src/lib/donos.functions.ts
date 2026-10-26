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

const loginSchema = z.object({
  siteId: z.string().uuid(),
  email: z.string().trim().toLowerCase().email().max(255),
  senha: z.string().max(72).optional().default(""),
});

async function exigirAdmin(context: { supabase: any; userId: string }) {
  const { data: admin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (!admin) throw new Error("Somente a agência pode mudar o login do site.");
}

async function acharUsuario(supabaseAdmin: any, email: string) {
  for (let page = 1; page < 20; page++) {
    const { data } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 200 });
    const u = data?.users?.find((x: { email?: string }) => x.email?.toLowerCase() === email);
    if (u) return u as { id: string };
    if (!data?.users?.length || data.users.length < 200) return null;
  }
  return null;
}

/**
 * Agency only. Sets the client login of a site (e-mail + password).
 * An agency e-mail is accepted as the initial login and is never changed or attached as owner.
 * Any other e-mail becomes the only client owner of the site; the agency keeps full access.
 */
export const definirLoginSite = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => loginSchema.parse(d))
  .handler(async ({ data, context }) => {
    await exigirAdmin(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let user = await acharUsuario(supabaseAdmin, data.email);
    if (user) {
      const { data: ehAdmin } = await supabaseAdmin.rpc("has_role", { _user_id: user.id, _role: "admin" });
      if (ehAdmin) return { tipo: "agencia" as const };
    }
    if (!user) {
      if (data.senha.length < 8) throw new Error("A senha precisa ter pelo menos 8 caracteres.");
      const { data: c, error } = await supabaseAdmin.auth.admin.createUser({ email: data.email, password: data.senha, email_confirm: true });
      if (error || !c.user) throw new Error("Não foi possível criar o login.");
      user = c.user;
    } else if (data.senha) {
      if (data.senha.length < 8) throw new Error("A senha precisa ter pelo menos 8 caracteres.");
      const { error } = await supabaseAdmin.auth.admin.updateUserById(user.id, { password: data.senha });
      if (error) throw new Error("Não foi possível trocar a senha.");
    }
    const { error } = await context.supabase.rpc("trocar_dono", { _email: data.email, _site_id: data.siteId });
    if (error) throw new Error("Não foi possível ligar o login ao site.");
    return { tipo: "cliente" as const };
  });

/** Agency only: resets the password of a client owner of this site. Never touches agency accounts. */
export const redefinirSenhaDono = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ siteId: z.string().uuid(), userId: z.string().uuid(), senha: z.string().min(8).max(72) }).parse(d))
  .handler(async ({ data, context }) => {
    await exigirAdmin(context);
    const { data: donos } = await context.supabase.rpc("listar_donos", { _site_id: data.siteId });
    if (!(donos ?? []).some((d: { user_id: string }) => d.user_id === data.userId)) throw new Error("Essa conta não é dona deste site.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: ehAdmin } = await supabaseAdmin.rpc("has_role", { _user_id: data.userId, _role: "admin" });
    if (ehAdmin) throw new Error("A senha da agência não pode ser trocada por aqui.");
    const { error } = await supabaseAdmin.auth.admin.updateUserById(data.userId, { password: data.senha });
    if (error) throw new Error("Não foi possível trocar a senha.");
    return { ok: true };
  });
