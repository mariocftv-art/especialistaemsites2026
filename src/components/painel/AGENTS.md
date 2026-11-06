# Panel rules (moved from root AGENTS.md)

- Owner management (add/remove/transfer) is agency-only via RPCs adicionar_dono/remover_dono/trocar_dono; new accounts are created by server fn garantirConta. Why: an owner must never remove the agency or change owners.
- One shared editor (src/components/painel/EditorSite.tsx) serves /painel/site/$id (agency) and /s/$slug/painel (owner, `dono` mode hides agency-only fields). Why: no duplicated editors.
- Agency-wide look (configuracoes.cor_painel, modelo_padrao) only touches the panel and new-site defaults, never existing sites. Why: changing the agency must not break client sites.
- /admin (agency) and /s/$slug/admin are aliases of the panel and owner editor; /painel and /s/$slug/painel stay working. Client logins are set only through server fns definirLoginSite/redefinirSenhaDono, which never change an admin account. Why: agency access can never be removed by a client.
- /painel shows only Sites prontos, Demonstração, Enviar site; agency tabs live only in /admin (old /painel?aba= links redirect). Why: panel visitors never create, edit or delete projects.
- CSV import (src/lib/csv.ts + ImportarCsv) only appends products after preview + confirm; never deletes. The result shown is counted from the database after saving (src/lib/importacao.ts), then products without a photo get one generated per product (gerarFotoProduto). Per-site migration ZIP lives in src/lib/exportar.ts. Why: safe catalog migration, no fake success, and easy exit to another host.
- Example testimonials carry avaliacoes.exemplo=true: never labelled 'no Google' on the site and flagged in the editor until replaced. Why: demo reviews must never pass as real.
- Editor live preview (PreviaFrame) renders SiteView from unsaved editor state; in preview mode fonts are injected without React stylesheet suspension and the frame restores its scroll after a temporary shrink. Why: changes must never blank or jump the preview.
