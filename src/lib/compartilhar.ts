/** WhatsApp share texts for the demo and for each ready site. Real emojis only. */
export interface ItemDemo { nome: string; nicho: string }

export function mensagemQuero(nome: string, nicho: string, link: string) {
  const linha = [nome, nicho].filter(Boolean).join(" — ");
  return `Olá! Vi a demonstração da Link MR Store e quero um site como o ${nome}. Pode me passar os valores e planos?\n\n🌐 ${linha}\n🔗 ${link}`;
}

export function mensagemDemoCompleta(titulo: string, subtitulo: string, link: string, itens: ItemDemo[]) {
  const lista = itens.map((i) => `✅ ${i.nome}${i.nicho ? ` — ${i.nicho}` : ""}`).join("\n");
  return [
    `✨ *${titulo.trim()}*`,
    subtitulo.trim() && `${subtitulo.trim()}`,
    `🔗 Veja todos os sites funcionando:\n${link}`,
    lista && `📱 Sites na demonstração:\n${lista}`,
    "💬 Escolha o modelo que mais combina com o seu negócio e me chame aqui para fazer o seu.",
    "🦅 Link MR Store",
  ].filter(Boolean).join("\n\n");
}

export function mensagemSite(nome: string, nicho: string, descricao: string, link: string, agencia: string) {
  return [
    `Olá! 👋`,
    `✨ *${nome}*${nicho ? `\n📌 ${nicho}` : ""}`,
    descricao.trim() && `📝 ${descricao.trim()}`,
    `🌐 Veja o site funcionando:\n${link}`,
    "📲 Abre no celular e no computador, com pedidos direto no WhatsApp.",
    `🦅 ${agencia.trim() || "Link MR Store"}`,
  ].filter(Boolean).join("\n\n");
}

/** Downloads an image so it can be attached in WhatsApp with the message as caption. */
export async function baixarFoto(url: string, nome: string) {
  const r = await fetch(url);
  if (!r.ok) throw new Error("foto");
  const b = await r.blob();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(b);
  a.download = `${nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.${b.type.includes("png") ? "png" : b.type.includes("webp") ? "webp" : "jpg"}`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
