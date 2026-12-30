
(function(){if(window.__mrLoja)return;window.__mrLoja=1;
const WA='5511956915920';let carrinho=JSON.parse(localStorage.getItem('mr-carrinho')||'[]'),favs=JSON.parse(localStorage.getItem('mr-favs')||'[]'),comp=[];
const baseFoto='';const fotoLoja=n=>(window.MR_IMAGENS&&window.MR_IMAGENS['fotos-loja/'+n])||n;
const produtos=[['Produto destaque','Mais vendidos',199.9,149.9,12,'produto-1.jpg',4.9],['Kit completo','Promoções',299.9,219.9,8,'produto-2.jpg',4.8],['Serviço premium','Serviços',149.9,119.9,20,'produto-3.jpg',5],['Combo família','Promoções',249.9,189.9,6,'produto-4.jpg',4.7],['Novidade da semana','Novidades',89.9,69.9,15,'produto-5.jpg',4.9],['Plano mensal','Assinatura',49.9,39.9,99,'produto-6.jpg',4.8],['Atendimento agendado','Serviços',79.9,59.9,10,'produto-7.jpg',5],['Edição limitada','Novidades',399.9,319.9,3,'produto-8.jpg',4.9]].map((p,i)=>({id:i,nome:p[0],cat:p[1],de:p[2],preco:p[3],estoque:p[4],foto:fotoLoja(p[5]),nota:p[6]}));
const dinheiro=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const bar=document.createElement('nav');bar.className='mr-bar';bar.setAttribute('aria-label','Loja completa');
bar.innerHTML='<button data-a="loja"><b>⌂</b>Loja</button><button data-a="fav"><b>♥</b>Favoritos</button><button data-a="carrinho"><b>🛒</b>Carrinho <span id="mr-qtd"></span></button>';
const loja=document.createElement('section');loja.className='mr-loja';loja.setAttribute('aria-label','Loja online completa demonstrativa');
loja.innerHTML=`<div class="topo"><div><small>LOJA ONLINE COMPLETA • DEMONSTRAÇÃO</small><h2>Comprar, agendar e <span>pedir pelo WhatsApp</span></h2></div><button class="mr-fechar" aria-label="Fechar loja">×</button></div>
<div class="mr-ferramentas"><input id="mr-busca" type="search" placeholder="Buscar produto ou serviço" aria-label="Buscar"><select id="mr-cat" aria-label="Categoria"><option>Todas as categorias</option>${[...new Set(produtos.map(p=>p.cat))].map(c=>`<option>${c}</option>`).join('')}</select><select id="mr-ordem" aria-label="Ordenar"><option value="relevancia">Mais relevantes</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nota">Melhor avaliação</option></select></div>
<div class="mr-acoes" style="max-width:1180px;margin:0 auto 14px"><button class="sec" data-extra="tema">◐ Tema claro/escuro</button><button class="sec" data-extra="compartilhar">↗ Compartilhar</button><button class="sec" data-extra="instalar">⬇ Instalar aplicativo</button></div><div class="mr-grade" id="mr-grade"></div>
<div class="mr-painel"><h3>Carrinho, cupom e entrega</h3><div id="mr-itens"></div>
<label>Cupom de demonstração: BEMVINDO10</label><input class="mr-campo" id="mr-cupom" placeholder="Digite o cupom">
<label>CEP para calcular frete demonstrativo</label><input class="mr-campo" id="mr-cep" inputmode="numeric" placeholder="00000-000">
<label>Como quer receber?</label><select class="mr-campo" id="mr-entrega"><option>Entrega</option><option>Retirada no local</option></select>
<label>Agendar atendimento ou entrega</label><input class="mr-campo" id="mr-data" type="datetime-local">
<p id="mr-total"></p><div class="mr-acoes"><button id="mr-whats">Finalizar pelo WhatsApp</button><button class="sec" id="mr-pix">Pix demonstrativo</button></div><p id="mr-aviso"></p></div>
<div class="mr-painel"><h3>Minha conta e pedidos</h3><p>Conta demonstrativa, sem senha e sem pagamento real. Pedidos feitos aqui ficam salvos neste aparelho.</p><div id="mr-pedidos"></div></div>
<div class="mr-painel"><h3>Avaliações, mapa e dúvidas</h3><p>★★★★★ “Atendimento rápido e compra fácil pelo celular.”</p><p>★★★★★ “Produto chegou certinho e o acompanhamento foi ótimo.”</p><div class="mr-acoes"><a class="mr-botao" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=S%C3%A3o+Paulo+SP">Abrir mapa</a></div>
<details><summary><b>Como funciona o pagamento?</b></summary><p>Nesta demonstração nenhum pagamento é cobrado. Na loja do cliente entram Pix, cartão e WhatsApp reais dele.</p></details>
<details><summary><b>Tem entrega e retirada?</b></summary><p>Sim, os dois caminhos já estão preparados no carrinho.</p></details>
<details><summary><b>Posso agendar?</b></summary><p>Sim, escolha dia e hora no carrinho e envie pelo WhatsApp.</p></details></div>`;
document.body.append(loja,bar);
const $=s=>loja.querySelector(s);
function salvar(){localStorage.setItem('mr-carrinho',JSON.stringify(carrinho));localStorage.setItem('mr-favs',JSON.stringify(favs));document.querySelector('#mr-qtd').textContent=carrinho.length?'('+carrinho.length+')':''}
function desenhar(){let lista=produtos.filter(p=>(p.nome+p.cat).toLowerCase().includes($('#mr-busca').value.toLowerCase())&&($('#mr-cat').value.startsWith('Todas')||p.cat===$('#mr-cat').value));
const o=$('#mr-ordem').value;if(o==='menor')lista.sort((a,b)=>a.preco-b.preco);if(o==='maior')lista.sort((a,b)=>b.preco-a.preco);if(o==='nota')lista.sort((a,b)=>b.nota-a.nota);
$('#mr-grade').innerHTML=lista.map(p=>`<article class="mr-prod"><div class="img"><img src="${p.foto}" alt="Foto real de ${p.nome}" loading="lazy"></div><div class="corpo"><span class="mr-selo">-${Math.round((1-p.preco/p.de)*100)}% hoje</span><h3>${p.nome}</h3><p>${p.cat} • ★ ${p.nota} • ${p.estoque} em estoque</p><label>Variação</label><select class="mr-campo"><option>Padrão</option><option>Premium</option><option>Grande</option></select><p><span class="mr-antigo">${dinheiro(p.de)}</span><br><span class="mr-preco">${dinheiro(p.preco)}</span></p><div class="mr-acoes"><button data-add="${p.id}">Adicionar</button><button class="sec" data-fav="${p.id}">${favs.includes(p.id)?'♥ Favorito':'♡ Favoritar'}</button><button class="sec" data-comp="${p.id}">Comparar</button></div></div></article>`).join('')||'<p>Nada encontrado. Tente outra busca.</p>';
loja.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{carrinho.push(+b.dataset.add);salvar();resumo()});
loja.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>{let id=+b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];salvar();desenhar()});
loja.querySelectorAll('[data-comp]').forEach(b=>b.onclick=()=>{comp.push(produtos[+b.dataset.comp]);alert('Comparando: '+comp.map(p=>p.nome+' '+dinheiro(p.preco)).join(' × '))});resumo()}
function resumo(){let sub=carrinho.reduce((s,id)=>s+produtos[id].preco,0),desc=$('#mr-cupom').value.trim().toUpperCase()==='BEMVINDO10'?sub*.1:0,frete=$('#mr-entrega').value==='Entrega'&&sub?14.9:0;
$('#mr-itens').innerHTML=carrinho.length?carrinho.map((id,i)=>`<p>${produtos[id].nome} — ${dinheiro(produtos[id].preco)} <button data-rem="${i}">Remover</button></p>`).join(''):'Carrinho vazio.';
loja.querySelectorAll('[data-rem]').forEach(b=>b.onclick=()=>{carrinho.splice(+b.dataset.rem,1);salvar();resumo()});
$('#mr-total').innerHTML=`Subtotal ${dinheiro(sub)} • Desconto ${dinheiro(desc)} • Frete demonstrativo ${dinheiro(frete)}<br><b>Total ${dinheiro(sub-desc+frete)}</b>`;salvar()}
['mr-busca','mr-cat','mr-ordem'].forEach(id=>$('#'+id).addEventListener('input',desenhar));
['mr-cupom','mr-cep','mr-entrega'].forEach(id=>$('#'+id).addEventListener('input',resumo));
$('#mr-whats').onclick=()=>{let txt='Olá! Quero finalizar meu pedido:%0A'+carrinho.map(id=>'• '+produtos[id].nome+' '+dinheiro(produtos[id].preco)).join('%0A')+($('#mr-data').value?'%0AAgendamento: '+encodeURIComponent($('#mr-data').value):'');let pedidos=JSON.parse(localStorage.getItem('mr-pedidos')||'[]');pedidos.push(new Date().toLocaleString('pt-BR'));localStorage.setItem('mr-pedidos',JSON.stringify(pedidos));window.open('https://wa.me/'+WA+'?text='+txt,'_blank')};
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
if(a==='instalar'){if(instalar)instalar.prompt();else alert('Para instalar: abra o menu do navegador e toque em Instalar aplicativo ou Adicionar à tela inicial.')}});
document.addEventListener('focusin',e=>{if(e.target.matches('input,select,textarea'))bar.classList.add('oculta')});
document.addEventListener('focusout',()=>setTimeout(()=>bar.classList.remove('oculta'),150));
desenhar();
})();
/* Ficha aplicada dentro de cada prévia/modelo + passar para o lado sem sair */
(function(){const caminho=location.pathname;
if(!(/\/estilos\//.test(caminho)||/modelos/.test(caminho)))return;
try{const f=JSON.parse(localStorage.getItem('especialista-ficha')||'null');const logo=localStorage.getItem('especialista-logo');
if(f&&f.nome){const d=document.createElement('div');d.className='mr-dados-empresa';
d.innerHTML=(logo?'<img src="'+logo+'" alt="Logo da empresa">':'')+'<div><b>'+f.nome+'</b><small>'+[f.segmento,f.cnpj?'CNPJ '+f.cnpj:'',f.tel,f.endereco,f.cidade,f.horario,f.email].filter(Boolean).join(' · ')+'</small></div>';
document.body.prepend(d);}}catch(e){}
let x=null;addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>70&&parent!==window)parent.postMessage({mrPassar:d<0?1:-1},'*');x=null;},{passive:true});
})();
(function(){const c=document.getElementById('fCnpj');if(!c)return;c.addEventListener('input',()=>{let v=c.value.replace(/\D/g,'').slice(0,14);c.value=v.replace(/^(\d{2})(\d)/,'$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/,'$1.$2.$3').replace(/\.(\d{3})(\d)/,'.$1/$2').replace(/(\d{4})(\d)/,'$1-$2')});})();
(function(){if(parent!==window){const b=document.querySelector('.mr-bar');if(b)b.style.display='none';document.body.style.paddingBottom='0';
document.querySelectorAll('#voltar-especialista,a[href="../index.html"],a[href="../../index.html"]').forEach(a=>{if(a.textContent.includes('Voltar')||a.textContent.includes('Especialista'))a.style.display='none'});}})();
