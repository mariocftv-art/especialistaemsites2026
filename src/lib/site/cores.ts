export type Trio = { c1: string; c2: string; c3: string };

export function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h || "000000", 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function rgbToHex(r: number, g: number, b: number) {
  return "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
}
export function luminancia(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** Text color on top of a given background: black or white by luminance. */
export function textoSobre(hex: string) {
  return luminancia(hex) > 0.42 ? "#111111" : "#ffffff";
}
export function misturar(hex: string, alvo: string, t: number) {
  const a = hexToRgb(hex), b = hexToRgb(alvo);
  return rgbToHex(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
}

export function cssVars(t: Trio): Record<string, string> {
  return { "--c1": t.c1, "--c2": t.c2, "--c3": t.c3, "--on-c1": textoSobre(t.c1), "--on-c3": textoSobre(t.c3) };
}
export function aplicarCores(el: HTMLElement, t: Trio) {
  for (const [k, v] of Object.entries(cssVars(t))) el.style.setProperty(k, v);
}

export const PALETAS: { nome: string; trio: Trio | null }[] = [
  { nome: "Original", trio: null },
  { nome: "Dourado nobre", trio: { c1: "#B8860B", c3: "#F5C542", c2: "#1E1608" } },
  { nome: "Vermelho e ouro", trio: { c1: "#C0261E", c3: "#F0B429", c2: "#2B1110" } },
  { nome: "Azul royal", trio: { c1: "#1F4FE0", c3: "#FFC21A", c2: "#0B1633" } },
  { nome: "Esmeralda", trio: { c1: "#0E9F6E", c3: "#F2C94C", c2: "#08261C" } },
  { nome: "Roxo vibrante", trio: { c1: "#8E24C9", c3: "#B7F13A", c2: "#230A33" } },
  { nome: "Laranja solar", trio: { c1: "#FF6A13", c3: "#FFD23F", c2: "#2A1406" } },
  { nome: "Rosa pink", trio: { c1: "#E0197D", c3: "#FFB547", c2: "#33081D" } },
  { nome: "Turquesa", trio: { c1: "#00A3A3", c3: "#FFB000", c2: "#0B2E33" } },
  { nome: "Ouro clássico", trio: { c1: "#A67C00", c3: "#FFE08A", c2: "#1A1405" } },
  { nome: "Preto e dourado", trio: { c1: "#1C1C1C", c3: "#D4AF37", c2: "#0A0A0A" } },
  { nome: "Vinho escuro", trio: { c1: "#6D1A36", c3: "#E8B4A0", c2: "#1F070F" } },
  { nome: "Verde floresta", trio: { c1: "#2D6A4F", c3: "#D8F3DC", c2: "#0B1F16" } },
  { nome: "Azul marinho", trio: { c1: "#1B3A6B", c3: "#F4D35E", c2: "#08142A" } },
  { nome: "Cinza grafite", trio: { c1: "#3E4349", c3: "#F2A541", c2: "#16181B" } },
  { nome: "Terracota", trio: { c1: "#C0583A", c3: "#F3D9B1", c2: "#2A120A" } },
  { nome: "Areia e marrom", trio: { c1: "#8B5E3C", c3: "#E9D3B0", c2: "#24170D" } },
  { nome: "Lilás suave", trio: { c1: "#9B7EDE", c3: "#FFD6E8", c2: "#1E1530" } },
  { nome: "Verde menta", trio: { c1: "#2BB39A", c3: "#FFE3A3", c2: "#0A2621" } },
  { nome: "Coral", trio: { c1: "#F2545B", c3: "#FFD166", c2: "#2B0F11" } },
  { nome: "Mostarda", trio: { c1: "#C99A06", c3: "#3D5A80", c2: "#1E1802" } },
  { nome: "Bordô e rosé", trio: { c1: "#800020", c3: "#F4B6C2", c2: "#200008" } },
  { nome: "Platina", trio: { c1: "#6C7A89", c3: "#E5E4E2", c2: "#15191E" } },
  { nome: "Safira", trio: { c1: "#0F52BA", c3: "#9AD1FF", c2: "#06152E" } },
  { nome: "Pêssego", trio: { c1: "#F28C6B", c3: "#FFE5B4", c2: "#2E1610" } },
  { nome: "Oliva", trio: { c1: "#6B7A2A", c3: "#E9E3B4", c2: "#1A1E09" } },
  { nome: "Cereja", trio: { c1: "#D2042D", c3: "#FFC1CC", c2: "#2A0109" } },
  { nome: "Noite estrelada", trio: { c1: "#3D348B", c3: "#F7B801", c2: "#0D0B26" } },
  { nome: "Café e creme", trio: { c1: "#6F4E37", c3: "#F5E6CC", c2: "#1E140E" } },
];

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

/** Extracts brand colors from an image by grouping saturated pixels by hue. */
export async function extrairCoresDeImagem(src: string | File): Promise<Trio> {
  const url = typeof src === "string" ? src : URL.createObjectURL(src);
  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise<void>((ok, err) => { img.onload = () => ok(); img.onerror = err; img.src = url; });
  const size = 96;
  const canvas = document.createElement("canvas");
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);
  const buckets = new Map<number, { n: number; r: number; g: number; b: number }>();
  let dark = { n: 0, r: 0, g: 0, b: 0 };
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    if (a < 128) continue;
    const [h, s, l] = rgbToHsl(r, g, b);
    if (l < 0.22 && l > 0.03) { dark.n++; dark.r += r; dark.g += g; dark.b += b; }
    if (s < 0.35 || l < 0.18 || l > 0.88) continue;
    const key = Math.round(h / 15) % 24;
    const bk = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    bk.n++; bk.r += r; bk.g += g; bk.b += b;
    buckets.set(key, bk);
  }
  if (typeof src !== "string") URL.revokeObjectURL(url);
  const ordered = [...buckets.entries()].sort((a, b) => b[1].n - a[1].n);
  if (!ordered.length) return { c1: "#C0261E", c3: "#F0B429", c2: "#2B1110" };
  const avg = (b: { n: number; r: number; g: number; b: number }) => rgbToHex(b.r / b.n, b.g / b.n, b.b / b.n);
  const [k1, b1] = ordered[0];
  const c1 = avg(b1);
  const second = ordered.find(([k]) => {
    const diff = Math.abs(k - k1) * 15;
    return Math.min(diff, 360 - diff) >= 45;
  });
  const c3 = second ? avg(second[1]) : misturar(c1, "#ffffff", 0.45);
  const c2 = dark.n > 40 ? rgbToHex(dark.r / dark.n, dark.g / dark.n, dark.b / dark.n) : misturar(c1, "#000000", 0.8);
  return { c1, c2, c3 };
}

