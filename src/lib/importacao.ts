import { supabase } from "@/integrations/supabase/client";
import { gerarFotoProduto } from "@/lib/ai.functions";
import type { NovoProdutoCsv, ResultadoImportacao } from "@/components/painel/ImportarCsv";

function chave(s: string) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }

/** Re-reads the site's products from the database and reports which imported names really exist there now. */
export async function conferirNoBanco(siteId: string, enviados: NovoProdutoCsv[], antes: Set<string>): Promise<Pick<ResultadoImportacao, "entraram" | "erros" | "totalNoSite">> {
  const { data, error } = await supabase.from("produtos").select("nome").eq("site_id", siteId);
  if (error) throw new Error(`Não consegui conferir no banco: ${error.message}`);
  const agora = new Set((data ?? []).map((p) => chave(p.nome)));
  const entraram = enviados.filter((r) => agora.has(chave(r.nome)) && !antes.has(chave(r.nome))).length;
  const erros = enviados.filter((r) => !agora.has(chave(r.nome))).map((r) => ({ nome: r.nome, motivo: "Não foi gravado no banco." }));
  return { entraram, erros, totalNoSite: data?.length ?? 0 };
}

/** Creates a product-specific photo for every product of the site still without one. Never touches products that have a photo. */
export async function fotosParaSemFoto(siteId: string, progresso: (feitas: number, total: number) => void) {
  const { data } = await supabase.from("produtos").select("id, nome, categoria").eq("site_id", siteId).is("foto_url", null);
  const lista = data ?? [];
  let feitas = 0; const falhas: string[] = [];
  for (const p of lista) {
    progresso(feitas, lista.length);
    try {
      const { ref } = await gerarFotoProduto({ data: { siteId, nome: p.nome, categoria: p.categoria } });
      const { error } = await supabase.from("produtos").update({ foto_url: ref, foto_exemplo: false }).eq("id", p.id).is("foto_url", null);
      if (error) throw error;
    } catch { falhas.push(p.nome); }
    feitas++;
  }
  progresso(feitas, lista.length);
  return { total: lista.length, falhas };
}
