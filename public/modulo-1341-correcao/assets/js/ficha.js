/* Ficha única do cliente — Módulo 1341
   Preenchida uma só vez e guardada no navegador (localStorage).
   Ao trocar de estilo, a ficha NÃO se perde: todas as prévias leem
   os mesmos dados. Nada é enviado a servidor nenhum.
   O submit NUNCA apaga logo, endereço nem CNPJ/CPF: o que foi salvo
   continua salvo. `ramoEditado` marca se o usuário digitou no campo
   ramo — um ramo digitado explicitamente sempre ganha do nome da
   empresa na hora de resolver o nicho (ver conteudo-nicho.js). */
(function () {
  var CHAVE = 'modulo1341-ficha-v1';
  var PADRAO = {
    nome: 'Padaria Sol Nascente',
    ramo: 'Padaria',
    ramoEditado: false,
    cnpjCpf: '',
    endereco: '',
    whatsapp: '(11) 96915-8729',
    horarios: 'Seg a sáb 06:00–20:30 · Dom 06:00–14:00',
    logo: ''
  };
  function ler() {
    try {
      var salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      if (salvo && salvo.nome) return Object.assign({}, PADRAO, salvo);
    } catch (e) {}
    return Object.assign({}, PADRAO);
  }
  function salvar(ficha) {
    try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch (e) {}
  }
  window.FICHA_1341 = { ler: ler, salvar: salvar, padrao: PADRAO };

  /* Aplica a ficha em todos os elementos com data-ficha:
     nome/ramo/horários/WhatsApp/endereço/CNPJ como texto; a logo como
     imagem no cabeçalho (img data-ficha="logo"); quando há logo, o
     nome em texto do cabeçalho some e só a logo aparece. Linhas de
     endereço e CNPJ somem quando o campo está vazio. */
  function aplicarFicha(ficha) {
    function texto(chave) {
      document.querySelectorAll('[data-ficha="' + chave + '"]').forEach(function (el) {
        if (el.tagName !== 'IMG') el.textContent = ficha[chave] || '';
      });
    }
    texto('nome');
    texto('ramo');
    texto('horarios');
    texto('whatsapp');
    texto('endereco');
    texto('cnpjCpf');
    var endereco = (ficha.endereco || '').trim();
    var cnpj = (ficha.cnpjCpf || '').trim();
    document.querySelectorAll('[data-linha="endereco"]').forEach(function (el) {
      el.style.display = endereco ? '' : 'none';
    });
    document.querySelectorAll('[data-linha="cnpj"]').forEach(function (el) {
      el.style.display = cnpj ? '' : 'none';
    });
    var logo = ficha.logo || '';
    document.querySelectorAll('img[data-ficha="logo"]').forEach(function (img) {
      if (logo) { img.setAttribute('src', logo); img.style.display = ''; }
      else { img.style.display = 'none'; }
    });
    document.querySelectorAll('.nav-marca').forEach(function (marca) {
      var img = marca.querySelector('img[data-ficha="logo"]');
      var nome = marca.querySelector('span[data-ficha="nome"]');
      if (img && nome) nome.style.display = logo ? 'none' : '';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var ficha = ler();
    aplicarFicha(ficha);

    /* Formulário da ficha (só existe na vitrine). */
    var form = document.getElementById('form-ficha');
    if (!form) return;
    var campoNome = document.getElementById('ficha-nome');
    var campoRamo = document.getElementById('ficha-ramo');
    var campoLogo = document.getElementById('ficha-logo');
    var miniLogo = document.getElementById('ficha-logo-mini');
    var btnRemoverLogo = document.getElementById('ficha-logo-remover');
    var campoEndereco = document.getElementById('ficha-endereco');
    var campoCnpj = document.getElementById('ficha-cnpj');
    var campoWhats = document.getElementById('ficha-whatsapp');
    var campoHor = document.getElementById('ficha-horarios');
    var logoAtual = ficha.logo || '';
    var ramoFoiEditado = !!ficha.ramoEditado;

    function mostrarMini() {
      if (!miniLogo) return;
      if (logoAtual) { miniLogo.setAttribute('src', logoAtual); miniLogo.style.display = 'block'; }
      else { miniLogo.style.display = 'none'; }
    }
    if (campoNome) campoNome.value = ficha.nome;
    if (campoRamo) campoRamo.value = ficha.ramo;
    if (campoEndereco) campoEndereco.value = ficha.endereco || '';
    if (campoCnpj) campoCnpj.value = ficha.cnpjCpf || '';
    if (campoWhats) campoWhats.value = ficha.whatsapp;
    if (campoHor) campoHor.value = ficha.horarios;
    mostrarMini();

    if (campoRamo) campoRamo.addEventListener('input', function () { ramoFoiEditado = true; });

    /* Logo: ao escolher a imagem, redimensiona para no máximo 320px
       e guarda como data URL na ficha; mostra a miniatura. */
    if (campoLogo) campoLogo.addEventListener('change', function () {
      var arquivo = campoLogo.files && campoLogo.files[0];
      if (!arquivo) return;
      var leitor = new FileReader();
      leitor.onload = function () {
        var img = new Image();
        img.onload = function () {
          var max = 320;
          var w = img.width, h = img.height;
          if (w > max || h > max) {
            var escala = Math.min(max / w, max / h);
            w = Math.round(w * escala); h = Math.round(h * escala);
          }
          var tela = document.createElement('canvas');
          tela.width = w; tela.height = h;
          tela.getContext('2d').drawImage(img, 0, 0, w, h);
          logoAtual = tela.toDataURL('image/png');
          mostrarMini();
        };
        img.src = leitor.result;
      };
      leitor.readAsDataURL(arquivo);
    });
    if (btnRemoverLogo) btnRemoverLogo.addEventListener('click', function () {
      logoAtual = '';
      if (campoLogo) campoLogo.value = '';
      mostrarMini();
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nova = {
        nome: (campoNome && campoNome.value.trim()) || PADRAO.nome,
        ramo: (campoRamo && campoRamo.value.trim()) || PADRAO.ramo,
        ramoEditado: ramoFoiEditado,
        cnpjCpf: (campoCnpj && campoCnpj.value.trim()) || '',
        endereco: (campoEndereco && campoEndereco.value.trim()) || '',
        whatsapp: (campoWhats && campoWhats.value.trim()) || PADRAO.whatsapp,
        horarios: (campoHor && campoHor.value.trim()) || PADRAO.horarios,
        logo: logoAtual
      };
      salvar(nova);
      aplicarFicha(nova);
      var aviso = document.getElementById('ficha-aviso');
      if (aviso) aviso.textContent = 'Ficha salva. Ela continua igual em todos os estilos.';
    });
  });
})();
