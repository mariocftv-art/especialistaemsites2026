import { redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { verificarConfirmacao } from "./confirmacao.functions";

/** Panel level: must be signed in. */
export async function exigirLogin(para: string) {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw redirect({ to: "/login", search: { para } });
  return data.user;
}

/** Admin level: signed in AND a fresh password confirmation, verified on the server. */
export async function exigirConfirmacao(para: string) {
  const user = await exigirLogin(para);
  let ok = false;
  try { ok = (await verificarConfirmacao()).ok; } catch { ok = false; }
  if (!ok) throw redirect({ to: "/confirmar", search: { para } });
  return user;
}

export async function sair() {
  await supabase.auth.signOut();
  location.replace("/login");
}
