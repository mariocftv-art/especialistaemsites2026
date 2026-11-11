/** Only customer contact details, scoped to this store and device. Never used for authentication. */
export const CHAVE_CLIENTE_ROSA = "rosa-de-saron:cliente";
export function lerClienteLocal(storage: Pick<Storage, "getItem">): { nome: string; telefone: string } | null {
  try {
    const d: unknown = JSON.parse(storage.getItem(CHAVE_CLIENTE_ROSA) ?? "null");
    if (!d || typeof d !== "object" || !("nome" in d) || !("telefone" in d) || typeof d.nome !== "string" || typeof d.telefone !== "string") return null;
    return { nome: d.nome, telefone: d.telefone };
  } catch { return null; }
}
export function salvarClienteLocal(storage: Pick<Storage, "setItem">, nome: string, telefone: string) {
  try { storage.setItem(CHAVE_CLIENTE_ROSA, JSON.stringify({ nome: nome.trim(), telefone })); } catch { /* Private mode must not block checkout. */ }
}