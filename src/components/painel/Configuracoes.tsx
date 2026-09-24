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

const schema = z.object({ nome_agencia: z.string().trim().max(100), whatsapp: z.string().trim().max(20), mensagem_envio: z.string().trim().max(1000) });

export function Configuracoes() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["config"], queryFn: async () => (await supabase.from("configuracoes").select("*").eq("id", 1).single()).data });
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  useEffect(() => { if (data) reset({ nome_agencia: data.nome_agencia ?? "", whatsapp: data.whatsapp ?? "", mensagem_envio: data.mensagem_envio ?? "" }); }, [data, reset]);
  const salvar = handleSubmit(async (v) => {
    const { error } = await supabase.from("configuracoes").update(v).eq("id", 1);
    if (error) toast.error("Falha ao salvar"); else { toast.success("Configurações salvas"); qc.invalidateQueries({ queryKey: ["config"] }); }
  });
  return (
    <form onSubmit={salvar} className="max-w-xl space-y-4 rounded-2xl border bg-card p-6">
      <div><Label htmlFor="ag">Nome da agência</Label><Input id="ag" className="mt-1 h-11" {...register("nome_agencia")} /></div>
      <div><Label htmlFor="wa">Meu WhatsApp</Label><Input id="wa" className="mt-1 h-11" placeholder="5511999999999" {...register("whatsapp")} /></div>
      <div><Label htmlFor="msg">Mensagem padrão de envio ao cliente</Label><Textarea id="msg" rows={4} className="mt-1" {...register("mensagem_envio")} /><p className="mt-1 text-xs text-muted-foreground">Use {"{nome}"}, {"{link}"} e {"{agencia}"}.</p></div>
      <Button type="submit" disabled={isSubmitting}>Salvar</Button>
    </form>
  );
}
