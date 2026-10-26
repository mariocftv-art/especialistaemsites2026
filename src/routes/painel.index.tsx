import { linhaCopyright } from "@/lib/site/rodape";
import { useEffect, useState } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { LayoutGrid, MonitorPlay, Send, Sparkles, Smartphone, MessageCircle, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { exigirLogin } from "@/lib/acesso";
import { dominioQuery } from "@/lib/site/site.functions";
import { SitesProntos } from "@/components/painel/Listas";
import { EnviarSite } from "@/components/painel/EnviarSite";
import { BotaoTema } from "@/components/BotaoTema";
import { VoltarPainel } from "@/components/VoltarPainel";
import logo from "@/assets/logo-link-mr-store.png.asset.json";

/** Public showcase panel. Only Sites prontos, Demonstração and Enviar site live here; agency tabs live in /admin. */
const abas = ["prontos", "demo", "enviar"] as const;
const antigas = { novo: "novo", meus: "sites", config: "config" } as const;

export const Route = createFileRoute("/painel/")({
  ssr: false,
  validateSearch: (s) => z.object({ aba: z.enum(["novo", "meus", "prontos", "demo", "enviar", "config"]).optional().catch(undefined) }).parse(s),
  beforeLoad: async ({ context, search, location }) => {
    if (await context.queryClient.ensureQueryData(dominioQuery())) throw redirect({ to: "/" });
    await exigirLogin(location.href);
    // Agency-only tabs never open here: always sent to the protected /admin.
    const a = search.aba;
    if (a === "novo" || a === "meus" || a === "config") throw redirect({ to: "/admin", search: { aba: antigas[a] } });
  },
  head: () => ({
    meta: [
      { title: "Especialista em Sites — sites prontos que vendem" },
      { name: "description", content: "Veja os sites prontos do Especialista em Sites, a demonstração e receba o seu pelo WhatsApp." },
      { property: "og:title", content: "Especialista em Sites — sites prontos que vendem" },
      { property: "og:description", content: "Sites profissionais com pedidos e agendamentos pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Painel,
});

const NOMES = { prontos: "Sites prontos", demo: "Demonstração", enviar: "Enviar site" } as const;
const ICONES = { prontos: LayoutGrid, demo: MonitorPlay, enviar: Send } as const;

function useAgencia() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: r } = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
      setOk(!!r);
    });
  }, []);
  return ok;
}

