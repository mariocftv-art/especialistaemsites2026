import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { siteQuery } from "@/lib/site/site.functions";
import { MiniReal } from "@/components/painel/EditorSite";
import { MODELOS, capaDoModelo, NOME_CAPA } from "@/lib/site/modelos";
export const Route = createFileRoute("/tmp-modelos")({ ssr: false, component: () => {
  const { data: b } = useQuery(siteQuery("mr-seguranca-maxima"));
  const [n] = useState(12);
  if (!b) return <p>...</p>;
  const s = b.site; const trio = { c1: s.cor_principal ?? "#000", c2: s.cor_fundo_escuro ?? "#000", c3: s.cor_destaque ?? "#000" };
  return <div className="grid grid-cols-4 gap-2 p-4" style={{ width: 900 }}>{MODELOS.slice(0, n).map((x) => { const capa = capaDoModelo(x.id); return <div key={x.id} className="rounded-lg border-2 text-xs"><MiniReal bundle={{ ...b, site: { ...s, modelo_visual: x.id, estilo_capa: capa } }} trio={trio} /><p className="p-1">{x.nome} · {NOME_CAPA[capa ?? "modelo"]}</p></div>; })}</div>;
}});
