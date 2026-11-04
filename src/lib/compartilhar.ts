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

/** Approved demo share text (owner's exact wording). Only the link varies; site data never goes here. */
export function mensagemDemoCompleta(link: string) {
  return [
    "🌐 Link MR Store — Especialista em Sites",
    "✨ Quer ver o seu negócio com cara de aplicativo, pronto para vender pelo WhatsApp?",
    "👀 Imagina o seu cliente escolhendo, pedindo e pagando, sem sair do celular — e você recebendo tudo no seu Zap, na hora.",
    "🔥 Faça o teste agora, de graça, e veja com os seus próprios olhos:\nEscolha um site, faça uma compra de teste, ela vai mandar pelo seu Zap, você vê como funciona.\nE o melhor: você pode testar com a sua logo e o nome da sua empresa, para ver qual modelo combina mais com você.",
    "📄 Demonstração completa, com sites prontos para o seu ramo, para você escolher, testar e se surpreender.",
    `🔗 Ver a Demonstração da Link MR Store:\n${link}`,
    "💬 Gostou? Chama no WhatsApp e a gente cria o seu, do seu jeito.",
    "— Link MR Store · Especialista em Sites",
  ].join("\n\n");
}

/** Ready-site share: segment only (the hero welcome text never goes here); the photo travels via the Enviar button. */
export function mensagemSite(nome: string, nicho: string, _descricao: string, link: string, _agencia = "", whatsapp = "") {
  const topo = [`🌐 *${nome}*`, nicho.trim() && `📝 ${nicho.trim()}`].filter(Boolean).join("\n");
  const zap = whatsapp.replace(/\D/g, "");
  const fecho = [zap.length >= 10 && `📱 WhatsApp: ${whatsapp.trim()}`, `🌎 Site: ${link}`].filter(Boolean).join("\n");
  return [topo, `🔗 Ver o site da ${nome}:\n${link}`, fecho, FECHO].join("\n\n");
}

function nomeArquivo(nome: string, tipo: string) {
  return `${nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.${tipo.includes("png") ? "png" : tipo.includes("webp") ? "webp" : "jpg"}`;
}

/** Saves an already-fetched photo to the device, synchronously (keeps the click gesture for opening WhatsApp). */
export function salvarBlob(b: Blob, nome: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(b);
  a.download = nomeArquivo(nome, b.type);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/** Native share with photo + text when the device supports files; returns false otherwise. */
export async function compartilharComFoto(b: Blob, nome: string, texto: string) {
  const arq = new File([b], nomeArquivo(nome, b.type), { type: b.type || "image/jpeg" });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (!nav.share || !nav.canShare?.({ files: [arq] })) return false;
  await nav.share({ files: [arq], text: texto });
  return true;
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
