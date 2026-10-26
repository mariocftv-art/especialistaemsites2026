/** Helpers for "Enviar site para cliente" (pure, testable). */

export function linkDoSite(s: { slug: string; tipo_card: string; url_externa: string | null }, base: string) {
  if (s.tipo_card === "externo" && s.url_externa) return s.url_externa.trim();
  return `${base.trim().replace(/\/+$/, "")}/s/${s.slug}`;
}

export function montarMensagem(modelo: string, v: { nome: string; link: string; agencia: string }) {
  const t = modelo
    .replace(/\{\{?\s*nome\s*\}?\}/g, v.nome.trim())
    .replace(/\{\{?\s*link\s*\}?\}/g, v.link)
    .replace(/\{\{?\s*agencia\s*\}?\}/g, v.agencia.trim())
    .replace(/\[\s*colocar link[^\]]*\]/gi, v.link);
  // Always greet by name, include the link and sign with the agency, even if the saved template lacks them.
  let out = t.trim();
  const nome = v.nome.trim();
  if (nome && !out.toLowerCase().includes(nome.toLowerCase())) out = `Olá, ${nome}! 👋\n\n${out}`;
  if (v.link && !out.includes(v.link)) out = `${out}\n\n🌐 Seu site: ${v.link}`;
  const ag = v.agencia.trim();
  if (ag && !out.toLowerCase().includes(ag.toLowerCase())) out = `${out}\n\n✨ ${ag}`;
  return out;
}

/** Returns an error message, or "" when the number is valid (digits only, with country code). */
export function erroNumero(n: string) {
  if (!n) return "Digite o WhatsApp do cliente.";
  if (/\D/.test(n)) return "Use só números, sem espaços ou símbolos.";
  if (n.startsWith("55")) {
    if (n.length < 12) return "Número incompleto: 55 + DDD + número (ex.: 5511999999999).";
    if (n.length > 13) return "Número longo demais: 55 + DDD + número (ex.: 5511999999999).";
    return "";
  }
  if (n.length < 10 || n.length > 15) return "Número inválido: comece pelo código do país (ex.: 55 para Brasil).";
  return "";
}
