import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { QRCodeCanvas } from "qrcode.react";
import { Copy, CopyPlus, Download, ExternalLink, Eye, Pencil, Pin, CheckCircle2, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { StatusBadge } from "./Comum";
import { carregarBundle, linkPublico } from "@/lib/admin";
import { img, waLink, type Site } from "@/lib/site/tipos";

export function useSites() {
  return useQuery({
    queryKey: ["admin-sites"],
    queryFn: async () => {
      const { data, error } = await supabase.from("sites").select("*, fotos(url,tipo,ordem)").order("fixado", { ascending: false }).order("atualizado_em", { ascending: false });
      if (error) throw error;
      return data as (Site & { fotos: { url: string; tipo: string; ordem: number }[] })[];
    },
  });
}

function miniatura(s: { fotos?: { url: string; tipo: string }[]; logo_url: string | null; tipo_card: string; url_externa: string | null }) {
  const f = s.fotos?.find((x) => x.tipo === "hero") ?? s.fotos?.find((x) => x.tipo === "galeria");
  if (f) return img(f.url);
  if (s.logo_url) return img(s.logo_url);
  if (s.tipo_card === "externo" && s.url_externa) return `https://image.thum.io/get/width/600/crop/800/${s.url_externa}`;
  return "";
}

export function MeusSites() {
  const { data, isLoading } = useSites();
  const qc = useQueryClient();
  const recarregar = () => qc.invalidateQueries({ queryKey: ["admin-sites"] });
  const sites = (data ?? []).filter((s) => s.tipo_card === "interno");

  const duplicar = async (id: string) => {
    try {
      const b = await carregarBundle(id);
      const novo = crypto.randomUUID();
      const { id: _i, criado_em: _c, atualizado_em: _a, ...campos } = b.site;
      const { error } = await supabase.from("sites").insert({ ...campos, id: novo, slug: `${b.site.slug}-copia-${novo.slice(0, 4)}`, nome: `${b.site.nome} (cópia)`, status: "rascunho" });
      if (error) throw error;
      const strip = <T extends { id?: string }>(r: T[]) => r.map(({ id: _x, ...o }) => ({ ...o, site_id: novo }));
      await Promise.all([
        b.produtos.length && supabase.from("produtos").insert(strip(b.produtos)),
        b.avaliacoes.length && supabase.from("avaliacoes").insert(strip(b.avaliacoes)),
        b.fotos.length && supabase.from("fotos").insert(strip(b.fotos)),
        b.perguntas.length && supabase.from("perguntas").insert(strip(b.perguntas)),
        Object.keys(b.textos).length && supabase.from("secoes_texto").insert(Object.entries(b.textos).map(([chave, valor]) => ({ site_id: novo, chave, valor }))),
      ]);
      toast.success("Site duplicado"); recarregar();
    } catch { toast.error("Não foi possível duplicar"); }
  };
  const excluir = async (id: string) => { const { error } = await supabase.from("sites").delete().eq("id", id); if (error) toast.error("Falha ao excluir"); else { toast.success("Site excluído"); recarregar(); } };
  const pronto = async (id: string) => { await supabase.from("sites").update({ status: "fechado", mostrar_personalizador: false }).eq("id", id); toast.success("Marcado como pronto"); recarregar(); };

  if (isLoading) return <p className="text-muted-foreground">Carregando…</p>;
  if (!sites.length) return <p className="text-muted-foreground">Nenhum site ainda. Crie o primeiro na aba Novo site.</p>;
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      {sites.map((s) => (
        <div key={s.id} className="flex flex-wrap items-center gap-4 border-b p-4 last:border-0">
          <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">{miniatura(s) && <img src={miniatura(s)} alt="" className="h-full w-full object-cover" loading="lazy" />}</div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold">{s.nome}</p>
            <p className="text-sm text-muted-foreground">{s.nicho} · {new Date(s.atualizado_em).toLocaleDateString("pt-BR")}</p>
          </div>
          <StatusBadge status={s.status} />
          <div className="flex flex-wrap gap-1">
            <Button asChild size="sm" variant="outline"><Link to="/painel/site/$id" params={{ id: s.id }}><Pencil />Editar</Link></Button>
            <Button asChild size="sm" variant="outline"><a href={`/s/${s.slug}`} target="_blank" rel="noreferrer"><Eye />Ver</a></Button>
            <Button size="sm" variant="outline" onClick={() => duplicar(s.id)}><CopyPlus />Duplicar</Button>
            {s.status !== "fechado" && <Button size="sm" variant="outline" onClick={() => pronto(s.id)}><CheckCircle2 />Marcar como pronto</Button>}
            <AlertDialog>
              <AlertDialogTrigger asChild><Button size="sm" variant="ghost" aria-label={`Excluir ${s.nome}`}><Trash2 /></Button></AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader><AlertDialogTitle>Excluir {s.nome}?</AlertDialogTitle><AlertDialogDescription>O site sai do ar e todo o conteúdo é apagado.</AlertDialogDescription></AlertDialogHeader>
                <AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={() => excluir(s.id)}>Excluir</AlertDialogAction></AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      ))}
    </div>
  );
}

