
(function(){if(window.__mrLoja)return;window.__mrLoja=1;
const WA='5511956915920';let carrinho=JSON.parse(localStorage.getItem('mr-carrinho')||'[]'),favs=JSON.parse(localStorage.getItem('mr-favs')||'[]'),comp=[];
const baseFoto='';const fotoLoja=n=>(window.MR_IMAGENS&&window.MR_IMAGENS['fotos-loja/'+n])||n;
const produtos=[['Coleção de roupas da estação','Moda e roupas',199.9,149.9,12,'produto-1.jpg',4.9],['Cesta de hortifruti fresquinho','Mercado',299.9,219.9,8,'produto-2.jpg',4.8],['Corte e escova no salão','Salão e estética',149.9,119.9,20,'produto-3.jpg',5],['Mesa para a família no restaurante','Restaurante',249.9,189.9,6,'produto-4.jpg',4.7],['Colar de pérolas','Joalheria',249.9,189.9,15,'produto-5.jpg',4.9],['Plano mensal da academia','Academia',49.9,39.9,99,'produto-6.jpg',4.8],['Banho e tosa do seu pet','Pet shop',79.9,59.9,10,'produto-7.jpg',5],['Buquê de tulipas','Floricultura',199.9,149.9,3,'produto-8.jpg',4.9]].map((p,i)=>({id:i,nome:p[0],cat:p[1],de:p[2],preco:p[3],estoque:p[4],foto:fotoLoja(p[5]),nota:p[6]}));
const dinheiro=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
try{const ov=JSON.parse(localStorage.getItem('mr-loja-valores')||'{}');produtos.forEach(p=>{if(ov[p.id]){if(ov[p.id].nome)p.nome=ov[p.id].nome;if(+ov[p.id].preco>0)p.preco=+ov[p.id].preco;}})}catch(e){}
carrinho=carrinho.map(x=>typeof x==='number'?{id:x,var:'Padrão',preco:produtos[x]?produtos[x].preco:0}:x).filter(x=>produtos[x.id]);
const VAR={'Padrão':1,'Premium':1.3,'Grande':1.6};const precoVar=(p,v)=>Math.round(p.preco*(VAR[v]||1)*100)/100;
const PLANO_PADRAO={anual:'Anual: preço a combinar',combinar:'preço a combinar',planos:{essencial:'R$ 89,90',profissional:'R$ 119',loja:'R$ 189'}};
function configPlano(){try{const s=JSON.parse(localStorage.getItem('especialista-planos-admin')||'{}');return{anual:s.anual||PLANO_PADRAO.anual,combinar:s.combinar||PLANO_PADRAO.combinar,planos:{...PLANO_PADRAO.planos,...(s.planos||{})}}}catch(e){return{...PLANO_PADRAO,planos:{...PLANO_PADRAO.planos}}}}
function aplicarPlanos(){const c=configPlano();document.querySelectorAll('[data-plano-mensal]').forEach(e=>{const v=c.planos[e.dataset.plano]||c.planos.essencial;e.textContent='Mensal a partir de '+v+'/mês'});document.querySelectorAll('[data-plano-resumo]').forEach(e=>e.textContent='Essencial a partir de '+c.planos.essencial+'/mês · Profissional a partir de '+c.planos.profissional+'/mês · Loja completa a partir de '+c.planos.loja+'/mês');document.querySelectorAll('[data-plano-anual]').forEach(e=>e.textContent=c.anual);}
const bar=document.createElement('nav');bar.className='mr-bar';bar.setAttribute('aria-label','Loja completa');
bar.innerHTML='<button data-a="loja"><b>⌂</b>Loja</button><button data-a="fav"><b>♥</b>Favoritos</button><button data-a="carrinho"><b>🛒</b>Carrinho <span id="mr-qtd"></span></button>';
const loja=document.createElement('section');loja.className='mr-loja';loja.setAttribute('aria-label','Loja online completa demonstrativa');
loja.innerHTML=`<div class="topo"><div><small>LOJA ONLINE COMPLETA • DEMONSTRAÇÃO</small><h2>Comprar, agendar e <span>pedir pelo WhatsApp</span></h2></div><button class="mr-fechar" aria-label="Fechar loja">×</button></div>
<div class="mr-ferramentas"><input id="mr-busca" type="search" placeholder="Buscar produto ou serviço" aria-label="Buscar"><select id="mr-cat" aria-label="Categoria"><option>Todas as categorias</option>${[...new Set(produtos.map(p=>p.cat))].map(c=>`<option>${c}</option>`).join('')}</select><select id="mr-ordem" aria-label="Ordenar"><option value="relevancia">Mais relevantes</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nota">Melhor avaliação</option></select></div>
<p class="mr-aviso-loja">Valores de demonstração, só para mostrar como a loja funciona. Na loja do cliente, o administrador edita nome e preço de cada produto. Planos: <span data-plano-resumo>Essencial a partir de R$ 89,90/mês · Profissional a partir de R$ 119/mês · Loja completa a partir de R$ 189/mês</span> · <span data-plano-anual>Anual: preço a combinar</span>.</p><div class="mr-acoes" style="max-width:1180px;margin:0 auto 14px"><button class="sec" data-extra="tema">◐ Tema claro/escuro</button><button class="sec" data-extra="compartilhar">↗ Compartilhar</button><button class="sec" data-extra="instalar">⬇ Instalar aplicativo</button><button class="sec" data-extra="admin">✏️ Administrador</button></div><div class="mr-comparar" id="mr-comparar"></div><div class="mr-grade" id="mr-grade"></div>
<div class="mr-painel"><h3>Carrinho, cupom e entrega</h3><div id="mr-itens"></div>
<label>Cupom de demonstração: BEMVINDO10</label><input class="mr-campo" id="mr-cupom" placeholder="Digite o cupom">
<label>CEP (o frete de R$ 14,90 é só um exemplo de demonstração; na loja real o frete é calculado pelo CEP do cliente)</label><input class="mr-campo" id="mr-cep" inputmode="numeric" placeholder="00000-000">
<label>Como quer receber?</label><select class="mr-campo" id="mr-entrega"><option>Entrega</option><option>Retirada no local</option></select>
<label>Agendar atendimento ou entrega</label><input class="mr-campo" id="mr-data" type="datetime-local">
<p id="mr-total"></p><div class="mr-acoes"><button id="mr-whats">Finalizar pelo WhatsApp</button><button class="sec" id="mr-pix">Pix demonstrativo</button></div><p id="mr-aviso"></p></div>
<div class="mr-painel"><h3>Minha conta e pedidos</h3><p>Conta demonstrativa, sem senha e sem pagamento real. Pedidos feitos aqui ficam salvos neste aparelho.</p><div id="mr-pedidos"></div></div>
<div class="mr-painel"><h3>Avaliações, mapa e dúvidas</h3><p>★★★★★ “Atendimento rápido e compra fácil pelo celular.”</p><p>★★★★★ “Produto chegou certinho e o acompanhamento foi ótimo.”</p><div class="mr-acoes"><a class="mr-botao" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=S%C3%A3o+Paulo+SP">Abrir mapa</a></div>
<details><summary><b>Como funciona o pagamento?</b></summary><p>Nesta demonstração nenhum pagamento é cobrado. Na loja do cliente entram Pix, cartão e WhatsApp reais dele.</p></details>
<details><summary><b>Tem entrega e retirada?</b></summary><p>Sim, os dois caminhos já estão preparados no carrinho.</p></details>
<details><summary><b>Posso agendar?</b></summary><p>Sim, escolha dia e hora no carrinho e envie pelo WhatsApp.</p></details></div>`;
document.body.append(loja);if(!document.body.classList.contains('pagina-principal')&&!document.body.classList.contains('pagina-vitrine'))document.body.append(bar);
const $=s=>loja.querySelector(s);
function salvar(){localStorage.setItem('mr-carrinho',JSON.stringify(carrinho));localStorage.setItem('mr-favs',JSON.stringify(favs));const q=document.querySelector('#mr-qtd');if(q)q.textContent=carrinho.length?'('+carrinho.length+')':''}
function desenhar(){let lista=produtos.filter(p=>(p.nome+p.cat).toLowerCase().includes($('#mr-busca').value.toLowerCase())&&($('#mr-cat').value.startsWith('Todas')||p.cat===$('#mr-cat').value));
const o=$('#mr-ordem').value;if(o==='menor')lista.sort((a,b)=>a.preco-b.preco);if(o==='maior')lista.sort((a,b)=>b.preco-a.preco);if(o==='nota')lista.sort((a,b)=>b.nota-a.nota);
$('#mr-grade').innerHTML=lista.map(p=>`<article class="mr-prod"><div class="img"><img src="${p.foto}" alt="Foto real de ${p.nome}" loading="lazy"></div><div class="corpo"><span class="mr-selo">-${Math.round((1-p.preco/p.de)*100)}% hoje</span><h3>${p.nome}</h3><p>${p.cat} • ★ ${p.nota} • ${p.estoque} em estoque</p><label>Variação (o valor muda conforme a opção)</label><select class="mr-campo" data-var="${p.id}">${Object.keys(VAR).map(v=>`<option value="${v}">${v} — ${dinheiro(precoVar(p,v))}${p.cat==='Academia'?'/mês':''}</option>`).join('')}</select><p><span class="mr-antigo">${dinheiro(p.de)}</span><br><span class="mr-preco" data-preco="${p.id}">${dinheiro(p.preco)}${p.cat==='Academia'?'/mês':''}</span>${p.cat==='Academia'?'<br><small>Plano mensal · Anual: preço a combinar</small>':''}</p><div class="mr-acoes"><button data-add="${p.id}">Adicionar</button><button class="sec" data-fav="${p.id}">${favs.includes(p.id)?'♥ Favorito':'♡ Favoritar'}</button><button class="sec" data-comp="${p.id}">Comparar</button></div></div></article>`).join('')||'<p>Nada encontrado. Tente outra busca.</p>';
loja.querySelectorAll('[data-var]').forEach(s=>s.onchange=()=>{const p=produtos[+s.dataset.var];loja.querySelector('[data-preco="'+p.id+'"]').textContent=dinheiro(precoVar(p,s.value))+(p.cat==='Academia'?'/mês':'')});
loja.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const p=produtos[+b.dataset.add],v=loja.querySelector('[data-var="'+p.id+'"]').value;carrinho.push({id:p.id,var:v,preco:precoVar(p,v)});salvar();resumo()});
loja.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>{let id=+b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];salvar();desenhar()});
loja.querySelectorAll('[data-comp]').forEach(b=>b.onclick=()=>{const p=produtos[+b.dataset.comp];if(!comp.some(x=>x.id===p.id))comp.push(p);const cx=$('#mr-comparar');cx.className='mr-comparar tem';cx.innerHTML='<h3 style="grid-column:1/-1;margin:0">Comparando</h3>'+comp.map(x=>`<div><b>${x.nome}</b><br>${x.cat}<br><span class="mr-preco">${dinheiro(x.preco)}${x.cat==='Academia'?'/mês':''}</span><br>★ ${x.nota} · ${x.estoque} em estoque</div>`).join('');cx.scrollIntoView({behavior:'smooth',block:'nearest'})});aplicarPlanos();resumo()}
function resumo(){let sub=carrinho.reduce((s,x)=>s+x.preco,0),desc=$('#mr-cupom').value.trim().toUpperCase()==='BEMVINDO10'?sub*.1:0,cepOk=$('#mr-cep').value.replace(/\D/g,'').length===8,frete=$('#mr-entrega').value==='Entrega'&&sub&&cepOk?14.9:0;
$('#mr-itens').innerHTML=carrinho.length?carrinho.map((x,i)=>`<p>${produtos[x.id].nome} (${x.var}) — ${dinheiro(x.preco)} <button data-rem="${i}">Remover</button></p>`).join(''):'Carrinho vazio.';
loja.querySelectorAll('[data-rem]').forEach(b=>b.onclick=()=>{carrinho.splice(+b.dataset.rem,1);salvar();resumo()});
$('#mr-total').innerHTML=`Subtotal ${dinheiro(sub)} • Desconto ${dinheiro(desc)} • Frete de demonstração ${cepOk?dinheiro(frete):'(digite o CEP para ver o exemplo de R$ 14,90)'}<br><b>Total ${dinheiro(sub-desc+frete)}</b>`;salvar()}
['mr-busca','mr-cat','mr-ordem'].forEach(id=>$('#'+id).addEventListener('input',desenhar));
['mr-cupom','mr-cep','mr-entrega'].forEach(id=>$('#'+id).addEventListener('input',resumo));
$('#mr-whats').onclick=()=>{let txt='Olá! Quero finalizar meu pedido:%0A'+carrinho.map(x=>'• '+produtos[x.id].nome+' ('+x.var+') '+dinheiro(x.preco)).join('%0A')+($('#mr-data').value?'%0AAgendamento: '+encodeURIComponent($('#mr-data').value):'');let pedidos=JSON.parse(localStorage.getItem('mr-pedidos')||'[]');pedidos.push(new Date().toLocaleString('pt-BR'));localStorage.setItem('mr-pedidos',JSON.stringify(pedidos));window.open('https://wa.me/'+WA+'?text='+txt,'_blank')};
$('#mr-pix').onclick=()=>$('#mr-aviso').textContent='Pix demonstrativo: nenhum valor foi cobrado. Na loja final entra a chave Pix do cliente.';
loja.querySelector('.mr-fechar').onclick=()=>loja.classList.remove('aberta');
let instalar;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instalar=e});
bar.onclick=async e=>{let a=e.target.closest('button')?.dataset.a;if(!a)return;
if(a==='loja'||a==='carrinho'||a==='fav'){loja.classList.add('aberta');$('#mr-pedidos').innerHTML=(JSON.parse(localStorage.getItem('mr-pedidos')||'[]').map(p=>'<p>Pedido demonstrativo • '+p+'</p>').join('')||'Nenhum pedido ainda.');desenhar()}
if(a==='tema')document.documentElement.classList.toggle('mr-claro');
if(a==='compartilhar'){try{await navigator.share({title:document.title,url:location.href})}catch{await navigator.clipboard.writeText(location.href);alert('Link copiado!')}}
if(a==='instalar'){if(instalar)instalar.prompt();else alert('Para instalar: abra o menu do navegador e toque em Instalar aplicativo ou Adicionar à tela inicial.')}};
loja.addEventListener('click',e=>{const a=e.target.closest('[data-extra]')?.dataset.extra;if(!a)return;
if(a==='tema')document.documentElement.classList.toggle('mr-claro');
if(a==='compartilhar'){(async()=>{try{await navigator.share({title:document.title,url:location.href})}catch{try{await navigator.clipboard.writeText(location.href);alert('Link copiado!')}catch{}}})()}
if(a==='instalar'){if(instalar)instalar.prompt();else alert('Para instalar: abra o menu do navegador e toque em Instalar aplicativo ou Adicionar à tela inicial.')}if(a==='admin')abrirAdmin()});
document.addEventListener('focusin',e=>{if(e.target.matches('input,select,textarea'))bar.classList.add('oculta')});
document.addEventListener('focusout',()=>setTimeout(()=>bar.classList.remove('oculta'),150));

