import type { Database } from "@/integrations/supabase/types";

type T = Database["public"]["Tables"];
export type Site = T["sites"]["Row"];
export type Produto = T["produtos"]["Row"];
export type Avaliacao = T["avaliacoes"]["Row"];
export type Foto = T["fotos"]["Row"];
export type Pergunta = T["perguntas"]["Row"];

export interface SiteBundle {
  site: Site;
  produtos: Produto[];
  avaliacoes: Avaliacao[];
  fotos: Foto[];
  perguntas: Pergunta[];
  textos: Record<string, string>;
  /** Daily promotions (applied in memory, never stored on products). */
  promocoes?: import("./promocoes").Promocao[];
  /** True when served at the root of the client's own domain. */
  naRaiz?: boolean;
}

/** Resolve stored image references. "storage:<path>" is served by our image proxy. */
export function img(u?: string | null) {
  if (!u) return "";
  if (u.startsWith("storage:")) return `/api/public/img/${u.slice(8)}`;
  return u;
}

export function brl(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }).replace(/\u00a0/g, " ");
}

export function iniciais(nome: string) {
  const ignorar = ["de", "da", "do", "das", "dos", "e"];
  return nome
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => (ignorar.includes(p.toLowerCase()) ? p[0].toLowerCase() : p[0].toUpperCase()))
    .join("")
    .slice(0, 4);
}

export function slugify(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function waLink(numero: string, texto?: string) {
  let n = (numero || "").replace(/\D/g, "");
  // Número brasileiro salvo sem o 55 (DDD + número) abriria a conversa errada.
  if (n.length === 10 || n.length === 11) n = `55${n}`;
  const q = new URLSearchParams();
  if (n) q.set("phone", n);
  if (texto) q.set("text", texto);
  // api.whatsapp.com keeps emojis intact on WhatsApp Desktop/Web (wa.me can break them).
  return `https://api.whatsapp.com/send?${q.toString().replace(/\+/g, "%20")}`;
}