function CardPronto({ s, msgBase, agencia }: { s: Site & { fotos: { url: string; tipo: string; ordem: number }[] }; msgBase: string; agencia: string }) {
  const qr = useRef<HTMLDivElement>(null);
  const link = s.tipo_card === "externo" ? s.url_externa ?? "" : linkPublico(s.slug);
  const msg = msgBase.replace(/\{nome\}/g, s.nome).replace(/\{link\}/g, link).replace(/\{agencia\}/g, agencia);
  const thumb = miniatura(s);
  const baixarQR = () => {
    const c = qr.current?.querySelector("canvas"); if (!c) return;
    const a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = `qr-${s.slug}.png`; a.click();
  };
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="relative aspect-video bg-muted">
        {thumb && <img src={thumb} alt="" className="h-full w-full object-cover" loading="lazy" />}
        {s.fixado && <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-sidebar px-2.5 py-1 text-xs font-bold text-sidebar-foreground"><Pin size={12} />Fixado</span>}
        {s.tipo_card === "externo" && <span className="absolute right-3 top-3 rounded-full bg-card px-2.5 py-1 text-xs font-bold">Site externo</span>}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div><p className="font-bold">{s.nome}</p><p className="text-sm text-muted-foreground">{s.nicho}</p></div>
          <StatusBadge status={s.status} />
        </div>
        <div className="mt-4 flex gap-4">
          <div ref={qr} className="rounded-lg border bg-white p-1.5"><QRCodeCanvas value={link || "https://lovable.app"} size={84} /></div>
          <div className="grid flex-1 gap-1.5">
            <Button asChild size="sm"><a href={link} target="_blank" rel="noreferrer"><ExternalLink />Abrir site</a></Button>
            <Button size="sm" variant="outline" onClick={() => { navigator.clipboard.writeText(link); toast.success("Link copiado"); }}><Copy />Copiar link</Button>
            <Button asChild size="sm" className="bg-wa text-primary-foreground hover:bg-wa/90"><a href={waLink(s.whatsapp || "", msg)} target="_blank" rel="noreferrer">Enviar pelo WhatsApp</a></Button>
            <Button size="sm" variant="ghost" onClick={baixarQR}><Download />Baixar QR Code</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SitesProntos() {
  const { data, isLoading } = useSites();
  const cfg = useQuery({ queryKey: ["config"], queryFn: async () => (await supabase.from("configuracoes").select("*").eq("id", 1).single()).data });
  if (isLoading) return <p className="text-muted-foreground">Carregando…</p>;
  const lista = (data ?? []).filter((s) => s.tipo_card === "externo" || s.status !== "rascunho");
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {lista.map((s) => <CardPronto key={s.id} s={s} msgBase={cfg.data?.mensagem_envio ?? "{link}"} agencia={cfg.data?.nome_agencia ?? ""} />)}
    </div>
  );
}
