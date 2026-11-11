import { EditorValor } from "./ValorSite";
import { FONTES_SITE } from "@/lib/site/modelos";
import { PreviaFrame } from "./PreviaFrame";
import { EscolhaMenu, IconesCategorias } from "./MenuEscolha";
import { limparTextosProfissao, pacote, pacoteIaValido, profissaoDe } from "@/lib/site/profissao";
import { abasDaProfissao } from "@/lib/site/abas";
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Eye, GripVertical, Loader2, Plus, Save, Trash2, Wand2, Monitor, Smartphone, ChevronLeft, Maximize2, X } from "lucide-react";
import { Shell, HorariosEditor, Uploader, type Arquivo } from "@/components/painel/Comum";
import { Donos, Historico, MinhaSenha, MolduraDono } from "@/components/painel/Donos";
import { Pedidos } from "@/components/painel/Pedidos";
import { Orcamentos } from "@/components/painel/Orcamentos";
import { empresaDo } from "@/components/site/Seguranca";
import { CONDICOES_PADRAO, GARANTIA_PADRAO } from "@/lib/site/orcamento";
import { Promocoes } from "@/components/painel/Promocoes";
import { gerarDemos } from "@/lib/site/demoProdutos";
import { ImportarCsv, type NovoProdutoCsv, type ProdutoExistente } from "@/components/painel/ImportarCsv";
import { conferirNoBanco } from "@/lib/importacao";
import { UNIDADES } from "@/lib/site/produto";
import { FORMAS } from "@/lib/site/venda";
import { categoriasEmOrdem, mover, reordenar, subcategoriasEmOrdem, lerEstrutura, categoriasComEstrutura, subcategoriasComEstrutura, estruturaParaTexto, textoParaEstrutura } from "@/lib/site/ordem";
import { ArrowDown, ArrowUp } from "lucide-react";
import { ChaveDemonstracao } from "@/components/painel/Demonstracao";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { SiteView } from "@/components/site/SiteView";
import { FerramentasCores } from "@/components/site/Personalizador";
import { carregarBundle, enviarArquivo, salvarBundle } from "@/lib/admin";
import { gerarPacoteProfissao, melhorarFoto, reescreverTexto } from "@/lib/ai.functions";
import { MODELOS, getModelo, capaDoModelo, NOME_CAPA } from "@/lib/site/modelos";
import { DIAS_CURTOS, type Horarios } from "@/lib/site/horario";
import { img, slugify, type Produto, type Site, type SiteBundle } from "@/lib/site/tipos";
import { neonsPara, PALETAS_MODERNAS, type CoresExtra, type Trio } from "@/lib/site/cores";
import { CoresAvancadas } from "@/components/painel/CoresAvancadas";

function Moldura({ children, nome, dono }: { children: ReactNode; nome?: string; dono: boolean }) {
  if (dono) return <MolduraDono nome={nome}>{children}</MolduraDono>;
  return <Shell trilha={nome ? [{ rotulo: "Meus sites", aba: "meus" }, { rotulo: nome }] : undefined}>{children}</Shell>;
}

/** Shared site editor. `dono` hides agency-only fields (slug, domain, status, duplicates, owners). */
const STATUS_TXT: Record<string, string> = { rascunho: "Rascunho", previa: "Prévia", fechado: "Cliente fechado" };
const PAGS = ["Pix", "Dinheiro", "Cartão de crédito", "Cartão de débito"];
const SECOES: [string, string, boolean][] = [
  
  ["titulo_como", "Título Como funciona", false], ["titulo_sobre", "Título Sobre", false], ["sobre", "Texto Sobre", true],
  
  ["titulo_galeria", "Título Galeria", false], ["titulo_local", "Título Localização", false],
  ["titulo_faq", "Título Perguntas", false], ["botao_pedido", "Texto do botão principal (vazio = padrão da profissão)", false], ["titulo_final", "Título da chamada final", false], ["texto_final", "Texto da chamada final", true],
];

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return <section className="space-y-4 rounded-2xl border bg-card p-5"><h2 className="font-display text-lg font-bold">{titulo}</h2>{children}</section>;
}

