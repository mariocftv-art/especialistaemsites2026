import frutas from "@/assets/demo/frutas.jpg";
import legumes from "@/assets/demo/legumes.jpg";
import paes from "@/assets/demo/paes.jpg";
import frios from "@/assets/demo/frios.jpg";
import doces from "@/assets/demo/doces.jpg";
import carne from "@/assets/demo/carne.jpg";
import frango from "@/assets/demo/frango.jpg";
import bebidas from "@/assets/demo/bebidas.jpg";
import mercearia from "@/assets/demo/mercearia.jpg";
import limpeza from "@/assets/demo/limpeza.jpg";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const REGRAS: [RegExp, string][] = [
  [/frut/, frutas], [/legum|verdur|hortifrut/, legumes], [/pao|paes|padaria/, paes],
  [/frio|queij|embutid/, frios], [/doce|bolo|confeit/, doces], [/frango|ave/, frango],
  [/carne|bovin|acougue|outros tipos/, carne], [/bebid/, bebidas], [/mercearia|graos/, mercearia], [/limpez/, limpeza],
];

/** Generic image for a demo product: subcategory first, then category. */
export function imagemDemo(categoria: string, sub: string | null | undefined): string | null {
  for (const t of [sub, categoria]) {
    if (!t) continue;
    const n = norm(t);
    for (const [re, src] of REGRAS) if (re.test(n)) return src;
  }
  return null;
}