function Painel() {
  const { aba: a } = Route.useSearch();
  const aba = (a && a in NOMES ? a : "prontos") as (typeof abas)[number];
  const nav = useNavigate({ from: "/painel/" });
  const agencia = useAgencia();
  const passos = [
    { i: Sparkles, t: "Escolha o modelo", d: "Mais de 50 visuais prontos para o seu ramo." },
    { i: Smartphone, t: "Seu site com cara de aplicativo", d: "Abre rápido no celular e fica na tela inicial." },
    { i: MessageCircle, t: "Pedidos no WhatsApp", d: "O cliente escolhe e a mensagem chega pronta para você." },
  ];
  return (
    <div className="min-h-screen bg-[var(--demo-bg)] text-[var(--demo-ink)]">
      <header className="sticky top-0 z-30 border-b border-[color-mix(in_oklab,var(--demo-gold)_25%,transparent)] bg-[color-mix(in_oklab,var(--demo-bg)_88%,transparent)] backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
          <img src={logo.url} alt="Link MR Store" className="h-10 w-10 object-contain" />
          <span className="min-w-0 flex-1 truncate font-display text-lg font-black demo-ouro">Especialista em Sites</span>
          <BotaoTema />
          {agencia && <Link to="/admin" className="inline-flex h-10 items-center gap-1 rounded-lg border border-[color-mix(in_oklab,var(--demo-gold)_45%,transparent)] px-3 text-sm font-semibold"><Lock size={14} />Admin</Link>}
        </div>
      </header>

      <section className="relative overflow-hidden" style={{ backgroundImage: "var(--demo-glow)" }}>
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 md:grid-cols-[1.2fr_1fr] md:py-20">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="font-display text-4xl font-black leading-[1.05] sm:text-5xl md:text-6xl">
              Sites que vendem <span className="demo-ouro">enquanto você trabalha</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-[var(--demo-soft)]">Criamos o site da sua empresa com cardápio, serviços, agendamentos e pedidos direto no WhatsApp. Pronto em poucos dias, lindo no celular.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => nav({ search: { aba: "prontos" } })} className="demo-btn-ouro inline-flex h-12 items-center rounded-xl px-6 font-bold">Ver sites prontos</button>
              <a href="/demonstracao" className="inline-flex h-12 items-center rounded-xl border border-[color-mix(in_oklab,var(--demo-gold)_50%,transparent)] px-6 font-bold">Abrir demonstração</a>
            </div>
          </div>
          <div className="mx-auto grid aspect-square w-full max-w-[200px] md:max-w-[340px] place-items-center rounded-full animate-in zoom-in-95 fade-in duration-1000" style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--demo-gold) 22%, transparent), transparent 65%)" }}>
            <img src={logo.url} alt="" className="w-4/5 object-contain" />
          </div>
        </div>
        <ul className="mx-auto grid max-w-7xl gap-4 px-4 pb-14 sm:grid-cols-3">
          {passos.map(({ i: I, t, d }) => (
            <li key={t} className="rounded-2xl p-5" style={{ background: "var(--demo-card)", boxShadow: "var(--demo-shadow)" }}>
              <I className="text-[var(--demo-gold)]" />
              <p className="mt-3 font-display text-lg font-bold">{t}</p>
              <p className="mt-1 text-sm text-[var(--demo-soft)]">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <main className="mx-auto max-w-7xl px-4 pb-16">
        <div className="mb-4"><VoltarPainel /></div>
        <nav aria-label="Painel" className="sticky top-16 z-20 -mx-4 mb-6 bg-[color-mix(in_oklab,var(--demo-bg)_92%,transparent)] px-4 py-3 backdrop-blur">
          <ul className="grid grid-cols-3 gap-2 sm:flex">
            {abas.map((v) => {
              const I = ICONES[v];
              const ativo = aba === v;
              return (
                <li key={v} className="min-w-0">
                  <button type="button" aria-current={ativo ? "page" : undefined} onClick={() => nav({ search: { aba: v } })}
                    className={`flex h-12 w-full flex-col items-center justify-center gap-0.5 rounded-xl px-2 text-xs font-bold sm:h-11 sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ${ativo ? "demo-btn-ouro" : "border border-[color-mix(in_oklab,var(--demo-gold)_30%,transparent)]"}`}>
                    <I size={16} />{NOMES[v]}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="text-foreground">
          {aba === "prontos" && <SitesProntos admin={agencia} />}
          {aba === "demo" && (
            <div className="rounded-2xl p-8 text-center text-[var(--demo-ink)]" style={{ background: "var(--demo-card)", boxShadow: "var(--demo-shadow)" }}>
              <MonitorPlay className="mx-auto size-10 text-[var(--demo-gold)]" />
              <h2 className="mt-3 font-display text-2xl font-black">Veja os sites funcionando</h2>
              <p className="mx-auto mt-2 max-w-md text-[var(--demo-soft)]">Navegue pelos modelos como se fosse o seu cliente, no celular ou no computador.</p>
              <a href="/demonstracao" className="demo-btn-ouro mt-6 inline-flex h-12 items-center rounded-xl px-6 font-bold">Abrir demonstração</a>
            </div>
          )}
          {aba === "enviar" && <EnviarSite />}
        </div>
      </main>
      <footer className="px-5 pb-10 text-center text-xs text-[var(--demo-soft)]">{linhaCopyright("Link MR Store")}</footer>
    </div>
  );
}
