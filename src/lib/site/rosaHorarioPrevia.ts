import { agoraSP, type Horarios } from "./horario";

export const HORARIOS_ROSA_PREVIA: Horarios = {
  "0": ["06:00", "14:00"],
  "1": ["06:00", "20:30"], "2": ["06:00", "20:30"],
  "3": ["06:00", "20:30"], "4": ["06:00", "20:30"],
  "5": ["06:00", "20:30"], "6": ["06:00", "20:30"],
  feriado: ["06:00", "14:00"],
};

export function usaHorarioRosaPrevia(slug: string, host: string) {
  return slug === "rosa-de-saron" && (host === "localhost" || host === "127.0.0.1" ||
    /^id-preview--[a-z0-9-]+\.lovable\.app$/.test(host) ||
    /^preview--[a-z0-9-]+\.lovable\.app$/.test(host));
}

// Brazil national holidays, plus São Paulo state/city holidays for this store.
export function feriadoRosa(data: Date) {
  const a = agoraSP(data);
  const dia = `${a.mes}-${a.diaMes}`;
  if (["01-01", "01-25", "04-21", "05-01", "07-09", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"].includes(dia)) return true;
  const ano = Number(a.ano);
  const x = ano % 19, b = Math.floor(ano / 100), c = ano % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * x + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((x + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const pascoa = (h + l - 7 * m + 114) % 31 + 1;
  return [-2, 60].some((offset) => {
    const alvo = new Date(Date.UTC(ano, mes - 1, pascoa + offset, 12));
    const p = agoraSP(alvo);
    return p.mes === a.mes && p.diaMes === a.diaMes;
  });
}

export function statusRosaPrevia(data = new Date()) {
  const a = agoraSP(data);
  const faixa = feriadoRosa(data) ? HORARIOS_ROSA_PREVIA.feriado : HORARIOS_ROSA_PREVIA[String(a.dia)];
  const agora = `${a.hora}:${a.minuto}`;
  if (!faixa) return { aberto: false, texto: "Consulte nossos horários" };
  if (agora >= faixa[0] && agora < faixa[1]) return { aberto: true, texto: `Aberto agora · fecha às ${faixa[1]}` };
  return { aberto: false, texto: `Fechado agora · abre ${agora < faixa[0] ? "hoje" : "amanhã"} às 06:00` };
}