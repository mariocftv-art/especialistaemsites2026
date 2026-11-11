import { brl } from "@/lib/site/tipos";
import { blocoCodigos, type ModoBarras } from "@/lib/codigos";
import { mensagemSemPratoRosa } from "./rosaAuditoria";

export type PedidoImpressao = { codigo: string; mensagem?: string; ag: boolean; itens: { nome: string; qtd: number; preco: number; categoria?: string; subcategoria?: string | null; qtdTxt?: string; subtotal?: number; ean?: string | null }[]; total: string; extra: string[]; cliente?: string; telefone?: string; quando?: string };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Same text as the WhatsApp message: *bold* becomes bold, everything else verbatim. */
export function linhasMensagem(msg: string) {
  return msg.split("\n").map((l) => esc(l).replace(/\*([^*\n]+)\*/g, "<b>$1</b>"));
}

/** Receipt identical to the WhatsApp message, with safe margins (80mm → 6mm each side, 58mm → 4mm). */
export function cupomMensagemHtml(codigo: string, msg: string, mm: 58 | 80 | "a4", extra = "") {
  const a4 = mm === "a4";
  const margem = mm === 58 ? 4 : a4 ? 15 : 6;
  const fonte = mm === 58 ? 10.5 : a4 ? 13 : 12;
  const pag = a4 ? "A4" : `${mm}mm auto`;
  const larg = a4 ? "210mm" : `${mm}mm`;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pedido ${esc(codigo)}</title><style>
@page{size:${pag};margin:0}*{box-sizing:border-box}
body{margin:0;padding:3mm ${margem}mm 4mm ${margem}mm;width:${larg};font:${fonte}px/1.4 "Segoe UI","Noto Sans",Arial,"Noto Color Emoji","Segoe UI Emoji",sans-serif;color:#000;background:#fff}
.l{margin:0;padding-left:1mm;min-height:1.4em;white-space:pre-wrap;overflow-wrap:normal;word-break:normal;overflow:hidden}
.fim{margin-top:6px;text-align:center;font-size:${fonte - 1}px}
</style></head><body>
${linhasMensagem(msg).map((l) => `<p class="l">${l}</p>`).join("")}
${extra}
<p class="fim"><b>DOCUMENTO NÃO FISCAL</b></p>
<script>window.onload=function(){setTimeout(function(){window.print()},150)}</script></body></html>`;
}

/** Non-fiscal receipt for 58mm / 80mm thermal printers. Only this order's data. */
export function cupomHtml(nomeSite: string, p: PedidoImpressao, mm: 58 | 80 | "a4", extra = "") {
  const a4 = mm === "a4";
  const grupos = new Map<string, PedidoImpressao["itens"]>();
  for (const it of p.itens) { const k = it.categoria || "Itens"; grupos.set(k, [...(grupos.get(k) ?? []), it]); }
  const largura = mm === 58 ? 48 : a4 ? 180 : 72;
  const fonte = mm === 58 ? 11 : a4 ? 13 : 12.5;
  const linhas = [...grupos].map(([cat, itens]) => `<p class="cat">${esc(cat)}</p>` + itens.map((it) =>
    `<div class="it"><span>${it.qtdTxt ? esc(it.qtdTxt) + " — " : `${it.qtd}x `}${esc(it.nome)}${it.subcategoria ? ` (${esc(it.subcategoria)})` : ""}</span><span>${it.preco ? brl(it.subtotal ?? it.preco * it.qtd) : "Sob consulta"}</span></div>`).join("")).join("");
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pedido ${esc(p.codigo)}</title><style>
@page{size:${a4 ? "A4" : `${mm}mm auto`};margin:0}*{box-sizing:border-box}
body{margin:0;padding:${a4 ? "15mm" : "3mm"};width:${a4 ? "210mm" : `${mm}mm`};font:${fonte}px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#000;background:#fff}
.w{width:${largura}mm;max-width:100%}h1{font-size:${fonte + 3}px;margin:0 0 2px;text-align:center;word-break:break-word}
.c{text-align:center}.hr{border-top:1px dashed #000;margin:6px 0}.cat{font-weight:700;margin:6px 0 2px;text-transform:uppercase}
.it{display:flex;justify-content:space-between;gap:6px}.it span:first-child{word-break:break-word;min-width:0}.it span:last-child{white-space:nowrap}
.tot{display:flex;justify-content:space-between;font-weight:700;font-size:${fonte + 2}px}p{margin:2px 0;word-break:break-word}
</style></head><body><div class="w">
<h1>${esc(nomeSite)}</h1><p class="c">${p.ag ? "AGENDAMENTO" : "PEDIDO"} #${esc(p.codigo)}</p>${p.quando ? `<p class="c">${esc(p.quando)}</p>` : ""}
<div class="hr"></div>${p.cliente ? `<p>Cliente: ${esc(p.cliente)}</p>` : ""}${p.telefone ? `<p>Telefone: ${esc(p.telefone)}</p>` : ""}
<div class="hr"></div>${linhas}<div class="hr"></div>
<div class="tot"><span>TOTAL</span><span>${esc(p.total)}</span></div><div class="hr"></div>
${p.extra.map((x) => `<p>${esc(x)}</p>`).join("")}${extra}<div class="hr"></div>
<p class="c"><b>DOCUMENTO NÃO FISCAL</b></p><p class="c">Sem valor fiscal</p>
</div><script>window.onload=function(){setTimeout(function(){window.print()},150)}</script></body></html>`;
}

/** Opens the receipt in a new tab (must be called directly in a click). Falls back to a hidden frame. */
export function imprimirPedido(nomeSite: string, p: PedidoImpressao, mm: 58 | 80 | "a4", silencioso = false, modo: ModoBarras = "pedido") {
  // Every order receipt, on every site and paper size, ends with QR (whole purchase) + Code 128 (order number).
  const extra = p.ag ? "" : blocoCodigos(nomeSite, p, mm, modo, nomeSite.trim().toLocaleLowerCase("pt-BR") === "rosa de saron");
  const html = p.mensagem?.trim() ? cupomMensagemHtml(p.codigo, mensagemSemPratoRosa(nomeSite, p.mensagem), mm, extra) : cupomHtml(nomeSite, p, mm, extra);
  const w = silencioso ? null : window.open("", "_blank");
  if (w) { w.document.open(); w.document.write(html); w.document.close(); return; }
  const f = document.createElement("iframe");
  f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
  document.body.appendChild(f);
  const documento = f.contentDocument;
  if (!documento) { f.remove(); return; }
  documento.open(); documento.write(html.replace(/<script>.*<\/script>/, "")); documento.close();
  setTimeout(() => { f.contentWindow?.print(); setTimeout(() => f.remove(), 2000); }, 200);
}
