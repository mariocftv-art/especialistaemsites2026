import { useSite } from "./SiteContext";

export type ArteGrafite = { letreiro?: string; sub?: string; frases?: string[] };

export function lerGrafite(v: unknown): ArteGrafite | null {
  if (!v || typeof v !== "object") return null;
  const o = v as ArteGrafite;
  if (!o.letreiro?.trim()) return null;
  return { letreiro: o.letreiro.trim(), sub: o.sub?.trim() || "", frases: (o.frases ?? []).map((f) => f.trim()).filter(Boolean) };
}

export function useGrafite() {
  const { bundle } = useSite();
  return lerGrafite((bundle.site as { arte_grafite?: unknown }).arte_grafite);
}

/** Frase n of the graffiti art, or null. */
export function useFrase(n: number) {
  const g = useGrafite();
  const f = g?.frases ?? [];
  return f.length ? f[n % f.length] : null;
}

function Pistola() {
  return (
    <svg viewBox="0 0 120 90" className="grafite-pistola" aria-hidden="true" fill="currentColor">
      <rect x="44" y="4" width="22" height="26" rx="4" />
      <path d="M20 32h70a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H62l-8 30H38l6-30H20a8 8 0 0 1-8-8v-4a8 8 0 0 1 8-8z" />
      <rect x="96" y="38" width="16" height="6" rx="2" />
      <circle cx="117" cy="41" r="2" /><circle cx="114" cy="34" r="1.4" /><circle cx="114" cy="48" r="1.4" />
    </svg>
  );
}

/** Graffiti band in the style of the shop's wall art. modo "nome" shows the lettering; "frase" shows an impact phrase. */
export function FaixaGrafite({ modo, frase = 0 }: { modo: "nome" | "frase"; frase?: number }) {
  const g = useGrafite();
  const f = useFrase(frase);
  if (!g) return null;
  if (modo === "frase" && !f) return null;
  return (
    <div className="grafite" role="presentation">
      <span className="grafite-spray" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
        {modo === "nome" ? (
          <div>
            <p className="grafite-nome">{g.letreiro}</p>
            {g.sub && <p className="grafite-sub mt-2">{g.sub}</p>}
          </div>
        ) : (
          <p className="grafite-frase max-w-3xl">{f}</p>
        )}
        <Pistola />
      </div>
    </div>
  );
}

export function FraseImpacto({ n }: { n: number }) {
  const f = useFrase(n);
  return f ? <p className="frase-impacto">{f}</p> : null;
}