/* Administrador demonstrativo: planos mensal/anual + valores da loja, salvo neste navegador */
const admin=document.createElement('div');admin.className='mr-admin';admin.setAttribute('role','dialog');admin.setAttribute('aria-label','Administrador demonstrativo');
admin.innerHTML=`<div class="mr-admin-caixa"><button class="mr-fechar" id="mr-admin-fechar" aria-label="Fechar administrador" style="float:right">×</button>
<h2>Administrador</h2><p>Demonstração: edite os textos e valores, toque em salvar e eles ficam neste navegador, refletindo na página ao reabrir. Na loja do cliente, o administrador dele edita do mesmo jeito.</p>
<h3>Planos mensal e anual</h3>
<label>Essencial — mensal a partir de</label><input id="adm-plano-essencial">
<label>Profissional — mensal a partir de</label><input id="adm-plano-profissional">
<label>Loja completa — mensal a partir de</label><input id="adm-plano-loja">
<label>Texto do plano anual</label><input id="adm-anual">
<label>Texto do preço a combinar</label><input id="adm-combinar">
<h3 style="margin-top:22px">Valores da loja de demonstração</h3><div id="adm-produtos"></div>
<div class="mr-acoes" style="margin-top:18px"><button id="adm-salvar">Salvar</button><button class="sec" id="adm-restaurar">Restaurar padrão</button></div>
<p id="adm-msg" aria-live="polite"></p></div>`;
document.body.append(admin);
function abrirAdmin(){const c=configPlano();admin.querySelector('#adm-plano-essencial').value=c.planos.essencial;admin.querySelector('#adm-plano-profissional').value=c.planos.profissional;admin.querySelector('#adm-plano-loja').value=c.planos.loja;admin.querySelector('#adm-anual').value=c.anual;admin.querySelector('#adm-combinar').value=c.combinar;
admin.querySelector('#adm-produtos').innerHTML=produtos.map(p=>`<div class="mr-admin-grade"><div><label>Nome (${p.cat})</label><input data-adm-nome="${p.id}" value="${p.nome.replace(/"/g,'&quot;')}"></div><div><label>Preço (R$)</label><input data-adm-preco="${p.id}" inputmode="decimal" value="${p.preco.toFixed(2).replace('.',',')}"></div></div>`).join('');
admin.classList.add('aberto');}
window.__mrAbrirAdmin=abrirAdmin;
admin.querySelector('#mr-admin-fechar').onclick=()=>admin.classList.remove('aberto');
admin.addEventListener('click',e=>{if(e.target===admin)admin.classList.remove('aberto')});
admin.querySelector('#adm-salvar').onclick=()=>{const combinar=admin.querySelector('#adm-combinar').value.trim()||PLANO_PADRAO.combinar;
const planos={essencial:admin.querySelector('#adm-plano-essencial').value.trim()||PLANO_PADRAO.planos.essencial,profissional:admin.querySelector('#adm-plano-profissional').value.trim()||PLANO_PADRAO.planos.profissional,loja:admin.querySelector('#adm-plano-loja').value.trim()||PLANO_PADRAO.planos.loja};
let anual=admin.querySelector('#adm-anual').value.trim();
if(!anual||anual===PLANO_PADRAO.anual)anual='Anual: '+combinar;
try{localStorage.setItem('especialista-planos-admin',JSON.stringify({anual,combinar,planos}));
const ov={};produtos.forEach(p=>{const nome=admin.querySelector('[data-adm-nome="'+p.id+'"]').value.trim()||p.nome;const preco=parseFloat(admin.querySelector('[data-adm-preco="'+p.id+'"]').value.replace(/\./g,'').replace(',','.'))||p.preco;p.nome=nome;p.preco=preco;ov[p.id]={nome,preco}});localStorage.setItem('mr-loja-valores',JSON.stringify(ov));}catch(e){}
aplicarPlanos();desenhar();admin.querySelector('#adm-msg').textContent='Salvo ✓ Já está valendo nesta página e ao reabrir.';};
admin.querySelector('#adm-restaurar').onclick=()=>{try{localStorage.removeItem('especialista-planos-admin');localStorage.removeItem('mr-loja-valores')}catch(e){}admin.querySelector('#adm-msg').textContent='Padrão restaurado ✓ Recarregando para mostrar os valores de demonstração…';setTimeout(()=>location.reload(),600);};
/* Link discreto Administrador no rodapé da principal/vitrine, sem poluir a principal limpa */
if(document.body.classList.contains('pagina-principal')||document.body.classList.contains('pagina-vitrine')){
 const rodape=document.querySelector('footer .wrap')||document.querySelector('footer');
 if(rodape){const p=document.createElement('p');p.innerHTML='<a href="#" id="mr-admin-link" style="color:#9fb0dd;font-weight:700">Administrador</a>';rodape.appendChild(p);
 p.querySelector('a').onclick=e=>{e.preventDefault();abrirAdmin()};}}
