<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Password recovery uses public /reset-password and needs a recovery session; all password fields use PasswordInput. Why: safe reset and consistent show/hide.
- Site ownership: agency = user_roles admin with site_id NULL; client owner = role 'dono' with site_id. All per-site write policies use pode_editar_site(site_id); protected site fields are locked by trigger travar_campos_site. Why: one engine, many client panels.
- Change log comes from trigger registrar_historico on every content table into public.historico; never log from app code. Why: app-side logging was missed before.
- Owner management (add/remove/transfer) is agency-only via RPCs adicionar_dono/remover_dono/trocar_dono; new accounts are created by server fn garantirConta. Why: an owner must never remove the agency or change owners.
- One shared editor (src/components/painel/EditorSite.tsx) serves /painel/site/$id (agency) and /s/$slug/painel (owner, `dono` mode hides agency-only fields). Why: no duplicated editors.
- Sales demo (/demonstracao, /demonstracao/$id) is driven by tables demonstracao (single row) and demonstracao_sites (max 10, trigger-enforced), edited only by admins in the painel "Demonstração" tab and the editor Publicação switch (same table). Viewer = SiteView `demo` mode (`data-pedido` hidden, cart no-op). Why: no duplicated site.
- Per-site delivery mode lives in sites.gestao ('agencia'|'cliente'); pode_editar_site only grants 'dono' when gestao='cliente', and travar_campos_site locks gestao/dono_nome/dono_telefone to the agency. Why: owners lose access instantly when the agency takes the site back.
- Agency-wide look (configuracoes.cor_painel, modelo_padrao) only touches the panel and new-site defaults, never existing sites. Why: changing the agency must not break client sites.
- /admin (agency) and /s/$slug/admin are aliases of the panel and owner editor; /painel and /s/$slug/painel stay working. Client logins are set only through server fns definirLoginSite/redefinirSenhaDono, which never change an admin account. Why: agency access can never be removed by a client.
- /painel shows only Sites prontos, Demonstração, Enviar site; agency tabs live only in /admin (old /painel?aba= links redirect). Why: panel visitors never create, edit or delete projects.
- WhatsApp share texts (demo, each ready site, "Quero um site assim") live only in src/lib/compartilhar.ts with tests. Why: one place keeps every message personalized and emoji-correct.
- CSV import (src/lib/csv.ts + ImportarCsv) only appends products after preview + confirm; never deletes. The result shown is counted from the database after saving (src/lib/importacao.ts), then products without a photo get one generated per product (gerarFotoProduto). Per-site migration ZIP lives in src/lib/exportar.ts. Why: safe catalog migration, no fake success, and easy exit to another host.
- Orders: public.pedidos (anon INSERT only for live sites, read/update via pode_editar_site); switches sites.impressao_termica/impressao_auto/impressao_codigos; auto-print runs in the Pedidos tab via realtime; receipt QR (plain text of the whole purchase) + Code 128 come from src/lib/codigos.ts. Why: the store counter prints and any scanner reads it.
- Categories/subcategories declared in sites.estrutura_categorias exist on the site and in import suggestions even with no products; extra product categories append after. Why: a store can launch with an empty catalog but a fixed structure.
- Per-site feature switches (mostrar_demo, impressao_*, mostrar_datas, mostrar_mapa, mostrar_assinatura, arte_grafite jsonb — null or empty letreiro = off; arte_pintura is retired) are site columns defaulting to today's behavior, each edited in exactly one editor tab; mostrar_assinatura is agency-only via travar_campos_site. Why: new sites inherit every rule and no switch is duplicated.
- Access levels: public sites (/s/$slug, /demonstracao) need no login; panels (/painel, /s/$slug/painel) need login via exigirLogin; admin areas (/admin, /painel/site, /painel/modelo, /s/$slug/admin) also need a fresh password confirmation checked on the server (verificarConfirmacao, token amr) via /confirmar. Why: an open preview session must never open the admin.
- Default site texts (menu, catalog titles, "Como funciona", final call, main button, highlight) come from the profession pack in src/lib/site/profissao.ts chosen by nicho; visual models never carry content. Professions outside the fixed list get an AI-written pack (server fn gerarPacoteProfissao) stored in sites.pacote_ia, valid only while its nicho matches. Changing nicho in the editor drops saved profession texts and pacote_ia and sets tipo from the pack; fechado sites keep legacy texts. Why: no site ever shows another profession's text.
- Example testimonials carry avaliacoes.exemplo=true: never labelled 'no Google' on the site and flagged in the editor until replaced. Why: demo reviews must never pass as real.

- Subdirectories may have their own AGENTS.md (src/lib/site); read it before changing files there.
- Link preview image = sites.og_image_url; automatic ones (og-capa-* JPEG 1200x630 from the cover) are regenerated on every editor save, a manually set image is never replaced. Why: WhatsApp ignores WebP covers.
- Opening screen (AberturaApp in SiteView) shows only when cores_extra.splash and logo_url are set; the same splash colour is the manifest background and the app icon background. sites.logo_sobre shows the logo in Nossa história. Why: per-site opt-in, other sites unchanged.
- Stale-publish recovery: src/lib/versao.ts (head script + route error screens) unregisters the service worker, clears caches and reloads on a missing renamed file, max 2/min; public/sw.js serves pages network-first. Why: cached pages pointed at deleted files after a publish.
- Site sale price lives in public.site_valores (agency-only RLS; public only via valor_site_publico when mostrar_publico). Why: sites rows are public-readable. Public /s/ pages never render admin bars or preview marks.
- Sales demo test purchase (src/lib/site/demoCompra.ts): in SiteView `demo` the cart works, the code is DEMO-XXXXXX, the WhatsApp opens to the number the visitor typed and nothing is inserted into pedidos; visitor logo/name/logo colours (src/lib/demoMarca.ts) live only in sessionStorage. Why: the demo must never reach the owner or change a real site.
