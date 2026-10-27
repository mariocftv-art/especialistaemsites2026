export type Horarios = Record<string, [string, string] | null>;

export const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
export const DIAS_CURTOS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

/** Current date parts in America/Sao_Paulo. */
export function agoraSP(d = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo", weekday: "short", year: "numeric", month: "2-digit",
    day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return {
    dia: wd, mes: get("month"), diaMes: get("day"), ano: get("year"),
    hora: get("hour") === "24" ? "00" : get("hour"), minuto: get("minute"),
  };
}

export function formatarDataHora(d = new Date()) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo", weekday: "long", day: "2-digit", month: "long", hour: "2-digit", minute: "2-digit",
  }).format(d).replace(" às ", ", ").toLowerCase();
}

const hh = (s: string) => s.replace(/:00$/, "h").replace(":", "h");

export function statusAberto(h: Horarios) {
  const a = agoraSP();
  const hoje = h[String(a.dia)];
  const agora = `${a.hora}:${a.minuto}`;
  if (hoje && agora >= hoje[0] && agora < hoje[1]) return { aberto: true, texto: `Aberto hoje até as ${hh(hoje[1])}` };
  if (hoje && agora < hoje[0]) return { aberto: false, texto: `Abre hoje às ${hh(hoje[0])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (a.dia + i) % 7;
    const x = h[String(d)];
    if (x) return { aberto: false, texto: `Fechado agora · abre ${i === 1 ? "amanhã" : DIAS[d].toLowerCase()} às ${hh(x[0])}` };
  }
  return { aberto: false, texto: "Consulte nossos horários" };
}

export function resumoHorario(h: Horarios) {
  const abertos = [0, 1, 2, 3, 4, 5, 6].filter((d) => h[String(d)]);
  if (!abertos.length) return "Horário a combinar";
  const f = h[String(abertos[0])]!;
  const igual = abertos.every((d) => h[String(d)]![0] === f[0] && h[String(d)]![1] === f[1]);
  const seq = abertos.join(",");
  const dias = seq === "1,2,3,4,5,6" ? "Seg a Sáb" : seq === "1,2,3,4,5" ? "Seg a Sex" : seq === "0,1,2,3,4,5,6" ? "Todos os dias" : abertos.map((d) => DIAS_CURTOS[d]).join(", ");
  if (igual) return `${dias}, ${hh(f[0])} às ${hh(f[1])}`;
  const uteis = [1, 2, 3, 4, 5].filter((d) => h[String(d)]);
  if (uteis.length === 5 && uteis.every((d) => h[String(d)]![0] === h["1"]![0] && h[String(d)]![1] === h["1"]![1])) {
    const u = h["1"]!;
    const extra = [6, 0].filter((d) => h[String(d)]).map((d) => `${DIAS_CURTOS[d]} ${hh(h[String(d)]![0])} às ${hh(h[String(d)]![1])}`);
    return [`Seg a Sex, ${hh(u[0])} às ${hh(u[1])}`, ...extra].join(" · ");
  }
  return dias;
}
export { hh as formatarHora };

const minutos = (t: string) => { const [a, b] = t.split(":").map(Number); return a * 60 + (b || 0); };

/** Day the order is for. Open now (or opening later today) = today. In the last 10 min before closing or after closing,
 *  it is for the next open day, computed now. A day with no confirmed hours (missing key) stops the search: "próximo dia de abertura" without date. */
export function alvoPedido(h: Horarios, aceitar: boolean, d = new Date()) {
  const a = agoraSP(d);
  const hojeTxt = { dia: a.dia, encomenda: false, rotulo: "hoje", dataTxt: "" };
  const hoje = h[String(a.dia)];
  const agora = minutos(`${a.hora}:${a.minuto}`);
  if (!aceitar) return hojeTxt;
  if (hoje && agora < minutos(hoje[1]) - 10) return hojeTxt;
  if (hoje === undefined) return hojeTxt; // today not confirmed: don't guess
  for (let i = 1; i <= 7; i++) {
    const dd = (a.dia + i) % 7;
    const x = h[String(dd)];
    if (x === undefined) return { dia: dd, encomenda: true, rotulo: "próximo dia de abertura", dataTxt: "" };
    if (x) {
      const alvo = new Date(Date.UTC(+a.ano, +a.mes - 1, +a.diaMes + i, 12));
      const dm = `${String(alvo.getUTCDate()).padStart(2, "0")}/${String(alvo.getUTCMonth() + 1).padStart(2, "0")}`;
      return { dia: dd, encomenda: true, rotulo: "próximo dia de abertura", dataTxt: `${DIAS[dd].toLowerCase()}, ${dm}, a partir das ${hh(x[0])}` };
    }
  }
  return hojeTxt;
}

/** Text shown on the order button and checkout. */
export function textoAlvo(al: { encomenda: boolean; dataTxt: string }) {
  if (!al.encomenda) return "Pedido para hoje";
  return al.dataTxt ? `Pedido para o próximo dia de abertura, ${al.dataTxt}` : "Pedido para o próximo dia de abertura";
}