export function EditorSite({ id, dono = false }: { id: string; dono?: boolean }) {
  const [b, setB] = useState<SiteBundle | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [sujo, setSujo] = useState(false);
  const [disp, setDisp] = useState<"desk" | "mob">("desk");
  const [cheia, setCheia] = useState(false);
  const [ia, setIa] = useState<string | null>(null);
  const [arrastando, setArrastando] = useState<number | null>(null);
  const [buscaProd, setBuscaProd] = useState("");
  const [limiteProd, setLimiteProd] = useState(30);
  const [aba, setAba] = useState("visao");
  const [precoSalvo, setPrecoSalvo] = useState<Map<string, number>>(new Map());
  const reescrever = useServerFn(reescreverTexto);
  const melhorar = useServerFn(melhorarFoto);

  useEffect(() => { carregarBundle(id).then((x) => { setB(x); setPrecoSalvo(new Map(x.produtos.map((p) => [p.id, Number(p.preco)]))); }).catch(() => toast.error("Não foi possível carregar o site")); }, [id]);
  // Profissão fora da lista: a IA monta o pacote dela assim que o dono para de digitar.
  const gerarPacote = useServerFn(gerarPacoteProfissao);
  useEffect(() => {
    const s0 = b?.site; if (!s0) return;
    const n = (s0.nicho ?? "").trim();
    if (s0.status === "fechado" || n.length < 3 || pacoteIaValido(s0) || profissaoDe(n) !== profissaoDe("", "", s0.tipo)) return;
    const t = setTimeout(async () => {
      try {
        const pk = await gerarPacote({ data: { nicho: n } }) as Record<string, unknown>;
        setB((atual) => !atual ? atual : (atual.site.nicho ?? "").trim() === n ? { ...atual, site: { ...atual.site, pacote_ia: pk as never, tipo: (pk.tipo as "pedido" | "agendamento") ?? atual.site.tipo } } : atual);
        setSujo(true);
      } catch (e) { toast.error((e as Error).message); }
    }, 1200);
    return () => clearTimeout(t);
  }, [b?.site.nicho]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!b) return <Moldura dono={dono}><p className="p-8 text-muted-foreground">Carregando…</p></Moldura>;
  const termoProd = buscaProd.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const filtradosProd = b.produtos.map((p, i) => [p, i] as const).filter(([p]) => !termoProd || `${p.nome} ${p.categoria} ${p.subcategoria ?? ""}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(termoProd));
  const listaEditor = { total: filtradosProd.length, itens: filtradosProd.slice(0, limiteProd) };

  const s = b.site;
  // Mantém a tela no mesmo lugar depois de cada troca (modelo, capa, cor, salvar): o dono não volta ao topo.
  const segurarRolagem = () => {
    if (typeof window === "undefined") return;
    const y = window.scrollY; const fim = performance.now() + 900;
    const volta = () => { if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior }); if (performance.now() < fim) requestAnimationFrame(volta); };
    requestAnimationFrame(volta);
  };
  const set = (patch: Partial<Site>) => {
    segurarRolagem();
    // Trocar a profissão troca tudo: textos da profissão anterior saem e o tipo segue o pacote novo.
    if (patch.nicho !== undefined && s.status !== "fechado" && (patch.nicho ?? "").trim().toLowerCase() !== (s.nicho ?? "").trim().toLowerCase()) {
      const pk = pacote({ ...s, ...patch });
      setB({ ...b, site: { ...s, ...patch, tipo: pk.tipo, pacote_ia: null }, textos: limparTextosProfissao(b.textos) }); setSujo(true); return;
    }
    setB({ ...b, site: { ...s, ...patch } }); setSujo(true);
  };
  const setProdutos = (produtos: Produto[]) => { setB({ ...b, produtos }); setSujo(true); };
  const setTexto = (k: string, v: string) => { setB({ ...b, textos: { ...b.textos, [k]: v } }); setSujo(true); };
  const trio: Trio = { c1: s.cor_principal ?? "#C0261E", c2: s.cor_fundo_escuro ?? "#2B1110", c3: s.cor_destaque ?? "#F0B429" };
  const m = getModelo(s.modelo_visual);
  const enviar = (f: File) => enviarArquivo(f, s.id);

  const salvar = async () => {
    segurarRolagem();
    setSalvando(true);
    try { await salvarBundle({ ...b, site: { ...s, slug: slugify(s.slug) || s.slug } }); setSujo(false); setPrecoSalvo(new Map(b.produtos.map((p) => [p.id, Number(p.preco)]))); toast.success("Alterações salvas"); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Falha ao salvar"); }
    finally { setSalvando(false); segurarRolagem(); }
  };

  const novoProduto = (): Produto => ({ id: crypto.randomUUID(), site_id: s.id, categoria: b.produtos.at(-1)?.categoria ?? (s.tipo === "agendamento" ? "Serviços" : "Pratos"), nome: "Novo item", descricao: "", preco: 0, a_partir_de: false, preco_texto: null, tag: null, dias: [], foto_url: null, foto_exemplo: false, ativo: true, ordem: b.produtos.length, unidade: null, preco_promocional: null, data_produto: null, mostrar_data: false, subcategoria: null, forma_venda: null, peso_unidade_g: null, codigo_barras: null });
  const importar = async (rows: NovoProdutoCsv[]) => {
    const novos: Produto[] = rows.map((r, k) => ({ ...novoProduto(), id: crypto.randomUUID(), ordem: b.produtos.length + k, nome: r.nome, descricao: r.descricao, preco: r.preco, preco_promocional: r.preco_promocional, unidade: r.unidade, categoria: r.categoria, subcategoria: r.subcategoria, foto_url: r.imagem }));
    const todos = [...b.produtos, ...novos];
    const nb = { ...b, produtos: reordenar(todos, categoriasEmOrdem(todos)) };
    const antes = new Set(b.produtos.map((p) => p.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()));
    await salvarBundle({ ...nb, site: { ...s, slug: slugify(s.slug) || s.slug } });
    const r = await conferirNoBanco(s.id, rows, antes);
    setB(await carregarBundle(s.id)); setSujo(false);
    return r;
  };
  /** Reorders and saves right away (owner asked for instant save). */
  const ordenarESalvar = async (produtos: Produto[]) => {
    const nb = { ...b, produtos: produtos.map((p, k) => ({ ...p, ordem: k })) };
    setB(nb);
    try { await salvarBundle({ ...nb, site: { ...s, slug: slugify(s.slug) || s.slug } }); setSujo(false); toast.success("Ordem salva"); }
    catch (e) { setSujo(true); toast.error(e instanceof Error ? e.message : "Falha ao salvar a ordem"); }
  };
  const moverCat = (de: number, para: number) => ordenarESalvar(reordenar(b.produtos, mover(categoriasEmOrdem(b.produtos), de, para)));
  const moverSub = (cat: string, de: number, para: number) => ordenarESalvar(reordenar(b.produtos, categoriasEmOrdem(b.produtos), { [cat]: mover(subcategoriasEmOrdem(b.produtos, cat), de, para) }));
  const upd = (i: number, patch: Partial<Produto>) => setProdutos(b.produtos.map((p, k) => (k === i ? { ...p, ...patch } : p)));

  const fotosDo = (tipo: string): Arquivo[] => b.fotos.filter((f) => f.tipo === tipo).map((f) => ({ ref: f.url, original: f.url_original ?? undefined }));
  const setFotosDo = (tipo: string, arr: Arquivo[]) => {
    const outras = b.fotos.filter((f) => f.tipo !== tipo);
    setB({ ...b, fotos: [...outras, ...arr.map((a, i) => ({ id: crypto.randomUUID(), site_id: s.id, tipo, url: a.ref, url_original: a.original ?? null, legenda: null, ordem: i }))] });
    setSujo(true);
  };
  const melhorarTipo = async (tipo: string) => {
    const arr = fotosDo(tipo); if (!arr.length) return;
    const out: Arquivo[] = [];
    for (let i = 0; i < arr.length; i++) {
      setIa(`Melhorando foto ${i + 1} de ${arr.length}…`);
      try { const r = await melhorar({ data: { ref: arr[i].original ?? arr[i].ref, siteId: s.id } }); out.push({ ref: r.ref, original: arr[i].original ?? arr[i].ref }); }
      catch (e) { out.push(arr[i]); toast.error(e instanceof Error ? e.message : "Falha"); }
    }
    setFotosDo(tipo, out); setIa(null);
  };
  const reescreverSecao = async (k: string, rotulo: string) => {
    setIa(`Reescrevendo ${rotulo.toLowerCase()}…`);
    try {
      const atual = k === "slogan" || k === "frase_marca" || k === "descricao" ? String(s[k] ?? "") : b.textos[k] ?? "";
      const r = await reescrever({ data: { secao: rotulo, atual, nome: s.nome, nicho: s.nicho ?? "" } });
      if (k === "slogan" || k === "frase_marca" || k === "descricao") set({ [k]: r.texto }); else setTexto(k, r.texto);
    } catch (e) { toast.error(e instanceof Error ? e.message : "Falha"); }
    finally { setIa(null); }
  };
  const BotaoIA = ({ k, rotulo }: { k: string; rotulo: string }) => dono ? null : (
    <button type="button" onClick={() => reescreverSecao(k, rotulo)} disabled={!!ia} className="inline-flex items-center gap-1 text-xs font-semibold text-accent-foreground underline decoration-accent decoration-2 underline-offset-2 disabled:opacity-50"><Wand2 size={12} />Reescrever com IA</button>
  );
  const estrutura = lerEstrutura(s.estrutura_categorias);
  const categorias = categoriasComEstrutura(b.produtos, estrutura).filter(Boolean);
  // Sidebar própria da profissão: só as abas que este site usa (nunca aba de comida fora de comida).
  const especificas = abasDaProfissao(pacote(s).id);
  const GRUPOS: [string, [string, string][]][] = [
    ["Site", [["visao", "Visão geral"], ["aparencia", "Aparência"], ["capa", "Textos da capa"], ["imagens", "Imagens"]]],
    [especificas.grupo, especificas.itens],
    ["Empresa", [["empresa", "Informações da empresa"], ["whatsapp", "WhatsApp"], ["agradecimento", "Mensagem de agradecimento"], ["assinatura", "Rodapé e copyright"]]],
    ["Administração", [["admins", "Administradores"], ["historico", "Histórico"], ["senha", "Minha senha"], ...(dono ? [] : [["config", "Publicação e configurações"] as [string, string]])]],
  ];
  const listaTexto = (k: string, titulo: string, dica: string) => (
    <Bloco titulo={titulo}><p className="text-sm text-muted-foreground">{dica}</p><Textarea rows={8} value={b.textos[k] ?? ""} onChange={(e) => setTexto(k, e.target.value)} /></Bloco>
  );
  const campoTexto = (k: string, label: string) => (
    <div><Label htmlFor={k}>{label}</Label><Input id={k} className="mt-1" value={b.textos[k] ?? ""} onChange={(e) => setTexto(k, e.target.value)} /></div>
  );
  const campoSite = (k: keyof Site, label: string, extra?: { placeholder?: string; type?: string }) => (
    <div><Label htmlFor={String(k)}>{label}</Label><Input id={String(k)} className="mt-1" type={extra?.type} placeholder={extra?.placeholder} value={String(s[k] ?? "")} onChange={(e) => set({ [k]: extra?.type === "number" ? Number(e.target.value) : e.target.value } as Partial<Site>)} /></div>
  );

  return (
    <Moldura dono={dono} nome={s.nome}>
      <div className="sticky top-16 z-20 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-2 px-4 py-2">
          {!dono && <Button asChild size="sm" variant="ghost"><Link to="/painel" search={{ aba: "meus" }}><ChevronLeft />Voltar para o Especialista</Link></Button>}
          <span className={`text-sm ${sujo ? "font-semibold text-accent" : "text-muted-foreground"}`}>{sujo ? "Alterações não salvas" : "Tudo salvo"}</span>
          {ia && <p role="status" className="flex items-center gap-2 text-sm"><Loader2 className="animate-spin" size={16} />{ia}</p>}
          <div className="ml-auto flex gap-2">
            <Button asChild size="sm" variant="outline"><a href={`/s/${s.slug}`}><Eye />Ver site</a></Button>
            <Button size="sm" onClick={salvar} disabled={salvando || !sujo} className="bg-accent text-accent-foreground hover:bg-accent/90">{salvando ? <Loader2 className="animate-spin" /> : <Save />}Salvar alterações</Button>
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1600px] gap-6 px-4 py-6 xl:grid-cols-[minmax(720px,1fr)_minmax(0,480px)] 2xl:grid-cols-[minmax(760px,1fr)_minmax(0,620px)]">
        <div className="pb-10 md:grid md:grid-cols-[210px_minmax(0,1fr)] md:gap-4">
          <nav aria-label="Administrador do site" className="mb-4 md:mb-0">
            <p className="mb-2 px-2 text-xs font-bold text-muted-foreground">Administrador</p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-3 md:sticky md:top-32 md:grid-cols-1">
              {GRUPOS.map(([g, itens]) => (
                <div key={g}>
                  <p className="px-3 pb-1 text-[11px] font-bold uppercase text-accent">{g}</p>
                  <ul className="flex flex-col gap-0.5">
                    {itens.map(([v, l]) => (
                      <li key={v}><button type="button" aria-current={aba === v ? "page" : undefined} onClick={() => setAba(v)}
                        className={`w-full rounded-lg px-3 py-1.5 text-left text-sm font-medium ${aba === v ? "bg-sidebar text-sidebar-foreground" : "hover:bg-muted"}`}>{l}</button></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
          <div className="min-w-0 space-y-4">
            {aba === "visao" && (
              <Bloco titulo="Visão geral">
                <p className="text-sm">{dono ? "Aqui você edita o conteúdo do seu site. Depois de mudar, clique em Salvar alterações." : "Resumo deste site. Escolha um item na barra lateral para editar."}</p>
                <ul className="grid gap-2 text-sm sm:grid-cols-2">
                  <li className="rounded-xl border p-3"><b>{b.produtos.filter((p) => p.ativo).length}</b> produtos ativos</li>
                  <li className="rounded-xl border p-3"><b>{categorias.length}</b> categorias</li>
                  <li className="rounded-xl border p-3"><b>{b.avaliacoes.length}</b> depoimentos</li>
                  <li className="rounded-xl border p-3"><b>{b.fotos.length}</b> imagens</li>
                  {!dono && <li className="rounded-xl border p-3">Status: <b>{STATUS_TXT[s.status] ?? s.status}</b></li>}
                  {!dono && <li className="rounded-xl border p-3">Quem administra: <b>{s.gestao === "cliente" ? "Cliente" : "Agência"}</b></li>}
                </ul>
                <Button asChild variant="outline" size="sm"><a href={`/s/${s.slug}`}><Eye />Ver site</a></Button>
              </Bloco>
            )}

            {aba === "aparencia" && (<>
              <Bloco titulo="1. Modelo visual">
                <p className="text-sm text-muted-foreground">Cada cartão mostra o desenho do modelo. Clique para ver o seu site de verdade na prévia ao lado; suas cores continuam as mesmas. Só vale ao apertar Salvar.</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {MODELOS.map((x) => { const capa = capaDoModelo(x.id); const ativo = s.modelo_visual === x.id; return (
                    <button key={x.id} type="button" aria-pressed={ativo} onMouseDown={(e) => e.preventDefault()} onClick={() => set({ modelo_visual: x.id, estilo_capa: capa, fonte_titulo: null, fonte_texto: null })} className={`overflow-hidden rounded-lg border-2 text-left text-xs font-semibold ${ativo ? "border-accent" : ""}`}>
                      <MiniEstrutura capa={capa ?? "modelo"} c1={x.c1} c2={x.c2} c3={x.c3} />
                      <p className="px-1.5 pt-1.5">{x.nome}</p>
                      <p className="px-1.5 pb-1.5 font-normal text-muted-foreground">{NOME_CAPA[capa ?? "modelo"]}</p>
                    </button>); })}
                </div>
              </Bloco>
              <Bloco titulo="2. Capa">
                {(() => { const g = ((s as { arte_grafite?: { letreiro?: string; sub?: string; frases?: string[] } | null }).arte_grafite) ?? null; const setG = (x: Partial<{ letreiro: string; sub: string; frases: string[] }>) => set({ arte_grafite: { letreiro: "", sub: "", frases: [], ...(g ?? {}), ...x } } as never); return (
                  <div className="grid gap-2 rounded-xl border p-3">
                    <p className="text-sm font-semibold">Arte grafite (faixas com o nome e frases de impacto, preto, vermelho e prata)</p>
                    <p className="text-xs text-muted-foreground">Deixe o letreiro vazio para desligar a arte.</p>
                    <div className="grid gap-2 sm:grid-cols-2"><Input aria-label="Letreiro" placeholder="Letreiro (ex.: nome da oficina)" value={g?.letreiro ?? ""} onChange={(e) => setG({ letreiro: e.target.value })} /><Input aria-label="Frase menor do letreiro" placeholder="Frase menor do letreiro" value={g?.sub ?? ""} onChange={(e) => setG({ sub: e.target.value })} /></div>
                    <Label>Frases de impacto (uma por linha)</Label>
                    <Textarea rows={5} value={(g?.frases ?? []).join("\n")} onChange={(e) => setG({ frases: e.target.value.split("\n") })} />
                  </div>); })()}
                <div><Label>Anúncios por fileira no PWA (celular)</Label><p className="text-xs text-muted-foreground">Só muda a lista no celular. O computador continua igual.</p><div className="mt-1 flex flex-wrap gap-2">{([[2, "2 anúncios"], [3, "3 anúncios"], [null, "Lista antiga"]] as const).map(([v, l]) => <Button key={l} size="sm" type="button" variant={(s.pwa_colunas ?? null) === v ? "default" : "outline"} onClick={() => set({ pwa_colunas: v })}>{l}</Button>)}</div></div>
                <div><Label>Estilo da imagem da capa</Label><p className="text-xs text-muted-foreground">A foto sempre aparece inteira, sem corte, em qualquer estilo.</p><div className="mt-1 flex flex-wrap gap-2">{([[null, "Do modelo"], ["degrade", "Degradê"], ["cartao", "Cartão foto"], ["cheia", "Foto cheia"], ["arredondado", "Arredondado com sombra"], ["dourada", "Moldura dourada"], ["imersiva", "Foto grande em degradê"]] as const).map(([v, l]) => <Button key={l} size="sm" type="button" variant={(s.estilo_capa ?? null) === v ? "default" : "outline"} onClick={() => set({ estilo_capa: v })}>{l}</Button>)}</div></div>
                <div><Label>Imagem da capa</Label><Uploader label="" enviar={enviar} itens={fotosDo("hero")} onChange={(a) => setFotosDo("hero", a)} /></div>
              </Bloco>
              <Bloco titulo="3. Menu de categorias">
                <p className="text-sm text-muted-foreground">Clique num modelo e veja na prévia ao lado na hora. Só fica valendo quando apertar Salvar.</p>
                <EscolhaMenu valor={s.menu_categorias ?? null} onChange={(v) => set({ menu_categorias: v })} />
                <div><Label>Ícones das categorias</Label><p className="text-xs text-muted-foreground">Sugeridos pela profissão do site. Troque se quiser.</p>
                  <div className="mt-1"><IconesCategorias site={s} nomes={(() => { const e = lerEstrutura(s.estrutura_categorias); const n: string[] = []; const add = (x?: string | null) => { if (x && !n.includes(x)) n.push(x); }; e.forEach((c) => { add(c.categoria); c.subcategorias.forEach(add); }); b.produtos.forEach((p) => { add(p.categoria); add(p.subcategoria); }); return n.slice(0, 80); })()} onChange={(v) => set({ icones_categorias: v } as never)} /></div></div>
              </Bloco>
              <Bloco titulo="4. Cores do site">
                <div className="site rounded-xl p-4" style={{ minHeight: 0 }}>
                  <FerramentasCores trio={trio} original={{ c1: m.c1, c2: m.c2, c3: m.c3 }} onChange={(t) => set({ cor_principal: t.c1, cor_destaque: t.c3, cor_fundo_escuro: t.c2 })} />
                </div>
                <div><Label>Paletas modernas</Label><p className="text-xs text-muted-foreground">Só trocam as cores do cliente se você clicar.</p>
                  <div className="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-4">{PALETAS_MODERNAS.map((p) => (
                    <button key={p.nome} type="button" onClick={() => set({ cor_principal: p.c1, cor_fundo_escuro: p.c2, cor_destaque: p.c3 })} className={`overflow-hidden rounded-lg border-2 text-xs font-semibold ${trio.c1 === p.c1 && trio.c3 === p.c3 ? "border-accent" : ""}`}>
                      <div className="flex h-6"><span className="flex-1" style={{ background: p.c1 }} /><span className="flex-1" style={{ background: p.c3 }} /><span className="flex-1" style={{ background: p.c2 }} /></div><p className="p-1.5">{p.nome}</p>
                    </button>))}</div>
                </div>
                {(() => { const x = (s.cores_extra ?? {}) as CoresExtra; const lista = neonsPara(trio.c3); const muda = (v?: string) => { const n = { ...x }; if (v) n.neon = v; else delete n.neon; set({ cores_extra: n }); }; return (
                  <div className="space-y-2 rounded-xl border p-3">
                    <label className="flex items-center gap-3 text-sm font-semibold"><Switch checked={!!x.neon} onCheckedChange={(v) => muda(v ? lista[0][1] : undefined)} />Linha fluorescente (destaque em botões, preços e chamadas)</label>
                    <p className="text-xs text-muted-foreground">As cores do cliente continuam mandando. A primeira opção é a que mais combina com a cor de destaque dele.</p>
                    {x.neon && <div className="flex flex-wrap gap-2">{lista.map(([n, c]) => <button key={c} type="button" aria-label={n} aria-pressed={x.neon === c} onClick={() => muda(c)} className={`flex items-center gap-1.5 rounded-full border px-2 py-1 text-xs font-semibold ${x.neon === c ? "ring-2 ring-accent" : ""}`}><span className="h-4 w-4 rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}` }} />{n}</button>)}</div>}
                  </div>); })()}
              </Bloco>
              <Bloco titulo="5. Cores do botão e das outras coisas">
                <CoresAvancadas valor={(s.cores_extra ?? {}) as CoresExtra} onChange={(v) => set({ cores_extra: v })} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2"><Label htmlFor="fall">Letra do site inteiro (títulos, textos, botões, cartões, rodapé e letreiro da capa)</Label><select id="fall" className="mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm" value={s.fonte_titulo && s.fonte_titulo === s.fonte_texto ? s.fonte_titulo : ""} onChange={(e) => set({ fonte_titulo: e.target.value || null, fonte_texto: e.target.value || null })}><option value="">Do modelo ({m.titulo})</option>{FONTES_SITE.map((f) => <option key={f} value={f}>{f}</option>)}</select></div><div><Label htmlFor="ft">Letra só dos títulos e do letreiro</Label><select id="ft" className="mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm" value={s.fonte_titulo ?? ""} onChange={(e) => set({ fonte_titulo: e.target.value || null })}><option value="">Do modelo ({m.titulo})</option>{FONTES_SITE.map((f) => <option key={f} value={f}>{f}</option>)}</select></div>
                  <div><Label htmlFor="fx">Letra só dos textos e botões</Label><select id="fx" className="mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm" value={s.fonte_texto ?? ""} onChange={(e) => set({ fonte_texto: e.target.value || null })}><option value="">Do modelo ({m.texto})</option>{FONTES_SITE.map((f) => <option key={f} value={f}>{f}</option>)}</select></div>
                </div>
                <div><Label>Tema padrão</Label><div className="mt-1 flex gap-2">{(["claro", "escuro"] as const).map((t) => <Button key={t} size="sm" type="button" variant={s.tema_padrao === t ? "default" : "outline"} onClick={() => set({ tema_padrao: t })}>{t === "claro" ? "Claro" : "Escuro"}</Button>)}</div></div>
              </Bloco>
            </>)}

            {aba === "imagens" && (<>
              <Bloco titulo="Logo"><Uploader label="Logo" multiplo={false} enviar={enviar} itens={s.logo_url ? [{ ref: s.logo_url }] : []} onChange={(a) => set({ logo_url: a[0]?.ref ?? null })} />
                <div className={`mt-3 grid gap-2 ${!s.logo_url ? "opacity-50" : ""}`}>
                  <label className="flex items-center gap-3 text-sm"><Switch disabled={!s.logo_url} checked={!!s.logo_url && s.logo_titulo} onCheckedChange={(v) => set({ logo_titulo: v })} />Usar o logo inteiro no lugar do nome (topo e capa)</label>
                  <label className="flex items-center gap-3 text-sm"><Switch disabled={!s.logo_url} checked={!!s.logo_url && s.logo_sobre} onCheckedChange={(v) => set({ logo_sobre: v })} />Mostrar o logo em "Nossa história"</label>
                </div>
              </Bloco>
              {([["hero", "Capa"], ["sobre", "Sobre"], ["galeria", "Galeria (até 6)"], ["print_maps", "Prints do Google Maps"]] as const).filter(([t]) => !(dono && t === "print_maps")).map(([t, l]) => (
                <Bloco key={t} titulo={l}>
                  <Uploader label="" enviar={enviar} itens={fotosDo(t)} onChange={(a) => setFotosDo(t, a)} />
                  {t !== "print_maps" && !dono && <Button type="button" size="sm" variant="outline" disabled={!!ia} onClick={() => melhorarTipo(t)}><Wand2 />Melhorar com IA</Button>}
                </Bloco>
              ))}
              <Bloco titulo="Vídeos do YouTube">
                {[0, 1].map((k) => { const v = ((s.videos as string[]) ?? []); return <Input key={k} placeholder="ID ou link do YouTube" value={v[k] ?? ""} onChange={(e) => { const n = [...v]; n[k] = e.target.value.match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/)?.[1] ?? e.target.value.trim(); set({ videos: n.filter(Boolean) }); }} />; })}
              </Bloco>
            </>)}

            {aba === "capa" && (
              <Bloco titulo="Textos da capa">
                {([["slogan", "Slogan"], ["frase_marca", "Frase da marca"], ["descricao", "Descrição"]] as const).map(([k, l]) => (
                  <div key={k}><div className="flex items-center justify-between"><Label htmlFor={k}>{l}</Label><BotaoIA k={k} rotulo={l} /></div><Textarea id={k} rows={2} className="mt-1" value={String(s[k] ?? "")} onChange={(e) => set({ [k]: e.target.value })} /></div>
                ))}
              </Bloco>
            )}

            {aba === "galeria" && <Bloco titulo="Galeria"><Uploader label="" enviar={enviar} itens={fotosDo("galeria")} onChange={(a) => setFotosDo("galeria", a)} /></Bloco>}
            {aba === "antes_depois" && <Bloco titulo="Antes e depois"><p className="text-sm text-muted-foreground">Envie em pares: primeiro a foto do antes, depois a do depois.</p><Uploader label="" enviar={enviar} itens={fotosDo("antes_depois")} onChange={(a) => setFotosDo("antes_depois", a)} /></Bloco>}
            {aba === "convenios" && listaTexto("convenios", "Convênios", "Um convênio por linha. Aparece no site em \"Convênios aceitos\".")}
            {aba === "equipe" && listaTexto("equipe", "Equipe", "Uma pessoa por linha, no formato: Nome — função. Aparece no site em \"Nossa equipe\".")}
            {aba === "agendamentos" && <Pedidos titulo="Agendamentos" siteId={s.id} nomeSite={s.nome} termica={false} auto={false} codigos={false} />}
            {(aba === "produtos" || aba === "servicos") && (<div className="space-y-3">
              {campoTexto("titulo_catalogo", "Título do catálogo")}{campoTexto("sub_catalogo", "Subtítulo do catálogo")}
              <label className="flex items-center gap-3 rounded-xl border p-3 text-sm"><Switch checked={s.mostrar_datas} onCheckedChange={(v) => set({ mostrar_datas: v })} />Mostrar data do produto no site (só nos produtos que têm data e "Mostrar data" ligado)</label>
              <ImportarCsv existentes={[...b.produtos, ...estrutura.flatMap((e): ProdutoExistente[] => e.subcategorias.length ? e.subcategorias.map((sb) => ({ nome: "", categoria: e.categoria, subcategoria: sb })) : [{ nome: "", categoria: e.categoria, subcategoria: null }])]} onConfirmar={importar} siteId={s.id} onDepois={async () => setB(await carregarBundle(s.id))} />
              <Button type="button" variant="outline" onClick={() => { setBuscaProd(""); setProdutos([novoProduto(), ...b.produtos]); toast.info("Produto novo no topo da lista. Preencha e clique em Salvar alterações."); }}><Plus />Adicionar produto</Button>
              {b.produtos.length > 30 && (
                <div className="flex flex-wrap items-center gap-2 rounded-xl border p-3">
                  <Input aria-label="Buscar produto no editor" placeholder="Buscar produto pelo nome, pasta ou subpasta" className="min-w-0 flex-1" value={buscaProd} onChange={(e) => { setBuscaProd(e.target.value); setLimiteProd(30); }} />
                  <span className="text-sm text-muted-foreground">{listaEditor.total} de {b.produtos.length} produtos</span>
                </div>
              )}
              {listaEditor.itens.map(([p, i]) => (
                <div key={p.id} draggable onDragStart={() => setArrastando(i)} onDragOver={(e) => e.preventDefault()}
                  onDrop={() => { if (arrastando === null || arrastando === i) return; const n = [...b.produtos]; const [x] = n.splice(arrastando, 1); n.splice(i, 0, x); setProdutos(n); setArrastando(null); }}
                  className={`rounded-2xl border bg-card p-4 ${!p.ativo ? "opacity-60" : ""}`}>
                  <div className="flex items-start gap-3">
                    <GripVertical className="mt-2 shrink-0 cursor-grab text-muted-foreground" aria-label="Arrastar para ordenar" />
                    <div className="w-20 shrink-0"><Uploader label="" multiplo={false} enviar={enviar} itens={p.foto_url ? [{ ref: p.foto_url }] : []} onChange={(a) => upd(i, { foto_url: a[0]?.ref ?? null, foto_exemplo: false })} />{p.foto_exemplo && <span className="mt-1 block rounded bg-accent/30 px-1 text-center text-[10px] font-bold">foto de exemplo</span>}</div>
                    <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
                      <Input aria-label="Nome" value={p.nome} onChange={(e) => upd(i, { nome: e.target.value })} />
                      <Input aria-label="Categoria" list="categorias-site" value={p.categoria} onChange={(e) => upd(i, { categoria: e.target.value })} />
                      <Input aria-label="Subcategoria" placeholder="Subcategoria (opcional)" list={`subs-${i}`} value={p.subcategoria ?? ""} onChange={(e) => upd(i, { subcategoria: e.target.value || null })} />
                      <datalist id={`subs-${i}`}>{subcategoriasComEstrutura(b.produtos, estrutura, p.categoria).map((x) => <option key={x} value={x} />)}</datalist>
                      <Textarea aria-label="Descrição" rows={2} className="sm:col-span-2" value={p.descricao ?? ""} onChange={(e) => upd(i, { descricao: e.target.value })} />
                      <div><Input aria-label="Preço" type="number" step="0.01" value={p.preco} onChange={(e) => upd(i, { preco: Number(e.target.value) })} />{precoSalvo.has(p.id) && precoSalvo.get(p.id) !== Number(p.preco) && <p className="mt-1 text-xs">Preço antigo: <s>{precoSalvo.get(p.id)!.toFixed(2).replace(".", ",")}</s> → novo: <b>{Number(p.preco).toFixed(2).replace(".", ",")}</b></p>}</div>
                      <Input aria-label="Preço promocional" type="number" step="0.01" placeholder="Preço promocional (opcional)" value={p.preco_promocional ?? ""} onChange={(e) => upd(i, { preco_promocional: e.target.value === "" ? null : Number(e.target.value) })} />
                      <select aria-label="Unidade" className="h-10 rounded-md border bg-background px-3 text-sm" value={p.unidade ?? ""} onChange={(e) => upd(i, { unidade: e.target.value || null })}>
                        <option value="">Unidade (não mostrar)</option>{UNIDADES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                      <select aria-label="Forma de venda" className="h-10 rounded-md border bg-background px-3 text-sm" value={p.forma_venda ?? ""} onChange={(e) => upd(i, { forma_venda: e.target.value || null })}>
                        <option value="">Forma de venda (automática)</option>{FORMAS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                      {p.forma_venda === "unidade_peso" && <Input aria-label="Peso médio de 1 unidade em gramas" type="number" min={1} placeholder="Peso médio de 1 unidade (g)" value={p.peso_unidade_g ?? ""} onChange={(e) => upd(i, { peso_unidade_g: e.target.value === "" ? null : Math.max(1, Math.round(Number(e.target.value))) })} />}
                      <Input aria-label="Código de barras (EAN)" inputMode="numeric" placeholder="Código de barras (EAN)" value={p.codigo_barras ?? ""} onChange={(e) => upd(i, { codigo_barras: e.target.value.replace(/\D/g, "") || null })} />
                      <div className="flex items-center gap-3"><Input aria-label="Data do produto" type="date" className="min-w-0 flex-1" value={p.data_produto ?? ""} onChange={(e) => upd(i, { data_produto: e.target.value || null })} />
                        <label className="flex shrink-0 items-center gap-2 text-sm"><Switch checked={p.mostrar_data} onCheckedChange={(v) => upd(i, { mostrar_data: v })} />Mostrar data</label></div>
                      <Input aria-label="Preço em texto" placeholder='Preço em texto (ex.: "Grátis")' value={p.preco_texto ?? ""} onChange={(e) => upd(i, { preco_texto: e.target.value || null })} />
                      <Input aria-label="Tag" placeholder='Tag (ex.: "Mais pedido")' value={p.tag ?? ""} onChange={(e) => upd(i, { tag: e.target.value || null })} />
                      <div className="flex items-center gap-4 text-sm">
                        <label className="flex items-center gap-2"><Checkbox checked={p.a_partir_de} onCheckedChange={(v) => upd(i, { a_partir_de: !!v })} />A partir de</label>
                        <label className="flex items-center gap-2"><Switch checked={p.ativo} onCheckedChange={(v) => upd(i, { ativo: v })} />{p.ativo ? "Ativado (aparece no site)" : "Desativado (some do site)"}</label>
                      </div>
                    </div>
                    <Button type="button" size="icon" variant="ghost" aria-label={`Excluir ${p.nome}`} onClick={() => { if (confirm(`Tirar o produto "${p.nome}" da loja? Ele só sai de vez quando você clicar em Salvar alterações.`)) setProdutos(b.produtos.filter((_, k) => k !== i)); }}><Trash2 /></Button>
                  </div>
                </div>
              ))}
              {listaEditor.total > listaEditor.itens.length && <Button type="button" variant="outline" className="w-full" onClick={() => setLimiteProd(limiteProd + 50)}>Mostrar mais produtos ({listaEditor.total - listaEditor.itens.length})</Button>}
              <datalist id="categorias-site">{categorias.map((c) => <option key={c} value={c} />)}</datalist>
              
            </div>)}

            {aba === "promocoes" && <Promocoes siteId={s.id} produtos={b.produtos} />}
            {aba === "categorias" && (
              <Bloco titulo="Categorias e subcategorias">
                <label className="block space-y-1 text-sm"><span className="font-semibold">Lista fixa de categorias da loja</span>
                  <span className="block text-muted-foreground">Uma categoria por linha. Subcategorias depois de dois-pontos, separadas por vírgula. Ex.: Padaria: Pães, Frios, Doces. Aparecem no site mesmo sem produto e são as únicas que a importação sugere.</span>
                  <textarea className="min-h-32 w-full rounded-md border bg-background p-2 text-sm" defaultValue={estruturaParaTexto(estrutura)} key={s.id} onBlur={(e) => set({ estrutura_categorias: textoParaEstrutura(e.target.value) })} /></label>
                <div className="space-y-2 rounded-xl border p-3">
                  <label className="flex items-center gap-3 text-sm"><Switch checked={s.mostrar_demo} onCheckedChange={(v) => set({ mostrar_demo: v })} />Mostrar produtos de demonstração</label>
                  <p className="text-xs text-muted-foreground">Aparecem só nas categorias e subcategorias vazias, marcados DEMONSTRAÇÃO, e nunca viram pedido. Somem sozinhos quando você cadastra ou importa um produto real ali. Agora: {s.mostrar_demo ? gerarDemos(b.produtos, estrutura, true).length : 0} na tela.</p>
                  <Button type="button" size="sm" variant="outline" disabled={!s.mostrar_demo} onClick={() => set({ mostrar_demo: false })}><Trash2 />Apagar todos os produtos de demonstração</Button>
                  <p className="text-xs text-muted-foreground">Depois clique em Salvar. Produtos reais não são apagados.</p>
                </div>
                <p className="text-sm text-muted-foreground">A ordem daqui é a ordem da loja. Use as setas ou digite a posição; salva na hora. Renomear muda todos os produtos juntos. Para pôr um produto numa subcategoria, preencha "Subcategoria" no produto.</p>
                {categoriasEmOrdem(b.produtos).length ? categoriasEmOrdem(b.produtos).map((c, ci) => {
                  const subs = subcategoriasEmOrdem(b.produtos, c);
                  return (
                    <div key={c} className="space-y-2 rounded-xl border p-3">
                      <div className="flex items-center gap-2">
                        <Input aria-label={`Posição da categoria ${c}`} type="number" min={1} max={categoriasEmOrdem(b.produtos).length} className="w-16 shrink-0" defaultValue={ci + 1} key={`${c}-${ci}`} onBlur={(e) => { const n = Number(e.target.value) - 1; if (n !== ci && n >= 0) moverCat(ci, Math.min(n, categoriasEmOrdem(b.produtos).length - 1)); }} />
                        <Input aria-label={`Categoria ${c}`} defaultValue={c} onBlur={(e) => { const n = e.target.value.trim(); if (n && n !== c) setProdutos(b.produtos.map((p) => p.categoria === c ? { ...p, categoria: n } : p)); }} />
                        <Button type="button" size="icon" variant="ghost" aria-label={`Subir ${c}`} disabled={ci === 0} onClick={() => moverCat(ci, ci - 1)}><ArrowUp /></Button>
                        <Button type="button" size="icon" variant="ghost" aria-label={`Descer ${c}`} disabled={ci === categoriasEmOrdem(b.produtos).length - 1} onClick={() => moverCat(ci, ci + 1)}><ArrowDown /></Button>
                        <span className="shrink-0 text-xs text-muted-foreground">{b.produtos.filter((p) => p.categoria === c).length} itens</span>
                      </div>
                      {subs.map((sb, si) => (
                        <div key={sb} className="ml-8 flex items-center gap-2">
                          <span className="w-6 shrink-0 text-right text-xs font-bold text-muted-foreground">{si + 1}.</span>
                          <Input aria-label={`Subcategoria ${sb}`} defaultValue={sb} onBlur={(e) => { const n = e.target.value.trim(); if (n && n !== sb) setProdutos(b.produtos.map((p) => p.categoria === c && p.subcategoria === sb ? { ...p, subcategoria: n } : p)); }} />
                          <Button type="button" size="icon" variant="ghost" aria-label={`Subir ${sb}`} disabled={si === 0} onClick={() => moverSub(c, si, si - 1)}><ArrowUp /></Button>
                          <Button type="button" size="icon" variant="ghost" aria-label={`Descer ${sb}`} disabled={si === subs.length - 1} onClick={() => moverSub(c, si, si + 1)}><ArrowDown /></Button>
                          <span className="shrink-0 text-xs text-muted-foreground">{b.produtos.filter((p) => p.categoria === c && p.subcategoria === sb).length} itens</span>
                        </div>
                      ))}
                    </div>
                  );
                }) : <p className="text-sm">Nenhuma categoria ainda. Crie um produto em Produtos.</p>}
              </Bloco>
            )}

            {aba === "colecoes" && (
              <Bloco titulo="Coleções por dia da semana">
                <p className="text-sm text-muted-foreground">Marque em que dias cada item aparece. Sem nenhum dia marcado, o item aparece todos os dias.</p>
                <label className="flex items-center gap-3 text-sm"><Switch checked={s.bloquear_por_dia} onCheckedChange={(v) => set({ bloquear_por_dia: v })} />Só permitir pedir os itens do dia</label>
                <label className="flex items-center gap-3 text-sm"><Switch checked={s.aceitar_encomendas} onCheckedChange={(v) => set({ aceitar_encomendas: v })} />Aceitar encomendas fora do horário (para o próximo dia de funcionamento)</label>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr><th className="p-2 text-left">Produto</th>{DIAS_CURTOS.map((d) => <th key={d} className="p-2">{d}</th>)}</tr></thead>
                    <tbody>
                      {b.produtos.map((p, i) => (
                        <tr key={p.id} className="border-t">
                          <td className="p-2 font-medium">{p.nome}</td>
                          {DIAS_CURTOS.map((d, k) => <td key={d} className="p-2 text-center"><Checkbox aria-label={`${p.nome} ${d}`} checked={p.dias.includes(k)} onCheckedChange={(v) => upd(i, { dias: v ? [...p.dias, k].sort() : p.dias.filter((x) => x !== k) })} /></td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Bloco>
            )}

            {aba === "sabores" && (
              <Bloco titulo="Sabores e recheios">
                <p className="text-sm text-muted-foreground">Uma opção por linha (sabores, recheios, tamanhos ou adicionais deste site). Deixe vazio se não usar.</p>
                <Textarea aria-label="Sabores e recheios" rows={8} value={b.textos.sabores ?? ""} onChange={(e) => setTexto("sabores", e.target.value)} />
              </Bloco>
            )}

            {aba === "diferenciais" && (
              <Bloco titulo="Diferenciais">
                <div><div className="flex items-center justify-between"><Label htmlFor="diferenciais">Um por linha: Título|texto</Label><BotaoIA k="diferenciais" rotulo="Diferenciais" /></div><Textarea id="diferenciais" rows={6} className="mt-1" value={b.textos.diferenciais ?? ""} onChange={(e) => setTexto("diferenciais", e.target.value)} /></div>
                <div className="grid gap-3 sm:grid-cols-2">{campoTexto("anos", "Anos de casa")}{campoTexto("clientes", "Clientes atendidos")}</div>
              </Bloco>
            )}

            {aba === "instagram" && (
              <Bloco titulo="Instagram e redes">
                <div className="grid gap-3 sm:grid-cols-2">{campoSite("instagram", "Instagram", { placeholder: "@empresa" })}{campoSite("facebook", "Facebook (opcional)")}{campoSite("telegram", "Telegram (opcional)")}</div>
              </Bloco>
            )}

            {aba === "depoimentos" && (
              <Bloco titulo="Depoimentos">
                {campoTexto("titulo_avaliacoes", "Título da seção")}
                <div className="grid gap-3 sm:grid-cols-2">{campoSite("nota_google", "Nota no Google", { type: "number" })}{campoSite("total_avaliacoes", "Total de avaliações", { type: "number" })}</div>
                {b.avaliacoes.some((a) => (a as { exemplo?: boolean }).exemplo) && <p role="alert" className="rounded-xl border-2 border-destructive p-3 text-sm font-semibold">Atenção: os depoimentos marcados como EXEMPLO são só para mostrar o desenho da seção. Troque todos por depoimentos reais de clientes antes de publicar o site.</p>}
                {b.avaliacoes.map((a, i) => (
                  <div key={a.id} className="grid gap-2 rounded-xl border p-3 sm:grid-cols-3">
                    {(a as { exemplo?: boolean }).exemplo && <label className="flex items-center gap-2 text-xs font-bold text-destructive sm:col-span-3"><Switch checked onCheckedChange={() => { setB({ ...b, avaliacoes: b.avaliacoes.map((x, k) => k === i ? { ...x, exemplo: false } as typeof x : x) }); setSujo(true); }} />EXEMPLO para trocar (desligue quando o texto for de um cliente real)</label>}
                    <div className="flex items-center gap-2 text-sm sm:col-span-3">Estrelas:{[1, 2, 3, 4, 5].map((n) => <Button key={n} size="sm" type="button" variant={a.estrelas === n ? "default" : "outline"} onClick={() => { setB({ ...b, avaliacoes: b.avaliacoes.map((x, k) => k === i ? { ...x, estrelas: n } : x) }); setSujo(true); }}>{n}</Button>)}</div>
                    <Textarea aria-label="Texto" rows={2} className="sm:col-span-3" value={a.texto} onChange={(e) => { setB({ ...b, avaliacoes: b.avaliacoes.map((x, k) => k === i ? { ...x, texto: e.target.value } : x) }); setSujo(true); }} />
                    <Input aria-label="Autor" value={a.autor} onChange={(e) => { setB({ ...b, avaliacoes: b.avaliacoes.map((x, k) => k === i ? { ...x, autor: e.target.value } : x) }); setSujo(true); }} />
                    <Input aria-label="Quando" value={a.quando ?? ""} onChange={(e) => { setB({ ...b, avaliacoes: b.avaliacoes.map((x, k) => k === i ? { ...x, quando: e.target.value } : x) }); setSujo(true); }} />
                    <Button type="button" variant="ghost" onClick={() => { setB({ ...b, avaliacoes: b.avaliacoes.filter((_, k) => k !== i) }); setSujo(true); }}><Trash2 />Remover</Button>
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={() => { setB({ ...b, avaliacoes: [...b.avaliacoes, { id: crypto.randomUUID(), site_id: s.id, texto: "", autor: "", quando: "há 1 semana", estrelas: 5, exemplo: false }] }); setSujo(true); }}><Plus />Adicionar depoimento</Button>
              </Bloco>
            )}

            {aba === "empresa" && (<>
              {!dono && <EditorValor siteId={s.id} />}
              <Bloco titulo="Dados">
                <div className="grid gap-3 sm:grid-cols-2">
                  {campoSite("nome", "Nome")}{campoSite("nicho", "Nicho")}
                  {campoSite("razao_social", "Razão social (rodapé)")}{campoSite("cnpj", "CNPJ (rodapé)", { placeholder: "00.000.000/0000-00" })}{campoSite("email", "E-mail (rodapé e orçamento)", { placeholder: "contato@empresa.com" })}<div><Label>Ano de início (rodapé ©)</Label><Input type="number" min={1900} max={2100} value={s.ano_inicio ?? ""} onChange={(e) => set({ ano_inicio: e.target.value ? Number(e.target.value) : null })} /></div>
                  {campoSite("telefone_fixo", "Telefone fixo (rodapé)", { placeholder: "(11) 0000-0000" })}
                  <div><Label>Tipo</Label><div className="mt-1 flex gap-2">{(["pedido", "agendamento"] as const).map((t) => <Button key={t} type="button" size="sm" variant={s.tipo === t ? "default" : "outline"} onClick={() => set({ tipo: t })}>{t === "pedido" ? "Pedido" : "Agendamento"}</Button>)}</div></div>
                </div>
              </Bloco>
              <Bloco titulo="Endereço e horários">
                {campoSite("endereco", "Endereço")}{campoSite("link_maps", "Link do Google Maps")}
                <label className={`flex items-center gap-3 text-sm ${!s.endereco ? "opacity-50" : ""}`}><Switch disabled={!s.endereco} checked={!!s.endereco && s.mostrar_mapa} onCheckedChange={(v) => set({ mostrar_mapa: v })} />Mostrar mapa no site{!s.endereco && " (preencha o endereço)"}</label>
                <HorariosEditor valor={(s.horarios ?? {}) as Horarios} onChange={(h) => set({ horarios: h })} />
                <div className="flex flex-wrap gap-6 pt-2">
                  <label className="flex items-center gap-2 text-sm"><Switch checked={s.entrega} onCheckedChange={(v) => set({ entrega: v })} />Entrega</label>
                  <label className="flex items-center gap-2 text-sm"><Switch checked={s.retirada} onCheckedChange={(v) => set({ retirada: v })} />Retirada</label>
                </div>
                <div className="flex flex-wrap gap-4">{PAGS.map((p) => { const lista = (s.formas_pagamento as string[]) ?? []; return <label key={p} className="flex items-center gap-2 text-sm"><Checkbox checked={lista.includes(p)} onCheckedChange={(v) => set({ formas_pagamento: v ? [...lista, p] : lista.filter((x) => x !== p) })} />{p}</label>; })}</div>
              </Bloco>
              <Bloco titulo="Seções do site">
                {SECOES.map(([k, l, longo]) => (
                  <div key={k}>
                    <div className="flex items-center justify-between"><Label htmlFor={k}>{l}</Label>{longo && <BotaoIA k={k} rotulo={l} />}</div>
                    {longo ? <Textarea id={k} rows={3} className="mt-1" value={b.textos[k] ?? ""} onChange={(e) => setTexto(k, e.target.value)} />
                      : <Input id={k} className="mt-1" value={b.textos[k] ?? ""} onChange={(e) => setTexto(k, e.target.value)} />}
                  </div>
                ))}
              </Bloco>
              <Bloco titulo="Perguntas frequentes">
                {b.perguntas.map((q, i) => (
                  <div key={q.id} className="space-y-2 rounded-xl border p-3">
                    <Input aria-label="Pergunta" value={q.pergunta} onChange={(e) => { setB({ ...b, perguntas: b.perguntas.map((x, k) => k === i ? { ...x, pergunta: e.target.value } : x) }); setSujo(true); }} />
                    <Textarea aria-label="Resposta" rows={2} value={q.resposta} onChange={(e) => { setB({ ...b, perguntas: b.perguntas.map((x, k) => k === i ? { ...x, resposta: e.target.value } : x) }); setSujo(true); }} />
                    <Button type="button" size="sm" variant="ghost" onClick={() => { setB({ ...b, perguntas: b.perguntas.filter((_, k) => k !== i) }); setSujo(true); }}><Trash2 />Remover</Button>
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={() => { setB({ ...b, perguntas: [...b.perguntas, { id: crypto.randomUUID(), site_id: s.id, pergunta: "", resposta: "", ordem: b.perguntas.length }] }); setSujo(true); }}><Plus />Adicionar pergunta</Button>
              </Bloco>
            </>)}

            {aba === "whatsapp" && (
              <Bloco titulo="WhatsApp">
                <p className="text-sm text-muted-foreground">Número que recebe os pedidos e agendamentos. Só números, com 55 e DDD.</p>
                {campoSite("whatsapp", "WhatsApp", { placeholder: "5511999999999" })}
              </Bloco>
            )}

            {aba === "agradecimento" && (
              <Bloco titulo="Mensagem de agradecimento">
                <p className="text-sm text-muted-foreground">Aparece para o cliente logo depois de enviar o pedido ou agendamento.</p>
                <Textarea aria-label="Mensagem de agradecimento" rows={3} placeholder="Obrigado pela preferência! Já já respondemos no WhatsApp." value={b.textos.agradecimento ?? ""} onChange={(e) => setTexto("agradecimento", e.target.value)} />
              </Bloco>
            )}

            {aba === "assinatura" && (
              <Bloco titulo="Assinatura do rodapé">
                <p className="text-sm text-muted-foreground">Linha pequena no fim do site. Deixe vazio para não mostrar.</p>
                <Input aria-label="Assinatura do rodapé" placeholder="Ex.: © 2026 Nome da empresa" value={b.textos.assinatura ?? ""} onChange={(e) => setTexto("assinatura", e.target.value)} />
                <p className="rounded-xl bg-muted/50 p-3 text-sm">O copyright "© ano {s.nome || "nome do site"} — Todos os direitos reservados" sai sozinho, com o ano automático.</p>
                {!dono && <label className="flex items-center gap-3 text-sm"><Switch checked={s.mostrar_assinatura} onCheckedChange={(v) => set({ mostrar_assinatura: v })} />Mostrar "Site criado por Link MR Store" abaixo do copyright</label>}
              </Bloco>
            )}

            {aba === "admins" && (dono ? (
              <Bloco titulo="Administradores">
                <p className="text-sm">Você é administrador deste site. Para incluir ou trocar quem administra, fale com a agência.</p>
              </Bloco>
            ) : (<>
              <Bloco titulo="Quem administra este site">
                <div className="grid gap-2 sm:grid-cols-2">
                  {([["agencia", "Agência administra", "O cliente não recebe o administrador. Só a agência edita, com acesso total."], ["cliente", "Cliente administra", "O dono entra com e-mail e senha e edita só o conteúdo do site dele. Publicação e demonstração ficam com a agência."]] as const).map(([v, t, d]) => (
                    <button key={v} type="button" aria-pressed={s.gestao === v} onClick={() => set({ gestao: v })} className={`rounded-xl border-2 p-3 text-left ${s.gestao === v ? "border-accent bg-accent/10" : ""}`}>
                      <p className="font-bold">{t}</p><p className="mt-1 text-xs text-muted-foreground">{d}</p>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">Clique em Salvar alterações para valer.</p>
              </Bloco>
              <Bloco titulo="Contato do dono">
                <div className="grid gap-3 sm:grid-cols-2">{campoSite("dono_nome", "Nome do dono")}{campoSite("dono_telefone", "Telefone do dono", { placeholder: "5511999999999" })}</div>
                {!s.dono_nome && !s.dono_telefone && <p className="rounded-xl border border-dashed p-3 text-sm text-muted-foreground">Nenhum contato do dono preenchido ainda.</p>}
              </Bloco>
              {s.gestao !== "cliente" && <p className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">Agência administra: o login do cliente fica bloqueado, mesmo que exista. Escolha "Cliente administra" e salve para liberar.</p>}
              <Donos siteId={s.id} />
            </>))}

            {aba === "historico" && <Historico siteId={s.id} />}
            {aba === "orcamentos" && <Orcamentos siteId={s.id} slug={s.slug} empresa={empresaDo(s)} validadePadrao={s.orcamento_validade || 7} condicoes={s.orcamento_condicoes ?? CONDICOES_PADRAO} garantia={s.orcamento_garantia ?? GARANTIA_PADRAO} onConfig={(c) => set(c)} />}
            {aba === "pedidos" && <Pedidos siteId={s.id} nomeSite={s.nome} termica={s.impressao_termica} auto={s.impressao_auto} codigos={s.impressao_codigos} modoBarras={(s.codigo_barras_modo ?? "pedido") as "off" | "pedido" | "produto"} />}
            {aba === "impressao" && (
              <Bloco titulo="Impressão térmica (não fiscal)">
                <p className="text-sm text-muted-foreground">Vale só para este site. O pedido sempre vai para o WhatsApp da loja e fica salvo em Pedidos. Depois de mudar, clique em Salvar alterações.</p>
                <label className="flex items-center gap-3 text-sm"><Switch checked={s.impressao_termica} onCheckedChange={(v) => set({ impressao_termica: v, impressao_auto: v ? s.impressao_auto : false })} />Impressão térmica</label>
                <label className={`flex items-center gap-3 text-sm ${!s.impressao_termica ? "opacity-50" : ""}`}><Switch disabled={!s.impressao_termica} checked={s.impressao_termica && s.impressao_auto} onCheckedChange={(v) => set({ impressao_auto: v })} />Imprimir automático ao receber pedido</label>
                <p className="text-sm text-muted-foreground">Todo papel de pedido sai com QR Code (compra inteira: itens, quantidades, preços e total).</p>
                <label className="flex items-center gap-3 text-sm"><Switch checked={s.codigo_barras_modo !== "off"} onCheckedChange={(v) => set({ codigo_barras_modo: v ? "pedido" : "off" })} />Código de barras no papel</label>
                {s.codigo_barras_modo !== "off" && <div className="flex flex-wrap gap-2">{([["pedido", "Compra e total"], ["produto", "Cada produto"]] as const).map(([v, l]) => <Button key={v} type="button" size="sm" variant={s.codigo_barras_modo === v ? "default" : "outline"} onClick={() => set({ codigo_barras_modo: v })}>{l}</Button>)}</div>}
                {s.codigo_barras_modo === "pedido" && <p className="text-xs text-muted-foreground">Um código só, com o número do pedido.</p>}
                {s.codigo_barras_modo === "produto" && <p className="text-xs text-muted-foreground">Ao lado de cada item sai o código de barras cadastrado no produto (campo "Código de barras" em Produtos). Produto sem código sai sem código, e o aviso mostra quais são.</p>}
                <p className="text-xs text-muted-foreground">A impressão automática só funciona com a aba Pedidos aberta no computador ou tablet do balcão, ligado à impressora 58mm ou 80mm. O celular do cliente nunca imprime na loja.</p>
              </Bloco>
            )}
            {aba === "senha" && <MinhaSenha />}

            {aba === "config" && !dono && (
              <Bloco titulo="Publicação">
                <p className="rounded-xl bg-muted/50 p-3 text-sm">Publicar deixa o site aberto no link <b>/s/{s.slug}</b>. O cliente e os visitantes veem só o site. A agência vê, além disso, a barra de administrador no topo.</p>
                <div><Label>Status</Label><div className="mt-1 flex flex-wrap gap-2">{([["rascunho", "Rascunho"], ["previa", "Prévia"], ["fechado", "Cliente fechado"]] as const).map(([v, l]) => <Button key={v} type="button" size="sm" variant={s.status === v ? "default" : "outline"} onClick={() => { if (v !== "rascunho" && v !== s.status && s.mostrar_demo && gerarDemos(b.produtos, estrutura, true).length && !window.confirm("Ainda tem produtos de demonstração, apagar antes de publicar?\n\nOK = apagar a demonstração e continuar. Cancelar = não mudar.")) return; set({ status: v, ...(v !== "rascunho" && s.mostrar_demo ? { mostrar_demo: false } : {}), mostrar_personalizador: v === "previa" ? true : v === "fechado" ? false : s.mostrar_personalizador }); }}>{l}</Button>)}</div>
                  <p className="mt-1 text-xs text-muted-foreground">Rascunho: ninguém de fora vê. Prévia: o cliente vê e pode testar cores. Cliente fechado: site final, sem testar cores.</p></div>
                <ChaveDemonstracao siteId={s.id} />
                {campoSite("slug", "Endereço do site (/s/...)")}
                {campoSite("dominio_cliente", "Domínio do cliente", { placeholder: "empresa.com.br" })}
                <details className="rounded-xl border bg-muted/40 p-4 text-sm">
                  <summary className="cursor-pointer font-semibold">Como ligar o domínio do cliente</summary>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
                    <li>Preencha o campo acima com o domínio (ex.: empresa.com.br) e salve.</li>
                    <li>Nas configurações deste projeto, em Domínios, clique em Conectar domínio e adicione <b>empresa.com.br</b> e também <b>www.empresa.com.br</b>.</li>
                    <li>No registrador do cliente (Registro.br, GoDaddy, Hostinger…), crie dois registros A: nome <b>@</b> e nome <b>www</b>, ambos com o valor <b>185.158.133.1</b>.</li>
                    <li>Crie o registro TXT <b>_lovable</b> com o código de verificação mostrado na tela de conexão.</li>
                    <li>Apague registros A ou CNAME antigos desses nomes. A propagação leva de minutos a 72 horas; o cadeado (https) é gerado sozinho.</li>
                    <li>Importante: não defina nenhum domínio como principal, senão os outros domínios são redirecionados para ele.</li>
                  </ol>
                </details>
                {campoSite("prefixo_pedido", "Prefixo do código do pedido")}
                <label className="flex items-center gap-3 text-sm"><Switch checked={s.eh_modelo} onCheckedChange={(v) => set({ eh_modelo: v })} />Usar como modelo (aparece com o selo Modelo e o botão "Usar este modelo")</label>
                <label className="flex items-center gap-3 text-sm"><Switch checked={s.mostrar_personalizador} onCheckedChange={(v) => set({ mostrar_personalizador: v })} />Mostrar personalizador de cores</label>
                <Uploader label="Imagem de compartilhamento" multiplo={false} enviar={enviar} itens={s.og_image_url ? [{ ref: s.og_image_url }] : []} onChange={(a) => set({ og_image_url: a[0]?.ref ?? null })} />
              </Bloco>
            )}
          </div>
        </div>

        <div className="hidden min-w-0 xl:block">
          <div className="sticky top-32">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-muted-foreground">Visualização ao vivo</p>
              <div className="flex items-center gap-1">
                <Button size="icon" variant={disp === "desk" ? "default" : "ghost"} aria-label="Computador" onClick={() => setDisp("desk")}><Monitor /></Button>
                <Button size="icon" variant={disp === "mob" ? "default" : "ghost"} aria-label="Celular" onClick={() => setDisp("mob")}><Smartphone /></Button>
                <Button size="sm" variant="outline" onClick={() => setCheia(true)}><Maximize2 />Abrir em tela cheia</Button>
              </div>
            </div>
            <div className={`mx-auto h-[calc(100vh-11rem)] overflow-hidden rounded-2xl border bg-background shadow-xl ${disp === "mob" ? "max-w-[390px]" : ""}`}>
              <PreviaFrame key={disp} largura={disp === "mob" ? 390 : 1280}>
                <SiteView bundle={{ ...b, produtos: b.produtos.filter((p) => p.ativo) }} preview trio={trio} />
              </PreviaFrame>
            </div>
          </div>
        </div>
      </div>
      {!cheia && <Button type="button" onClick={() => { setDisp("mob"); setCheia(true); }} className="fixed bottom-4 right-4 z-40 shadow-xl xl:hidden"><Eye />Ver prévia</Button>}
      {cheia && (
        <div role="dialog" aria-modal="true" aria-label="Site em tela cheia" className="fixed inset-0 z-[100] flex flex-col bg-background">
          <div className="flex items-center justify-between gap-2 border-b p-2">
            <div className="flex gap-1">
              <Button size="sm" variant={disp === "desk" ? "default" : "ghost"} onClick={() => setDisp("desk")}><Monitor />Computador</Button>
              <Button size="sm" variant={disp === "mob" ? "default" : "ghost"} onClick={() => setDisp("mob")}><Smartphone />Celular</Button>
            </div>
            <Button size="sm" variant="outline" onClick={() => setCheia(false)}><X />Fechar tela cheia</Button>
          </div>
          <div className={`mx-auto min-h-0 w-full flex-1 ${disp === "mob" ? "max-w-[390px] border-x" : ""}`}>
            <PreviaFrame key={`cheia-${disp}`} largura={disp === "mob" ? 390 : 1280}>
              <SiteView bundle={{ ...b, produtos: b.produtos.filter((p) => p.ativo) }} preview trio={trio} />
            </PreviaFrame>
          </div>
        </div>
      )}

    </Moldura>
  );
}

/** Miniatura leve: desenho só com blocos de cor mostrando a estrutura de cada formato de capa. */
function MiniEstrutura({ capa, c1, c2, c3 }: { capa: string; c1: string; c2: string; c3: string }) {
  const claro = `color-mix(in srgb, ${c2} 10%, white)`;
  const foto = `linear-gradient(135deg, color-mix(in srgb, ${c1} 55%, white), color-mix(in srgb, ${c3} 45%, white))`;
  const texto = (cor: string) => (<div className="flex flex-col gap-0.5"><span className="h-1.5 w-2/3 rounded-full" style={{ background: cor }} /><span className="h-1 w-1/2 rounded-full opacity-60" style={{ background: cor }} /><span className="mt-0.5 h-2 w-1/3 rounded-sm" style={{ background: c3 }} /></div>);
  const logo = <span className="h-3 w-3 shrink-0 rounded-full border border-white/70" style={{ background: c3 }} />;
  let capaEl: React.ReactNode;
  if (capa === "degrade" || capa === "imersiva") capaEl = (
    <div className="relative h-16 overflow-hidden rounded-sm" style={{ background: c2 }}>
      <div className={`absolute inset-y-0 right-0 ${capa === "imersiva" ? "w-3/4" : "w-1/2"}`} style={{ background: foto }} />
      <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${c2} 35%, transparent ${capa === "imersiva" ? "75%" : "60%"})` }} />
      <div className="relative flex h-full w-1/2 flex-col justify-center gap-1 px-1.5">{logo}{texto(claro)}</div>
    </div>);
  else if (capa === "cheia") capaEl = (<div className="flex flex-col gap-1"><div className="h-11 rounded-sm" style={{ background: foto }} /><div className="px-1">{texto(c2)}</div></div>);
  else if (capa === "cartao") capaEl = (<div className="flex h-16 items-center justify-center rounded-sm" style={{ background: c2 }}><div className="flex w-3/4 flex-col gap-1 rounded-md bg-white p-1 shadow"><div className="h-6 rounded-sm" style={{ background: foto }} />{texto(c2)}</div></div>);
  else if (capa === "arredondado") capaEl = (<div className="flex h-16 items-center gap-1.5 px-1"><div className="flex-1">{texto(c2)}</div><div className="h-12 w-1/2 rounded-xl shadow-md" style={{ background: foto }} /></div>);
  else if (capa === "dourada") capaEl = (<div className="flex h-16 items-center gap-1.5 px-1"><div className="flex-1">{texto(c2)}</div><div className="h-12 w-1/2 rounded-sm p-0.5" style={{ background: "linear-gradient(135deg,#b8862b,#f3d27a,#b8862b)" }}><div className="h-full w-full rounded-sm" style={{ background: foto }} /></div></div>);
  else capaEl = (<div className="flex h-16 items-center gap-1.5 rounded-sm px-1.5" style={{ background: `linear-gradient(90deg, ${c2}, ${c1})` }}><div className="flex-1">{texto(claro)}</div><div className="h-10 w-2/5 rounded-sm" style={{ background: foto }} /></div>);
  return (
    <div aria-hidden className="pointer-events-none flex aspect-[4/5] flex-col gap-1 p-1.5" style={{ background: claro }}>
      <div className="flex h-3 items-center justify-between rounded-sm px-1" style={{ background: c2 }}>{logo}<span className="h-1 w-8 rounded-full opacity-70" style={{ background: claro }} /></div>
      {capaEl}
      <div className="flex justify-between px-0.5">{[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-3 rounded-full" style={{ background: i % 2 ? c1 : c3 }} />)}</div>
      <div className="grid flex-1 grid-cols-2 gap-1">{[0, 1].map((i) => (<div key={i} className="flex flex-col gap-0.5 rounded-sm bg-white p-0.5 shadow-sm"><span className="flex-1 rounded-sm" style={{ background: `color-mix(in srgb, ${c1} 25%, white)` }} /><span className="h-1 w-3/4 rounded-full" style={{ background: c2, opacity: .3 }} /><span className="h-2 w-2 self-end rounded-sm" style={{ background: c1 }} /></div>))}</div>
    </div>
  );
}

/** Miniatura de site (topo, capa, categorias, produtos e botão) para escolher o modelo visual. */
function MiniSite({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  const claro = `color-mix(in srgb, ${c2} 12%, white)`;
  return (
    <div aria-hidden className="pointer-events-none flex aspect-[4/5] flex-col gap-1 p-1.5" style={{ background: claro }}>
      <div className="flex h-3 items-center justify-between rounded-sm px-1" style={{ background: c2 }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: c3 }} /><span className="h-1 w-6 rounded-full opacity-70" style={{ background: claro }} />
      </div>
      <div className="flex h-10 flex-col justify-center gap-0.5 rounded-sm px-1.5" style={{ background: `linear-gradient(90deg, ${c2}, ${c1})` }}>
        <span className="h-1.5 w-10 rounded-full" style={{ background: claro }} />
        <span className="h-1 w-7 rounded-full opacity-60" style={{ background: claro }} />
        <span className="mt-0.5 h-2 w-8 rounded-sm" style={{ background: c3 }} />
      </div>
      <div className="flex justify-between px-0.5">{[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-3 rounded-full" style={{ background: i % 2 ? c1 : c3 }} />)}</div>
      <div className="grid flex-1 grid-cols-2 gap-1">
        {[0, 1].map((i) => (
          <div key={i} className="flex flex-col gap-0.5 rounded-sm bg-background p-0.5 shadow-sm">
            <span className="flex-1 rounded-sm" style={{ background: `color-mix(in srgb, ${c1} 25%, white)` }} />
            <span className="h-1 w-3/4 rounded-full bg-foreground/30" />
            <span className="flex items-center justify-between"><span className="h-1 w-4 rounded-full" style={{ background: c3 }} /><span className="h-2 w-2 rounded-sm" style={{ background: c1 }} /></span>
          </div>
        ))}
      </div>
      <span className="h-2.5 rounded-sm" style={{ background: c3 }} />
    </div>
  );
}
