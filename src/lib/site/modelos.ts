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
  categoria: string;
}

export const MODELOS: Modelo[] = [
  { id: "brasa", nome: "Brasa", titulo: "Fraunces", tituloPeso: 900, texto: "Figtree", raio: 18, topo: "lado", estilo3d: "gold", c1: "#C0261E", c3: "#F0B429", c2: "#2B1110", tema: "claro", categoria: "Comida" },
  { id: "chapa", nome: "Chapa", titulo: "Anton", tituloPeso: 400, texto: "Barlow", raio: 10, topo: "gigante3", estilo3d: "c3", c1: "#FF4F1A", c3: "#FFC21A", c2: "#1A1410", tema: "escuro", categoria: "Comida" },
  { id: "oficina", nome: "Oficina", titulo: "Barlow Condensed", tituloPeso: 800, texto: "Barlow", raio: 8, topo: "fundo", estilo3d: "c3", c1: "#1F5BFF", c3: "#FF8A00", c2: "#0C1830", tema: "escuro", categoria: "Serviços" },
  { id: "navalha", nome: "Navalha", titulo: "Cinzel", tituloPeso: 900, texto: "Manrope", raio: 6, topo: "centro", estilo3d: "gold", c1: "#C9A227", c3: "#EBC55B", c2: "#17120A", tema: "escuro", categoria: "Beleza" },
  { id: "aurora", nome: "Aurora", titulo: "DM Serif Display", tituloPeso: 400, texto: "DM Sans", raio: 22, topo: "lado", estilo3d: "c1", c1: "#D61F69", c3: "#E3AE62", c2: "#3A0C22", tema: "claro", categoria: "Beleza" },
  { id: "nonna", nome: "Nonna", titulo: "Bricolage Grotesque", tituloPeso: 800, texto: "Bricolage Grotesque", raio: 16, topo: "sobreposta", estilo3d: "c1", c1: "#D7322A", c3: "#F2B632", c2: "#1C3524", tema: "claro", categoria: "Comida" },
  { id: "tropikal", nome: "Tropikal", titulo: "Unbounded", tituloPeso: 900, texto: "Outfit", raio: 24, topo: "centro", estilo3d: "c3", c1: "#8E24C9", c3: "#B7F13A", c2: "#230A33", tema: "escuro", categoria: "Doces e bebidas" },
  { id: "pulse", nome: "Pulse", titulo: "Archivo Black", tituloPeso: 400, texto: "Archivo", raio: 12, topo: "fundo", estilo3d: "neon", c1: "#00B8F5", c3: "#FFD400", c2: "#07101C", tema: "escuro", categoria: "Saúde e esporte" },
  { id: "petshop", nome: "Pet Shop", titulo: "Baloo 2", tituloPeso: 800, texto: "Nunito Sans", raio: 24, topo: "lado", estilo3d: "c3", c1: "#F57C00", c3: "#2EC4B6", c2: "#2A1A0B", tema: "claro", categoria: "Serviços" },
  { id: "patas", nome: "Patas", titulo: "Baloo 2", tituloPeso: 800, texto: "Nunito Sans", raio: 28, topo: "lado", estilo3d: "c1", c1: "#00A3A3", c3: "#FFB000", c2: "#0B2E33", tema: "claro", categoria: "Serviços" },
  { id: "prime", nome: "Prime", titulo: "Cormorant Garamond", tituloPeso: 700, texto: "Sora", raio: 14, topo: "sobreposta", estilo3d: "gold", c1: "#0B6270", c3: "#CFA25A", c2: "#07262C", tema: "claro", categoria: "Saúde e esporte" },
  { id: "fornalha", nome: "Fornalha", titulo: "Alfa Slab One", tituloPeso: 400, texto: "Work Sans", raio: 12, topo: "gigante3", estilo3d: "gold", c1: "#B3261E", c3: "#F4A300", c2: "#1E0E08", tema: "escuro", categoria: "Comida" },
  { id: "horta", nome: "Horta", titulo: "Young Serif", tituloPeso: 400, texto: "Karla", raio: 20, topo: "lado", estilo3d: "c1", c1: "#2E7D32", c3: "#F2A541", c2: "#1B2B1C", tema: "claro", categoria: "Comida" },
  { id: "doce", nome: "Doce", titulo: "Pacifico", tituloPeso: 400, texto: "Quicksand", raio: 28, topo: "centro", estilo3d: "c1", c1: "#E8508C", c3: "#FFC857", c2: "#4A1830", tema: "claro", categoria: "Doces e bebidas" },
  { id: "rua", nome: "Rua", titulo: "Bebas Neue", tituloPeso: 400, texto: "Rubik", raio: 6, topo: "fundo", estilo3d: "c3", c1: "#E63946", c3: "#FFD166", c2: "#111111", tema: "escuro", categoria: "Comida" },
  { id: "mare", nome: "Maré", titulo: "Playfair Display", tituloPeso: 900, texto: "Mulish", raio: 18, topo: "sobreposta", estilo3d: "c1", c1: "#0077B6", c3: "#F4B942", c2: "#03243B", tema: "claro", categoria: "Comida" },
  { id: "cacau", nome: "Cacau", titulo: "Abril Fatface", tituloPeso: 400, texto: "Cabin", raio: 16, topo: "lado", estilo3d: "gold", c1: "#7B3F20", c3: "#E9B872", c2: "#2A150B", tema: "claro", categoria: "Doces e bebidas" },
  { id: "garagem", nome: "Garagem", titulo: "Oswald", tituloPeso: 700, texto: "Roboto Condensed", raio: 4, topo: "fundo", estilo3d: "c3", c1: "#D62828", c3: "#FCBF49", c2: "#15171A", tema: "escuro", categoria: "Serviços" },
  { id: "zen", nome: "Zen", titulo: "Marcellus", tituloPeso: 400, texto: "Jost", raio: 30, topo: "centro", estilo3d: "c1", c1: "#6B8F71", c3: "#D9B26F", c2: "#20302A", tema: "claro", categoria: "Beleza" },
  { id: "glow", nome: "Glow", titulo: "Italiana", tituloPeso: 400, texto: "Lato", raio: 24, topo: "sobreposta", estilo3d: "gold", c1: "#B5838D", c3: "#E5C07B", c2: "#3B2A30", tema: "claro", categoria: "Beleza" },
  { id: "arena", nome: "Arena", titulo: "Teko", tituloPeso: 700, texto: "Exo 2", raio: 8, topo: "gigante3", estilo3d: "neon", c1: "#E4002B", c3: "#00E5A0", c2: "#0A0A0F", tema: "escuro", categoria: "Saúde e esporte" },
  { id: "odonto", nome: "Odonto", titulo: "Sora", tituloPeso: 800, texto: "Nunito Sans", raio: 18, topo: "sobreposta", estilo3d: "c1", c1: "#0A8F8F", c3: "#7FD8E6", c2: "#062A33", tema: "claro", categoria: "Saúde e esporte" },
  { id: "sorriso", nome: "Sorriso", titulo: "Poppins", tituloPeso: 800, texto: "Nunito", raio: 22, topo: "lado", estilo3d: "c1", c1: "#1E88E5", c3: "#26C6DA", c2: "#0D2847", tema: "claro", categoria: "Saúde e esporte" },
  { id: "vida", nome: "Vida", titulo: "Lexend", tituloPeso: 800, texto: "Lexend", raio: 20, topo: "centro", estilo3d: "c1", c1: "#009688", c3: "#FFB74D", c2: "#0E3230", tema: "claro", categoria: "Saúde e esporte" },
  { id: "tattoo", nome: "Tattoo", titulo: "UnifrakturCook", tituloPeso: 700, texto: "Space Grotesk", raio: 4, topo: "fundo", estilo3d: "c3", c1: "#9B1D20", c3: "#E0C097", c2: "#0E0B0B", tema: "escuro", categoria: "Beleza" },
  { id: "boteco", nome: "Boteco", titulo: "Rye", tituloPeso: 400, texto: "Libre Franklin", raio: 10, topo: "sobreposta", estilo3d: "gold", c1: "#C1440E", c3: "#F2C14E", c2: "#2B1B0E", tema: "claro", categoria: "Comida" },
  { id: "sushi", nome: "Sushi", titulo: "Shippori Mincho", tituloPeso: 800, texto: "Noto Sans", raio: 8, topo: "centro", estilo3d: "c1", c1: "#C8102E", c3: "#E8C07D", c2: "#141414", tema: "escuro", categoria: "Comida" },
  { id: "praia", nome: "Praia", titulo: "Righteous", tituloPeso: 400, texto: "Poppins", raio: 26, topo: "lado", estilo3d: "c3", c1: "#FF6B35", c3: "#00C2CB", c2: "#0F3B4C", tema: "claro", categoria: "Doces e bebidas" },
  { id: "cafe", nome: "Café", titulo: "Lora", tituloPeso: 700, texto: "Source Sans 3", raio: 14, topo: "sobreposta", estilo3d: "gold", c1: "#6F4E37", c3: "#D4A373", c2: "#2B1D14", tema: "claro", categoria: "Doces e bebidas" },
  { id: "neon", nome: "Neon", titulo: "Monoton", tituloPeso: 400, texto: "Chakra Petch", raio: 10, topo: "gigante3", estilo3d: "neon", c1: "#FF2E88", c3: "#2EF2FF", c2: "#0B0417", tema: "escuro", categoria: "Lojas e outros" },
  { id: "rustico", nome: "Rústico", titulo: "Bitter", tituloPeso: 800, texto: "Merriweather Sans", raio: 8, topo: "lado", estilo3d: "gold", c1: "#8C3B1F", c3: "#D9A441", c2: "#2A1C12", tema: "claro", categoria: "Comida" },
  { id: "kids", nome: "Kids", titulo: "Fredoka", tituloPeso: 700, texto: "Nunito", raio: 30, topo: "centro", estilo3d: "c3", c1: "#FF5A5F", c3: "#3ECF8E", c2: "#20264A", tema: "claro", categoria: "Lojas e outros" },
  { id: "moda", nome: "Moda", titulo: "Bodoni Moda", tituloPeso: 800, texto: "Inter Tight", raio: 2, topo: "sobreposta", estilo3d: "c1", c1: "#111111", c3: "#C9A96E", c2: "#1A1A1A", tema: "claro", categoria: "Lojas e outros" },
  { id: "limpo", nome: "Limpo", titulo: "Plus Jakarta Sans", tituloPeso: 800, texto: "Plus Jakarta Sans", raio: 16, topo: "lado", estilo3d: "c1", c1: "#2563EB", c3: "#22C55E", c2: "#0F1B33", tema: "claro", categoria: "Lojas e outros" },
  { id: "tech", nome: "Tech", titulo: "Orbitron", tituloPeso: 800, texto: "Rajdhani", raio: 6, topo: "fundo", estilo3d: "neon", c1: "#00D1FF", c3: "#A3FF12", c2: "#050B14", tema: "escuro", categoria: "Lojas e outros" },
  { id: "floral", nome: "Floral", titulo: "Playfair Display SC", tituloPeso: 700, texto: "Raleway", raio: 20, topo: "centro", estilo3d: "gold", c1: "#C2185B", c3: "#F8BBD0", c2: "#3E1026", tema: "claro", categoria: "Lojas e outros" },
  { id: "churrasco", nome: "Churrasco", titulo: "Ultra", tituloPeso: 400, texto: "Barlow", raio: 10, topo: "gigante3", estilo3d: "gold", c1: "#A4161A", c3: "#F77F00", c2: "#160B08", tema: "escuro", categoria: "Comida" },
  { id: "verde", nome: "Verde", titulo: "Gloock", tituloPeso: 400, texto: "Manrope", raio: 22, topo: "sobreposta", estilo3d: "c1", c1: "#3A7D44", c3: "#F4D35E", c2: "#16291A", tema: "claro", categoria: "Doces e bebidas" },
  { id: "urbano", nome: "Urbano", titulo: "Syne", tituloPeso: 800, texto: "DM Sans", raio: 12, topo: "fundo", estilo3d: "c3", c1: "#FF3D00", c3: "#FFEA00", c2: "#121212", tema: "escuro", categoria: "Lojas e outros" },
  { id: "classico", nome: "Clássico", titulo: "Libre Baskerville", tituloPeso: 700, texto: "IBM Plex Sans", raio: 8, topo: "lado", estilo3d: "gold", c1: "#1D3557", c3: "#C9A227", c2: "#0E1A2B", tema: "claro", categoria: "Serviços" },
  { id: "sol", nome: "Sol", titulo: "Chewy", tituloPeso: 400, texto: "Figtree", raio: 26, topo: "centro", estilo3d: "c3", c1: "#F77F00", c3: "#FCBF49", c2: "#3D1F00", tema: "claro", categoria: "Doces e bebidas" },
  { id: "noite", nome: "Noite", titulo: "Big Shoulders Display", tituloPeso: 900, texto: "Outfit", raio: 10, topo: "gigante3", estilo3d: "neon", c1: "#7C3AED", c3: "#F472B6", c2: "#0B0716", tema: "escuro", categoria: "Lojas e outros" },
  { id: "padaria", nome: "Padaria", titulo: "Amatic SC", tituloPeso: 700, texto: "Nunito", raio: 18, topo: "lado", estilo3d: "gold", c1: "#A0522D", c3: "#F3C969", c2: "#2E1A0E", tema: "claro", categoria: "Doces e bebidas" },
  { id: "sorvete", nome: "Sorvete", titulo: "Baloo 2", tituloPeso: 800, texto: "Quicksand", raio: 30, topo: "centro", estilo3d: "c1", c1: "#FF7AA2", c3: "#7FD8E0", c2: "#3A1E3A", tema: "claro", categoria: "Doces e bebidas" },
  { id: "mexicano", nome: "Mexicano", titulo: "Lilita One", tituloPeso: 400, texto: "Rubik", raio: 14, topo: "gigante3", estilo3d: "c3", c1: "#D62828", c3: "#2A9D8F", c2: "#1D0F0A", tema: "escuro", categoria: "Comida" },
  { id: "arabe", nome: "Árabe", titulo: "El Messiri", tituloPeso: 700, texto: "Cairo", raio: 12, topo: "sobreposta", estilo3d: "gold", c1: "#8A1C1C", c3: "#D4A017", c2: "#241208", tema: "claro", categoria: "Comida" },
  { id: "nordeste", nome: "Nordeste", titulo: "Sancreek", tituloPeso: 400, texto: "Karla", raio: 10, topo: "lado", estilo3d: "gold", c1: "#C4561B", c3: "#F2C230", c2: "#2B160A", tema: "claro", categoria: "Comida" },
  { id: "lavajato", nome: "Lava-jato", titulo: "Russo One", tituloPeso: 400, texto: "Titillium Web", raio: 10, topo: "fundo", estilo3d: "c3", c1: "#0096C7", c3: "#FFD60A", c2: "#03141F", tema: "escuro", categoria: "Serviços" },
  { id: "advocacia", nome: "Advocacia", titulo: "Cormorant", tituloPeso: 700, texto: "Source Sans 3", raio: 4, topo: "centro", estilo3d: "gold", c1: "#1B263B", c3: "#B08D57", c2: "#0D1321", tema: "claro", categoria: "Serviços" },
  { id: "pilates", nome: "Pilates", titulo: "Josefin Sans", tituloPeso: 700, texto: "Josefin Sans", raio: 26, topo: "sobreposta", estilo3d: "c1", c1: "#7A9E9F", c3: "#E8B4A0", c2: "#23373A", tema: "claro", categoria: "Saúde e esporte" },
  { id: "otica", nome: "Ótica", titulo: "Montserrat", tituloPeso: 800, texto: "Montserrat", raio: 16, topo: "lado", estilo3d: "c1", c1: "#3A0CA3", c3: "#4CC9F0", c2: "#10072B", tema: "claro", categoria: "Lojas e outros" },
  { id: "festa", nome: "Festa", titulo: "Lobster", tituloPeso: 400, texto: "Poppins", raio: 24, topo: "gigante3", estilo3d: "c3", c1: "#F72585", c3: "#FFD60A", c2: "#2B0A3D", tema: "escuro", categoria: "Lojas e outros" },
];

