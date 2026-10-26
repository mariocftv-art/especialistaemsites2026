import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Copy, Download, RotateCcw, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSites, miniatura } from "./Listas";
import { useConfig, ENDERECO_PADRAO } from "./Configuracoes";
import { erroNumero, linkDoSite, montarMensagem } from "@/lib/envio";
import { waLink } from "@/lib/site/tipos";

const STATUS: Record<string, string> = { previa: "Prévia", fechado: "Pronto", publicado: "Publicado" };

/** Only builds a WhatsApp message; never changes owners or saves the client. */
export function EnviarSite() {
  const { data: sites } = useSites();
  const { data: cfg } = useConfig();
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [numero, setNumero] = useState("");
  const site = sites?.find((s) => s.id === id) ?? sites?.[0];
  const base = cfg?.endereco_publico || ENDERECO_PADRAO;
  const link = site ? linkDoSite(site, base) : "";
  const modelo = (cfg?.mensagem_envio ?? "").trim();
  const texto = modelo ? montarMensagem(modelo, { nome: nome || "{nome}", link, agencia: cfg?.nome_agencia ?? "" }) : "";
  // Per-send message: follows the template until edited; never saved to Configurações.
  const [editada, setEditada] = useState<string | null>(null);
  useEffect(() => { setEditada(null); }, [site?.id]);
  const final = editada ?? texto;
  const errNum = erroNumero(numero);
  const falta = !site ? "Selecione um site." : !nome.trim() ? "Digite o nome do cliente." : errNum
    || (!modelo ? "A mensagem padrão de envio está vazia. Preencha abaixo e salve." : !final.trim() ? "A mensagem deste envio está vazia." : "");
  const m = site ? miniatura(site) : "";
  const foto = m.includes("image.thum.io") ? "" : m; // never a third-party screenshot
  const baixar = async () => {
    if (!foto || !site) return;
    try {
      const r = await fetch(foto); if (!r.ok) throw new Error();
      const blob = await r.blob();
      const ext = (blob.type.split("/")[1] || "jpg").replace("jpeg", "jpg");
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${site.slug}.${ext}`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    } catch { window.open(foto, "_blank", "noopener"); toast.message("A imagem abriu em outra aba. Salve por lá."); }
  };
  const copiar = async (t: string, ok: string) => { try { await navigator.clipboard.writeText(t); toast.success(ok); } catch { toast.error("Não foi possível copiar"); } };

  return (
    <section className="max-w-xl overflow-hidden rounded-2xl border bg-card">
      <div className="aspect-video w-full bg-muted">
        {foto ? <img src={foto} alt={site?.nome} className="h-full w-full object-cover" />
          : <div className="grid h-full place-items-center p-4 text-center font-display text-2xl font-black">{site?.nome ?? "—"}</div>}
      </div>
      <div className="space-y-4 p-6">
        <h2 className="font-display text-xl font-bold">Enviar site para cliente</h2>
        <div>
          <Label htmlFor="env-site">Selecionar site</Label>
          <select id="env-site" className="mt-1 h-11 w-full rounded-md border bg-background px-3 text-foreground" value={site?.id ?? ""} onChange={(e) => setId(e.target.value)}>
            {sites?.map((s) => <option key={s.id} value={s.id}>{s.nome} — {s.tipo_card === "externo" ? "Externo" : STATUS[s.status] ?? s.status}</option>)}
          </select>
        </div>
        <div><Label htmlFor="env-nome">Nome do cliente</Label><Input id="env-nome" className="mt-1 h-11" maxLength={100} value={nome} onChange={(e) => setNome(e.target.value)} /></div>
        <div>
          <Label htmlFor="env-num">WhatsApp do cliente</Label>
          <Input id="env-num" inputMode="numeric" className="mt-1 h-11" placeholder="5511999999999" maxLength={15} value={numero} onChange={(e) => setNumero(e.target.value.trim())} />
        </div>
        <div>
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="env-msg">Mensagem deste envio</Label>
            {editada !== null && <button type="button" className="inline-flex items-center gap-1 text-xs underline" onClick={() => setEditada(null)}><RotateCcw className="size-3" />Voltar ao modelo</button>}
          </div>
          <Textarea id="env-msg" rows={10} className="mt-1" maxLength={4000} placeholder="Sem mensagem padrão de envio." value={final} onChange={(e) => setEditada(e.target.value)} />
          <p className="mt-1 text-xs text-muted-foreground">Mudar aqui vale só para este envio. O modelo em Configurações não muda.</p>
          <p className="mt-1 break-all text-xs text-muted-foreground">Link: {link}</p>
        </div>
        <p className="rounded-lg bg-muted p-3 text-xs">Para mandar com imagem: baixe a imagem, envie no WhatsApp com a mensagem como legenda; ou cole a mensagem e espere aparecer a prévia do site antes de enviar.</p>
        {falta && <p className="text-sm text-destructive" role="alert">{falta}</p>}
        <div className="flex flex-wrap gap-2">
          <Button disabled={!!falta} onClick={() => { window.open(waLink(numero, final), "_blank", "noopener"); if (foto) void baixar(); }}><Send className="size-4" />Enviar pelo WhatsApp</Button>
          <Button variant="outline" disabled={!link} onClick={() => copiar(link, "Link copiado")}><Copy className="size-4" />Copiar link do site</Button>
          <Button variant="outline" disabled={!foto} onClick={baixar}><Download className="size-4" />Baixar imagem do site</Button>
          <Button variant="outline" disabled={!!falta} onClick={() => copiar(final, "Mensagem copiada")}><Copy className="size-4" />Copiar mensagem</Button>
        </div>
        <p className="text-xs text-muted-foreground">Enviar não muda o dono do site nem salva o cliente.</p>
      </div>
    </section>
  );
}
