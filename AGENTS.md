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

- Password recovery uses the public /reset-password route and requires a recovery session before updating the password; ordinary signed-in sessions cannot use this form.
- Authentication password fields share PasswordInput so visibility toggles remain consistent without changing the entered value.
- Site ownership: agency = user_roles admin with site_id NULL; client owner = role 'dono' with site_id. All per-site write policies use pode_editar_site(site_id); protected site fields are locked by trigger travar_campos_site. Why: one engine, many client panels.
- Change log comes from trigger registrar_historico on every content table into public.historico; never log from app code. Why: the Thaty project had the function but no triggers.
- Owner management (add/remove/transfer) is agency-only via RPCs adicionar_dono/remover_dono/trocar_dono; new accounts are created by server fn garantirConta. Why: an owner must never remove the agency or change owners.
- One shared editor (src/components/painel/EditorSite.tsx) serves /painel/site/$id (agency) and /s/$slug/painel (owner, `dono` mode hides agency-only fields). Why: no duplicated editors.
- Sales demo (/demonstracao, /demonstracao/$id) is driven by tables demonstracao (single row) and demonstracao_sites (max 10, trigger-enforced), edited only by admins in the painel "Demonstração" tab and the editor Publicação switch (same table). The viewer reuses SiteView with `demo` mode: elements tagged `data-pedido` are hidden and cart/checkout are no-ops. Why: no duplicated site and no per-model components.

- Per-site delivery mode lives in sites.gestao ('agencia'|'cliente'); pode_editar_site only grants 'dono' when gestao='cliente', and travar_campos_site locks gestao/dono_nome/dono_telefone to the agency. Why: owners lose access instantly when the agency takes the site back.
- Agency-wide look (configuracoes.cor_painel, modelo_padrao) only touches the panel and new-site defaults, never existing sites. Why: changing the agency must not break client sites.
- /admin (agency) and /s/$slug/admin are aliases of the panel and owner editor; /painel and /s/$slug/painel stay working. Client logins are set only through server fns definirLoginSite/redefinirSenhaDono, which never change an admin account. Why: agency access can never be removed by a client.
- /painel is a public showcase (Sites prontos, Demonstração, Enviar site only); agency tabs (Novo site, Meus sites, Configurações) live only in /admin, and old /painel?aba= links redirect there. Why: anyone with the panel link must never create, edit or delete projects.
- WhatsApp share texts (demo, each ready site, "Quero um site assim") live only in src/lib/compartilhar.ts with tests. Why: one place keeps every message personalized and emoji-correct.
- Product price shown/charged is precoEfetivo (src/lib/site/produto.ts): promo price when filled, else preco. Why: one rule for card, cart, WhatsApp and receipt.
- Weighed sales live in src/lib/site/venda.ts (produtos.forma_venda/peso_unidade_g); cart qty means units, kg or grams by forma_venda and every subtotal goes through venda.subtotal. NULL forma_venda keeps the old unit behaviour. Why: other sites stay unchanged and cart, WhatsApp and receipt agree.
- Product lists are fetched with buscarTodos (src/lib/site/paginar.ts) and shown in chunks (Lote, editor search). Why: the API caps a request at 1000 rows and big catalogs must stay light.
- CSV import (src/lib/csv.ts + ImportarCsv) only appends products after preview + confirm; never deletes. The result shown is counted from the database after saving (src/lib/importacao.ts), then products without a photo get one generated per product (gerarFotoProduto). Per-site migration ZIP lives in src/lib/exportar.ts. Why: safe catalog migration, no fake success, and easy exit to another host.
- Store order is the product list order: category → subcategory (optional) → product, by first appearance (src/lib/site/ordem.ts). Why: owner-defined order with no extra tables.
- Orders: public.pedidos (anon INSERT only for live sites, read/update via pode_editar_site); per-site switches sites.impressao_termica/impressao_auto; auto-print runs in the Pedidos tab via realtime. Why: store counter prints, customer phone never does.
- Categories/subcategories declared in sites.estrutura_categorias exist on the site and in import suggestions even with no products; extra product categories append after. Why: a store can launch with an empty catalog but a fixed structure.
- Demo products are virtual (src/lib/site/demoProdutos.ts), generated only for empty declared slots when sites.mostrar_demo; never stored, ordered or printed. Why: real products can never be mixed up or deleted by demo cleanup.
- Per-site feature switches (mostrar_demo, impressao_*, mostrar_datas, mostrar_mapa, mostrar_assinatura) are site columns defaulting to today's behavior, each edited in exactly one editor tab; mostrar_assinatura is agency-only via travar_campos_site. Why: new sites inherit every rule and no switch is duplicated.
- Access levels: public sites (/s/$slug, /demonstracao) need no login; panels (/painel, /s/$slug/painel) need login via exigirLogin; admin areas (/admin, /painel/site, /painel/modelo, /s/$slug/admin) also need a fresh password confirmation checked on the server (verificarConfirmacao, token amr) via /confirmar. This supersedes "/painel is public". Why: an open preview session must never open the admin.
- Default site texts (menu, catalog titles, "Como funciona", final call, main button, highlight) come from the profession pack in src/lib/site/profissao.ts chosen by nicho; visual models never carry content. Professions outside the fixed list get an AI-written pack (server fn gerarPacoteProfissao) stored in sites.pacote_ia, valid only while its nicho matches. Changing nicho in the editor drops saved profession texts and pacote_ia and sets tipo from the pack; fechado sites keep legacy texts. Why: no site ever shows another profession's text.
- Receipt QR/Code 128 live in src/lib/codigos.ts, enabled per site by sites.impressao_codigos (agency/owner switch in Pedidos settings). QR is plain text of the whole purchase. Why: any checkout scanner reads it without our system.
- Scheduling sites (tipo='agendamento') always open the booking form; with no service list it asks which service in text. Why: no dead Agendar button.
