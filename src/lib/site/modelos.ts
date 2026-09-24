export type EstiloTopo = "lado" | "gigante3" | "fundo" | "centro" | "sobreposta";
export type Estilo3D = "gold" | "c1" | "c3" | "neon";

export interface Modelo {
  id: string;
  nome: string;
  titulo: string; // family name
  tituloPeso: number;
  texto: string;
  raio: number;
  topo: EstiloTopo;
  estilo3d: Estilo3D;
  c1: string;
  c3: string;
  c2: string;
  tema: "claro" | "escuro";
}

export const MODELOS: Modelo[] = [
  { id: "brasa", nome: "Brasa", titulo: "Fraunces", tituloPeso: 900, texto: "Figtree", raio: 18, topo: "lado", estilo3d: "gold", c1: "#C0261E", c3: "#F0B429", c2: "#2B1110", tema: "claro" },
  { id: "chapa", nome: "Chapa", titulo: "Anton", tituloPeso: 400, texto: "Barlow", raio: 10, topo: "gigante3", estilo3d: "c3", c1: "#FF4F1A", c3: "#FFC21A", c2: "#1A1410", tema: "escuro" },
  { id: "oficina", nome: "Oficina", titulo: "Barlow Condensed", tituloPeso: 800, texto: "Barlow", raio: 8, topo: "fundo", estilo3d: "c3", c1: "#1F5BFF", c3: "#FF8A00", c2: "#0C1830", tema: "escuro" },
  { id: "navalha", nome: "Navalha", titulo: "Cinzel", tituloPeso: 900, texto: "Manrope", raio: 6, topo: "centro", estilo3d: "gold", c1: "#C9A227", c3: "#EBC55B", c2: "#17120A", tema: "escuro" },
  { id: "aurora", nome: "Aurora", titulo: "DM Serif Display", tituloPeso: 400, texto: "DM Sans", raio: 22, topo: "lado", estilo3d: "c1", c1: "#D61F69", c3: "#E3AE62", c2: "#3A0C22", tema: "claro" },
  { id: "nonna", nome: "Nonna", titulo: "Bricolage Grotesque", tituloPeso: 800, texto: "Bricolage Grotesque", raio: 16, topo: "sobreposta", estilo3d: "c1", c1: "#D7322A", c3: "#F2B632", c2: "#1C3524", tema: "claro" },
  { id: "tropikal", nome: "Tropikal", titulo: "Unbounded", tituloPeso: 900, texto: "Outfit", raio: 24, topo: "centro", estilo3d: "c3", c1: "#8E24C9", c3: "#B7F13A", c2: "#230A33", tema: "escuro" },
  { id: "pulse", nome: "Pulse", titulo: "Archivo Black", tituloPeso: 400, texto: "Archivo", raio: 12, topo: "fundo", estilo3d: "neon", c1: "#00B8F5", c3: "#FFD400", c2: "#07101C", tema: "escuro" },
  { id: "patas", nome: "Patas", titulo: "Baloo 2", tituloPeso: 800, texto: "Nunito Sans", raio: 28, topo: "lado", estilo3d: "c1", c1: "#00A3A3", c3: "#FFB000", c2: "#0B2E33", tema: "claro" },
  { id: "prime", nome: "Prime", titulo: "Cormorant Garamond", tituloPeso: 700, texto: "Sora", raio: 14, topo: "sobreposta", estilo3d: "gold", c1: "#0B6270", c3: "#CFA25A", c2: "#07262C", tema: "claro" },
];

export function getModelo(id?: string | null): Modelo {
  return MODELOS.find((m) => m.id === id) ?? MODELOS[0];
}

export function fontsHref(titulo: string, peso: number, texto: string) {
  const fam = (f: string, w: string) => `family=${f.replace(/ /g, "+")}:wght@${w}`;
  const parts = [fam(titulo, String(peso))];
  if (texto !== titulo) parts.push(fam(texto, "400;500;700"));
  else parts[0] = fam(titulo, `400;500;700;${peso}`.split(";").filter((v, i, a) => a.indexOf(v) === i).sort().join(";"));
  return `https://fonts.googleapis.com/css2?${parts.join("&")}&display=swap`;
}

export const NICHOS = [
  "Marmitaria", "Hamburgueria", "Pizzaria", "Lanchonete", "Doceria", "Açaí", "Restaurante",
  "Barbearia", "Salão de beleza", "Estética", "Manicure", "Pet shop", "Clínica odontológica",
  "Oficina mecânica", "Academia", "Clínica",
];

export function emojiCategoria(nicho: string, categoria: string) {
  const c = categoria.toLowerCase();
  const n = nicho.toLowerCase();
  if (/bebida|suco|refri/.test(c)) return "🥤";
  if (/sobremesa|doce/.test(c)) return "🍰";
  if (/prato|marmit/.test(c) || /marmit|restaur/.test(n)) return "🍛";
  if (/lanche|burger|hamb/.test(c + n)) return "🍔";
  if (/pizza/.test(c + n)) return "🍕";
  if (/açaí|acai/.test(c + n)) return "🍧";
  if (/barb|salão|salao|cabel|corte/.test(c + n)) return "✂️";
  if (/pet|banho|tosa/.test(c + n)) return "🐾";
  if (/odont|dent|tratament/.test(c + n)) return "🦷";
  if (/estét|estet|manicure|unha/.test(c + n)) return "💅";
  if (/mecân|mecan|oficina/.test(c + n)) return "🔧";
  return "📦";
}

export function emojiTitulo(nicho: string, tipo: string) {
  if (tipo === "agendamento") return "📅";
  const n = nicho.toLowerCase();
  if (/burger|hamb|lanch/.test(n)) return "🍔";
  if (/pizza/.test(n)) return "🍕";
  return "🍽️";
}
