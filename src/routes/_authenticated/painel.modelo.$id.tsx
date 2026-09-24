import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Check, ChevronLeft, ImageUp, Loader2, Plus, Sparkles, Trash2, Wand2 } from "lucide-react";
import { Shell, HorariosEditor, Uploader, type Arquivo } from "@/components/painel/Comum";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { carregarBundle, duplicarSite, enviarArquivo } from "@/lib/admin";
import { analisarEmpresa, reescreverTexto } from "@/lib/ai.functions";
import { MODELOS } from "@/lib/site/modelos";
import { extrairCoresDeImagem, type Trio } from "@/lib/site/cores";
import { DIAS_CURTOS, type Horarios } from "@/lib/site/horario";
import { img, slugify, type Produto, type SiteBundle } from "@/lib/site/tipos";

export const Route = createFileRoute("/_authenticated/painel/modelo/$id")({
  head: () => ({
    meta: [
      { title: "Usar modelo para um cliente — Especialista em Sites" },
      { name: "description", content: "Crie um site novo a partir de um modelo pronto em 4 passos." },
      { property: "og:title", content: "Usar modelo para um cliente — Especialista em Sites" },
      { property: "og:description", content: "Crie um site novo a partir de um modelo pronto em 4 passos." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Assistente,
});

const PASSOS = ["Dados", "Marca", "Produtos", "Textos"];
const TEXTOS: [string, string, boolean][] = [
  ["slogan", "Slogan", false], ["frase_marca", "Frase da marca", false], ["descricao", "Descrição curta", true],
  ["titulo_catalogo", "Título do catálogo", false], ["sub_catalogo", "Subtítulo do catálogo", false], ["titulo_sobre", "Título Sobre", false],
  ["sobre", "Texto Sobre", true], ["diferenciais", "Diferenciais (Título|texto por linha)", true], ["titulo_galeria", "Título Galeria", false],
  ["titulo_avaliacoes", "Título Avaliações", false], ["titulo_faq", "Título Perguntas", false], ["titulo_final", "Título da chamada final", false], ["texto_final", "Texto da chamada final", true],
];
const DO_SITE = new Set(["slogan", "frase_marca", "descricao"]);

function Assistente() {
  const { id } = Route.useParams();
  const nav = useNavigate();
  const [modelo, setModelo] = useState<SiteBundle | null>(null);
  const [passo, setPasso] = useState(0);
  const [d, setD] = useState({ nome: "", slug: "", whatsapp: "", instagram: "", telegram: "", endereco: "" });
  const [horarios, setHorarios] = useState<Horarios>({});
  const [prints, setPrints] = useState<Arquivo[]>([]);
  const [logo, setLogo] = useState<string | null>(null);
  const [trio, setTrio] = useState<Trio | null>(null);
  const [visual, setVisual] = useState("brasa");
  const [tema, setTema] = useState<"claro" | "escuro">("claro");
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [textos, setTextos] = useState<Record<string, string>>({});
  const [ocupado, setOcupado] = useState<string | null>(null);
  const analisar = useServerFn(analisarEmpresa);
  const reescrever = useServerFn(reescreverTexto);

  useEffect(() => {
    carregarBundle(id).then((b) => {
      setModelo(b);
      setHorarios((b.site.horarios ?? {}) as Horarios);
      setVisual(b.site.modelo_visual);
      setTema(b.site.tema_padrao === "escuro" ? "escuro" : "claro");
      setProdutos(b.produtos.map((p) => ({ ...p, foto_exemplo: !!p.foto_url })));
      setTextos({ ...b.textos, slogan: b.site.slogan ?? "", frase_marca: b.site.frase_marca ?? "", descricao: b.site.descricao ?? "" });
    }).catch(() => toast.error("Modelo não encontrado"));
  }, [id]);

  if (!modelo) return <Shell><p className="p-8 text-muted-foreground">Carregando…</p></Shell>;
  const enviar = (f: File) => enviarArquivo(f, `novos/${modelo.site.id}`);
  const setCampo = (k: keyof typeof d, v: string) => setD((x) => ({ ...x, [k]: v, ...(k === "nome" && (!x.slug || x.slug === slugify(x.nome)) ? { slug: slugify(v) } : {}) }));
  const upd = (i: number, patch: Partial<Produto>) => setProdutos((l) => l.map((p, k) => (k === i ? { ...p, ...patch } : p)));
  const nicho = modelo.site.nicho ?? "";

  const preencherIA = async () => {
    if (!prints.length) { toast.error("Cole ao menos um print do Google Maps."); return; }
    setOcupado("Lendo os prints…");
    try {
      const r = await analisar({ data: { prints: prints.map((p) => p.ref), fotos: [], nome: d.nome || undefined, nicho, tipo: modelo.site.tipo as "pedido" | "agendamento" } });
      setD((x) => ({ ...x, nome: r.nome || x.nome, slug: x.slug || slugify(r.nome || ""), endereco: r.endereco || x.endereco, whatsapp: (r.telefone || x.whatsapp || "").replace(/\D/g, "") }));
      if (r.horarios && typeof r.horarios === "object") setHorarios(r.horarios);
      toast.success("Dados preenchidos. Confira antes de seguir.");
    } catch (e) { toast.error(e instanceof Error ? e.message : "Falha na IA"); }
    finally { setOcupado(null); }
  };

  const reescreverTudo = async () => {
    const novos = { ...textos };
    for (let i = 0; i < TEXTOS.length; i++) {
      const [k, rot] = TEXTOS[i];
      setOcupado(`Reescrevendo ${i + 1} de ${TEXTOS.length}…`);
      try { novos[k] = (await reescrever({ data: { secao: rot, atual: novos[k] ?? "", nome: d.nome || modelo.site.nome, nicho } })).texto; setTextos({ ...novos }); }
      catch (e) { toast.error(e instanceof Error ? e.message : "Falha na IA"); break; }
    }
    setOcupado(null);
  };

  const trocarFoto = (i: number) => {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
    inp.onchange = async () => {
      const f = inp.files?.[0]; if (!f) return;
      setOcupado("Enviando foto…");
      try { upd(i, { foto_url: await enviar(f), foto_exemplo: false }); } catch { toast.error("Falha ao enviar"); }
      setOcupado(null);
    };
    inp.click();
  };

  const podeAvancar = passo !== 0 || (d.nome.trim() && slugify(d.slug) && d.whatsapp.replace(/\D/g, "").length >= 10);

  const criar = async () => {
    setOcupado("Criando o site…");
    try {
      const textosSecao = Object.fromEntries(Object.entries(textos).filter(([k]) => !DO_SITE.has(k)));
      const r = await duplicarSite(modelo.site.id, {
        site: {
          nome: d.nome.trim(), slug: slugify(d.slug), whatsapp: d.whatsapp.replace(/\D/g, ""), instagram: d.instagram || null, telegram: d.telegram || null,
          endereco: d.endereco || null, horarios, logo_url: logo, modelo_visual: visual, tema_padrao: tema, status: "previa", mostrar_personalizador: true,
          slogan: textos.slogan || null, frase_marca: textos.frase_marca || null, descricao: textos.descricao || null, og_image_url: null,
          ...(trio ? { cor_principal: trio.c1, cor_fundo_escuro: trio.c2, cor_destaque: trio.c3 } : {}),
        },
        bundle: { produtos, textos: textosSecao, avaliacoes: [] },
      });
      toast.success("Site criado em Prévia");
      nav({ to: "/painel/site/$id", params: { id: r.id } });
    } catch (e) { toast.error(e instanceof Error ? e.message : "Falha ao criar"); setOcupado(null); }
  };

  return (
    <Shell trilha={[{ rotulo: "Meus sites", aba: "meus" }, { rotulo: `Usar modelo: ${modelo.site.nome}` }]}>
      <main className="mx-auto max-w-5xl px-4 py-6 pb-28">
        <h1 className="font-display text-2xl font-black">Novo cliente a partir de “{modelo.site.nome}”</h1>
        <p className="mt-1 text-sm text-muted-foreground">O modelo original não é alterado. No final, uma cópia independente é criada em Prévia.</p>
        <ol className="mt-5 grid grid-cols-4 gap-2" aria-label="Passos">
          {PASSOS.map((p, i) => (
            <li key={p}><button type="button" onClick={() => i < passo && setPasso(i)} aria-current={i === passo ? "step" : undefined}
              className={`flex w-full items-center gap-2 rounded-xl border p-2.5 text-left text-sm font-semibold ${i === passo ? "border-accent bg-accent/15" : i < passo ? "bg-card" : "bg-card opacity-60"}`}>
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ${i < passo ? "bg-success text-primary-foreground" : "bg-muted"}`}>{i < passo ? <Check size={14} /> : i + 1}</span>
              <span className="truncate">{p}</span></button></li>
          ))}
        </ol>

        <section className="mt-6 space-y-5 rounded-2xl border bg-card p-5">
          {passo === 0 && <>
            <div className="grid gap-3 sm:grid-cols-2">
              {([["nome", "Nome da empresa *"], ["slug", "Endereço (/s/...) *"], ["whatsapp", "WhatsApp * (com DDD)"], ["instagram", "Instagram"], ["telegram", "Telegram"], ["endereco", "Endereço"]] as const).map(([k, l]) => (
                <div key={k}><Label htmlFor={k}>{l}</Label><Input id={k} className="mt-1" value={d[k]} onChange={(e) => setCampo(k, k === "slug" ? slugify(e.target.value) : e.target.value)} /></div>
              ))}
            </div>
            <div><p className="mb-2 text-sm font-semibold">Horários</p><HorariosEditor valor={horarios} onChange={setHorarios} /></div>
            <div className="rounded-xl bg-muted/50 p-4">
              <Uploader label="Prints do Google Maps (opcional)" itens={prints} onChange={setPrints} enviar={enviar} dica="Cole prints da ficha da empresa." />
              <Button type="button" variant="outline" className="mt-3" onClick={preencherIA} disabled={!!ocupado}><Sparkles />Preencher com IA</Button>
            </div>
          </>}

          {passo === 1 && <>
            <Uploader label="Logo do cliente" multiplo={false} itens={logo ? [{ ref: logo }] : []} enviar={enviar}
              onChange={async (a) => { const r = a[0]?.ref ?? null; setLogo(r); if (r) { try { setTrio(await extrairCoresDeImagem(img(r))); toast.success("Cores extraídas do logo"); } catch { /* keep */ } } }} />
            <div>
              <p className="mb-2 text-sm font-semibold">Cores</p>
              <div className="flex flex-wrap items-center gap-4">
                {(["c1", "c3", "c2"] as const).map((k, i) => {
                  const atual = trio ?? { c1: modelo.site.cor_principal ?? "#C0261E", c2: modelo.site.cor_fundo_escuro ?? "#2B1110", c3: modelo.site.cor_destaque ?? "#F0B429" };
                  return <label key={k} className="flex items-center gap-2 text-sm"><input type="color" value={atual[k]} onChange={(e) => setTrio({ ...atual, [k]: e.target.value })} className="h-10 w-12 cursor-pointer rounded border" />{["Principal", "Destaque", "Fundo escuro"][i]}</label>;
                })}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold">Modelo visual</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {MODELOS.map((x) => (
                  <button key={x.id} type="button" aria-pressed={visual === x.id} onClick={() => setVisual(x.id)} className={`overflow-hidden rounded-lg border-2 text-xs font-semibold ${visual === x.id ? "border-accent" : ""}`}>
                    <div className="flex h-6"><span className="flex-1" style={{ background: x.c1 }} /><span className="flex-1" style={{ background: x.c3 }} /><span className="flex-1" style={{ background: x.c2 }} /></div>
                    <p className="p-1.5">{x.nome}</p>
                  </button>
                ))}
              </div>
            </div>
            <div><p className="mb-2 text-sm font-semibold">Tema padrão</p><div className="flex gap-2">{(["claro", "escuro"] as const).map((t) => <Button key={t} size="sm" type="button" variant={tema === t ? "default" : "outline"} onClick={() => setTema(t)}>{t === "claro" ? "Claro" : "Escuro"}</Button>)}</div></div>
          </>}

          {passo === 2 && <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm">
                <thead><tr className="border-b text-left text-xs text-muted-foreground"><th className="p-2">Foto</th><th className="p-2">Nome</th><th className="p-2">Preço</th><th className="p-2">Descrição</th><th className="p-2">Dias</th><th /></tr></thead>
                <tbody>
                  {produtos.map((p, i) => (
                    <tr key={p.id} className="border-b align-top">
                      <td className="w-28 p-2">
                        <div className="relative h-16 w-24 overflow-hidden rounded-lg bg-muted">{p.foto_url && <img src={img(p.foto_url)} alt={p.nome} className="h-full w-full object-cover" />}
                          {p.foto_exemplo && <span className="absolute inset-x-0 bottom-0 bg-black/65 text-center text-[10px] font-bold text-white">foto de exemplo</span>}</div>
                        <button type="button" onClick={() => trocarFoto(i)} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold underline"><ImageUp size={12} />Trocar foto</button>
                      </td>
                      <td className="p-2"><Input aria-label="Nome" value={p.nome} onChange={(e) => upd(i, { nome: e.target.value })} /><Input aria-label="Categoria" className="mt-1 h-8 text-xs" value={p.categoria} onChange={(e) => upd(i, { categoria: e.target.value })} /></td>
                      <td className="w-28 p-2"><Input aria-label="Preço" type="number" step="0.01" value={p.preco} onChange={(e) => upd(i, { preco: Number(e.target.value) })} /></td>
                      <td className="p-2"><Textarea aria-label="Descrição" rows={2} value={p.descricao ?? ""} onChange={(e) => upd(i, { descricao: e.target.value })} /></td>
                      <td className="w-48 p-2"><div className="flex flex-wrap gap-1">{DIAS_CURTOS.map((dd, k) => { const on = p.dias.includes(k); return <button key={dd} type="button" aria-pressed={on} onClick={() => upd(i, { dias: on ? p.dias.filter((x) => x !== k) : [...p.dias, k].sort() })} className={`h-7 rounded px-1.5 text-[11px] font-semibold ${on ? "bg-primary text-primary-foreground" : "border"}`}>{dd}</button>; })}</div></td>
                      <td className="p-2"><Button type="button" size="icon" variant="ghost" aria-label={`Apagar ${p.nome}`} onClick={() => setProdutos(produtos.filter((_, k) => k !== i))}><Trash2 /></Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Button type="button" variant="outline" onClick={() => setProdutos([...produtos, { ...(produtos.at(-1) ?? modelo.produtos[0]), id: crypto.randomUUID(), nome: "Novo item", descricao: "", preco: 0, foto_url: null, foto_exemplo: false, tag: null, dias: [] }])}><Plus />Adicionar linha</Button>
          </>}

          {passo === 3 && <>
            <Button type="button" variant="outline" onClick={reescreverTudo} disabled={!!ocupado}><Wand2 />Reescrever com IA para este cliente</Button>
            <div className="grid gap-3">
              {TEXTOS.map(([k, l, longo]) => (
                <div key={k}><Label htmlFor={`t-${k}`}>{l}</Label>
                  {longo ? <Textarea id={`t-${k}`} className="mt-1" rows={3} value={textos[k] ?? ""} onChange={(e) => setTextos({ ...textos, [k]: e.target.value })} />
                    : <Input id={`t-${k}`} className="mt-1" value={textos[k] ?? ""} onChange={(e) => setTextos({ ...textos, [k]: e.target.value })} />}</div>
              ))}
            </div>
          </>}
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          {passo === 0 ? <Button asChild variant="ghost"><Link to="/painel" search={{ aba: "meus" }}><ChevronLeft />Cancelar</Link></Button>
            : <Button variant="ghost" onClick={() => setPasso(passo - 1)}><ChevronLeft />Voltar</Button>}
          {ocupado && <p role="status" className="flex items-center gap-2 text-sm"><Loader2 className="animate-spin" size={16} />{ocupado}</p>}
          {passo < 3
            ? <Button className="ml-auto h-11 px-8" disabled={!podeAvancar || !!ocupado} onClick={() => setPasso(passo + 1)}>Continuar</Button>
            : <Button className="ml-auto h-11 bg-accent px-8 text-accent-foreground hover:bg-accent/90" disabled={!!ocupado} onClick={criar}>Criar site</Button>}
        </div>
      </div>
    </Shell>
  );
}
