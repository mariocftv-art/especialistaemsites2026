import QRCode from "qrcode";
import { brl } from "@/lib/site/tipos";
import type { PedidoImpressao } from "@/lib/imprimir";

/** Plain-text purchase for the QR: any standard reader shows the whole order, no store system needed. */
export function textoQr(nomeLoja: string, p: PedidoImpressao, limite = 1800) {
  const cab = [nomeLoja, `PEDIDO #${p.codigo}`, p.quando ? `DATA: ${p.quando}` : "", "ITENS:"].filter(Boolean);
  const total = `TOTAL: ${p.total}`;
  const linhas: string[] = [];
  p.itens.forEach((it, i) => {
    const unit = it.preco ? brl(it.preco) : "Sob consulta";
    const sub = it.preco ? brl(it.subtotal ?? it.preco * it.qtd) : "Sob consulta";
    const qtd = it.qtdTxt ? it.qtdTxt.replace(/\s*·\s*/g, " - ") : `${it.qtd}x`;
    linhas.push(`${i + 1}) ${it.nome} | ${qtd} | unit ${unit} | total ${sub}`);
  });
  const out = [...cab];
  let tam = out.join("\n").length + total.length + 40;
  let usados = 0;
  for (const l of linhas) { if (tam + l.length + 1 > limite) break; out.push(l); tam += l.length + 1; usados++; }
  if (usados < linhas.length) out.push(`(+${linhas.length - usados} itens no papel)`);
  out.push(total, ...p.extra.map((x) => x.replace(/\s*·\s*/g, " - ")));
  return out.join("\n");
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function qrSvg(texto: string, mm: number) {
  const q = QRCode.create(texto, { errorCorrectionLevel: "L" });
  const n = q.modules.size, m = 4, d = q.modules.data;
  let path = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[y * n + x]) path += `M${x + m} ${y + m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 2 * m} ${n + 2 * m}" width="${mm}mm" height="${mm}mm" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${path}" fill="#000"/></svg>`;
}

// Code 128 set B patterns (bar/space widths), index 0..106.
const P = "212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112".split(" ");

/** Code 128 (set B) values for ASCII 32..126, with start, checksum and stop. */
export function code128(texto: string) {
  const t = texto.replace(/[^\x20-\x7e]/g, "");
  const v = [104, ...[...t].map((c) => c.charCodeAt(0) - 32)];
  const chk = v.reduce((s, x, i) => s + x * (i || 1), 0) % 103;
  return [...v, chk, 106];
}

export function barrasSvg(texto: string, larguraMm: number) {
  const vals = code128(texto);
  let x = 10, rects = "";
  for (const val of vals) {
    const p = P[val];
    for (let i = 0; i < p.length; i++) { const w = +p[i]; if (i % 2 === 0) rects += `<rect x="${x}" y="0" width="${w}" height="50"/>`; x += w; }
  }
  const total = x + 10;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} 50" width="${larguraMm}mm" height="14mm" preserveAspectRatio="none" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><g fill="#000">${rects}</g></svg>`;
}

export type ModoBarras = "off" | "pedido" | "produto";

/** Items without a registered code (never invented): the admin is warned about these. */
export const semCodigo = (p: PedidoImpressao) => p.itens.filter((it) => !it.ean?.trim()).map((it) => it.nome);

/** Block appended to the receipt: QR with the whole purchase always; barcode by mode (order number, each product's real code, or none). */
export function blocoCodigos(nomeLoja: string, p: PedidoImpressao, mm: 58 | 80 | "a4", modo: ModoBarras = "pedido", omitirSemCodigo = false) {
  const lado = mm === 58 ? 44 : mm === 80 ? 56 : 70;
  const larg = mm === 58 ? 46 : mm === 80 ? 64 : 90;
  let barras = "", legenda = "QR Code: lista completa da compra.";
  if (modo === "pedido") {
    barras = `<div style="margin-top:6px">${barrasSvg(p.codigo, larg)}</div><p style="margin:2px 0 0;font-family:monospace">${esc(p.codigo)}</p>`;
    legenda += " Código de barras: número do pedido (compra e total).";
  } else if (modo === "produto") {
    barras = p.itens.map((it, i) => {
      const c = it.ean?.replace(/\D/g, "") ?? "";
      // The receipt already lists the item's name and price; do not repeat uncoded Rosa items here.
      if (!c && omitirSemCodigo) return "";
      return `<div style="margin-top:6px;border-top:1px dotted #000;padding-top:4px;text-align:left"><p style="margin:0">${i + 1}) ${it.qtdTxt ? esc(it.qtdTxt) : `${it.qtd}x`} ${esc(it.nome)}</p>${c ? `<div style="text-align:center">${barrasSvg(c, larg)}<p style="margin:0;font-family:monospace">${c}</p></div>` : `<p style="margin:0;font-style:italic">sem código cadastrado</p>`}</div>`;
    }).join("");
    legenda += " Código de barras: o código de cada produto, leia um por vez.";
  }
  return `<div style="margin-top:8px;text-align:center;border-top:1px dashed #000;padding-top:6px">
<p style="margin:0 0 4px;font-weight:700">LEIA NO CAIXA</p>
${qrSvg(textoQr(nomeLoja, p), lado)}
${barras}
<p style="margin:4px 0 0;font-size:0.85em">${legenda}</p></div>`;
}
