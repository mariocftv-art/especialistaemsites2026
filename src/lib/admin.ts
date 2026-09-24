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
  const [p, a, f, q, t] = await Promise.all([
    supabase.from("produtos").select("*").eq("site_id", id).order("ordem"),
    supabase.from("avaliacoes").select("*").eq("site_id", id),
    supabase.from("fotos").select("*").eq("site_id", id).order("ordem"),
    supabase.from("perguntas").select("*").eq("site_id", id).order("ordem"),
    supabase.from("secoes_texto").select("*").eq("site_id", id),
  ]);
  return {
    site, produtos: p.data ?? [], avaliacoes: a.data ?? [], fotos: f.data ?? [], perguntas: q.data ?? [],
    textos: Object.fromEntries((t.data ?? []).map((r) => [r.chave, r.valor])),
  };
}

/** Saves the full bundle: updates the site row and replaces child rows. */
export async function salvarBundle(b: SiteBundle) {
  const id = b.site.id;
  const { id: _i, criado_em: _c, atualizado_em: _a, ...campos } = b.site;
  const up = await supabase.from("sites").update(campos).eq("id", id);
  if (up.error) throw new Error(up.error.message.includes("duplicate") ? "Esse endereço (slug) já está em uso." : "Falha ao salvar o site.");
  const strip = <T extends { id?: string }>(rows: T[]) => rows.map(({ id: _x, ...r }) => ({ ...r, site_id: id }));
  await Promise.all(["produtos", "avaliacoes", "fotos", "perguntas", "secoes_texto"].map((t) => supabase.from(t as "produtos").delete().eq("site_id", id)));
  const ins = await Promise.all([
    b.produtos.length ? supabase.from("produtos").insert(strip(b.produtos).map((p, i) => ({ ...p, ordem: i }))) : null,
    b.avaliacoes.length ? supabase.from("avaliacoes").insert(strip(b.avaliacoes)) : null,
    b.fotos.length ? supabase.from("fotos").insert(strip(b.fotos)) : null,
    b.perguntas.length ? supabase.from("perguntas").insert(strip(b.perguntas).map((p, i) => ({ ...p, ordem: i }))) : null,
    Object.keys(b.textos).length ? supabase.from("secoes_texto").insert(Object.entries(b.textos).map(([chave, valor]) => ({ site_id: id, chave, valor }))) : null,
  ]);
  const err = ins.find((r) => r?.error);
  if (err?.error) throw new Error("Falha ao salvar parte do conteúdo.");
}

export function linkPublico(slug: string) {
  return `${typeof window !== "undefined" ? window.location.origin : ""}/s/${slug}`;
}
