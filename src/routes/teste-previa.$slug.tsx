import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { SiteView } from "@/components/site/SiteView";
import { PreviaFrame } from "@/components/painel/PreviaFrame";
import { siteQuery } from "@/lib/site/site.functions";

// TEMPORÁRIO: só para conferir a prévia do editor sem login. Apagar depois do teste.
export const Route = createFileRoute("/teste-previa/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(siteQuery(params.slug)),
  head: () => ({ meta: [{ title: "Teste da prévia" }, { name: "robots", content: "noindex" }] }),
  component: P,
});

function P() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(siteQuery(slug));
  const [disp, setDisp] = useState<"desk" | "mob">("desk");
  if (!data) return null;
  return (
    <div className="mx-auto grid max-w-[1600px] gap-6 p-4 xl:grid-cols-[minmax(720px,1fr)_minmax(0,480px)]">
      <div className="h-[600px] rounded-xl border p-4">Admin (espaço fixo)</div>
      <div>
        <button onClick={() => setDisp(disp === "mob" ? "desk" : "mob")}>trocar</button>
        <div className={`mx-auto h-[calc(100vh-11rem)] overflow-hidden rounded-2xl border ${disp === "mob" ? "max-w-[390px]" : ""}`}>
          <PreviaFrame key={disp} largura={disp === "mob" ? 390 : 1280}><SiteView bundle={data} preview /></PreviaFrame>
        </div>
      </div>
    </div>
  );
}
