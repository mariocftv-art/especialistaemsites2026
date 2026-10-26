import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MODELOS } from "@/lib/site/modelos";

const schema = z.object({
  nome_agencia: z.string().trim().max(100),
  whatsapp: z.string().trim().max(20),
  endereco_publico: z.string().trim().max(200).refine((v) => !v || /^https:\/\/[^\s]+$/.test(v), "Use um endereço começando com https://"),
  mensagem_envio: z.string().trim().max(1000),
  mensagem_whatsapp: z.string().trim().max(1000),
  cor_painel: z.string().trim().max(9),
  modelo_padrao: z.string().trim().max(40),
});

export const ENDERECO_PADRAO = "https://especialistaemsites2026.lovable.app";

export function useConfig() {
  return useQuery({ queryKey: ["config"], queryFn: async () => (await supabase.from("configuracoes").select("*").eq("id", 1).single()).data });
}

export function Configuracoes() {
  const qc = useQueryClient();
  const { data } = useConfig();
  const { register, handleSubmit, reset, formState: { isSubmitting, errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  useEffect(() => {
    if (data) reset({
      nome_agencia: data.nome_agencia ?? "", whatsapp: data.whatsapp ?? "",
      endereco_publico: data.endereco_publico || ENDERECO_PADRAO,
      mensagem_envio: data.mensagem_envio ?? "", mensagem_whatsapp: data.mensagem_whatsapp ?? "",
      cor_painel: data.cor_painel || "#000000", modelo_padrao: data.modelo_padrao ?? "",
    });
  }, [data, reset]);
  const salvar = handleSubmit(async (v) => {
    const { error } = await supabase.from("configuracoes").update({ ...v, cor_painel: v.cor_painel && v.cor_painel !== "#000000" ? v.cor_painel : null, modelo_padrao: v.modelo_padrao || null, endereco_publico: v.endereco_publico.replace(/\/+$/, "") }).eq("id", 1);
    if (error) toast.error("Falha ao salvar"); else { toast.success("Configurações salvas"); qc.invalidateQueries({ queryKey: ["config"] }); }
  });
  return (
    <form onSubmit={salvar} className="max-w-xl space-y-4 rounded-2xl border bg-card p-6">
      <div><Label htmlFor="ag">Nome da agência</Label><Input id="ag" className="mt-1 h-11" {...register("nome_agencia")} /></div>
      <div><Label htmlFor="wa">Meu WhatsApp</Label><Input id="wa" className="mt-1 h-11" placeholder="5511999999999" {...register("whatsapp")} /></div>
      <div>
        <Label htmlFor="pub">Endereço público do painel</Label>
        <Input id="pub" className="mt-1 h-11" placeholder={ENDERECO_PADRAO} {...register("endereco_publico")} />
        {errors.endereco_publico ? <p className="mt-1 text-xs text-destructive">{errors.endereco_publico.message}</p>
          : <p className="mt-1 text-xs text-muted-foreground">Usado em todos os links, QR Codes e envios. Endereço publicado detectado: {ENDERECO_PADRAO}</p>}
      </div>
      <div><Label htmlFor="mw">Mensagem do botão "Enviar pelo WhatsApp"</Label><Textarea id="mw" rows={4} className="mt-1" {...register("mensagem_whatsapp")} /><p className="mt-1 text-xs text-muted-foreground">Use {"{nome}"} (nome do cliente), {"{empresa}"}, {"{link}"} e {"{agencia}"}.</p></div>
      <div><Label htmlFor="msg">Mensagem padrão de envio ao cliente</Label><Textarea id="msg" rows={3} className="mt-1" {...register("mensagem_envio")} /><p className="mt-1 text-xs text-muted-foreground">Use {"{nome}"}, {"{link}"} e {"{agencia}"}.</p></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label htmlFor="corp">Cor do painel do Especialista</Label><Input id="corp" type="color" className="mt-1 h-11 p-1" {...register("cor_painel")} /><p className="mt-1 text-xs text-muted-foreground">Só muda o painel. Os sites dos clientes continuam com as cores deles. Preto = cor original.</p></div>
        <div><Label htmlFor="modp">Modelo inicial dos novos sites</Label><select id="modp" className="mt-1 h-11 w-full rounded-md border bg-background px-2 text-sm" {...register("modelo_padrao")}><option value="">Brasa (padrão)</option>{MODELOS.map((m) => <option key={m.id} value={m.id}>{m.nome}</option>)}</select><p className="mt-1 text-xs text-muted-foreground">Vale só para sites criados daqui em diante.</p></div>
      </div>
      <Button type="submit" disabled={isSubmitting}>Salvar</Button>
    </form>
  );
}
