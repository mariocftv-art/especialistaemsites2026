import { useEffect, useMemo, useRef, useState } from "react";
import { Copy, Download, ExternalLink, Loader2, MessageCircle, Pencil, Search } from "lucide-react";
import { toast } from "sonner";
import { QRCodeCanvas } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * Módulo 1341 dentro do Especialista em Sites.
 *
 * O módulo continua separado: os estilos moram na vitrine
 * (especialista-em-sites.vercel.app, branch modulo-1341-correcao) e esta aba
 * só mostra e aponta para ela. Cada estilo é um módulo separado, mas todos
 * aparecem aqui, na mesma sequência da vitrine, com QR code, Editar site,
 * Ver o site e Copiar o link — igual ao card do Especialista.
 *
 * A ficha é única: trocar os dados na vitrine muda a prévia de todos os estilos.
 */
const VITRINE = "https://especialista-em-sites.vercel.app";
const ESTILOS_URL = `${VITRINE}/estilos.json`;

/** Mensagem para mandar o módulo INTEIRO para um cliente testar sozinho:
 * ele abre a vitrine, preenche os dados da empresa dele na ficha e
 * escolhe o estilo — sem o dono precisar mostrar um por um. O link
 * wa.me sem número abre o WhatsApp e deixa escolher o contato. */
const MSG_ENVIAR_MODULO =
  "Olá! Escolha o estilo do seu site: abra o link, preencha os dados da sua empresa no topo da página (nome, ramo, logo, endereço, CNPJ/CPF e WhatsApp) e navegue pelos 90 estilos com os seus dados. Quando escolher o seu favorito, aperte \"Quero este\". Link: https://especialista-em-sites.vercel.app/";
const LINK_ENVIAR_MODULO = `https://wa.me/?text=${encodeURIComponent(MSG_ENVIAR_MODULO)}`;

export type Estilo1341 = {
  numero: string;
  slug: string;
  nome: string;
  categoria: string;
  tema: string;
  descricao_pt: string;
};

const ROTULOS_CATEGORIA: Record<string, string> = {
  ai: "IA",
  saas: "SaaS",
  ecommerce: "Loja virtual",
  fintech: "Finanças",
  devtools: "Ferramentas dev",
  design: "Design",
  productivity: "Produtividade",
  media: "Mídia",
  agency: "Agência",
  crypto: "Cripto",
  other: "Outros",
};

function rotuloCategoria(c: string) {
  return ROTULOS_CATEGORIA[c] ?? c;
}

