// Visitor branding for the sales demo. Lives only in this tab's sessionStorage:
// never saved to the database, never seen on real sites or by anyone else.
import { useEffect, useState } from "react";
import type { Trio } from "@/lib/site/cores";

export type MarcaDemo = { logo?: string; nome?: string; usarCores?: boolean; cores?: string[]; perguntado?: boolean; ativa?: boolean };
const CHAVE = "demo-marca-v1";
const EVENTO = "demo-marca";

export function lerMarca(): MarcaDemo {
  try { return JSON.parse(sessionStorage.getItem(CHAVE) || "{}") as MarcaDemo; } catch { return {}; }
}
export function salvarMarca(m: MarcaDemo) {
  try { sessionStorage.setItem(CHAVE, JSON.stringify(m)); } catch { /* image too big for storage */ }
  window.dispatchEvent(new Event(EVENTO));
}

export function useMarcaDemo(): [MarcaDemo, (m: MarcaDemo) => void] {
  const [m, setM] = useState<MarcaDemo>({});
  useEffect(() => {
    const f = () => setM(lerMarca());
    f();
    window.addEventListener(EVENTO, f); window.addEventListener("storage", f);
    return () => { window.removeEventListener(EVENTO, f); window.removeEventListener("storage", f); };
  }, []);
  return [m, salvarMarca];
}

const hex = (r: number, g: number, b: number) => `#${[r, g, b].map((x) => Math.round(x).toString(16).padStart(2, "0")).join("")}`;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function hsl(h: string) {
  const [r, g, b] = rgb(h).map((x) => x / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  const s = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1));
  return { s, l };
}
const mistura = (a: string, b: string, t: number) => { const x = rgb(a), y = rgb(b); return hex(x[0] * (1 - t) + y[0] * t, x[1] * (1 - t) + y[1] * t, x[2] * (1 - t) + y[2] * t); };

/** Main colours (most used first) → site trio. One-colour logos get a dark neutral partner. */
export function trioDaLogo(cores: string[]): Trio | null {
  if (!cores.length) return null;
  const c1 = cores[0];
  const c3 = cores[1] ?? mistura(c1, "#ffffff", 0.35);
  const c2 = mistura(cores[2] && hsl(cores[2]).l < 0.3 ? cores[2] : c1, "#0d0d0d", 0.82);
  return { c1, c2, c3 };
}

/** Reads the logo pixels and returns up to 3 main colours, skipping transparent, white, black and grey shadow. */
export async function extrairCores(src: string): Promise<string[]> {
  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise<void>((ok, erro) => { img.onload = () => ok(); img.onerror = () => erro(new Error("imagem")); img.src = src; });
  const w = 64, h = Math.max(1, Math.round((64 * img.naturalHeight) / Math.max(1, img.naturalWidth)));
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d")!; ctx.drawImage(img, 0, 0, w, h);
  const px = ctx.getImageData(0, 0, w, h).data; // throws on cross-origin images without CORS
  const baldes = new Map<string, { n: number; r: number; g: number; b: number }>();
  const neutros = new Map<string, { n: number; r: number; g: number; b: number }>();
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] < 128) continue;
    const r = px[i], g = px[i + 1], b = px[i + 2];
    const c = hex(r, g, b); const { s, l } = hsl(c);
    if (l > 0.93 || l < 0.07) continue;
    const alvo = s < 0.18 ? neutros : baldes;
    const k = `${r >> 5}-${g >> 5}-${b >> 5}`;
    const v = alvo.get(k) ?? { n: 0, r: 0, g: 0, b: 0 };
    v.n++; v.r += r; v.g += g; v.b += b; alvo.set(k, v);
  }
  const lista = [...(baldes.size ? baldes : neutros).values()].sort((a, b) => b.n - a.n).map((v) => hex(v.r / v.n, v.g / v.n, v.b / v.n));
  const out: string[] = [];
  for (const c of lista) {
    const [r, g, b] = rgb(c);
    if (out.every((o) => { const [x, y, z] = rgb(o); return Math.abs(r - x) + Math.abs(g - y) + Math.abs(b - z) > 90; })) out.push(c);
    if (out.length === 3) break;
  }
  return out;
}

/** Shrinks an uploaded/pasted image to a data URL small enough for the session (no crop, no stretch). */
export async function paraDataUrl(arquivo: Blob): Promise<string> {
  const url = URL.createObjectURL(arquivo);
  try {
    const img = new Image();
    await new Promise<void>((ok, erro) => { img.onload = () => ok(); img.onerror = () => erro(new Error("imagem")); img.src = url; });
    const k = Math.min(1, 600 / Math.max(img.naturalWidth, img.naturalHeight));
    const cv = document.createElement("canvas");
    cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
    cv.getContext("2d")!.drawImage(img, 0, 0, cv.width, cv.height);
    return cv.toDataURL("image/png");
  } finally { URL.revokeObjectURL(url); }
}
