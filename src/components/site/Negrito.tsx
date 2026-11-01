import { Fragment, useEffect } from "react";

/** Mostra **texto** como negrito, sem asteriscos aparecendo. Mantém quebras de linha. */
export function Negrito({ texto }: { texto?: string | null }) {
  if (!texto) return null;
  const partes = texto.split(/\*\*(.+?)\*\*/gs);
  return (
    <>
      {partes.map((p, i) => {
        const limpo = p.replace(/\*\*/g, "");
        return i % 2 ? <strong key={i}>{limpo}</strong> : <Fragment key={i}>{limpo}</Fragment>;
      })}
    </>
  );
}

/** Texto puro sem ** (para atributos e letreiros). */
export const semAsteriscos = (t?: string | null) => (t ?? "").replace(/\*\*/g, "");

/**
 * Trava o fundo enquanto uma janela está aberta: o site não rola nem pula,
 * e ao fechar volta exatamente ao mesmo ponto. O botão voltar do celular fecha.
 */
let abertos = 0;
let ignorarPop = 0;

export function useTravarFundo(aberto: boolean, onClose: () => void) {
  useEffect(() => {
    if (!aberto) return;
    abertos++;
    const y = window.scrollY;
    const b = document.body.style;
    const antes = { position: b.position, top: b.top, left: b.left, right: b.right, width: b.width, overflow: b.overflow };
    Object.assign(b, { position: "fixed", top: `-${y}px`, left: "0", right: "0", width: "100%", overflow: "hidden" });
    if (!history.state?.modalSite) history.pushState({ ...(history.state ?? {}), modalSite: true }, "");
    let porVoltar = false;
    const onPop = () => {
      if (ignorarPop > 0) { ignorarPop--; return; }
      porVoltar = true; onClose();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      abertos--;
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
      Object.assign(b, antes);
      window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
      if (!porVoltar) setTimeout(() => {
        if (abertos === 0 && history.state?.modalSite) { ignorarPop++; history.back(); }
      }, 0);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto]);
}
