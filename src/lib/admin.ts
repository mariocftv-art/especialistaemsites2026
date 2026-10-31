import type { TablesInsert } from "@/integrations/supabase/types";
import { buscarTodos } from "@/lib/site/paginar";
import { supabase } from "@/integrations/supabase/client";
import type { SiteBundle } from "@/lib/site/tipos";

/** Converts photos to WebP (max 1600px) in the browser before upload. */
async function paraWebp(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.type === "image/png" && file.size < 60_000) return file;
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/webp", 0.8));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: "image/webp" });
  } catch { return file; }
}

export async function enviarArquivo(original: File, pasta: string): Promise<string> {
  const file = await paraWebp(original);
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${pasta}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("sites").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error("Não foi possível enviar a imagem.");
  return `storage:${path}`;
}

export async function carregarBundle(id: string): Promise<SiteBundle> {
  const { data: site, error } = await supabase.from("sites").select("*").eq("id", id).single();
  if (error || !site) throw new Error("Site não encontrado");
  const [p, a, f, q, t, pr] = await Promise.all([
    buscarTodos((de, ate) => supabase.from("produtos").select("*").eq("site_id", id).order("ordem").order("id").range(de, ate)).then((data) => ({ data })),
    supabase.from("avaliacoes").select("*").eq("site_id", id),
    supabase.from("fotos").select("*").eq("site_id", id).order("ordem"),
    supabase.from("perguntas").select("*").eq("site_id", id).order("ordem"),
    supabase.from("secoes_texto").select("*").eq("site_id", id),
    supabase.from("promocoes").select("*").eq("site_id", id).order("criado_em", { ascending: false }),
  ]);
  return {
    site, produtos: p.data ?? [], avaliacoes: a.data ?? [], fotos: f.data ?? [], perguntas: q.data ?? [],
    textos: Object.fromEntries((t.data ?? []).map((r) => [r.chave, r.valor])),
    promocoes: (pr.data ?? []).map((x) => ({ ...x, preco_promo: Number(x.preco_promo) })),
  };
}

/** Saves the full bundle: updates the site row and replaces child rows. */
export async function salvarBundle(b: SiteBundle) {
  const id = b.site.id;
  const { id: _i, criado_em: _c, atualizado_em: _a, ...campos } = b.site;
  const up = await supabase.from("sites").update(campos).eq("id", id);
  if (up.error) throw new Error(up.error.message.includes("duplicate") ? "Esse endereço (slug) já está em uso." : "Falha ao salvar o site.");
  const strip = <T extends { id?: string }>(rows: T[]) => rows.map(({ id: _x, ...r }) => ({ ...r, site_id: id }));
  const del = await Promise.all(["produtos", "avaliacoes", "fotos", "perguntas", "secoes_texto"].map((t) => supabase.from(t as "produtos").delete().eq("site_id", id)));
  const delErr = del.find((r) => r.error);
  if (delErr?.error) throw new Error(`Falha ao salvar: ${delErr.error.message}`);
  const ins = await Promise.all([
    b.produtos.length ? inserirEmLotes(strip(b.produtos).map((p, i) => ({ ...p, ordem: i }))) : null,
    b.avaliacoes.length ? supabase.from("avaliacoes").insert(strip(b.avaliacoes)) : null,
    b.fotos.length ? supabase.from("fotos").insert(strip(b.fotos)) : null,
    b.perguntas.length ? supabase.from("perguntas").insert(strip(b.perguntas).map((p, i) => ({ ...p, ordem: i }))) : null,
    Object.keys(b.textos).length ? supabase.from("secoes_texto").insert(Object.entries(b.textos).map(([chave, valor]) => ({ site_id: id, chave, valor }))) : null,
  ]);
  const err = ins.find((r) => r?.error);
  if (err?.error) throw new Error(/row-level security|permission/i.test(err.error.message) ? "Sem permissão para gravar neste site. Entre com a conta da agência ou do dono liberado." : `Falha ao salvar parte do conteúdo: ${err.error.message}`);
  // Link preview follows the cover; never blocks saving.
  try { await gerarCapaLink(b); } catch { /* ignore */ }
}

/** Path prefix of the automatic link-preview image (1200x630 JPEG made from the cover). */
export const PREFIXO_CAPA_LINK = "og-capa-";

