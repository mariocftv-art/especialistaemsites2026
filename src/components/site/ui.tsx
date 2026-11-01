import type { ReactNode } from "react";
import { Minus, Plus, Star } from "lucide-react";
import { getModelo } from "@/lib/site/modelos";
import { useSite } from "./SiteContext";

export function Titulo3D({ texto, nivel = "h2", hero = false, className = "" }: { texto: string; nivel?: "h1" | "h2" | "h3"; hero?: boolean; className?: string }) {
  const { bundle } = useSite();
  const m = getModelo(bundle.site.modelo_visual);
  const fill = m.estilo3d === "gold" ? "fill-gold" : m.estilo3d === "c3" ? "fill-c3" : m.estilo3d === "neon" ? "fill-neon" : "fill-c1";
  const Tag = nivel;
  texto = texto.replace(/\*\*/g, "");
  return (
    <Tag className={`font-title ${className}`}>
      <span className={`t3d ${hero ? "t3d-hero" : "t3d-title"} ${fill}`} data-t={texto} aria-hidden="false">
        <span>{texto}</span>
      </span>
    </Tag>
  );
}

export function Secao({ id, titulo, sub, children, className = "" }: { id: string; titulo: string; sub?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className={`scroll-mt-28 px-4 py-12 md:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div id={`${id}-t`} className="mb-6 max-w-2xl md:mb-10">
          <Titulo3D texto={titulo} className="text-3xl sm:text-4xl md:text-5xl" />
          {sub && <p className="mt-4 text-lg text-s-soft">{sub}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Estrelas({ n = 5, size = 16 }: { n?: number; size?: number }) {
  return (
    <span role="img" className="inline-flex text-c3" aria-label={`${n} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} width={size} height={size} fill={i < Math.round(n) ? "currentColor" : "none"} />
      ))}
    </span>
  );
}

export function Quantidade({ valor, onChange, nome, disabled, passo = 1, max = 99, sufixo }: { valor: number; onChange: (v: number) => void; nome: string; disabled?: boolean; passo?: number; max?: number; sufixo?: string }) {
  return (
    <div data-pedido className="inline-flex items-center gap-1 rounded-xl border border-s-line bg-s-bg p-1">
      <button type="button" className="grid h-11 w-11 place-items-center rounded-lg hover:bg-s-surface disabled:opacity-40" aria-label={`Diminuir ${nome}`} disabled={disabled || valor <= 0} onClick={(e) => { e.stopPropagation(); onChange(Math.max(0, valor - passo)); }}>
        <Minus size={16} />
      </button>
      <input
        inputMode="numeric" pattern="[0-9]*" aria-label={`Quantidade de ${nome}`} disabled={disabled}
        className={`${max > 99 ? "w-14" : "w-9"} bg-transparent text-center font-bold outline-none`}
        value={valor}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => onChange(parseInt(e.target.value.replace(/\D/g, "") || "0", 10))}
      />
      {sufixo && <span className="pr-1 text-xs font-semibold text-s-soft">{sufixo}</span>}
      <span className="sr-only" aria-live="polite">{valor} {sufixo ?? ""} {nome}</span>
      <button type="button" className="grid h-11 w-11 place-items-center rounded-lg bg-c1 text-on-c1 disabled:opacity-40" aria-label={`Aumentar ${nome}`} disabled={disabled || valor >= max} onClick={(e) => { e.stopPropagation(); onChange(Math.min(max, valor + passo)); }}>
        <Plus size={16} />
      </button>
    </div>
  );
}

export function WhatsIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.13c-.24.68-1.41 1.3-1.95 1.35-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.74 1.22 1.58 1.97 1.09.97 2 1.27 2.29 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.37Z" />
    </svg>
  );
}
