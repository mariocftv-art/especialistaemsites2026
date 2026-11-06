import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Mostra o site dentro de um iframe com a largura real do aparelho (390 ou 1280),
 * para o site usar o layout certo, e reduz com escala para caber no espaço da prévia.
 * O admin ao lado nunca é empurrado nem espremido. */
export function PreviaFrame({ largura, children, altura = "100%" }: { largura: number; children: ReactNode; altura?: string }) {
  const caixa = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [corpo, setCorpo] = useState<HTMLElement | null>(null);
  const [escala, setEscala] = useState(1);
  const [alt, setAlt] = useState(0);

  useLayoutEffect(() => {
    const el = caixa.current; if (!el) return;
    const medir = () => { setEscala(Math.min(1, el.clientWidth / largura)); setAlt(el.clientHeight); };
    medir();
    const ro = new ResizeObserver(medir); ro.observe(el);
    return () => ro.disconnect();
  }, [largura]);

  useEffect(() => {
    const f = frame.current; if (!f) return;
    const montar = () => {
      const doc = f.contentDocument; if (!doc) return;
      doc.head.innerHTML = "";
      document.querySelectorAll('link[rel="stylesheet"], style').forEach((n) => doc.head.appendChild(n.cloneNode(true)));
      const meta = doc.createElement("meta"); meta.name = "viewport"; meta.content = "width=device-width, initial-scale=1"; doc.head.appendChild(meta);
      doc.documentElement.className = document.documentElement.className;
      doc.body.style.margin = "0";
      const st = doc.createElement("style"); st.textContent = "html{scrollbar-width:none}html::-webkit-scrollbar{display:none}"; doc.head.appendChild(st);
      setCorpo(doc.body);
    };
    if (f.contentDocument?.readyState === "complete") montar();
    f.addEventListener("load", montar);
    return () => f.removeEventListener("load", montar);
  }, []);

  // Ao vivo: novas letras (fontes) e estilos que o site cria entram também na prévia.
  useEffect(() => {
    const doc = corpo?.ownerDocument; if (!doc) return;
    const copiar = (n: Node) => {
      if (!(n instanceof HTMLLinkElement && n.rel === "stylesheet") && !(n instanceof HTMLStyleElement)) return;
      if (n instanceof HTMLLinkElement && doc.head.querySelector(`link[href="${CSS.escape(n.href)}"]`)) return;
      doc.head.appendChild(n.cloneNode(true));
    };
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(copiar)));
    mo.observe(document.head, { childList: true });
    const mc = new MutationObserver(() => { doc.documentElement.className = document.documentElement.className; });
    mc.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { mo.disconnect(); mc.disconnect(); };
  }, [corpo]);

  // A prévia nunca volta para o topo: se o site encolher por um instante (troca de modelo/letra),
  // a posição de quem estava olhando volta assim que o conteúdo reaparece.
  useEffect(() => {
    const win = frame.current?.contentWindow; const doc = corpo?.ownerDocument;
    if (!win || !doc || !corpo) return;
    // Remembers where the visitor was; if the page shrinks for a moment, goes back there when it grows again.
    let alvo = win.scrollY; let ate = 0; let raf = 0;
    const cabe = () => doc.documentElement.scrollHeight - win.innerHeight;
    const vigiar = () => {
      if (cabe() < alvo - 2) ate = performance.now() + 2000;
      else if (performance.now() < ate && Math.abs(win.scrollY - alvo) > 2) win.scrollTo(0, alvo);
      else if (performance.now() >= ate) alvo = win.scrollY;
      (win as unknown as { __a: unknown }).__a = [alvo, ate];
      raf = win.requestAnimationFrame(vigiar);
    };
    raf = win.requestAnimationFrame(vigiar);
    const soltar = () => { ate = 0; };
    win.addEventListener("wheel", soltar, { passive: true });
    win.addEventListener("touchstart", soltar, { passive: true });
    return () => { win.cancelAnimationFrame(raf); win.removeEventListener("wheel", soltar); win.removeEventListener("touchstart", soltar); };
  }, [corpo]);

  return (
    <div ref={caixa} className="relative h-full w-full overflow-hidden" style={{ height: altura }}>
      <iframe ref={frame} title="Visualização do site" srcDoc="<!doctype html><html><head></head><body></body></html>"
        className="absolute left-1/2 top-0 origin-top border-0 bg-background"
        style={{ width: largura, height: escala ? alt / escala : alt, transform: `translateX(-50%) scale(${escala})` }} />
      {corpo && createPortal(children, corpo)}
    </div>
  );
}
