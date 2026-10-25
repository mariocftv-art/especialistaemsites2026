import { useState } from "react";
import { toast } from "sonner";
import { Copy, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  const errNum = erroNumero(numero);
  const falta = !site ? "Selecione um site." : !nome.trim() ? "Digite o nome do cliente." : errNum || (!modelo ? "A mensagem padrão de envio está vazia. Preencha abaixo e salve." : "");
  const foto = site ? miniatura(site) : "";
  const copiar = async (t: string, ok: string) => { try { await navigator.clipboard.writeText(t); toast.success(ok); } catch { toast.error("Não foi possível copiar"); } };

  return (
    <section className="max-w-xl overflow-hidden rounded-2xl border bg-card">
      <div className="aspect-[16/7] w-full bg-muted">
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
          <Label>Prévia da mensagem</Label>
          <p className="mt-1 whitespace-pre-wrap break-words rounded-lg border bg-background p-3 text-sm" data-testid="previa-msg">{texto || "Sem mensagem padrão de envio."}</p>
          <p className="mt-1 break-all text-xs text-muted-foreground">Link: {link}</p>
        </div>
        {falta && <p className="text-sm text-destructive" role="alert">{falta}</p>}
        <div className="flex flex-wrap gap-2">
          <Button disabled={!!falta} onClick={() => window.open(waLink(numero, texto), "_blank", "noopener")}><Send className="size-4" />Enviar pelo WhatsApp</Button>
          <Button variant="outline" disabled={!link} onClick={() => copiar(link, "Link copiado")}><Copy className="size-4" />Copiar link do site</Button>
          <Button variant="outline" disabled={!!falta} onClick={() => copiar(texto, "Mensagem copiada")}><Copy className="size-4" />Copiar mensagem</Button>
        </div>
        <p className="text-xs text-muted-foreground">Enviar não muda o dono do site nem salva o cliente.</p>
      </div>
    </section>
  );
}
