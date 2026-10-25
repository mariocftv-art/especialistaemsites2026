import { createFileRoute } from "@tanstack/react-router";
import { EditorSite } from "@/components/painel/EditorSite";

export const Route = createFileRoute("/_authenticated/painel/site/$id")({
  head: () => ({
    meta: [
      { title: "Editor de site — Especialista em Sites" },
      { name: "description", content: "Edite conteúdo, marca, produtos e publicação do site." },
      { property: "og:title", content: "Editor de site — Especialista em Sites" },
      { property: "og:description", content: "Edite conteúdo, marca, produtos e publicação do site." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Editor,
});

function Editor() {
  const { id } = Route.useParams();
  return <EditorSite id={id} />;
}
