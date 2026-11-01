/** Rules for priced services on appointment sites (mecânica, pintura, dentista…). */
export const AVISO_VALOR = "O valor real é passado após a visita técnica e a consulta com o profissional.";

type P = { preco: number | string; preco_texto?: string | null; a_partir_de?: boolean | null };

/** On appointment sites a typed price is never a closed price: it always becomes "a partir de". */
export function servicosAPartir<T extends P>(tipo: string | null | undefined, produtos: T[]): T[] {
  if (tipo !== "agendamento") return produtos;
  return produtos.map((p) => (Number(p.preco) > 0 && !p.preco_texto && !p.a_partir_de ? { ...p, a_partir_de: true } : p));
}

/** Text lines added to the WhatsApp message about the optional car/service photo. */
export function linhasFoto(url: string | null | undefined): string[] {
  if (!url) return [];
  return ["📷 *FOTO ENVIADA PELO CLIENTE*", url, "Vou mandar a foto aqui na conversa também.", ""];
}
