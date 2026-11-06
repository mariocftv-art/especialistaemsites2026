import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Printer } from "lucide-react";
import { dataDemo, lerPedidosDemo, type PedidoDemo } from "@/lib/demoPedidos";
import { imprimirPedido } from "@/lib/imprimir";
import { brl } from "@/lib/site/tipos";

export const Route = createFileRoute("/demonstracao_/pedidos")({
  head: () => ({
    meta: [
      { title: "Pedidos — Demonstração | Link MR Store" },
      { name: "description", content: "Veja como o pedido de teste chega no painel do dono e como ele imprime o papel com QR Code e código de barras." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Pedidos — Demonstração | Link MR Store" },
      { property: "og:description", content: "Como o dono do site recebe e imprime o pedido de teste." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PedidosDemo,
});

function PedidosDemo() {
  const [lista, setLista] = useState<PedidoDemo[] | null>(null);
  useEffect(() => { setLista(lerPedidosDemo()); }, []);

  return (
    <main className="min-h-screen bg-demo-bg text-demo-ink">
      <div className="demo-btn-ouro px-3 py-1 text-center text-xs font-black text-demo-on">DEMONSTRAÇÃO — TESTE · não é pedido real, só aparece nesta aba</div>
      <div className="mx-auto max-w-3xl px-4 py-6">
        <Link to="/demonstracao" className="inline-flex items-center gap-1 rounded-full border border-demo-gold px-3 py-1 text-sm font-bold text-demo-gold"><ArrowLeft size={14} />Voltar para Demonstração</Link>
        <h1 className="mt-4 font-display text-3xl font-black">Pedidos — Demonstração</h1>
        <p className="mt-1 text-sm text-demo-soft">É assim que o pedido chega no painel do dono do site. O dono imprime o papel aqui, no balcão.</p>

        {lista === null ? null : lista.length === 0 ? (
          <p className="mt-8 rounded-xl border border-demo-gold/30 p-6 text-center text-demo-soft">Nenhum pedido de teste nesta sessão. Faça uma compra de teste num site da Demonstração.</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {lista.map((p) => (
              <li key={p.codigo} className="rounded-2xl border border-demo-gold/30 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-black">#{p.codigo}</p>
                  <p className="text-xs text-demo-soft">{dataDemo(p.criadoEm)} · {p.site}</p>
                </div>
                <p className="mt-1 text-sm">Cliente: <strong>{p.cliente || "—"}</strong>{p.telefone ? ` · ${p.telefone}` : ""}</p>
                <table className="mt-3 w-full text-sm">
                  <thead><tr className="text-left text-xs text-demo-soft"><th className="py-1">Item</th><th className="py-1 text-right">Qtd</th><th className="py-1 text-right">Unit.</th><th className="py-1 text-right">Subtotal</th></tr></thead>
                  <tbody>
                    {p.itens.map((it, i) => (
                      <tr key={i} className="border-t border-demo-gold/15 align-top">
                        <td className="py-1 pr-2">{it.nome}</td>
                        <td className="py-1 text-right">{it.qtdTxt ?? it.qtd}</td>
                        <td className="py-1 text-right">{it.preco ? brl(it.preco) : "—"}</td>
                        <td className="py-1 text-right">{it.preco ? brl(it.subtotal ?? it.preco * it.qtd) : "Sob consulta"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {p.extra.length > 0 && <ul className="mt-2 space-y-0.5 text-sm text-demo-soft">{p.extra.map((x) => <li key={x}>{x}</li>)}</ul>}
                <p className="mt-2 flex justify-between border-t border-demo-gold/30 pt-2 text-lg font-black"><span>Total</span><span>{p.total}</span></p>
                <div className="mt-3">
                  <p className="mb-1 flex items-center gap-1 text-sm font-bold"><Printer size={14} />Imprimir</p>
                  <div className="grid grid-cols-3 gap-2">
                    {([58, 80, "a4"] as const).map((mm) => (
                      <button key={mm} type="button" className="demo-btn-ouro rounded-lg py-2 text-sm font-bold text-demo-on" onClick={() => imprimirPedido(`DEMONSTRAÇÃO — ${p.site}`, p, mm)}>{mm === "a4" ? "A4" : `${mm}mm`}</button>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
