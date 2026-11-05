import type { PedidoImpressao } from "@/lib/imprimir";

// Test orders live only in this browser tab (sessionStorage). Never sent to the database.
export type PedidoDemo = PedidoImpressao & { site: string; criadoEm: string };

const CHAVE = "demo-pedidos-v1";

export function lerPedidosDemo(): PedidoDemo[] {
  try { return JSON.parse(sessionStorage.getItem(CHAVE) ?? "[]") as PedidoDemo[]; } catch { return []; }
}

export function salvarPedidoDemo(p: PedidoDemo) {
  try {
    const lista = lerPedidosDemo().filter((x) => x.codigo !== p.codigo);
    sessionStorage.setItem(CHAVE, JSON.stringify([p, ...lista].slice(0, 20)));
  } catch { /* storage cheio ou bloqueado */ }
}
