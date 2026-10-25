import { Moon, Sun } from "lucide-react";
import { useTema } from "@/components/site/Topo";

/** Shared light/dark switch: moon while light (to darken), sun while dark. */
export function BotaoTema({ className = "", destaque = false }: { className?: string; destaque?: boolean }) {
  const { tema, alternar } = useTema();
  const escuro = tema === "escuro";
  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={escuro ? "Mudar para tema claro" : "Mudar para tema escuro"}
      title={escuro ? "Tema claro" : "Tema escuro"}
      className={`grid shrink-0 place-items-center rounded-full transition ${destaque ? "h-12 w-12" : "h-10 w-10"} ${className}`}
    >
      {escuro ? <Sun size={destaque ? 22 : 18} /> : <Moon size={destaque ? 22 : 18} />}
    </button>
  );
}