function CardEstilo({ e }: { e: Estilo1341 }) {
  const qr = useRef<HTMLDivElement>(null);
  const link = `${VITRINE}/estilos/${e.slug}.html`;
  const capa = `${VITRINE}/assets/img/capas/${e.slug}.jpg`;
  const ficha = `${VITRINE}/#form-ficha`;
  const zap = `https://wa.me/?text=${encodeURIComponent(`Veja este estilo de site: ${link}`)}`;
  const [falhou, setFalhou] = useState(false);
  const baixarQR = () => {
    const c = qr.current?.querySelector("canvas");
    if (!c) return;
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `qr-${e.slug}.png`;
    a.click();
  };
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="relative aspect-video bg-muted">
        {!falhou ? (
          <img src={capa} alt={`Capa do estilo ${e.nome}`} className="h-full w-full object-cover" loading="lazy" onError={() => setFalhou(true)} />
        ) : (
          <div className="grid h-full w-full place-items-center p-4 text-center">
            <span className="font-display text-2xl font-black leading-tight">{e.nome}</span>
          </div>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-card px-2.5 py-1 text-xs font-bold">
          {e.tema === "escuro" ? "Escuro" : e.tema === "misto" ? "Misto" : "Claro"}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-bold">{e.nome}</p>
            <p className="text-sm text-muted-foreground">{rotuloCategoria(e.categoria)}</p>
          </div>
        </div>
        {e.descricao_pt && <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{e.descricao_pt}</p>}
        <p className="mt-2 truncate text-xs text-muted-foreground" title={link}>{link}</p>
        <div className="mt-4 flex flex-col gap-3 min-[500px]:flex-row">
          <div ref={qr} className="rounded-lg border bg-white p-1.5">
            <QRCodeCanvas value={link} size={72} />
          </div>
          <div className="grid flex-1 gap-1.5">
            <Button asChild size="sm">
              <a href={link} target="_blank" rel="noreferrer"><ExternalLink />Ver site</a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={ficha} target="_blank" rel="noreferrer"><Pencil />Editar site</a>
            </Button>
          </div>
        </div>
        <div className="mt-1.5 grid gap-1.5">
          <Button size="sm" variant="outline" onClick={() => { navigator.clipboard.writeText(link); toast.success("Link copiado"); }}>
            <Copy />Copiar link
          </Button>
          <Button size="sm" variant="outline" asChild>
            <a href={zap} target="_blank" rel="noreferrer"><MessageCircle />Enviar no WhatsApp</a>
          </Button>
          <Button size="sm" variant="ghost" onClick={baixarQR}>
            <Download />Baixar QR Code
          </Button>
        </div>
      </div>
    </div>
  );
}

export function Modulo1341() {
  const [estilos, setEstilos] = useState<Estilo1341[] | null>(null);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [tema, setTema] = useState<"todos" | "claro" | "escuro">("todos");

  const carregar = async () => {
    setErro(false);
    try {
      const r = await fetch(ESTILOS_URL);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const lista = (await r.json()) as Estilo1341[];
      setEstilos(lista);
    } catch {
      setErro(true);
    }
  };

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const categorias = useMemo(() => {
    const mapa = new Map<string, number>();
    for (const e of estilos ?? []) mapa.set(e.categoria, (mapa.get(e.categoria) ?? 0) + 1);
    return [...mapa.entries()].sort((a, b) => b[1] - a[1]);
  }, [estilos]);

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return (estilos ?? []).filter((e) => {
      if (categoria !== "todas" && e.categoria !== categoria) return false;
      if (tema !== "todos" && e.tema !== tema) return false;
      if (!q) return true;
      return `${e.nome} ${e.slug} ${e.categoria} ${rotuloCategoria(e.categoria)} ${e.descricao_pt}`.toLowerCase().includes(q);
    });
  }, [estilos, busca, categoria, tema]);

  return (
    <section className="space-y-4 rounded-2xl border bg-card p-5">
      <h2 className="font-display text-lg font-bold">Módulo 1341</h2>
      <p className="text-sm text-muted-foreground">
        Os estilos do Módulo 1341, na mesma sequência da vitrine. Cada estilo é um módulo separado, com QR code,
        Editar site, Ver o site e Copiar o link. A ficha é única: trocar os dados na vitrine muda a prévia de
        todos os estilos.
      </p>
      <a href={LINK_ENVIAR_MODULO} target="_blank" rel="noopener noreferrer">
        <Button className="bg-wa text-primary-foreground hover:bg-wa/90">
          <MessageCircle /> Enviar o módulo para um cliente
        </Button>
      </a>
      {!estilos && !erro ? (
        <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 size={16} className="animate-spin" />Carregando estilos…
        </p>
      ) : erro ? (
        <div className="space-y-3 rounded-xl border p-4 text-sm">
          <p className="font-semibold">Não foi possível carregar os estilos da vitrine.</p>
          <p className="text-muted-foreground">Confira se a vitrine está no ar e tente de novo.</p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={carregar}>Tentar de novo</Button>
            <Button size="sm" variant="outline" asChild>
              <a href={VITRINE} target="_blank" rel="noreferrer"><ExternalLink />Abrir a vitrine</a>
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar estilo por nome, categoria ou descrição…"
              className="h-11 pl-9"
              aria-label="Buscar estilo"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            <button
              type="button"
              onClick={() => setCategoria("todas")}
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${categoria === "todas" ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}
            >
              Todas {estilos.length}
            </button>
            {categorias.map(([c, n]) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategoria(c)}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${categoria === c ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}
              >
                {rotuloCategoria(c)} {n}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por tema">
            <span className="text-sm text-muted-foreground">Tema:</span>
            {(["claro", "escuro"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTema(tema === t ? "todos" : t)}
                aria-pressed={tema === t}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${tema === t ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}
              >
                {t === "claro" ? "Claro" : "Escuro"}
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Mostrando {filtrados.length} de {estilos.length} estilos
          </p>
          {!filtrados.length ? (
            <p className="text-sm text-muted-foreground">Nenhum estilo com esse filtro. Limpe a busca ou troque a categoria.</p>
          ) : (
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {filtrados.map((e) => (
                <CardEstilo key={e.slug} e={e} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
