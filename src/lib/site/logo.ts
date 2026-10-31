/** Iniciais do nome (até 2 letras), sem artigos. */
export function letrasDoLogo(nome: string): string {
  const p = nome.trim().split(/\s+/).filter((w) => w.length > 2 || /^[A-Z0-9]/.test(w));
  const l = (p.length >= 2 ? p[0][0] + p[1][0] : (p[0] ?? "S").slice(0, 2)).toUpperCase();
  return l.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/** Logo provisório do próprio cliente: iniciais dele nas cores do site, em PNG 512x512 (só no navegador). */
export async function logoIniciais(nome: string, c1: string, c3: string): Promise<File> {
  const cv = document.createElement("canvas"); cv.width = cv.height = 512;
  const g = cv.getContext("2d")!;
  g.fillStyle = c1; g.beginPath(); g.roundRect(0, 0, 512, 512, 120); g.fill();
  g.strokeStyle = c3; g.lineWidth = 14; g.beginPath(); g.roundRect(34, 34, 444, 444, 92); g.stroke();
  g.fillStyle = "#FFFFFF"; g.font = "800 230px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(letrasDoLogo(nome), 256, 270);
  const blob: Blob = await new Promise((r) => cv.toBlob((b) => r(b!), "image/png"));
  return new File([blob], "logo.png", { type: "image/png" });
}
