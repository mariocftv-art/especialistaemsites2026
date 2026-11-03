/** Orçamentos (sites de segurança e outros): cálculo, mensagem do WhatsApp e PDF.
 * O PDF é sempre gerado a partir dos dados salvos; sem assinatura sai marcado "ORÇAMENTO SEM ASSINATURA". */
import { brl } from "./tipos";

export type ItemOrc = { nome: string; qtd: number; unit: number; desconto: number; tipo: "produto" | "servico"; unidade?: string | null };
export type DadosOrc = {
  codigo: string; criado_em: string; cliente_nome: string; cliente_telefone: string; cliente_email: string;
  servico: string; mensagem: string; itens: ItemOrc[]; condicoes: string; garantia: string; validade_dias: number;
  assinatura?: string | null; assinado_nome?: string | null; assinado_em?: string | null; versao?: number; status?: string;
};
export type Empresa = { nome: string; cnpj?: string | null; whatsapp?: string | null; email?: string | null; instagram?: string | null; logo?: string | null };

export const GARANTIA_PADRAO = "1 ano para equipamentos comprados conosco; 3 meses de garantia da instalação para equipamentos de terceiros.";
export const CONDICOES_PADRAO = "Pagamento no cartão de crédito ou Pix. Entrega e instalação combinadas com você pelo WhatsApp.";

const r2 = (v: number) => Math.round(v * 100) / 100;
/** Total da linha: quantidade × unitário, menos o desconto em %. */
export function totalItem(i: ItemOrc) {
  const bruto = Math.max(0, i.qtd) * Math.max(0, i.unit);
  return r2(bruto * (1 - Math.min(100, Math.max(0, i.desconto)) / 100));
}
export const totalGeral = (itens: ItemOrc[]) => r2(itens.reduce((s, i) => s + totalItem(i), 0));

