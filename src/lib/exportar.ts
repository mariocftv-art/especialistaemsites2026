import JSZip from "jszip";
import { carregarBundle } from "@/lib/admin";
import { img } from "@/lib/site/tipos";

const sqlStr = (v: unknown) => `'${JSON.stringify(v).replace(/'/g, "''")}'`;
function inserts(tabela: string, linhas: unknown[]) {
  return linhas.map((l) => `insert into public.${tabela} select * from json_populate_record(null::public.${tabela}, ${sqlStr(l)});`).join("\n");
}

const LEIA_ME = (nome: string, slug: string) => `PASTA DE MIGRAÇÃO — ${nome}
Gerada pelo Especialista em Sites em ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}.
Esta pasta tem SOMENTE os dados do site "${nome}" (endereço /s/${slug}). Nenhum dado de outro site.

O QUE TEM AQUI
- dados/site.json ............ dados da empresa, cores, modelo, horários, pagamentos, logo
- dados/produtos.json ........ produtos (nome, descrição, preço, promoção, unidade, data, categoria, foto)
- dados/categorias.json ...... lista de categorias na ordem
- dados/fotos.json ........... capa, galeria e outras fotos
- dados/textos.json .......... textos das seções
- dados/avaliacoes.json, dados/perguntas.json
- dados/horarios.json, dados/pagamentos.json, dados/aparencia.json (cópias rápidas)
- imagens/ ................... arquivos das fotos e da logo, com o mesmo caminho usado no banco
- importar.sql ............... comandos prontos para colocar tudo em outro banco

COMO LEVAR PARA OUTRO SUPABASE (sem redigitar nada)
1. No projeto novo, crie as mesmas tabelas do Especialista (sites, produtos, fotos, avaliacoes, perguntas, secoes_texto).
   Quem fizer a migração pode usar o mesmo esquema do Especialista.
2. Abra o editor SQL do Supabase novo, cole o conteúdo de importar.sql e execute.
   Ele insere o site e todo o conteúdo dele com os mesmos códigos (ids).
3. Crie um bucket de armazenamento chamado "sites" e envie a pasta imagens/ inteira,
   mantendo as subpastas. As referências "storage:..." nos dados apontam para esses caminhos.
   Se a nova hospedagem usar outro jeito de servir imagens, troque o prefixo "storage:" pelo endereço público do bucket.

COMO LEVAR PARA OUTRA HOSPEDAGEM
- Publique o mesmo código do site e aponte para o Supabase novo.
- O site abre pelo endereço /s/${slug} ou pela raiz do domínio do cliente.

GUARDAR
- Salve este ZIP no Google Drive do dono (manualmente). Não tem senha.
- Baixe de novo sempre que o site mudar, para manter a cópia atualizada.
`;

/** Builds a ZIP with only this site's data, images and migration instructions. */
export async function gerarPastaSite(id: string): Promise<{ blob: Blob; nome: string; resumo: { produtos: number; fotos: number; imagens: number; falhas: number } }> {
  const b = await carregarBundle(id);
  const zip = new JSZip();
  const s = b.site;
  const categorias = [...new Set(b.produtos.map((p) => p.categoria))];
  const textos = Object.entries(b.textos).map(([chave, valor]) => ({ site_id: s.id, chave, valor }));
  const d = zip.folder("dados")!;
  d.file("site.json", JSON.stringify(s, null, 2));
  d.file("produtos.json", JSON.stringify(b.produtos, null, 2));
  d.file("categorias.json", JSON.stringify(categorias, null, 2));
  d.file("fotos.json", JSON.stringify(b.fotos, null, 2));
  d.file("textos.json", JSON.stringify(b.textos, null, 2));
  d.file("avaliacoes.json", JSON.stringify(b.avaliacoes, null, 2));
  d.file("perguntas.json", JSON.stringify(b.perguntas, null, 2));
  d.file("horarios.json", JSON.stringify(s.horarios, null, 2));
  d.file("pagamentos.json", JSON.stringify(s.formas_pagamento, null, 2));
  d.file("aparencia.json", JSON.stringify({ modelo_visual: s.modelo_visual, cor_principal: s.cor_principal, cor_destaque: s.cor_destaque, cor_fundo_escuro: s.cor_fundo_escuro, tema_padrao: s.tema_padrao, fonte_titulo: s.fonte_titulo, fonte_texto: s.fonte_texto, estilo_capa: s.estilo_capa, logo_url: s.logo_url }, null, 2));
  zip.file("importar.sql", [
    `-- Site: ${s.nome} (${s.slug}). Somente este site.`,
    inserts("sites", [s]), inserts("produtos", b.produtos), inserts("fotos", b.fotos),
    inserts("avaliacoes", b.avaliacoes), inserts("perguntas", b.perguntas), inserts("secoes_texto", textos),
  ].filter(Boolean).join("\n\n") + "\n");
  zip.file("LEIA-ME.txt", LEIA_ME(s.nome, s.slug));

  const refs = new Set<string>();
  [s.logo_url, s.og_image_url, s.miniatura_url, ...b.fotos.flatMap((f) => [f.url, f.url_original]), ...b.produtos.map((p) => p.foto_url)]
    .forEach((u) => { if (u && (u.startsWith("storage:") || u.startsWith("/"))) refs.add(u); });
  let ok = 0, falhas = 0;
  await Promise.all([...refs].map(async (u) => {
    try {
      const r = await fetch(img(u));
      if (!r.ok) throw new Error();
      zip.file(`imagens/${u.startsWith("storage:") ? u.slice(8) : u.replace(/^\/+/, "")}`, await r.blob());
      ok++;
    } catch { falhas++; }
  }));
  const blob = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
  return { blob, nome: `pasta-${s.slug}.zip`, resumo: { produtos: b.produtos.length, fotos: b.fotos.length, imagens: ok, falhas } };
}

export function baixarBlob(blob: Blob, nome: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
