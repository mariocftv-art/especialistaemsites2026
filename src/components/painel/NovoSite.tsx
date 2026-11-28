import { logoIniciais } from "@/lib/site/logo";
import { marcaDaProfissao } from "@/lib/site/profissao";
import { siteExemploDoModelo } from "@/lib/site/exemplos";
import { limparTextosProfissao, pacote, profissaoDe } from "@/lib/site/profissao";
import { useEffect, useMemo, useRef, useState } from "react";
import { useConfig } from "./Configuracoes";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { definirLoginSite } from "@/lib/donos.functions";

/** Agency start login shown on every new site; not a client owner. */
const LOGIN_INICIAL = "mariocftv@gmail.com";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Wand2, Rocket, Loader2, Check, Eye, CreditCard } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { HorariosEditor, Uploader, type Arquivo } from "./Comum";
import { enviarArquivo } from "@/lib/admin";
import { analisarEmpresa, gerarPacoteProfissao, melhorarFoto } from "@/lib/ai.functions";
import { CATEGORIAS_MODELO, MODELOS, NICHOS, getModelo } from "@/lib/site/modelos";
import { cssVars, extrairCoresDeImagem, type Trio } from "@/lib/site/cores";
import { categoriasDaProfissao, iconeDoSite, type ModoMenu } from "@/lib/site/menuCategorias";
import { EscolhaMenu } from "./MenuEscolha";
import { MenuCategorias } from "@/components/site/MenuGrade";
import { img, iniciais, slugify } from "@/lib/site/tipos";
import type { Horarios } from "@/lib/site/horario";
import type { Solicitacao } from "./Solicitacoes";

const schema = z.object({
  nome: z.string().trim().min(2, "Informe o nome da empresa").max(120),
  nicho: z.string().trim().max(60),
  tipo: z.enum(["pedido", "agendamento"]),
  link_maps: z.string().trim().max(500).optional(),
  whatsapp: z.string().trim().max(20).optional(),
  instagram: z.string().trim().max(80).optional(),
  telegram: z.string().trim().max(80).optional(),
  facebook: z.string().trim().max(200).optional(),
  endereco: z.string().trim().max(300).optional(),
  telefone_fixo: z.string().trim().max(30).optional(),
  slogan: z.string().trim().max(160).optional(),
  descricao: z.string().trim().max(2000).optional(),
  entrega: z.boolean(), retirada: z.boolean(),
});
type F = z.infer<typeof schema>;
const PAGS = ["Pix", "Dinheiro", "Cartão de crédito", "Cartão de débito"];

interface Extra {
  slogan?: string; frase_marca?: string; descricao?: string; sobre?: string; nota_google?: number; total_avaliacoes?: number;
  avaliacoes?: { texto: string; autor: string; quando?: string; estrelas?: number }[];
  produtos?: { categoria: string; nome: string; descricao?: string; preco?: number; a_partir_de?: boolean }[];
  diferenciais?: { titulo: string; texto: string }[];
  perguntas?: { pergunta: string; resposta: string }[];
  titulos?: Record<string, string>;
  fotos_hero?: number[]; foto_sobre?: number; fotos_galeria?: number[];
}

const DIAS_TEXTO: Record<string, number> = { dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, sab: 6 };

/** Converte o texto de horários da ficha ("Seg a sáb 06:00–20:30 · Dom 06:00–14:00") no mapa Horarios do editor. Devolve null se nada for reconhecido. */
function horariosDeTexto(texto?: string | null): Horarios | null {
  if (!texto) return null;
  const dias: Record<string, [string, string] | null> = { 0: null, 1: null, 2: null, 3: null, 4: null, 5: null, 6: null };
  let achou = false;
  for (const parte of texto.split("·")) {
    const mHora = parte.match(/(\d{1,2}):(\d{2})\s*[–—-]\s*(\d{1,2}):(\d{2})/) ?? parte.match(/(\d{1,2})h(\d{2})?\s*às\s*(\d{1,2})h(\d{2})?/);
    if (!mHora) continue;
    const abre = `${mHora[1].padStart(2, "0")}:${(mHora[2] ?? "00").padStart(2, "0")}`;
    const fecha = `${mHora[3].padStart(2, "0")}:${(mHora[4] ?? "00").padStart(2, "0")}`;
    const faixa = parte.match(/(dom|seg|ter|qua|qui|sex|s[áa]b)\s*a\s*(dom|seg|ter|qua|qui|sex|s[áa]b)/i);
    let lista: number[] = [];
    if (/todos os dias/i.test(parte)) lista = [0, 1, 2, 3, 4, 5, 6];
    else if (faixa) {
      const ini = DIAS_TEXTO[faixa[1].toLowerCase().replace("á", "a")];
      const fim = DIAS_TEXTO[faixa[2].toLowerCase().replace("á", "a")];
      for (let d = ini; d <= fim; d++) lista.push(d);
    } else {
      const toks = parte.toLowerCase().match(/dom|seg|ter|qua|qui|sex|s[áa]b/g) ?? [];
      lista = [...new Set(toks.map((x) => DIAS_TEXTO[x.replace("á", "a")]))];
    }
    for (const d of lista) {
      dias[String(d)] = [abre, fecha];
      achou = true;
    }
  }
  return achou ? dias : null;
}

