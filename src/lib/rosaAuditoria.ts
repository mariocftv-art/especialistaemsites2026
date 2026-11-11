/** Remove only the legacy restaurant icon, never alter product names or totals. */
export function permitePaginaServicos(slug: string) { return slug !== "rosa-de-saron"; }
export function mensagemSemPratoRosa(nomeSite: string, mensagem: string) {
  return nomeSite.trim().toLocaleLowerCase("pt-BR") === "rosa de saron"
    ? mensagem.replace(/^🍽\uFE0F?\s*(?=\*(?:PEDIDO\b|ROSA DE SARON\*))/gm, "")
    : mensagem;
}