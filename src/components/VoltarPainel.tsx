import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

/** Agency-only: renders nothing for visitors; for a signed-in agency admin, a small floating corner button to /painel. */
export function VoltarPainel({ className = "" }: { className?: string }) {
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    let vivo = true;
    supabase.auth.getSession().then(async ({ data }) => {
      const uid = data.session?.user.id; if (!uid) return;
      const { data: ok } = await supabase.rpc("has_role", { _user_id: uid, _role: "admin" });
      if (vivo && ok) setAdmin(true);
    });
    return () => { vivo = false; };
  }, []);
  if (!admin) return null;
  return (
    <Link to="/painel" aria-label="Voltar para o painel" className={`fixed bottom-4 left-4 z-[130] inline-flex h-9 items-center gap-1 rounded-full border border-demo-gold/50 bg-demo-surface px-3 text-xs font-semibold text-demo-gold shadow-lg hover:border-demo-gold ${className}`}>
      <ArrowLeft size={14} />Painel
    </Link>
  );
}
