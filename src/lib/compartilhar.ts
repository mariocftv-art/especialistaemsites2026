/** WhatsApp share texts for the demo and for each ready site. Real emojis only. */
export interface ItemDemo { nome: string; nicho: string }

const FECHO = "Abra a página para ver todos os detalhes e garantir o seu.\n— Link MR Store · Especialista em Sites";
const FOTO = "🖼️ Baixar a foto e anexar no WhatsApp com esta mensagem como legenda.";

/** Same layout as the approved vitrine share: 🌐 title, 📝 description, 📄 page, photo note, closing. */
function bloco(nome: string, nicho: string, descricao: string, link: string) {
  const desc = [nicho, descricao.trim()].filter(Boolean).join(" — ");
  return [`🌐 *${nome}*`, desc && `📝 ${desc}`, `📄 Página do site:\n${link}`].filter(Boolean).join("\n");
}

export function mensagemQuero(nome: string, nicho: string, link: string, descricao = "") {
  return [`Olá! Vi a demonstração da Link MR Store e quero um site como o ${nome}. Pode me passar os valores e planos?`, bloco(nome, nicho, descricao, link), FOTO, FECHO].join("\n\n");
}

export function mensagemDemoCompleta(titulo: string, subtitulo: string, link: string, itens: ItemDemo[]) {
  const lista = itens.map((i) => `🌐 *${i.nome}*${i.nicho ? `\n📝 ${i.nicho}` : ""}`).join("\n\n");
  return [
    [`🌐 *${titulo.trim()}*`, subtitulo.trim() && `📝 ${subtitulo.trim()}`, `📄 Página da demonstração:\n${link}`].filter(Boolean).join("\n"),
    lista,
    FOTO, FECHO,
  ].filter(Boolean).join("\n\n");
}

export function mensagemSite(nome: string, nicho: string, descricao: string, link: string, _agencia = "") {
  return [bloco(nome, nicho, descricao, link), FOTO, FECHO].join("\n\n");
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