/** Optional per-site color overrides (sites.cores_extra). Empty = today's look. */
export type CoresExtra = Partial<Record<"fundo_claro" | "fundo_escuro" | "botao" | "texto" | "texto_botao" | "cabecalho" | "rodape" | "neon" | "chamada" | "grafite" | "titulos" | "cartoes" | "capa", string>>;

export const FUNDOS_CLAROS: [string, string][] = [["Branco", "#FFFFFF"], ["Branco gelo", "#F7F8FA"], ["Bege claro", "#F5EFE6"], ["Cinza claro", "#EEEEEE"], ["Rosa claro", "#FDEEF2"], ["Azul claro", "#EAF3FC"], ["Verde claro", "#EAF6EE"], ["Amarelo claro", "#FFF8DC"], ["Creme", "#FFFDD0"], ["Areia clara", "#F2E8D5"]];
export const FUNDOS_ESCUROS: [string, string][] = [["Preto neutro", "#0A0A0A"], ["Cinza escuro", "#1F1F1F"], ["Grafite", "#2B2D31"], ["Azul escuro", "#0D1B2A"], ["Azul marinho", "#0A1931"], ["Vinho escuro", "#2A0A12"], ["Verde escuro", "#0B2015"], ["Marrom escuro", "#24170D"], ["Roxo escuro", "#1B0E2E"], ["Preto azulado", "#0B0F1A"]];