export function NovoSite({ inicial }: { inicial?: Solicitacao | null }) {
  const nav = useNavigate();
  const pasta = useMemo(() => crypto.randomUUID(), []);
  const enviar = (f: File) => enviarArquivo(f, pasta).catch((e) => { toast.error(e.message); throw e; });
  const [prints, setPrints] = useState<Arquivo[]>([]);
  const [logo, setLogo] = useState<Arquivo[]>([]);
  const [capa, setCapa] = useState<Arquivo[]>([]);
  const [cartao, setCartao] = useState<Arquivo[]>([]);
  const [seguirCartao, setSeguirCartao] = useState(false);
  const [categoria, setCategoria] = useState("Todos");
  const [previa, setPrevia] = useState<string | null>(null);
  const [telaPrevia, setTelaPrevia] = useState<"celular" | "pc">("celular");
  const [fotos, setFotos] = useState<Arquivo[]>([]);
  const [fotosProd, setFotosProd] = useState<Arquivo[]>([]);
  const [horarios, setHorarios] = useState<Horarios>(() => horariosDeTexto(inicial?.horarios) ?? { 0: null, 1: ["10:00", "18:00"], 2: ["10:00", "18:00"], 3: ["10:00", "18:00"], 4: ["10:00", "18:00"], 5: ["10:00", "18:00"], 6: ["10:00", "14:00"] });
  const [pags, setPags] = useState<string[]>(PAGS);
  const [modelo, setModelo] = useState("brasa");
  const [menu, setMenu] = useState<ModoMenu>("linha");
  const [prevAba, setPrevAba] = useState(0);
  const [prevSub, setPrevSub] = useState<string | null>(null);
  const [prevNivel, setPrevNivel] = useState<"cats" | "subs">("cats");
  const [loginEmail, setLoginEmail] = useState(LOGIN_INICIAL);
  const [loginSenha, setLoginSenha] = useState("");
  const definirLogin = useServerFn(definirLoginSite);
  const { data: cfgAg } = useConfig();
  const padraoAplicado = useRef(false);
  useEffect(() => { const mp = cfgAg?.modelo_padrao; if (!padraoAplicado.current && mp && MODELOS.some((x) => x.id === mp)) { padraoAplicado.current = true; setModelo(mp); } }, [cfgAg]);
  const [trio, setTrio] = useState<Trio | null>(null);
  const [extra, setExtra] = useState<Extra>({});
  const [melhorar, setMelhorar] = useState(true);
  const [etapa, setEtapa] = useState<string | null>(null);
  const [gerando, setGerando] = useState(false);
  const analisar = useServerFn(analisarEmpresa);
  const melhorarFn = useServerFn(melhorarFoto);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<F>({
    resolver: zodResolver(schema), defaultValues: { nome: inicial?.nome ?? "", nicho: inicial?.nicho ?? "", whatsapp: inicial?.whatsapp ?? "", tipo: "pedido", entrega: true, retirada: true },
  });
  const tipo = watch("tipo");
  const nichoAtual = watch("nicho");
  // A profissão escolhida define o tipo do site (pet, mecânica, pintura = agendamento).
  useEffect(() => { if (nichoAtual?.trim()) { const t = pacote({ nicho: nichoAtual }).tipo; setValue("tipo", t); setValue("entrega", t === "pedido"); } }, [nichoAtual, setValue]);
  // Slogan e descrição nascem da profissão; se o dono já escreveu algo próprio, nada é trocado.
  const autoMarca = useRef<{ slogan: string; descricao: string }>({ slogan: "", descricao: "" });
  useEffect(() => {
    if (!nichoAtual?.trim()) return;
    const mk = marcaDaProfissao(nichoAtual);
    const sl = watch("slogan") ?? "", de = watch("descricao") ?? "";
    if (!sl.trim() || sl === autoMarca.current.slogan) setValue("slogan", mk.slogan);
    if (!de.trim() || de === autoMarca.current.descricao) setValue("descricao", mk.descricao);
    autoMarca.current = mk;
  }, [nichoAtual]); // eslint-disable-line react-hooks/exhaustive-deps
  const gerarPacote = useServerFn(gerarPacoteProfissao);

  const rodarIA = async () => {
    if (!prints.length && !fotos.length && !cartao.length) { toast.error("Envie um print do Google Maps, o cartão do cliente ou fotos."); return; }
    try {
      setEtapa("Lendo os prints e escrevendo os textos…");
      const r = await analisar({ data: { prints: prints.map((p) => p.ref), fotos: fotos.map((f) => f.ref), cartao: cartao.map((c) => c.ref), nome: watch("nome"), nicho: watch("nicho"), tipo } });
      if (r.nome && !watch("nome")) setValue("nome", r.nome);
      if (r.nicho) setValue("nicho", r.nicho);
      if (r.endereco) setValue("endereco", r.endereco);
      if (r.telefone) setValue("whatsapp", String(r.telefone).replace(/\D/g, "").replace(/^(?!55)/, "55"));
      if (r.horarios && typeof r.horarios === "object") setHorarios({ ...horarios, ...r.horarios });
      if (r.modelo_visual && MODELOS.some((m) => m.id === r.modelo_visual)) setModelo(r.modelo_visual);
      if (r.instagram && !watch("instagram")) setValue("instagram", r.instagram);
      setExtra(r as Extra);
      if (cartao[0] && seguirCartao) {
        setEtapa("Copiando as cores do cartão…");
        const hex = /^#[0-9a-f]{6}$/i; const cc = r.cores_cartao;
        if (cc && hex.test(cc.c1) && hex.test(cc.c2) && hex.test(cc.c3)) setTrio({ c1: cc.c1, c2: cc.c2, c3: cc.c3 });
        else try { setTrio(await extrairCoresDeImagem(img(cartao[0].ref))); } catch { /* ignore */ }
      } else if (logo[0]) { setEtapa("Extraindo cores do logo…"); try { setTrio(await extrairCoresDeImagem(img(logo[0].ref))); } catch { /* ignore */ } }
      if (melhorar && fotos.length) {
        const novas: Arquivo[] = [];
        for (let i = 0; i < fotos.length; i++) {
          setEtapa(`Melhorando foto ${i + 1} de ${fotos.length}…`);
          try { const m = await melhorarFn({ data: { ref: fotos[i].ref, siteId: pasta } }); novas.push({ ref: m.ref, original: fotos[i].ref, nome: fotos[i].nome }); }
          catch { novas.push(fotos[i]); }
        }
        setFotos(novas);
      }
      toast.success("Pronto! Revise os dados antes de gerar o site.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Falha na análise");
    } finally { setEtapa(null); }
  };

  const gerar = handleSubmit(async (d) => {
    setGerando(true);
    try {
      const m = getModelo(modelo);
      const cores = trio ?? { c1: m.c1, c2: m.c2, c3: m.c3 };
      let slug = slugify(d.nome) || `site-${pasta.slice(0, 6)}`;
      const { data: existe } = await supabase.from("sites").select("id").eq("slug", slug).maybeSingle();
      if (existe) slug = `${slug}-${pasta.slice(0, 4)}`;
      // Sem logo enviado: nasce um logo próprio com as iniciais do cliente nas cores do site (editável depois).
      let logoRef = logo[0]?.ref ?? null;
      if (!logoRef) { try { logoRef = await enviar(await logoIniciais(d.nome, cores.c1, cores.c3)); } catch { /* segue sem logo */ } }
      const { error } = await supabase.from("sites").insert({
        id: pasta, slug, nome: d.nome, nicho: d.nicho, tipo: d.tipo, status: "previa", mostrar_personalizador: true,
        link_maps: d.link_maps, whatsapp: (d.whatsapp ?? "").replace(/\D/g, ""), instagram: d.instagram, telegram: d.telegram, facebook: d.facebook,
        endereco: d.endereco, horarios, entrega: d.entrega, retirada: d.retirada, formas_pagamento: pags,
        slogan: d.slogan || extra.slogan || "", frase_marca: extra.frase_marca ?? "", descricao: d.descricao || extra.descricao || extra.sobre || "",
        telefone_fixo: d.telefone_fixo || null,
        nota_google: extra.nota_google ?? 5, total_avaliacoes: extra.total_avaliacoes ?? 0,
        modelo_visual: modelo, tema_padrao: m.tema, cor_principal: cores.c1, cor_destaque: cores.c3, cor_fundo_escuro: cores.c2,
        prefixo_pedido: iniciais(d.nome), logo_url: logoRef,
        menu_categorias: menu, estrutura_categorias: (extra.produtos?.length ? [] : categoriasDaProfissao(d.nicho, d.tipo)) as never,
      });
      // Profissão fora da lista: a IA monta os textos dela na hora (sem dado do cliente).
      if (!error && d.nicho.trim().length >= 3 && profissaoDe(d.nicho) === profissaoDe("", "", d.tipo)) {
        try {
          const pk = await gerarPacote({ data: { nicho: d.nicho.trim() } }) as Record<string, unknown>;
          await supabase.from("sites").update({ pacote_ia: pk as never, tipo: (pk.tipo as "pedido" | "agendamento") ?? d.tipo }).eq("id", pasta);
        } catch { toast.warning("Os textos da profissão não foram gerados agora. Abra o editor e salve de novo."); }
      }
      if (error) throw new Error("Não foi possível criar o site.");
      // Capa: a foto escolhida em "Capa" vem primeiro; sem ela, as fotos da empresa indicadas.
      const heroIdx = extra.fotos_hero?.length ? extra.fotos_hero : [0, 1];
      const heroFotos = capa.length ? capa : heroIdx.filter((i) => fotos[i]).map((i) => fotos[i]);
      const sobreIdx = extra.foto_sobre ?? (fotos.length > 2 ? 2 : 0);
      const fotoRows = [
        ...heroFotos.map((f, k) => ({ site_id: pasta, tipo: "hero", url: f.ref, url_original: f.original ?? null, ordem: k })),
        ...(fotos[sobreIdx] ? [{ site_id: pasta, tipo: "sobre", url: fotos[sobreIdx].ref, url_original: fotos[sobreIdx].original ?? null, ordem: 0 }] : []),
        ...fotos.slice(0, 6).map((f, k) => ({ site_id: pasta, tipo: "galeria", url: f.ref, url_original: f.original ?? null, ordem: k })),
        ...prints.map((p, k) => ({ site_id: pasta, tipo: "print_maps", url: p.ref, ordem: k })),
      ];
      const prods = (extra.produtos ?? []).map((p, i) => ({ site_id: pasta, categoria: p.categoria || "Cardápio", nome: p.nome, descricao: p.descricao ?? "", preco: p.preco ?? 0, a_partir_de: !!p.a_partir_de, foto_url: fotosProd[i]?.ref ?? null, ordem: i }));
      const extrasProdFotos = fotosProd.slice(prods.length).map((f, i) => ({ site_id: pasta, categoria: tipo === "agendamento" ? "Serviços" : "Cardápio", nome: `Item ${prods.length + i + 1}`, preco: 0, foto_url: f.ref, ordem: prods.length + i, ativo: false }));
      const textos: Record<string, string> = {
        sobre: extra.sobre || d.descricao || "",
        diferenciais: (extra.diferenciais ?? []).map((x) => `${x.titulo}|${x.texto}`).join("\n"),
        ...(extra.titulos?.catalogo ? { titulo_catalogo: extra.titulos.catalogo } : {}),
        ...(extra.titulos?.sub_catalogo ? { sub_catalogo: extra.titulos.sub_catalogo } : {}),
        ...(extra.titulos?.sobre ? { titulo_sobre: extra.titulos.sobre } : {}),
        ...(extra.titulos?.avaliacoes ? { titulo_avaliacoes: extra.titulos.avaliacoes } : {}),
        ...(extra.titulos?.final ? { titulo_final: extra.titulos.final } : {}),
        ...(extra.titulos?.texto_final ? { texto_final: extra.titulos.texto_final } : {}),
      };
      const linhasTexto = Object.entries(textos).filter(([, v]) => v).map(([chave, valor]) => ({ site_id: pasta, chave, valor }));
      const res = await Promise.all([
        fotoRows.length ? supabase.from("fotos").insert(fotoRows) : null,
        prods.length + extrasProdFotos.length ? supabase.from("produtos").insert([...prods, ...extrasProdFotos]) : null,
        extra.avaliacoes?.length ? supabase.from("avaliacoes").insert(extra.avaliacoes.slice(0, 3).map((a) => ({ site_id: pasta, texto: a.texto, autor: a.autor, quando: a.quando || "há 2 semanas", estrelas: a.estrelas ?? 5 }))) : null,
        extra.perguntas?.length ? supabase.from("perguntas").insert(extra.perguntas.map((q, i) => ({ site_id: pasta, pergunta: q.pergunta, resposta: q.resposta, ordem: i }))) : null,
        linhasTexto.length ? supabase.from("secoes_texto").insert(linhasTexto) : null,
      ]);
      if (res.some((r) => r?.error)) toast.error("Site criado, mas parte das fotos ou textos não foi salva. Confira no editor.");
      const em = loginEmail.trim().toLowerCase();
      if (em) {
        try {
          const r = await definirLogin({ data: { siteId: pasta, email: em, senha: loginSenha } });
          if (r.tipo === "cliente") await supabase.from("sites").update({ gestao: "cliente" }).eq("id", pasta);
        } catch (e) { toast.error(e instanceof Error ? `Site criado, mas o login não: ${e.message}` : "Site criado, mas o login não foi salvo."); }
      }
      if (inicial) {
        try {
          const { error: erroSol } = await supabase.from("solicitacoes_site").update({ status: "criado", site_id: pasta }).eq("id", inicial.id);
          if (erroSol) toast.warning("Site criado, mas a solicitação não foi marcada como criada.");
        } catch {
          toast.warning("Site criado, mas a solicitação não foi marcada como criada.");
        }
      }
      toast.success("Site gerado em prévia!");
      nav({ to: "/painel/site/$id", params: { id: pasta } });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Erro ao gerar");
    } finally { setGerando(false); }
  });

  const campo = (id: keyof F, label: string, placeholder?: string) => (
    <div><Label htmlFor={id}>{label}</Label><Input id={id} className="mt-1 h-11" placeholder={placeholder} {...register(id)} /></div>
  );

  return (
    <form onSubmit={gerar} className="grid gap-6 lg:grid-cols-3">
      {inicial && (
        <div className="rounded-2xl border border-accent/60 bg-accent/10 p-5 lg:col-span-3">
          <h2 className="font-display text-lg font-bold">Solicitação da vitrine do Módulo 1341</h2>
          <p className="mt-1 text-sm">
            Estilo escolhido pelo cliente: <b>{inicial.estilo_nome}</b> ({inicial.estilo_categoria}) —{" "}
            <a href={inicial.estilo_url} target="_blank" rel="noreferrer" className="font-semibold underline">
              ver prévia do estilo
            </a>
            . Os dados da ficha já estão preenchidos abaixo. O estilo do módulo 1341 é aplicado depois de
            criar o site; o modelo escolhido aqui é só a base da fábrica.
          </p>
        </div>
      )}
      <div className="space-y-6 lg:col-span-2">
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="font-display text-xl font-bold">1. Empresa</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><Label htmlFor="nome">Nome da empresa*</Label><Input id="nome" className="mt-1 h-11" {...register("nome")} />{errors.nome && <p role="alert" className="mt-1 text-sm text-destructive">{errors.nome.message}</p>}</div>
            <div><Label htmlFor="nicho">Nicho</Label><Input id="nicho" list="nichos" className="mt-1 h-11" {...register("nicho")} /><datalist id="nichos">{NICHOS.map((n) => <option key={n} value={n} />)}</datalist></div>
            <div className="sm:col-span-2">{campo("slogan", "Frase de destaque (aparece na capa)")}</div>
            <div className="sm:col-span-2"><Label htmlFor="descricao">Descrição do negócio</Label><textarea id="descricao" rows={4} className="mt-1 w-full rounded-md border bg-background p-3 text-sm" {...register("descricao")} /></div>
          </div>
          <fieldset className="mt-4">
            <legend className="text-sm font-medium">2. Tipo de site</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {([["pedido", "Pedido", "Cardápio com carrinho"], ["agendamento", "Agendamento", "Lista de serviços"]] as const).map(([v, t, d]) => (
                <label key={v} className={`cursor-pointer rounded-xl border-2 p-4 ${tipo === v ? "border-accent bg-accent/10" : ""}`}>
                  <input type="radio" value={v} className="sr-only" {...register("tipo")} /><span className="block font-bold">{t}</span><span className="text-sm text-muted-foreground">{d}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="space-y-5 rounded-2xl border bg-card p-6">
          <h2 className="font-display text-xl font-bold">3. Imagens</h2>
          <Uploader label="Logo" itens={logo} onChange={setLogo} multiplo={false} enviar={enviar} />
          <Uploader label="Capa do site" itens={capa} onChange={setCapa} enviar={enviar} dica="Foto grande do topo do site. Pode enviar mais de uma para passar em sequência." />
          <Uploader label="Fotos da empresa" itens={fotos} onChange={setFotos} enviar={enviar} dica="Aparecem na galeria do site. Sem capa, a primeira vai para o topo." />
          <Uploader label="Prints do Google Maps (só para a IA ler)" itens={prints} onChange={setPrints} enviar={enviar} dica="Não aparecem no site. Use para a IA ler dados, avaliações e cardápio." />
          <div className="rounded-xl border-2 border-dashed border-accent/50 p-4">
            <Uploader label="Cartão de visita do cliente" itens={cartao} onChange={setCartao} enviar={enviar} dica="Frente e verso. A IA lê os dados do cartão." />
            <label className="mt-3 flex items-center gap-3 text-sm font-medium"><Switch checked={seguirCartao} onCheckedChange={setSeguirCartao} /><CreditCard size={16} />Fazer o site conforme o cartão (mesmas cores e estilo)</label>
          </div>
          <Uploader label="Fotos dos produtos" itens={fotosProd} onChange={setFotosProd} enviar={enviar} dica="Na mesma ordem dos produtos." />
        </section>

        <section className="rounded-2xl border bg-card p-6">
          <h2 className="font-display text-xl font-bold">4. Contatos e funcionamento</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {campo("whatsapp", "WhatsApp (com DDD)", "5511999999999")}
            {campo("telefone_fixo", "Telefone fixo (opcional)", "(11) 2000-0000")}
            {campo("instagram", "Instagram", "@empresa")}
            {campo("telegram", "Telegram (opcional)")}
            {campo("facebook", "Facebook (opcional)")}
            <div className="sm:col-span-2">{campo("endereco", "Endereço")}</div>
            <div className="sm:col-span-2">{campo("link_maps", "Link do Google Maps")}</div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div><p className="mb-3 text-sm font-semibold">Horários</p><HorariosEditor valor={horarios} onChange={setHorarios} /></div>
            <div className="space-y-4">
              <p className="text-sm font-semibold">Atendimento</p>
              <label className="flex items-center gap-3 text-sm"><Switch checked={watch("entrega")} onCheckedChange={(v) => setValue("entrega", v)} />Entrega</label>
              <label className="flex items-center gap-3 text-sm"><Switch checked={watch("retirada")} onCheckedChange={(v) => setValue("retirada", v)} />Retirada no local</label>
              <p className="pt-2 text-sm font-semibold">Formas de pagamento</p>
              {PAGS.map((p) => (
                <label key={p} className="flex items-center gap-3 text-sm"><Checkbox checked={pags.includes(p)} onCheckedChange={(v) => setPags(v ? [...pags, p] : pags.filter((x) => x !== p))} />{p}</label>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border bg-card p-6">
          <h2 className="font-display text-xl font-bold">6. Modelo visual</h2>
          <p className="mt-1 text-sm text-muted-foreground">{MODELOS.length} modelos. Toque em "Ver prévia" para abrir o site de exemplo com o modelo.</p>
          {seguirCartao && cartao.length > 0 && (
            <p className="mt-3 rounded-lg bg-accent/10 p-3 text-sm"><CreditCard size={14} className="mr-1 inline" />As cores vão seguir o cartão do cliente. O modelo escolhido define as fontes e o layout.</p>
          )}
          <button type="button" aria-pressed={seguirCartao}
            onClick={() => { const v = !seguirCartao; setSeguirCartao(v); if (v && !cartao.length) toast.info("Envie o cartão do cliente em \"3. Imagens\" e depois clique em Analisar com IA."); }}
            className={`mt-4 flex w-full items-center gap-4 rounded-xl border-2 border-dashed bg-background p-4 text-left transition ${seguirCartao ? "border-accent ring-2 ring-accent/40" : "hover:border-accent/60"}`}>
            <span className="grid size-14 shrink-0 place-items-center rounded-lg border bg-card"><CreditCard className="size-7 text-muted-foreground" /></span>
            <span className="flex-1"><span className="block font-bold">Usar as mesmas cores do cartão e o modelo da logo do cartão</span>
              <span className="text-sm text-muted-foreground">{cartao.length ? "O site copia as cores e o estilo do cartão do cliente." : "Envie o cartão do cliente em \"3. Imagens\"."}</span></span>
            {seguirCartao && <Check className="text-accent" />}
          </button>
          <div className="mt-4 flex flex-wrap gap-2" role="tablist">
            {["Todos", ...CATEGORIAS_MODELO].map((c) => (
              <button type="button" key={c} role="tab" aria-selected={categoria === c} onClick={() => setCategoria(c)}
                className={`h-9 rounded-full border px-4 text-sm font-medium ${categoria === c ? "border-accent bg-accent text-accent-foreground" : "bg-background"}`}>
                {c} <span className="opacity-60">{c === "Todos" ? MODELOS.length : MODELOS.filter((m) => m.categoria === c).length}</span>
              </button>
            ))}
          </div>
          {(categoria === "Todos" ? CATEGORIAS_MODELO : [categoria]).map((cat) => (
            <div key={cat} className="mt-5">
              {categoria === "Todos" && <h3 className="mb-2 text-sm font-bold text-muted-foreground">{cat}</h3>}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {MODELOS.filter((m) => m.categoria === cat).map((m) => (
                  <div key={m.id} className={`overflow-hidden rounded-xl border-2 transition ${modelo === m.id ? "border-accent ring-2 ring-accent/40" : ""}`}>
                    <button type="button" onClick={() => setPrevia(m.id)} aria-pressed={modelo === m.id} aria-label={`Ver prévia do modelo ${m.nome}`} className="block w-full text-left">
                      <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${m.titulo.replace(/ /g, "+")}:wght@${m.tituloPeso}&display=swap`} precedence="default" />
                      <div className="grid h-20 place-items-center px-2" style={{ background: m.tema === "escuro" ? m.c2 : `color-mix(in oklab, ${m.c1} 8%, #fff8ee)` }}>
                        <span className="text-center text-2xl leading-none" style={{ fontFamily: `"${m.titulo}"`, fontWeight: m.tituloPeso, color: m.estilo3d === "c1" ? m.c1 : m.c3, textShadow: `0 2px 0 ${m.c2}, 0 4px 0 ${m.c2}` }}>{m.nome}</span>
                      </div>
                      <div className="flex h-2"><span className="flex-1" style={{ background: m.c1 }} /><span className="flex-1" style={{ background: m.c3 }} /><span className="flex-1" style={{ background: m.c2 }} /></div>
                      <p className="flex items-center justify-between px-2 pt-1.5 text-xs font-semibold">{m.nome}{modelo === m.id && <Check size={14} />}</p>
                    </button>
                    <button type="button" onClick={() => setPrevia(m.id)} className="flex w-full items-center gap-1 px-2 pb-1.5 pt-0.5 text-xs text-muted-foreground hover:text-foreground hover:underline">
                      <Eye size={12} />Ver prévia
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl bg-sidebar p-6 text-sidebar-foreground">
          <h2 className="font-display text-xl font-bold">5. Analisar com IA</h2>
          <p className="mt-2 text-sm text-sidebar-foreground/75">Lê os prints, preenche os dados, escreve os textos, sugere o modelo e tira as cores do logo.</p>
          <label className="mt-4 flex items-center gap-2 text-sm"><Checkbox checked={melhorar} onCheckedChange={(v) => setMelhorar(!!v)} className="border-sidebar-foreground/50" />Melhorar fotos da empresa</label>
          <Button type="button" onClick={rodarIA} disabled={!!etapa} className="mt-4 h-11 w-full bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90">
            {etapa ? <Loader2 className="animate-spin" /> : <Wand2 />}{etapa ? "Analisando…" : "Analisar com IA"}
          </Button>
          {etapa && <p role="status" className="mt-3 text-sm">{etapa}</p>}
        </div>
        {(extra.slogan || extra.produtos?.length) && (
          <div className="space-y-3 rounded-2xl border bg-card p-6 text-sm">
            <p className="font-bold">Revisão da IA</p>
            <Label htmlFor="slogan">Slogan</Label>
            <Textarea id="slogan" value={extra.slogan ?? ""} onChange={(e) => setExtra({ ...extra, slogan: e.target.value })} rows={2} />
            <Label htmlFor="frase">Frase da marca</Label>
            <Input id="frase" value={extra.frase_marca ?? ""} onChange={(e) => setExtra({ ...extra, frase_marca: e.target.value })} />
            <Label htmlFor="sobre">Sobre</Label>
            <Textarea id="sobre" value={extra.sobre ?? ""} onChange={(e) => setExtra({ ...extra, sobre: e.target.value })} rows={4} />
            <p className="text-muted-foreground">{extra.produtos?.length ?? 0} produtos · {extra.avaliacoes?.length ?? 0} avaliações · {extra.perguntas?.length ?? 0} perguntas encontradas. Você edita tudo depois no editor.</p>
            {trio && <p className="flex items-center gap-2">Cores do logo: {[trio.c1, trio.c3, trio.c2].map((c) => <span key={c} className="h-5 w-5 rounded-full border" style={{ background: c }} />)}</p>}
          </div>
        )}
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="font-display text-xl font-bold">7. Menu de categorias</h2>
          <p className="mt-1 text-sm text-muted-foreground">Clique num modelo e veja ao lado, com as categorias e os ícones da profissão {nichoAtual?.trim() ? `"${nichoAtual.trim()}"` : "escolhida"}. Pode trocar depois no editor, em Aparência.</p>
          {(() => {
            const est = categoriasDaProfissao(nichoAtual, tipo);
            const m = getModelo(modelo); const cores = trio ?? { c1: m.c1, c2: m.c2, c3: m.c3 };
            const siteFake = { nicho: nichoAtual, tipo };
            const cats = est.map((e) => e.categoria);
            const subsDe = (c: string) => est.find((e) => e.categoria === c)?.subcategorias ?? [];
            const a = Math.min(prevAba, Math.max(0, cats.length - 1));
            return (
              <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <EscolhaMenu valor={menu} incluirAntigo={false} onChange={(v) => { if (v) { setMenu(v); setPrevNivel("cats"); } }} />
                <div className="site fundo-neutro overflow-hidden rounded-xl border p-3" style={{ ...cssVars(cores), minHeight: 0 } as never} aria-label="Prévia do menu">
                  <p className="mb-2 text-xs font-semibold text-s-soft">Prévia na hora</p>
                  {cats.length ? <MenuCategorias modo={menu === "misto" ? "linha" : menu} cats={cats} aba={a} nivel={prevNivel} subs={subsDe(cats[a])} subSel={prevSub} subsDe={subsDe}
                    icone={(n) => iconeDoSite(siteFake, n)}
                    onCategoria={(i) => { setPrevAba(i); setPrevSub(null); if (menu === "grade" && subsDe(cats[i]).length) setPrevNivel("subs"); }}
                    onSub={setPrevSub} onVoltar={() => setPrevNivel("cats")} onEscolher={(i, sb) => { setPrevAba(i); setPrevSub(sb); }} />
                    : <p className="text-sm text-s-soft">Digite a profissão no passo 1 para ver as categorias dela. Profissão fora da lista: as categorias vêm dos produtos que você cadastrar.</p>}
                  {menu === "misto" && <p className="mt-2 text-xs text-s-soft">No computador este modelo vira um menu à esquerda dos produtos.</p>}
                </div>
              </div>);
          })()}
        </section>

        <section aria-labelledby="login-site" className="space-y-3 rounded-2xl border bg-card p-4">
          <h3 id="login-site" className="font-display font-bold">Login do site</h3>
          <p className="text-xs text-muted-foreground">Começa com o login da agência. Depois, em Administradores, você troca para o e-mail e a senha do cliente.</p>
          <div><Label htmlFor="login-email">E-mail do login</Label><Input id="login-email" type="email" className="mt-1" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} /></div>
          <div><Label htmlFor="login-senha">Senha do login</Label><PasswordInput id="login-senha" autoComplete="new-password" value={loginSenha} onChange={(e) => setLoginSenha(e.target.value)} /><p className="mt-1 text-xs text-muted-foreground">Para o login da agência, a senha é a que você já usa para entrar.</p></div>
        </section>
        <Button type="submit" disabled={gerando || !!etapa} className="h-12 w-full text-base">{gerando ? <Loader2 className="animate-spin" /> : <Rocket />}7. Gerar site</Button>
      </aside>
      <Dialog open={!!previa} onOpenChange={(v) => !v && setPrevia(null)}>
        <DialogContent className="flex h-[92vh] max-w-6xl flex-col gap-3 p-4">
          {previa && (() => { const pm = getModelo(previa); return (<>
            <div className="flex flex-wrap items-center gap-3 pr-8">
              <DialogTitle className="font-display text-xl">Prévia: {pm.nome}</DialogTitle>
              <div className="ml-auto flex gap-1 rounded-lg border p-1">
                {(["celular", "pc"] as const).map((t) => <button key={t} type="button" onClick={() => setTelaPrevia(t)} className={`rounded-md px-3 py-1 text-sm ${telaPrevia === t ? "bg-accent text-accent-foreground" : ""}`}>{t === "celular" ? "Celular" : "Computador"}</button>)}
              </div>
              <Button type="button" className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => { setModelo(pm.id); setPrevia(null); toast.success(`Modelo ${pm.nome} escolhido`); }}><Check />Escolher este modelo</Button>
            </div>
            <div className="flex min-h-0 flex-1 justify-center overflow-hidden rounded-xl border bg-muted">
              <iframe key={pm.id} title={`Prévia do modelo ${pm.nome}`} src={`/s/${siteExemploDoModelo(pm.id, pm.categoria)}?modelo=${pm.id}&embed=1`} className={`h-full bg-background ${telaPrevia === "celular" ? "w-[390px]" : "w-full"}`} />
            </div>
          </>); })()}
        </DialogContent>
      </Dialog>
    </form>
  );
}
