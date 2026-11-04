import { useEffect, useState } from "react";
import { ClipboardPaste, ImagePlus, RotateCcw, Sparkles, X } from "lucide-react";
import { extrairCores, paraDataUrl, useMarcaDemo, type MarcaDemo } from "@/lib/demoMarca";
import { Switch } from "@/components/ui/switch";

const MAX_MB = 5;

/** Floating "test with your logo" window, opened once per session on the demo list. */
export function JanelaMarca({ aberta, onFechar }: { aberta: boolean; onFechar: () => void }) {
  const [marca, salvar] = useMarcaDemo();
  const [logo, setLogo] = useState<string>("");
  const [nome, setNome] = useState("");
  const [link, setLink] = useState("");
  const [usar, setUsar] = useState(false);
  const [cores, setCores] = useState<string[]>([]);
  const [erro, setErro] = useState("");
  useEffect(() => { if (aberta) { setLogo(marca.logo ?? ""); setNome(marca.nome ?? ""); setUsar(!!marca.usarCores); setCores(marca.cores ?? []); setErro(""); } }, [aberta]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!logo) { setCores([]); return; }
    let vivo = true;
    extrairCores(logo).then((c) => vivo && setCores(c)).catch(() => vivo && setCores([]));
    return () => { vivo = false; };
  }, [logo]);

  const usarArquivo = async (f?: Blob | null) => {
    if (!f) return;
    if (!/^image\/(png|jpe?g|webp|gif|svg\+xml)$/.test(f.type)) { setErro("Use uma imagem PNG, JPG ou WebP."); return; }
    if (f.size > MAX_MB * 1024 * 1024) { setErro(`A imagem passa de ${MAX_MB} MB. Use uma menor.`); return; }
    try { setLogo(await paraDataUrl(f)); setErro(""); } catch { setErro("Não foi possível abrir essa imagem."); }
  };
  const colarTexto = (t: string) => { const u = t.trim(); if (/^(https?:|data:image\/)/.test(u)) { setLogo(u); setLink(u); setErro(""); return true; } return false; };
  const onPaste = (e: React.ClipboardEvent) => {
    const it = [...e.clipboardData.items].find((i) => i.type.startsWith("image/"));
    if (it) { e.preventDefault(); void usarArquivo(it.getAsFile()); return; }
    const t = e.clipboardData.getData("text"); if (t && colarTexto(t)) e.preventDefault();
  };
  const colarBotao = async () => {
    try {
      const itens = await navigator.clipboard.read();
      for (const i of itens) { const tipo = i.types.find((t) => t.startsWith("image/")); if (tipo) { await usarArquivo(await i.getType(tipo)); return; } }
      if (!colarTexto(await navigator.clipboard.readText())) setErro("Nada para colar. Copie a logo e tente de novo, ou cole o link da imagem.");
    } catch { setErro("O navegador não deixou colar por aqui. Aperte Ctrl+V (ou segure e Colar) no quadro da logo."); }
  };
  const aplicar = () => {
    salvar({ logo: logo || undefined, nome: nome.trim() || undefined, usarCores: usar && cores.length > 0, cores, perguntado: true, ativa: !!(logo || nome.trim()) });
    onFechar();
  };
  const ignorar = () => { salvar({ ...marca, perguntado: true }); onFechar(); };
  if (!aberta) return null;
  return (
    <div className="fixed inset-0 z-[200] grid place-items-center overflow-y-auto bg-black/60 p-4" onClick={ignorar}>
      <div role="dialog" aria-modal="true" aria-labelledby="marca-t" onClick={(e) => e.stopPropagation()} onPaste={onPaste}
        className="relative w-full max-w-lg rounded-3xl bg-demo-surface p-6 text-demo-ink shadow-2xl ring-1 ring-demo-gold/30 md:p-8">
        <button aria-label="Fechar" onClick={ignorar} className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full hover:bg-demo-bg"><X size={20} /></button>
        <h2 id="marca-t" className="pr-10 font-display text-2xl font-black md:text-3xl">Quer testar com a sua logo e com a sua marca?</h2>
        <p className="mt-2 text-demo-soft">Coloque a sua logo e o nome da sua empresa, para ver como o site fica com a sua marca. Se não quiser, aperte Ignorar, e o teste continua com a logo e o nome que já estão no site.</p>

        <p className="mt-5 font-semibold">Logo da sua empresa</p>
        <div tabIndex={0} aria-label="Quadro da logo: aperte Ctrl+V para colar" className="mt-2 grid min-h-36 place-items-center rounded-2xl border-2 border-dashed border-demo-gold/40 bg-demo-bg p-3 outline-none focus:border-demo-gold">
          {logo ? <img src={logo} alt="Prévia da sua logo" className="max-h-32 max-w-full object-contain" /> : <p className="text-center text-sm text-demo-soft">PNG com fundo transparente de preferência, ou JPG, até {MAX_MB} MB.<br />Para colar: copie a logo e aperte Ctrl+V aqui.</p>}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <label className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-demo-gold/50 font-semibold hover:bg-demo-bg">
            <ImagePlus size={18} />Enviar arquivo
            <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => void usarArquivo(e.target.files?.[0])} />
          </label>
          <button type="button" onClick={() => void colarBotao()} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-demo-gold/50 font-semibold hover:bg-demo-bg"><ClipboardPaste size={18} />Colar logo</button>
        </div>
        <input value={link} onChange={(e) => { setLink(e.target.value); if (!colarTexto(e.target.value) && !e.target.value) setLogo(""); }} placeholder="Ou cole aqui o link da imagem" className="mt-2 h-11 w-full rounded-xl border border-demo-gold/30 bg-demo-bg px-3 text-sm" />
        {erro && <p role="alert" className="mt-2 text-sm font-semibold text-destructive">{erro}</p>}

        <label className="mt-5 block font-semibold">Nome da sua empresa
          <input value={nome} onChange={(e) => setNome(e.target.value)} maxLength={60} placeholder="Como vai aparecer no topo do site" className="mt-2 h-12 w-full rounded-xl border border-demo-gold/30 bg-demo-bg px-3 text-base font-normal" />
        </label>

        <ChaveCores ligada={usar} cores={cores} temLogo={!!logo} onChange={setUsar} />

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <button type="button" onClick={ignorar} className="h-12 rounded-full border border-demo-ink/25 font-bold hover:bg-demo-bg">Ignorar</button>
          <button type="button" onClick={aplicar} disabled={!logo && !nome.trim()} className="demo-btn-ouro h-12 rounded-full font-bold text-demo-on disabled:opacity-50">Aplicar e testar</button>
        </div>
      </div>
    </div>
  );
}