/** Builds the WhatsApp/social link preview from the site's own cover: whole photo (never cropped) over a blurred fill, 1200x630 JPEG. */
export async function gerarCapaLink(b: SiteBundle): Promise<void> {
  const s = b.site;
  const atual = s.og_image_url || "";
  if (atual && !atual.includes(PREFIXO_CAPA_LINK)) return; // a manually locked image wins
  const hero = b.fotos.find((f) => f.tipo === "hero")?.url;
  if (!hero) return;
  const { img } = await import("@/lib/site/tipos");
  const resp = await fetch(img(hero));
  if (!resp.ok) return;
  const bmp = await createImageBitmap(await resp.blob());
  const c = document.createElement("canvas"); c.width = 1200; c.height = 630;
  const g = c.getContext("2d")!;
  const cobre = Math.max(1200 / bmp.width, 630 / bmp.height);
  g.filter = "blur(28px) brightness(.6)";
  g.drawImage(bmp, (1200 - bmp.width * cobre) / 2, (630 - bmp.height * cobre) / 2, bmp.width * cobre, bmp.height * cobre);
  g.filter = "none";
  const cabe = Math.min(1200 / bmp.width, 630 / bmp.height);
  g.drawImage(bmp, (1200 - bmp.width * cabe) / 2, (630 - bmp.height * cabe) / 2, bmp.width * cabe, bmp.height * cabe);
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.85));
  if (!blob) return;
  const path = `${s.id}/${PREFIXO_CAPA_LINK}${crypto.randomUUID()}.jpg`;
  const up = await supabase.storage.from("sites").upload(path, blob, { contentType: "image/jpeg", upsert: false });
  if (up.error) return;
  await supabase.from("sites").update({ og_image_url: `storage:${path}` }).eq("id", s.id);
}

export function linkPublico(slug: string) {
  return `${typeof window !== "undefined" ? window.location.origin : ""}/s/${slug}`;
}

/** Public link for clients: client domain > published URL > <public base>/s/<slug>. Empty when no public base is set. */
export function linkCliente(s: { slug: string; dominio_cliente?: string | null; url_publicada?: string | null }, base?: string | null) {
  const d = (s.dominio_cliente || "").trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
  if (d) return `https://${d}`;
  if (s.url_publicada) return s.url_publicada;
  const b = (base || "").trim().replace(/\/+$/, "");
  if (!b || /id-preview--|lovable\.dev|lovableproject\.com/.test(b)) return "";
  return `${b}/s/${s.slug}`;
}

type Overrides = { site?: Record<string, unknown>; bundle?: Partial<Omit<SiteBundle, "site">> };

/** Creates an independent copy of a site (all child rows). The source is never modified. */
export async function duplicarSite(id: string, o: Overrides = {}): Promise<{ id: string; slug: string }> {
  const b = await carregarBundle(id);
  const novo = crypto.randomUUID();
  const { id: _i, criado_em: _c, atualizado_em: _a, ...campos } = b.site;
  const slugBase = String(o.site?.slug || `${b.site.slug}-copia-${novo.slice(0, 4)}`);
  const linha = {
    ...campos, fixado: false, eh_modelo: false, dominio_cliente: null, miniatura_url: null,
    nome: `${b.site.nome} (cópia)`, status: "previa", ...o.site, id: novo, slug: slugBase,
  };
  const { error } = await supabase.from("sites").insert(linha as never);
  if (error) throw new Error(error.message.includes("duplicate") ? "Esse endereço (slug) já está em uso." : "Não foi possível criar a cópia.");
  const x = { ...b, ...o.bundle };
  const strip = <T extends { id?: string }>(r: T[]) => r.map(({ id: _x, ...rest }) => ({ ...rest, site_id: novo }));
  const res = await Promise.all([
    x.produtos.length ? supabase.from("produtos").insert(strip(x.produtos).map((p, i) => ({ ...p, ordem: i }))) : null,
    x.avaliacoes.length ? supabase.from("avaliacoes").insert(strip(x.avaliacoes)) : null,
    x.fotos.length ? supabase.from("fotos").insert(strip(x.fotos)) : null,
    x.perguntas.length ? supabase.from("perguntas").insert(strip(x.perguntas)) : null,
    Object.keys(x.textos).length ? supabase.from("secoes_texto").insert(Object.entries(x.textos).map(([chave, valor]) => ({ site_id: novo, chave, valor }))) : null,
  ]);
  if (res.find((r) => r?.error)) throw new Error("A cópia foi criada, mas parte do conteúdo não foi copiada.");
  return { id: novo, slug: slugBase };
}

/** Remembers which panel tab the admin came from (used by the preview bar). */
export const ABA_KEY = "painel:aba";
export function lembrarAba(aba: string) { try { sessionStorage.setItem(ABA_KEY, aba); } catch { /* ignore */ } }
export function abaAnterior(): "novo" | "meus" | "prontos" | "config" {
  try { const v = sessionStorage.getItem(ABA_KEY); if (v === "novo" || v === "meus" || v === "config" || v === "prontos") return v; } catch { /* ignore */ }
  return "prontos";
}

/** Large catalogs are inserted in chunks so one request never gets too big. */
async function inserirEmLotes(rows: TablesInsert<"produtos">[]) {
  for (let i = 0; i < rows.length; i += 500) {
    const r = await supabase.from("produtos").insert(rows.slice(i, i + 500));
    if (r.error) return r;
  }
  return { error: null };
}