export const CATEGORIAS_MODELO = ["Comida", "Doces e bebidas", "Beleza", "Saúde e esporte", "Serviços", "Lojas e outros"];

export function getModelo(id?: string | null): Modelo {
  return MODELOS.find((m) => m.id === id) ?? MODELOS[0];
}

/** Modern fonts the owner can pick; every one supports weights 400–900 so any model weight loads. */
export const FONTES_SITE = ["Montserrat", "Raleway", "Outfit", "Urbanist", "Archivo", "Rubik", "Nunito", "Kanit", "Barlow", "Exo 2", "Saira", "Lexend", "Inter Tight", "Red Hat Display", "Work Sans", "Figtree", "Big Shoulders Display", "Playfair Display", "Fraunces"];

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

/** Estilo de capa que cada modelo aplica ao ser escolhido (estrutura própria, não só cor). */
export const CAPAS_MODELO = ["degrade", "cheia", "cartao", "imersiva", "arredondado", "dourada", null] as const;
export type CapaModelo = (typeof CAPAS_MODELO)[number];
export function capaDoModelo(id: string): CapaModelo {
  const i = MODELOS.findIndex((m) => m.id === id);
  return CAPAS_MODELO[(i < 0 ? 0 : i) % CAPAS_MODELO.length];
}
export const NOME_CAPA: Record<string, string> = { degrade: "Degradê", cheia: "Foto cheia", cartao: "Cartão foto", imersiva: "Foto grande em degradê", arredondado: "Arredondado", dourada: "Moldura dourada", modelo: "Capa do modelo" };
