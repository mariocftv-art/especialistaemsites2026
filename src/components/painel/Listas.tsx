import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { QRCodeCanvas } from "qrcode.react";
import { Copy, CopyPlus, Download, ExternalLink, Eye, Pencil, Pin, CheckCircle2, Trash2, ImageUp, Wand2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { StatusBadge } from "./Comum";
import { duplicarSite, enviarArquivo, linkPublico } from "@/lib/admin";

const ID_EXEMPLO = "00000000-0000-0000-0000-000000000001";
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

function miniatura(s: { miniatura_url?: string | null; fotos?: { url: string; tipo: string }[]; logo_url: string | null; tipo_card: string; url_externa: string | null }) {
  if (s.miniatura_url) return img(s.miniatura_url);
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
  const sites = (data ?? []).filter((s) => s.tipo_card === "interno").sort((x, y) => Number(y.eh_modelo) - Number(x.eh_modelo));

  const duplicar = async (id: string) => {
    try { await duplicarSite(id); toast.success("Cópia criada em Prévia"); recarregar(); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Não foi possível duplicar"); }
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
            <p className="flex flex-wrap items-center gap-2 font-bold"><span className="truncate">{s.nome}</span>{s.eh_modelo && <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">Modelo</span>}{s.id === ID_EXEMPLO && <span className="rounded-full border px-2 py-0.5 text-xs font-bold">Exemplo</span>}</p>
            <p className="text-sm text-muted-foreground">{s.nicho} · {new Date(s.atualizado_em).toLocaleDateString("pt-BR")}</p>
          </div>
          <StatusBadge status={s.status} />
          <div className="flex flex-wrap gap-1">
            {s.eh_modelo && <Button asChild size="sm"><Link to="/painel/modelo/$id" params={{ id: s.id }}><Wand2 />Usar este modelo para um cliente</Link></Button>}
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
  const [falhou, setFalhou] = useState(false);
  const qc = useQueryClient();
  const arquivo = useRef<HTMLInputElement>(null);
  const enviarMini = async (f?: File) => {
    if (!f) return;
    try {
      const ref = await enviarArquivo(f, `miniaturas/${s.id}`);
      const { error } = await supabase.from("sites").update({ miniatura_url: ref }).eq("id", s.id);
      if (error) throw error;
      setFalhou(false); toast.success("Miniatura atualizada"); qc.invalidateQueries({ queryKey: ["admin-sites"] });
    } catch { toast.error("Não foi possível enviar a miniatura"); }
  };
  const baixarQR = () => {
    const c = qr.current?.querySelector("canvas"); if (!c) return;
    const a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = `qr-${s.slug}.png`; a.click();
  };
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="relative aspect-video bg-muted">
        {thumb && !falhou
          ? <img src={thumb} alt={`Miniatura de ${s.nome}`} className="h-full w-full object-cover" loading="lazy" onError={() => setFalhou(true)} />
          : <div className="grid h-full w-full place-items-center p-4 text-center" style={{ background: s.cor_fundo_escuro ?? undefined }}>
              <span className="font-display text-3xl font-black leading-tight" style={{ color: s.cor_destaque ?? undefined, textShadow: `1px 1px 0 ${s.cor_principal}, 2px 2px 0 ${s.cor_principal}, 3px 3px 0 ${s.cor_principal}, 4px 4px 0 ${s.cor_principal}, 6px 8px 12px rgb(0 0 0 / .45)` }}>{s.nome}</span>
            </div>}
        {s.eh_modelo && <span className="absolute bottom-3 left-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">Modelo</span>}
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
            {s.tipo_card === "interno" && <Button size="sm" variant="ghost" onClick={async () => { try { await duplicarSite(s.id); toast.success("Cópia criada em Prévia"); qc.invalidateQueries({ queryKey: ["admin-sites"] }); } catch (e) { toast.error(e instanceof Error ? e.message : "Não foi possível duplicar"); } }}><CopyPlus />Duplicar</Button>}
            <Button size="sm" variant="ghost" onClick={baixarQR}><Download />Baixar QR Code</Button>
            <Button size="sm" variant="ghost" onClick={() => arquivo.current?.click()}><ImageUp />Enviar miniatura</Button>
            <input ref={arquivo} type="file" accept="image/*" className="hidden" aria-label="Enviar miniatura" onChange={(e) => { enviarMini(e.target.files?.[0]); e.target.value = ""; }} />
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
