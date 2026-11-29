/* "Quero este" — Módulo 1341
   Quando o cliente aperta "Quero este" num estilo, a escolha dele
   (qual estilo) junto com os dados da ficha (nome, ramo, WhatsApp,
   horários) fica SALVA na fábrica (tabela solicitacoes_site) e ao
   mesmo tempo abre o WhatsApp do Rogério (5511956915920) com tudo
   escrito. O WhatsApp abre MESMO QUE o salvamento falhe — o cliente
   nunca fica travado; a mensagem leva todos os dados, então o
   Rogério recebe a escolha pelo Zap de qualquer jeito.
   A chave aqui é a pública (publicável), a mesma que já vai no
   JavaScript do site da fábrica; NUNCA usar a chave secreta aqui. */
(function () {
  var SUPABASE_URL = "https://c--d833be53-0771-4ef7-b72e-bc8ddf5084ec-prod.lovable.cloud";
  var SUPABASE_KEY = "sb_publishable_HuClPocHUf3zkLdeUeKoHw_WEG6QZJu";
  var WHATS_APP_NUMERO = "5511956915920";

  function salvarSolicitacao(estilo) {
    var f = (window.FICHA_1341 && window.FICHA_1341.ler()) || {};
    var corpo = {
      nome: (f.nome || "").trim(),
      ramo: (f.ramo || "").trim(),
      whatsapp: (f.whatsapp || "").trim(),
      horarios: (f.horarios || "").trim(),
      estilo_slug: estilo.slug,
      estilo_nome: estilo.nome,
      estilo_categoria: estilo.categoria,
      estilo_url: estilo.url,
      origem: "vitrine-1341",
      status: "novo"
    };
    return fetch(SUPABASE_URL + "/rest/v1/solicitacoes_site", {
      method: "POST",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": "Bearer " + SUPABASE_KEY,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify(corpo)
    }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); });
  }

  function mensagemWhats(estilo) {
    var f = (window.FICHA_1341 && window.FICHA_1341.ler()) || {};
    return "Olá! Quero este estilo: #" + estilo.numero + " " + estilo.nome +
      " (" + estilo.categoriaRotulo + "). Empresa: " + (f.nome || "") +
      ". Ramo: " + (f.ramo || "") + ". WhatsApp: " + (f.whatsapp || "") +
      ". Horários: " + (f.horarios || "") + ". Prévia: " + estilo.url;
  }

  function queroEste(estilo) {
    var url = "https://api.whatsapp.com/send?phone=" + WHATS_APP_NUMERO +
      "&text=" + encodeURIComponent(mensagemWhats(estilo));
    var abriu = false;
    var abrirZap = function () { if (!abriu) { abriu = true; window.open(url, "_blank"); } };
    var tempo = setTimeout(abrirZap, 5000); // nunca travar o cliente
    salvarSolicitacao(estilo).then(function () { clearTimeout(tempo); abrirZap(); })
      .catch(function () { clearTimeout(tempo); abrirZap(); });
  }

  window.QUERO_ESTE_1341 = { salvar: salvarSolicitacao, queroEste: queroEste };
})();
