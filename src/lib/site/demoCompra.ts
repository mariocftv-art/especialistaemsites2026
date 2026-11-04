// Sales-demo test purchase: never reaches the site owner, never saved.
export const FAIXA_DEMO = "DEMONSTRAÇÃO — Compra de teste, não é compra real, não cobra nada, não vai para o dono do site, não mexe no site original.";
export const TOPO_DEMO = "🧪 *DEMONSTRAÇÃO — NÃO É COMPRA REAL*";

/** DEMO-XXXXXX (6 letters/digits), never a real order number. */
export function codigoDemo(rand: () => number = Math.random) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += abc[Math.floor(rand() * abc.length)];
  return `DEMO-${s}`;
}

/** Marks the ready message as a test: header on top, notice at the end. */
export function mensagemDemo(msg: string) {
  return `${TOPO_DEMO}\n_Compra de teste — não cobra nada e não vai para o dono do site._\n\n${msg}\n\n🧪 *DEMONSTRAÇÃO — TESTE*`;
}

/** The test order always goes to the number the visitor typed. */
export function destinoDemo(telefoneDigitado: string) {
  const d = (telefoneDigitado || "").replace(/\D/g, "");
  return d.length >= 10 ? d : "";
}