export function gerarCodigoOrc(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `ORC-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export const dataHoraSP = (iso: string) => new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });

export function mensagemOrcamento(e: Empresa, o: Pick<DadosOrc, "codigo" | "cliente_nome" | "itens" | "assinado_em">, link: string) {
  const primeiro = o.cliente_nome.trim().split(/\s+/)[0] || o.cliente_nome;
  return [
    `Olá, ${primeiro}! 👋`,
    "",
    `Aqui está o seu orçamento *${o.codigo}* da *${e.nome}* 🛡️`,
    "",
    ...o.itens.map((i) => `• ${i.qtd}x ${i.nome} — ${brl(totalItem(i))}`),
    "",
    `💰 *Total: ${brl(totalGeral(o.itens))}*`,
    o.assinado_em ? `✍️ Assinado em ${dataHoraSP(o.assinado_em)}` : "📝 Orçamento ainda sem assinatura",
    "",
    `📄 Ver e baixar o PDF: ${link}`,
    "",
    "Qualquer dúvida, é só responder aqui. 😊",
  ].join("\n");
}

async function imagemDataUrl(url: string): Promise<string | null> {
  try {
    const r = await fetch(url);
    const b = await r.blob();
    return await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(String(f.result)); f.onerror = () => ok(null); f.readAsDataURL(b); });
  } catch { return null; }
}

/** Monta o PDF (A4). Navegador apenas. */
export async function gerarPdf(e: Empresa, o: DadosOrc) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, M = 14;
  let y = 14;
  const logo = e.logo ? await imagemDataUrl(e.logo) : null;
  if (logo) {
    try {
      const fmt = /image\/png/.test(logo) ? "PNG" : /image\/webp/.test(logo) ? "WEBP" : "JPEG";
      doc.addImage(logo, fmt, M, y, 24, 24);
    } catch { /* logo inválida: segue sem */ }
  }
  doc.setFont("helvetica", "bold"); doc.setFontSize(16); doc.text(e.nome, M + 28, y + 7);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9);
  const info = [e.cnpj ? `CNPJ ${e.cnpj}` : "", e.whatsapp ? `WhatsApp ${e.whatsapp}` : "", e.email ?? "", e.instagram ? `@${e.instagram.replace(/^@/, "")}` : ""].filter(Boolean);
  doc.text(info.join("  ·  "), M + 28, y + 13);
  doc.setFontSize(12); doc.setFont("helvetica", "bold");
  doc.text(`ORÇAMENTO ${o.codigo}${o.versao && o.versao > 1 ? ` (versão ${o.versao})` : ""}`, M + 28, y + 21);
  y += 30;
  doc.setDrawColor(180); doc.line(M, y, W - M, y); y += 6;

  if (!o.assinatura) {
    doc.setTextColor(200, 30, 30); doc.setFontSize(11);
    doc.text("ORÇAMENTO SEM ASSINATURA", W - M, 14, { align: "right" });
    doc.setTextColor(0);
  }

  doc.setFontSize(10); doc.setFont("helvetica", "bold"); doc.text("Cliente", M, y); doc.setFont("helvetica", "normal"); y += 5;
  for (const l of [o.cliente_nome, [o.cliente_telefone, o.cliente_email].filter(Boolean).join("  ·  "), o.servico ? `Serviço desejado: ${o.servico}` : "", `Emitido em ${dataHoraSP(o.criado_em)} · válido por ${o.validade_dias} dias`].filter(Boolean)) { doc.text(l, M, y); y += 5; }
  if (o.mensagem) { const ls = doc.splitTextToSize(`Mensagem: ${o.mensagem}`, W - 2 * M); doc.text(ls, M, y); y += ls.length * 4.5; }
  y += 3;

  const cols = [M, 112, 130, 158, 172];
  const cab = () => {
    doc.setFillColor(20, 20, 20); doc.setTextColor(255); doc.rect(M, y - 4.5, W - 2 * M, 7, "F");
    doc.setFont("helvetica", "bold"); doc.setFontSize(9);
    doc.text("Produto / serviço", cols[0] + 2, y); doc.text("Qtd.", cols[1], y); doc.text("Unitário", cols[2], y); doc.text("Desc.", cols[3], y); doc.text("Total", W - M - 2, y, { align: "right" });
    doc.setTextColor(0); doc.setFont("helvetica", "normal"); y += 7;
  };
  cab();
  for (const i of o.itens) {
    const nome = doc.splitTextToSize(`${i.nome}${i.unidade ? ` (${i.unidade})` : ""}`, cols[1] - cols[0] - 4);
    const h = Math.max(1, nome.length) * 4.5 + 1.5;
    if (y + h > 270) { doc.addPage(); y = 18; cab(); }
    doc.text(nome, cols[0] + 2, y);
    doc.text(String(i.qtd), cols[1], y); doc.text(brl(i.unit), cols[2], y); doc.text(i.desconto ? `${i.desconto}%` : "—", cols[3], y);
    doc.text(brl(totalItem(i)), W - M - 2, y, { align: "right" });
    y += h; doc.setDrawColor(225); doc.line(M, y - 3, W - M, y - 3);
  }
  y += 2; doc.setFont("helvetica", "bold"); doc.setFontSize(12);
  doc.text(`Total geral: ${brl(totalGeral(o.itens))}`, W - M - 2, y, { align: "right" }); y += 9;
  doc.setFontSize(10);
  for (const [t, v] of [["Condições de pagamento", o.condicoes], ["Garantia", o.garantia]] as const) {
    if (!v) continue;
    if (y > 250) { doc.addPage(); y = 18; }
    doc.setFont("helvetica", "bold"); doc.text(t, M, y); y += 5; doc.setFont("helvetica", "normal");
    const ls = doc.splitTextToSize(v, W - 2 * M); doc.text(ls, M, y); y += ls.length * 4.5 + 3;
  }

  // Assinatura sempre na última página, com espaço próprio.
  if (y > 225) { doc.addPage(); y = 20; }
  y = Math.max(y + 6, 230);
  if (o.assinatura && o.assinado_nome && o.assinado_em) {
    try { doc.addImage(o.assinatura, "PNG", M, y - 26, 70, 24); } catch { /* ignore */ }
    doc.line(M, y, M + 80, y);
    doc.setFontSize(9); doc.text(`Assinado por ${o.assinado_nome}`, M, y + 5); doc.text(`em ${dataHoraSP(o.assinado_em)} (horário de Brasília)`, M, y + 10);
  } else {
    doc.line(M, y, M + 80, y);
    doc.setFontSize(9); doc.text("Assinatura do cliente", M, y + 5);
    doc.setTextColor(200, 30, 30); doc.text("Orçamento sem assinatura", M, y + 10); doc.setTextColor(0);
  }
  return doc;
}

export function nomeArquivoPdf(o: Pick<DadosOrc, "codigo" | "assinatura">) {
  return `${o.codigo}${o.assinatura ? "-assinado" : "-sem-assinatura"}.pdf`;
}
