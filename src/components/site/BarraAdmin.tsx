import { useEffect, useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { ChevronLeft, Copy, Monitor, Pencil, Smartphone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { abaAnterior } from "@/lib/admin";
import { waLink, type Site } from "@/lib/site/tipos";

const STATUS = [["rascunho", "Rascunho"], ["previa", "Prévia"], ["fechado", "Fechado"]] as const;

/** Thin admin-only bar shown above a client site at /s/:slug. Never shown to visitors or on the client's domain. */
export function BarraAdmin({ site }: { site: Site }) {
  const router = useRouter();
  const [admin, setAdmin] = useState(false);
  const [modo, setModo] = useState<"desk" | "mob">("desk");
  const [status, setStatus] = useState(site.status);
  const [embed, setEmbed] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(location.search).has("embed")) { setEmbed(true); return; }
    let vivo = true;
    supabase.auth.getSession().then(async ({ data }) => {
      const uid = data.session?.user.id;
      if (!uid) return;
      const { data: ok } = await supabase.rpc("has_role", { _user_id: uid, _role: "admin" });
      if (vivo && ok) setAdmin(true);
    });
    return () => { vivo = false; };
  }, []);

  useEffect(() => {
    if (!admin) return;
    const d = document.documentElement;
    d.style.setProperty("--admin-h", "40px");
    d.style.paddingTop = "40px";
    return () => { d.style.removeProperty("--admin-h"); d.style.paddingTop = ""; };
  }, [admin]);

  if (!admin || embed) return null;
  const link = `${location.origin}/s/${site.slug}`;
  const trocar = async (v: string) => {
    const { error } = await supabase.from("sites").update({ status: v, mostrar_personalizador: v === "previa" ? true : v === "fechado" ? false : site.mostrar_personalizador }).eq("id", site.id);
    if (error) { toast.error("Não foi possível trocar o status"); return; }
    setStatus(v); toast.success("Status atualizado"); router.invalidate();
  };
  const btn = "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold hover:bg-sidebar-accent";

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[95] flex h-10 items-center gap-1 overflow-x-auto bg-sidebar px-2 text-sidebar-foreground shadow" role="toolbar" aria-label="Barra do administrador">
        <Link to="/painel" search={{ aba: abaAnterior() }} className={btn}><ChevronLeft size={14} />Voltar ao painel</Link>
        <Link to="/painel/site/$id" params={{ id: site.id }} className={btn}><Pencil size={14} />Editar este site</Link>
        <span className="mx-1 h-5 w-px shrink-0 bg-sidebar-foreground/25" />
        <button className={`${btn} ${modo === "mob" ? "bg-sidebar-accent" : ""}`} aria-pressed={modo === "mob"} onClick={() => setModo("mob")}><Smartphone size={14} />Celular</button>
        <button className={`${btn} ${modo === "desk" ? "bg-sidebar-accent" : ""}`} aria-pressed={modo === "desk"} onClick={() => setModo("desk")}><Monitor size={14} />Computador</button>
        <span className="mx-1 h-5 w-px shrink-0 bg-sidebar-foreground/25" />
        <button className={btn} onClick={() => { navigator.clipboard.writeText(link); toast.success("Link copiado"); }}><Copy size={14} />Copiar link</button>
        <a className={btn} href={waLink("", `Veja o site da ${site.nome}: ${link}`)} target="_blank" rel="noreferrer">Enviar pelo WhatsApp</a>
        <label className="ml-auto flex shrink-0 items-center gap-1.5 pl-2 text-xs font-semibold">
          Status
          <select value={status} onChange={(e) => trocar(e.target.value)} className="h-7 rounded-md border-0 bg-sidebar-accent px-2 text-xs font-bold text-sidebar-foreground">
            {STATUS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>
      {modo === "mob" && (
        <div className="fixed inset-x-0 bottom-0 top-10 z-[94] grid place-items-center overflow-auto bg-sidebar/95 p-4">
          <iframe title="Site no celular" src={`${location.pathname}?embed=1`} className="h-full max-h-[844px] w-[390px] rounded-[2rem] border-8 border-black bg-white shadow-2xl" />
        </div>
      )}
    </>
  );
}
