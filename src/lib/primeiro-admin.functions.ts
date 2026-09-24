import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

async function existeAdmin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { count, error } = await supabaseAdmin.from("user_roles").select("id", { count: "exact", head: true }).eq("role", "admin");
  if (error) throw new Error("Falha ao verificar administrador.");
  return (count ?? 0) > 0;
}

/** True while no admin exists (first-account setup is allowed). */
export const precisaPrimeiroAdmin = createServerFn({ method: "GET" }).handler(async () => ({ liberado: !(await existeAdmin()) }));

/** Creates the first admin account. Blocked on the server as soon as one admin exists. */
export const criarPrimeiroAdmin = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ email: z.string().trim().email().max(255), senha: z.string().min(8).max(72) }).parse(d))
  .handler(async ({ data }) => {
    if (await existeAdmin()) return { ok: false as const, erro: "O cadastro está bloqueado: já existe um administrador." };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: u, error } = await supabaseAdmin.auth.admin.createUser({ email: data.email, password: data.senha, email_confirm: true });
    if (error || !u.user) return { ok: false as const, erro: /registered|exists/i.test(error?.message ?? "") ? "Esse e-mail já tem conta." : "Não foi possível criar a conta." };
    // Trigger makes the first user admin; ensure it in case of races.
    if (!(await existeAdmin())) await supabaseAdmin.from("user_roles").insert({ user_id: u.user.id, role: "admin" });
    const { data: r } = await supabaseAdmin.from("user_roles").select("user_id").eq("role", "admin");
    if (!r?.some((x) => x.user_id === u.user!.id)) {
      await supabaseAdmin.auth.admin.deleteUser(u.user.id);
      return { ok: false as const, erro: "O cadastro está bloqueado: já existe um administrador." };
    }
    return { ok: true as const };
  });