const HEX = /^#[0-9a-fA-F]{6}$/;
/** CSS classes + variables for the overrides; text on each background is picked automatically for contrast. */
export function estiloExtra(x: CoresExtra | null | undefined): { classes: string; vars: Record<string, string> } {
  const c: string[] = []; const v: Record<string, string> = {};
  const usa = (k: keyof CoresExtra, cls: string, varName: string, comTexto: boolean) => {
    const cor = x?.[k];
    if (!cor || !HEX.test(cor)) return;
    c.push(cls); v[varName] = cor;
    if (comTexto) v[`${varName}-t`] = textoSobre(cor);
  };
  usa("fundo_claro", "x-fc", "--x-fc", true);
  usa("fundo_escuro", "x-fe", "--x-fe", true);
  usa("botao", "x-btn", "--x-btn", true);
  usa("texto", "x-txt", "--x-txt", false);
  usa("texto_botao", "x-bt", "--x-bt", false);
  usa("cabecalho", "x-cab", "--x-cab", true);
  usa("rodape", "x-rod", "--x-rod", true);
  usa("neon", "x-neon", "--x-neon", true);
  usa("chamada", "x-cha", "--x-cha", true);
  usa("grafite", "x-gra", "--x-gra", false);
  usa("titulos", "x-tit", "--x-tit", false);
  usa("cartoes", "x-car", "--x-car", true);
  usa("capa", "x-capa", "--x-capa", true);
  return { classes: c.map((k) => ` ${k}`).join(""), vars: v };
}

/** Linha fluorescente: destaques fortes para botões, preços e chamadas. */
export const NEONS: [string, string][] = [["Verde neon", "#39FF14"], ["Lima ácido", "#C6FF00"], ["Amarelo elétrico", "#FFE600"], ["Laranja neon", "#FF6B00"], ["Rosa choque", "#FF2E88"], ["Magenta elétrico", "#FF00E5"], ["Violeta neon", "#9D4DFF"], ["Azul elétrico", "#00B3FF"], ["Ciano neon", "#00F0FF"], ["Turquesa neon", "#00FFC2"]];

function matiz(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return 0;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

/** Neons em ordem de harmonia com a cor de destaque do cliente: o primeiro realça sem brigar com a marca. */
export function neonsPara(destaque: string): [string, string][] {
  if (!HEX.test(destaque)) return NEONS;
  const h = matiz(destaque);
  const dist = (x: string) => { const d = Math.abs(matiz(x) - h); return Math.min(d, 360 - d); };
  return [...NEONS].sort((a, b) => dist(a[1]) - dist(b[1]));
}

/** Paletas modernas e profissionais (principal, fundo escuro, destaque). Só trocam a marca se o dono clicar. */
export const PALETAS_MODERNAS: { nome: string; c1: string; c2: string; c3: string }[] = [
  { nome: "Grafite e ciano", c1: "#1E293B", c2: "#0B1220", c3: "#22D3EE" },
  { nome: "Azul profundo", c1: "#1D4ED8", c2: "#0A1128", c3: "#38BDF8" },
  { nome: "Titânio e lima", c1: "#334155", c2: "#0F172A", c3: "#A3E635" },
  { nome: "Petróleo e menta", c1: "#0F766E", c2: "#06201E", c3: "#5EEAD4" },
  { nome: "Ônix e âmbar", c1: "#27272A", c2: "#0C0C0E", c3: "#F59E0B" },
  { nome: "Vinho moderno", c1: "#9F1239", c2: "#1A0710", c3: "#FB7185" },
  { nome: "Violeta tech", c1: "#6D28D9", c2: "#120A24", c3: "#C084FC" },
  { nome: "Carbono e laranja", c1: "#1C1917", c2: "#0C0A09", c3: "#F97316" },
];
