/* Ficha única do cliente — Módulo 1341
   Preenchida uma só vez e guardada no navegador (localStorage).
   Ao trocar de estilo, a ficha NÃO se perde: todas as prévias leem
   os mesmos dados. Nada é enviado a servidor nenhum. */
(function () {
  var CHAVE = 'modulo1341-ficha-v1';
  var PADRAO = {
    nome: 'Padaria Sol Nascente',
    ramo: 'Padaria',
    cnpjCpf: '',
    endereco: '',
    whatsapp: '(11) 96915-8729',
    horarios: 'Seg a sáb 06:00–20:30 · Dom 06:00–14:00',
    logo: ''
  };
  function ler() {
    try {
      var salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      if (salvo && salvo.nome) return salvo;
    } catch (e) {}
    return Object.assign({}, PADRAO);
  }
  function salvar(ficha) {
    try { localStorage.setItem(CHAVE, JSON.stringify(ficha)); } catch (e) {}
  }
  window.FICHA_1341 = { ler: ler, salvar: salvar, padrao: PADRAO };

  /* Aplica nome/ramo/horários em todos os elementos com data-ficha. */
  document.addEventListener('DOMContentLoaded', function () {
    var ficha = ler();
    document.querySelectorAll('[data-ficha="nome"]').forEach(function (el) { el.textContent = ficha.nome; });
    document.querySelectorAll('[data-ficha="ramo"]').forEach(function (el) { el.textContent = ficha.ramo; });
    document.querySelectorAll('[data-ficha="horarios"]').forEach(function (el) { el.textContent = ficha.horarios; });
    document.querySelectorAll('[data-ficha="whatsapp"]').forEach(function (el) { el.textContent = ficha.whatsapp; });

    /* Formulário da ficha (só existe na vitrine). */
    var form = document.getElementById('form-ficha');
    if (form) {
      var campoNome = document.getElementById('ficha-nome');
      var campoRamo = document.getElementById('ficha-ramo');
      var campoWhats = document.getElementById('ficha-whatsapp');
      var campoHor = document.getElementById('ficha-horarios');
      if (campoNome) campoNome.value = ficha.nome;
      if (campoRamo) campoRamo.value = ficha.ramo;
      if (campoWhats) campoWhats.value = ficha.whatsapp;
      if (campoHor) campoHor.value = ficha.horarios;
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var nova = {
          nome: campoNome.value.trim() || PADRAO.nome,
          ramo: campoRamo.value.trim() || PADRAO.ramo,
          cnpjCpf: '',
          endereco: '',
          whatsapp: campoWhats.value.trim() || PADRAO.whatsapp,
          horarios: campoHor.value.trim() || PADRAO.horarios,
          logo: ''
        };
        salvar(nova);
        document.querySelectorAll('[data-ficha="nome"]').forEach(function (el) { el.textContent = nova.nome; });
        document.querySelectorAll('[data-ficha="ramo"]').forEach(function (el) { el.textContent = nova.ramo; });
        var aviso = document.getElementById('ficha-aviso');
        if (aviso) aviso.textContent = 'Ficha salva. Ela continua igual em todos os estilos.';
      });
    }
  });
})();
