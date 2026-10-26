/** Footer copyright: owner of the site/content. Year is always the current one (America/Sao_Paulo). Empty name → no line. */
export function anoAtual(d = new Date()) {
  return Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", year: "numeric" }).format(d));
}
export function linhaCopyright(nome: string | null | undefined, d = new Date()) {
  const n = (nome ?? "").trim();
  return n ? `© ${anoAtual(d)} ${n} — Todos os direitos reservados` : null;
}
/** Agency signature (creator of the site), always a separate line. */
export const AGENCIA = { nome: "Link MR Store", instagram: "linkmrstore", whatsapp: "5511956915920" };