/* Modelos com planos: Essencial/Profissional/Loja completa, mensal a partir de, anual preço a combinar */
if(!document.body.classList.contains('pagina-principal')&&!document.body.classList.contains('pagina-vitrine')&&parent===window||/modelos/.test(location.pathname)){
 const temPlanos=[...document.querySelectorAll('h1,h2,h3')].some(h=>/plano/i.test(h.textContent));
 if(temPlanos&&!document.querySelector('.mr-planos-modelo')){const s=document.createElement('section');s.className='mr-planos-modelo';
 s.innerHTML='<h2>Planos</h2><p><b data-plano-resumo>Essencial a partir de R$ 89,90/mês · Profissional a partir de R$ 119/mês · Loja completa a partir de R$ 189/mês</b><br><span data-plano-anual>Anual: preço a combinar</span></p><p>Sem valor fechado: o preço final é combinado conforme o tamanho do projeto.</p>';
 const f=document.querySelector('footer');if(f)f.parentNode.insertBefore(s,f);else document.body.appendChild(s);}}
aplicarPlanos();

desenhar();
})();
/* Ficha aplicada dentro de cada prévia/modelo + passar para o lado sem sair */
(function(){const caminho=location.pathname;
if(!(/\/estilos\//.test(caminho)||/modelos/.test(caminho)))return;
let x=null;addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>70&&parent!==window)parent.postMessage({mrPassar:d<0?1:-1},'*');x=null;},{passive:true});
})();
(function(){const c=document.getElementById('fCnpj');if(!c)return;c.addEventListener('input',()=>{let v=c.value.replace(/\D/g,'').slice(0,14);c.value=v.replace(/^(\d{2})(\d)/,'$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/,'$1.$2.$3').replace(/\.(\d{3})(\d)/,'.$1/$2').replace(/(\d{4})(\d)/,'$1-$2')});})();
(function(){if(parent!==window){const b=document.querySelector('.mr-bar');if(b)b.style.display='none';document.body.style.paddingBottom='0';
const st=document.createElement('style');st.textContent='header,.nav{position:static!important}header{flex-wrap:wrap!important}.nav-links{order:3;width:100%;overflow-x:auto;flex-wrap:nowrap!important;scrollbar-width:none}.nav-links::-webkit-scrollbar{display:none}';document.head.appendChild(st);
document.querySelectorAll('#voltar-especialista,[data-quero],a[href="../index.html"],a[href="../../index.html"]').forEach(a=>{const t=(a.textContent||'').trim();if(a.hasAttribute('data-quero')||t==='Quero este'||t.includes('Voltar')||t.includes('Especialista em Sites'))a.style.display='none'});}})();
