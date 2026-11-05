/** Date filter for the owner's Pedidos tab, in America/Sao_Paulo (UTC-3, no DST). */
export type Filtro = { modo: "dias"; dias: number } | { modo: "dia"; dia: string } | { modo: "periodo"; de: string; ate: string };

const inicioDia = (ymd: string) => new Date(`${ymd}T00:00:00-03:00`);
const somaDia = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
export const hojeSP = (agora = new Date()) => agora.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });

/** Returns ISO bounds: from (inclusive) and until (exclusive, null = open/now). "Últimos N dias" includes today. */
export function faixaFiltro(f: Filtro, agora = new Date()): { de: string; ate: string | null } {
  if (f.modo === "dias") return { de: somaDia(inicioDia(hojeSP(agora)), -(f.dias - 1)).toISOString(), ate: null };
  if (f.modo === "dia") return { de: inicioDia(f.dia).toISOString(), ate: somaDia(inicioDia(f.dia), 1).toISOString() };
  return { de: inicioDia(f.de).toISOString(), ate: somaDia(inicioDia(f.ate), 1).toISOString() };
}
