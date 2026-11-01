import { pacote } from "@/lib/site/profissao";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { SiteBundle } from "@/lib/site/tipos";
import { calcular, disponivelHoje, type Carrinho } from "@/lib/site/pedido";
import type { Trio } from "@/lib/site/cores";
import { alvoPedido, type Horarios } from "@/lib/site/horario";
import { maxQtd } from "@/lib/site/venda";
import { servicosAPartir } from "@/lib/site/servico";

interface Ctx {
  bundle: SiteBundle;
  carrinho: Carrinho;
  setQtd: (id: string, qtd: number) => void;
  limpar: () => void;
  calc: ReturnType<typeof calcular>;
  trio: Trio;
  setTrio: (t: Trio | null) => void;
  trioOriginal: Trio;
  checkoutAberto: boolean;
  abrirCheckout: (v: boolean) => void;
  preview: boolean;
  /** Sales demo: browse only, ordering disabled. */
  demo: boolean;
  alvo: ReturnType<typeof alvoPedido>;
  rotuloPedido: string;
  /** Closes checkout, scrolls to the catalog and shows the "choose a product" hint. */
  verProdutos: () => void;
  avisoProdutos: boolean;
}

const SiteCtx = createContext<Ctx | null>(null);

export function useSite() {
  const c = useContext(SiteCtx);
  if (!c) throw new Error("useSite fora do SiteProvider");
  return c;
}

export function SiteProvider({ bundle: bundleBruto, children, preview = false, trioOverride, demo = false }: { bundle: SiteBundle; children: ReactNode; preview?: boolean; trioOverride?: Trio; demo?: boolean }) {
  const bundle = useMemo(() => ({ ...bundleBruto, produtos: servicosAPartir(bundleBruto.site.tipo, bundleBruto.produtos) }), [bundleBruto]);
  const { site, produtos } = bundle;
  const key = `${site.slug}:pedido-v1`;
  const [carrinho, setCarrinho] = useState<Carrinho>({});
  const [checkoutAberto, abrirCheckout] = useState(false);
  const trioOriginal = useMemo<Trio>(
    () => ({ c1: site.cor_principal ?? "#C0261E", c2: site.cor_fundo_escuro ?? "#2B1110", c3: site.cor_destaque ?? "#F0B429" }),
    [site.cor_principal, site.cor_fundo_escuro, site.cor_destaque],
  );
  const [alvo, setAlvo] = useState(() => ({ dia: new Date().getDay(), encomenda: false, rotulo: "", dataTxt: "" }));
  useEffect(() => {
    const f = () => setAlvo(alvoPedido((site.horarios ?? {}) as Horarios, site.aceitar_encomendas !== false));
    f(); const i = setInterval(f, 60_000); return () => clearInterval(i);
  }, [site.horarios, site.aceitar_encomendas]);
  const [trioVisitante, setTrio] = useState<Trio | null>(null);

  // Load cart; drop removed/disabled/not-today items.
  useEffect(() => {
    if (preview || demo) return;
    try {
      const raw = JSON.parse(localStorage.getItem(key) || "{}") as Carrinho;
      const validos: Carrinho = {};
      for (const p of produtos) {
        const q = raw[p.id];
        if (q && q > 0 && p.ativo && disponivelHoje(site, p, alvo.dia)) validos[p.id] = Math.min(maxQtd(p), Math.floor(q));
      }
      setCarrinho(validos);
    } catch { /* ignore */ }
  }, [key, produtos, site, preview, demo, alvo.dia]);

  const persist = useCallback((c: Carrinho) => {
    if (!preview) try { localStorage.setItem(key, JSON.stringify(c)); } catch { /* ignore */ }
  }, [key, preview]);

  const limites = useMemo(() => new Map(produtos.map((p) => [p.id, maxQtd(p)])), [produtos]);
  const setQtd = useCallback((id: string, qtd: number) => {
    setCarrinho((prev) => {
      const n = { ...prev };
      const v = Math.max(0, Math.min(limites.get(id) ?? 99, Math.floor(Number.isFinite(qtd) ? qtd : 0)));
      if (v > (prev[id] ?? 0)) try { navigator.vibrate?.(12); } catch { /* ignore */ }
      if (v === 0) delete n[id]; else n[id] = v;
      persist(n);
      return n;
    });
  }, [persist, limites]);

  const limpar = useCallback(() => { setCarrinho({}); persist({}); }, [persist]);
  const calc = useMemo(() => calcular(carrinho, produtos), [carrinho, produtos]);

  const [avisoProdutos, setAviso] = useState(false);
  const verProdutos = useCallback(() => {
    abrirCheckout(false);
    setAviso(true);
    setTimeout(() => {
      document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth", block: "start" });
      (document.getElementById("tab-0") as HTMLElement | null)?.focus({ preventScroll: true });
    }, 50);
  }, []);
  // Empty cart never opens a bare checkout: it goes to the products instead.
  // Scheduling sites always open the form: it lists the services (or asks which one) first.
  const agenda = bundle.site.tipo === "agendamento";
  const abrir = useCallback((v: boolean) => { if (v && calc.itens === 0 && !agenda) verProdutos(); else abrirCheckout(v); }, [calc.itens, verProdutos, agenda]);

  const value: Ctx = {
    bundle, carrinho, setQtd: demo ? () => {} : setQtd, limpar, calc,
    trio: trioOverride ?? trioVisitante ?? trioOriginal, setTrio, trioOriginal,
    checkoutAberto: demo ? false : checkoutAberto, abrirCheckout: demo ? () => {} : abrir, verProdutos: demo ? () => {} : verProdutos, avisoProdutos, preview, demo, alvo,
    rotuloPedido: bundle.textos?.botao_pedido?.trim() ? bundle.textos.botao_pedido.trim() : site.tipo === "agendamento" && site.status === "fechado" ? "Agendar" : alvo.encomenda && !(site.tipo === "agendamento") ? pacote(site).botaoFechado : pacote(site).botao,
  };
  return <SiteCtx.Provider value={value}>{children}</SiteCtx.Provider>;
}
