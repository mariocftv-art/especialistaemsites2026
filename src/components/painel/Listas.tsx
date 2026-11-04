import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { QRCodeCanvas } from "qrcode.react";
import { Copy, CopyPlus, Download, ExternalLink, Eye, Pencil, Pin, CheckCircle2, Trash2, ImageUp, Wand2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "./Comum";
import { SeloValor, useValores } from "./ValorSite";
import { useConfig } from "./Configuracoes";
import { duplicarSite, enviarArquivo, linkCliente } from "@/lib/admin";

const ID_EXEMPLO = "00000000-0000-0000-0000-000000000001";
import { img, waLink, type Site } from "@/lib/site/tipos";
import { mensagemSite, baixarFoto, salvarBlob, compartilharComFoto } from "@/lib/compartilhar";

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

export function miniatura(s: { miniatura_url?: string | null; fotos?: { url: string; tipo: string }[]; logo_url: string | null; tipo_card: string; url_externa: string | null }) {
  if (s.miniatura_url) return img(s.miniatura_url);
  const f = s.fotos?.find((x) => x.tipo === "hero") ?? s.fotos?.find((x) => x.tipo === "galeria");
  if (f) return img(f.url);
  if (s.logo_url) return img(s.logo_url);
  if (s.tipo_card === "externo" && s.url_externa) return `https://image.thum.io/get/width/600/crop/800/${s.url_externa}`;
  return "";
}

export function MeusSites() {
  const { data: valores } = useValores();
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
            <SeloValor v={valores?.[s.id]} />
          </div>
          <StatusBadge status={s.status} />
          <div className="flex flex-wrap gap-1">
            {s.eh_modelo && <Button asChild size="sm"><Link to="/painel/modelo/$id" params={{ id: s.id }}><Wand2 />Usar este modelo para um cliente</Link></Button>}
            {s.tipo_card === "externo" ? <Button asChild size="sm"><Link to="/painel/site/$id" params={{ id: s.id }}><Pencil />Editar site</Link></Button>
              : <Button asChild size="sm"><a href={`/s/${s.slug}/admin`}><Pencil />Editar site</a></Button>}
            <Button asChild size="sm" variant="outline"><a href={`/s/${s.slug}`} target="_blank" rel="noreferrer"><Eye />Ver site</a></Button>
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

function EnviarWhats({ s, link, agencia, desativado, foto }: { s: Site; link: string; modelo: string; agencia: string; desativado: boolean; foto: string }) {
  const [aberto, setAberto] = useState(false);
  const [numero, setNumero] = useState("");
  const [texto, setTexto] = useState("");
  const blob = useRef<Blob | null>(null);
  const abrir = () => {
    setNumero(s.whatsapp || "");
    setTexto(mensagemSite(s.nome, s.nicho ?? "", "", link, agencia, s.whatsapp ?? ""));
    setAberto(true);
    blob.current = null;
    if (foto) fetch(foto).then((r) => (r.ok ? r.blob() : null)).then((b) => { blob.current = b; }).catch(() => {});
  };
  const ok = numero.replace(/\D/g, "").length >= 10;
  const celular = typeof navigator !== "undefined" && /Android|iPhone|iPad|Mobi/i.test(navigator.userAgent);
  const enviar = async () => {
    if (!ok) return;
    const b = blob.current;
    if (foto && !b) { toast.error("A foto ainda está carregando. Tente de novo em um instante."); return; }
    if (b && celular) {
      try { if (await compartilharComFoto(b, s.nome, texto)) { setAberto(false); return; } } catch (e) { if ((e as Error).name === "AbortError") return; }
      salvarBlob(b, s.nome);
      toast.info("Este celular não envia a foto junto. Foto baixada: anexe no WhatsApp antes de enviar.", { duration: 8000 });
      setTimeout(() => { location.href = waLink(numero, texto); }, 600);
      return;
    }
    if (b) {
      salvarBlob(b, s.nome);
      toast.success("Foto baixada. Anexe a foto agora no WhatsApp, antes de enviar.", { duration: 10000 });
    }
    window.open(waLink(numero, texto), "_blank", "noopener");
    setAberto(false);
  };
  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <Button size="sm" disabled={desativado} onClick={abrir} className="bg-wa text-primary-foreground hover:bg-wa/90">Enviar pelo WhatsApp</Button>
      <DialogContent className="flex max-h-[92dvh] flex-col gap-3 overflow-hidden p-4 sm:p-6">
        <DialogHeader><DialogTitle>Enviar {s.nome} pelo WhatsApp</DialogTitle></DialogHeader>
        <div className="-mx-1 min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-1">
          {foto && <p className="rounded-lg border p-3 text-sm">A foto vai junto no celular, quando o celular permitir. No computador, clique em Enviar, a foto baixa sozinha, e anexe ela no WhatsApp antes de enviar.</p>}
          {foto && <img src={foto} alt={`Foto de ${s.nome}`} className="aspect-video max-h-40 w-full rounded-xl object-cover object-top" />}
          <p className="text-sm"><b>{s.nome}</b>{s.nicho ? ` · ${s.nicho}` : ""}</p>
          {foto && <Button type="button" variant="outline" className="w-full" onClick={async () => { try { await baixarFoto(foto, s.nome); toast.success("Foto baixada. Anexe no WhatsApp com a mensagem."); } catch { toast.error("Não foi possível baixar a foto"); } }}><Download />Baixar foto</Button>}
          <div><Label htmlFor={`wn-${s.id}`}>WhatsApp do cliente</Label><Input id={`wn-${s.id}`} className="mt-1 h-11" inputMode="tel" value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="5511999999999" /></div>
          <div><Label htmlFor={`wt-${s.id}`}>Mensagem</Label><Textarea id={`wt-${s.id}`} rows={5} className="mt-1" value={texto} onChange={(e) => setTexto(e.target.value)} /></div>
        </div>
        <DialogFooter className="shrink-0 flex-row gap-2 border-t pt-3">
          <Button type="button" variant="outline" className="flex-1" onClick={() => setAberto(false)}>Fechar</Button>
          <Button type="button" disabled={!ok} onClick={enviar} className="flex-1 bg-wa text-primary-foreground hover:bg-wa/90">Enviar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function CardPronto({ s, modelo, agencia, base, admin = true }: { admin?: boolean; s: Site & { fotos: { url: string; tipo: string; ordem: number }[] }; modelo: string; agencia: string; base: string }) {
  const qr = useRef<HTMLDivElement>(null);
  const link = s.tipo_card === "externo" ? s.url_externa ?? "" : linkCliente(s, base);
  const semLink = !link;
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
        {link && <p className="mt-2 truncate text-xs text-muted-foreground" title={link}>{link}</p>}
        <div className="mt-4 flex gap-4">
          <div ref={qr} className="rounded-lg border bg-white p-1.5">{semLink ? <div className="grid size-[84px] place-items-center text-center text-[10px] text-muted-foreground">Sem endereço público</div> : <QRCodeCanvas value={link} size={84} />}</div>
          <div className="grid flex-1 gap-1.5">
            <Button asChild size="sm" disabled={semLink}><a href={semLink ? undefined : s.tipo_card === "externo" ? link : `${link}${link.includes("?") ? "&" : "?"}de=painel`} target="_blank" rel="noreferrer" aria-disabled={semLink}><ExternalLink />Ver site</a></Button>
            {admin && s.tipo_card === "interno" && <Button asChild size="sm" variant="outline"><a href={`/s/${s.slug}/admin`}><Pencil />Editar site</a></Button>}
            <Button size="sm" variant="outline" disabled={semLink} onClick={() => { navigator.clipboard.writeText(link); toast.success("Link copiado"); }}><Copy />Copiar link</Button>
            <EnviarWhats s={s} link={link} modelo={modelo} agencia={agencia} desativado={semLink} foto={thumb && !thumb.includes("thum.io") ? thumb : ""} />
            {admin && s.tipo_card === "interno" && <Button size="sm" variant="ghost" onClick={async () => { try { await duplicarSite(s.id); toast.success("Cópia criada em Prévia"); qc.invalidateQueries({ queryKey: ["admin-sites"] }); } catch (e) { toast.error(e instanceof Error ? e.message : "Não foi possível duplicar"); } }}><CopyPlus />Duplicar</Button>}
            <Button size="sm" variant="ghost" disabled={semLink} onClick={baixarQR}><Download />Baixar QR Code</Button>
            {admin && <Button size="sm" variant="ghost" onClick={() => arquivo.current?.click()}><ImageUp />Enviar miniatura</Button>}
            <input ref={arquivo} type="file" accept="image/*" className="hidden" aria-label="Enviar miniatura" onChange={(e) => { enviarMini(e.target.files?.[0]); e.target.value = ""; }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function SitesProntos({ admin = true }: { admin?: boolean }) {
  const { data, isLoading } = useSites();
  const cfg = useConfig();
  if (isLoading) return <p className="text-muted-foreground">Carregando…</p>;
  const lista = (data ?? []).filter((s) => s.tipo_card === "externo" || s.status !== "rascunho");
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {lista.map((s) => <CardPronto key={s.id} admin={admin} s={s} base={cfg.data?.endereco_publico || (typeof window !== "undefined" ? location.origin : "")} modelo={cfg.data?.mensagem_whatsapp || "{link}"} agencia={cfg.data?.nome_agencia ?? ""} />)}
    </div>
  );
}

export function AvisoEndereco() {
  const cfg = useConfig();
  if (cfg.isLoading || cfg.data?.endereco_publico) return null;
  return <div role="alert" className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm font-medium">Publique o projeto e informe o endereço público em Configurações para os links funcionarem para os clientes.</div>;
}
