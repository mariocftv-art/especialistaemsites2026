import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

/** Always returns to /painel, never just browser history. */
export function VoltarPainel({ className = "" }: { className?: string }) {
  return (
    <Link to="/painel" className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-demo-gold/50 bg-demo-surface px-3 text-sm font-semibold text-demo-gold hover:border-demo-gold ${className}`}>
      <ArrowLeft size={16} />Voltar para o painel
    </Link>
  );
}
