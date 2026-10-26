/** Admin areas require a fresh password sign-in (re-confirmation), not just an open panel session. */
export const JANELA_CONFIRMACAO_MIN = 15;

type Amr = { method?: string; timestamp?: number };

/** True when the session's last password sign-in happened within the window. `agoraSeg` in seconds. */
export function confirmacaoValida(amr: unknown, agoraSeg: number, janelaMin = JANELA_CONFIRMACAO_MIN): boolean {
  if (!Array.isArray(amr)) return false;
  const ts = (amr as Amr[]).filter((a) => a?.method === "password" && typeof a.timestamp === "number").map((a) => a.timestamp as number);
  if (!ts.length) return false;
  const ultimo = Math.max(...ts);
  return ultimo <= agoraSeg + 60 && agoraSeg - ultimo <= janelaMin * 60;
}
