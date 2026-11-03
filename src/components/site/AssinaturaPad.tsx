import { useEffect, useRef, useState } from "react";

/** Campo de assinatura com dedo ou mouse. Devolve PNG (data URL) ou null quando vazio. */
export function AssinaturaPad({ onChange }: { onChange: (png: string | null) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const desenhando = useRef(false);
  const [vazio, setVazio] = useState(true);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
    const ctx = c.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#111";
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  const inicio = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    desenhando.current = true;
    const ctx = e.currentTarget.getContext("2d")!;
    const [x, y] = pos(e);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 0.1, y + 0.1); ctx.stroke();
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!desenhando.current) return;
    const ctx = e.currentTarget.getContext("2d")!;
    const [x, y] = pos(e);
    ctx.lineTo(x, y); ctx.stroke();
  };
  const fim = () => {
    if (!desenhando.current) return;
    desenhando.current = false;
    setVazio(false);
    onChange(exportar());
  };
  /** Exporta com fundo branco para não borrar no PDF. */
  const exportar = () => {
    const c = ref.current!;
    const o = document.createElement("canvas");
    o.width = c.width; o.height = c.height;
    const ctx = o.getContext("2d")!;
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, o.width, o.height); ctx.drawImage(c, 0, 0);
    return o.toDataURL("image/png");
  };
  const limpar = () => {
    const c = ref.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setVazio(true); onChange(null);
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl border-2 border-dashed border-s-line bg-white">
        <canvas ref={ref} aria-label="Campo de assinatura" className="block h-40 w-full touch-none" onPointerDown={inicio} onPointerMove={move} onPointerUp={fim} onPointerLeave={fim} />
        {vazio && <p className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-neutral-500">Assine aqui com o dedo ou o mouse</p>}
      </div>
      <button type="button" className="sbtn sbtn-outline sbtn-sm mt-2" onClick={limpar}>Limpar assinatura</button>
    </div>
  );
}
