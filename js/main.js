// Portal SENAI DS — busca e filtro de unidades na página principal.
// Sem dependências; se os elementos não existirem (páginas das unidades), não faz nada.
(function () {
  "use strict";
  var campo = document.getElementById("campo-busca");
  if (!campo) return;

  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var secoes = Array.prototype.slice.call(document.querySelectorAll(".semestre"));
  var botoes = Array.prototype.slice.call(document.querySelectorAll(".filtro"));
  var status = document.getElementById("busca-status");
  var filtro = "todos";

  function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function aplicar() {
    var termo = normalizar(campo.value.trim());
    var visiveis = 0;
    cards.forEach(function (card) {
      var okSemestre = filtro === "todos" || card.dataset.semestre === filtro;
      var okBusca = !termo || normalizar(card.dataset.busca).indexOf(termo) !== -1;
      var mostrar = okSemestre && okBusca;
      card.hidden = !mostrar;
      if (mostrar) visiveis++;
    });
    secoes.forEach(function (secao) {
      var algum = secao.querySelector(".card:not([hidden])");
      secao.hidden = !algum;
    });
    status.textContent = visiveis === cards.length
      ? ""
      : visiveis + (visiveis === 1 ? " unidade encontrada." : " unidades encontradas.");
  }

  campo.addEventListener("input", aplicar);
  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      botoes.forEach(function (b) { b.classList.remove("ativo"); });
      botao.classList.add("ativo");
      filtro = botao.dataset.filtro;
      aplicar();
    });
  });
})();
