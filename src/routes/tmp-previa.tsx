import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { carregarBundle } from "@/lib/admin";
import { PreviaFrame } from "@/components/painel/PreviaFrame";
import { SiteView } from "@/components/site/SiteView";
import type { SiteBundle } from "@/lib/site/tipos";
export const Route = createFileRoute("/tmp-previa")({ component: P });
function P() {
  const [b, setB] = useState<SiteBundle | null>(null);
  useEffect(() => { supabase.from("sites").select("id").eq("slug", "mr-seguranca-maxima").single().then(({ data }) => data && carregarBundle(data.id).then(setB)); }, []);
  if (!b) return <p>...</p>;
  const s = b.site;
  return <div style={{ display: "flex", gap: 8 }}>
    <div style={{ width: 300 }}>
      <input id="nome" value={s.nome} onChange={(e) => setB({ ...b, site: { ...s, nome: e.target.value } })} />
      <button id="cor" onClick={() => setB({ ...b, site: { ...s, cor_principal: "#1d4ed8" } })}>cor</button>
      <button id="mod" onClick={() => setB({ ...b, site: { ...s, modelo_visual: "neon", fonte_titulo: "Lobster" } })}>mod</button>
    </div>
    <div style={{ width: 600, height: 800 }}><PreviaFrame largura={1280}><SiteView bundle={b} preview trio={{ c1: s.cor_principal ?? "#000", c2: s.cor_fundo_escuro ?? "#000", c3: s.cor_destaque ?? "#fff" }} /></PreviaFrame></div>
  </div>;
}
