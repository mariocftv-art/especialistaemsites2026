import { useRef, useState } from "react";
import { Camera, ImagePlus, Loader2, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

/** Shrinks the photo to max 1600px JPEG so it uploads fast on mobile data. */
async function reduzir(f: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(f);
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise((r) => c.toBlob((b) => r(b ?? f), "image/jpeg", 0.82));
  } catch { return f; }
}

/** Optional photo for a booking (e.g. the damaged fender). Never blocks the booking. */
export function FotoAgendamento({ siteId, foto, onFoto, desligado }: { siteId: string; foto: string | null; onFoto: (u: string | null) => void; desligado?: boolean }) {
  const camera = useRef<HTMLInputElement>(null);
  const galeria = useRef<HTMLInputElement>(null);
  const [enviando, setEnviando] = useState(false);
  const [previa, setPrevia] = useState<string | null>(null);
  const [erro, setErro] = useState("");

  const escolher = async (f?: File) => {
    if (!f) return;
    setErro(""); setPrevia(URL.createObjectURL(f));
    if (desligado) { onFoto(`${location.origin}/foto-de-teste.jpg`); return; }
    setEnviando(true);
    const path = `agendamentos/${siteId}/${crypto.randomUUID()}.jpg`;
    const { error } = await supabase.storage.from("sites").upload(path, await reduzir(f), { contentType: "image/jpeg" });
    setEnviando(false);
    if (error) { setErro("Não deu para enviar a foto. Você pode agendar assim mesmo e mandar a foto na conversa."); onFoto(null); return; }
    onFoto(`${location.origin}/api/public/img/${path}`);
  };

  return (
    <div className="mt-4 rounded-xl border border-s-line p-3">
      <p className="text-sm font-semibold">Foto (opcional)</p>
      <p className="text-sm text-s-soft">Mande uma foto do que precisa ser feito. Ajuda o profissional a ver antes e evita surpresa no valor.</p>
      <input ref={camera} type="file" accept="image/*" capture="environment" className="sr-only" aria-label="Tirar foto" onChange={(e) => void escolher(e.target.files?.[0])} />
      <input ref={galeria} type="file" accept="image/*" className="sr-only" aria-label="Enviar foto da galeria" onChange={(e) => void escolher(e.target.files?.[0])} />
      {previa ? (
        <div className="mt-3 flex items-center gap-3">
          <img src={previa} alt="Foto escolhida" className="h-20 w-20 rounded-lg object-cover" />
          <span className="min-w-0 flex-1 text-sm">{enviando ? <span className="inline-flex items-center gap-1"><Loader2 size={14} className="animate-spin" />Enviando foto…</span> : foto ? "Foto pronta. Vai junto no WhatsApp." : ""}</span>
          <button type="button" className="icon-btn" aria-label="Tirar a foto" onClick={() => { setPrevia(null); onFoto(null); }}><X size={16} /></button>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" className="sbtn sbtn-sm" onClick={() => camera.current?.click()}><Camera size={16} />Tirar foto</button>
          <button type="button" className="sbtn sbtn-sm" onClick={() => galeria.current?.click()}><ImagePlus size={16} />Enviar foto</button>
        </div>
      )}
      {erro && <p role="alert" className="mt-2 text-sm font-semibold text-c1">{erro}</p>}
    </div>
  );
}
