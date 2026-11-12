import { describe, expect, it } from "vitest";
import { HORARIOS_ROSA_PREVIA, feriadoRosa, statusRosaPrevia, usaHorarioRosaPrevia } from "./rosaHorarioPrevia";

const sp = (dia: string, hora: string) => new Date(`${dia}T${hora}:00-03:00`);
describe("horários confirmados da Rosa somente na prévia", () => {
  it("segunda a sábado abrem às 06:00 e fecham às 20:30", () => {
    for (let dia = 9; dia <= 14; dia++) {
      const data = `2026-11-${String(dia).padStart(2, "0")}`;
      expect(statusRosaPrevia(sp(data, "05:59")).aberto).toBe(false);
      expect(statusRosaPrevia(sp(data, "06:00")).aberto).toBe(true);
      expect(statusRosaPrevia(sp(data, "20:29")).aberto).toBe(true);
      expect(statusRosaPrevia(sp(data, "20:30")).aberto).toBe(false);
    }
  });
  it("domingo abre às 06:00 e fecha às 14:00", () => {
    expect(HORARIOS_ROSA_PREVIA["0"]).toEqual(["06:00", "14:00"]);
    expect(statusRosaPrevia(sp("2026-11-22", "05:59")).aberto).toBe(false);
    expect(statusRosaPrevia(sp("2026-11-22", "06:00")).aberto).toBe(true);
    expect(statusRosaPrevia(sp("2026-11-22", "13:59")).aberto).toBe(true);
    expect(statusRosaPrevia(sp("2026-11-22", "14:00")).texto).toBe("Fechado agora · abre amanhã às 06:00");
  });
  it("feriados abrem às 06:00 e fecham às 14:00", () => {
    expect(HORARIOS_ROSA_PREVIA.feriado).toEqual(["06:00", "14:00"]);
    for (const dia of ["2026-11-20", "2026-01-25", "2026-07-09", "2026-04-03", "2026-06-04"]) {
      expect(feriadoRosa(sp(dia, "12:00"))).toBe(true);
      expect(statusRosaPrevia(sp(dia, "05:59")).aberto).toBe(false);
      expect(statusRosaPrevia(sp(dia, "06:00")).aberto).toBe(true);
      expect(statusRosaPrevia(sp(dia, "13:59")).aberto).toBe(true);
      expect(statusRosaPrevia(sp(dia, "14:00")).aberto).toBe(false);
    }
    expect(feriadoRosa(sp("2026-11-12", "12:00"))).toBe(false);
  });
  it("antes da abertura informa hoje às 06:00", () => {
    expect(statusRosaPrevia(sp("2026-11-12", "05:19")).texto).toBe("Fechado agora · abre hoje às 06:00");
  });
  it("não muda o publicado nem outros sites", () => {
    expect(usaHorarioRosaPrevia("rosa-de-saron", "localhost")).toBe(true);
    expect(usaHorarioRosaPrevia("rosa-de-saron", "id-preview--d833be53-0771-4ef7-b72e-bc8ddf5084ec.lovable.app")).toBe(true);
    expect(usaHorarioRosaPrevia("rosa-de-saron", "especialistaemsites2026.lovable.app")).toBe(false);
    expect(usaHorarioRosaPrevia("mr-seguranca-maxima", "localhost")).toBe(false);
  });
});