function ChaveCores({ ligada, cores, temLogo, onChange }: { ligada: boolean; cores: string[]; temLogo: boolean; onChange: (v: boolean) => void }) {
  const pode = temLogo && cores.length > 0;
  return (
    <div className="mt-5 rounded-2xl bg-demo-bg p-4">
      <label className="flex items-center justify-between gap-3 font-semibold">
        <span>Trabalhar com as cores da sua logo</span>
        <Switch checked={ligada && pode} disabled={!pode} onCheckedChange={onChange} aria-label="Trabalhar com as cores da sua logo" className="scale-125" />
      </label>
      {!temLogo && <p className="mt-1 text-sm text-demo-soft">Coloque a sua logo para usar as cores dela.</p>}
      {temLogo && !cores.length && <p className="mt-1 text-sm text-demo-soft">Não deu para ler as cores dessa imagem. Envie o arquivo da logo para usar as cores.</p>}
      {pode && <CoresTxt cores={cores} />}
    </div>
  );
}

function CoresTxt({ cores }: { cores: string[] }) {
  return (
    <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-demo-soft">Cores da logo:
      {cores.map((c) => <span key={c} className="inline-flex items-center gap-1 rounded-full bg-demo-surface px-2 py-0.5 font-mono text-xs text-demo-ink"><span className="h-3 w-3 rounded-full ring-1 ring-demo-ink/20" style={{ background: c }} />{c.toUpperCase()}</span>)}
    </p>
  );
}

/** Small bar shown on the demo pages: change brand, go back to original, colour switch. */
export function ControlesMarca({ onTrocar, compacto = false }: { onTrocar: () => void; compacto?: boolean }) {
  const [m, salvar] = useMarcaDemo();
  const original = () => salvar({ perguntado: true } as MarcaDemo);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={onTrocar} className={`inline-flex items-center gap-2 rounded-full border border-demo-gold/50 bg-demo-surface font-semibold text-demo-gold ${compacto ? "h-[30px] px-2.5 text-[11px]" : "h-10 px-4 text-sm"}`}><Sparkles size={compacto ? 14 : 16} />{m.ativa ? "Trocar logo e nome" : "Testar com a minha logo"}</button>
      {m.ativa && <button type="button" onClick={original} className="inline-flex h-10 items-center gap-2 rounded-full border border-demo-ink/25 px-4 text-sm font-semibold"><RotateCcw size={16} />Desabilitar logo</button>}
      {m.ativa && m.logo && (
        <label className="inline-flex h-10 items-center gap-2 rounded-full bg-demo-surface px-4 text-sm font-semibold">
          <Switch checked={!!m.usarCores && !!m.cores?.length} disabled={!m.cores?.length} onCheckedChange={(v) => salvar({ ...m, usarCores: v })} aria-label="Trabalhar com as cores da sua logo" />
          Cores da sua logo
          {m.usarCores && m.cores?.slice(0, 3).map((c) => <span key={c} className="h-3 w-3 rounded-full ring-1 ring-demo-ink/20" style={{ background: c }} />)}
        </label>
      )}
    </div>
  );
}
