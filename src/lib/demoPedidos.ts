import type { PedidoImpressao } from "@/lib/imprimir";
import { codigoDemo } from "@/lib/site/demoCompra";

// Test orders live only in this browser tab (sessionStorage). Never sent to the database.
export type PedidoDemo = PedidoImpressao & { site: string; criadoEm: string };

const CHAVE = "demo-pedidos-v1";

/** Any stored date (ISO "2026-11-05T23:20:00Z" or already "05/11/2026, 23:20") → "05/11/2026, 23:20" in São Paulo time. */
export function dataDemo(v: string) {
  if (!v || !/^\d{4}-\d{2}-\d{2}T/.test(v)) return v;
  const d = new Date(v);
  if (isNaN(d.getTime())) return v;
  return d.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
}

/** Test order number that no other stored test order uses. */
export function codigoDemoUnico(existentes: string[], gerar: () => string = codigoDemo) {
  const usados = new Set(existentes);
  let c = gerar();
  for (let i = 0; usados.has(c) && i < 50; i++) c = gerar();
  return c;
}

export function lerPedidosDemo(): PedidoDemo[] {
  try { return JSON.parse(sessionStorage.getItem(CHAVE) ?? "[]") as PedidoDemo[]; } catch { return []; }
}

export function novoCodigoDemo() {
  return codigoDemoUnico(lerPedidosDemo().map((p) => p.codigo));
}

export function salvarPedidoDemo(p: PedidoDemo) {
  try {
    const lista = lerPedidosDemo();
    // Never overwrite another test order: a repeated number gets a fresh one.
    const pedido = lista.some((x) => x.codigo === p.codigo) ? { ...p, codigo: novoCodigoDemo() } : p;
    sessionStorage.setItem(CHAVE, JSON.stringify([pedido, ...lista].slice(0, 20)));
  } catch { /* storage cheio ou bloqueado */ }
}
