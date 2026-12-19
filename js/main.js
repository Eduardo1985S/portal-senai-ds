// Portal SENAI DS — referências ao Plano de Curso oficial (balão).
// Mouse por cima, toque ou foco no ⓘ abre o balão; Esc ou toque fora fecha.
(function () {
  "use strict";
  var botoes = Array.prototype.slice.call(document.querySelectorAll(".ref-btn"));
  if (!botoes.length) return;

  var balao = document.createElement("div");
  balao.className = "ref-balao";
  balao.id = "ref-balao";
  balao.setAttribute("role", "dialog");
  balao.setAttribute("aria-label", "Referência no Plano de Curso oficial");
  balao.hidden = true;
  var texto = document.createElement("p");
  var link = document.createElement("a");
  link.textContent = "Ver no plano (PDF) ↗";
  link.target = "_blank";
  link.rel = "noopener";
  balao.appendChild(texto);
  balao.appendChild(link);
  document.body.appendChild(balao);

  var atual = null;   // botão que abriu o balão
  var fixo = false;   // aberto por toque/clique: só fecha no toque fora, Esc ou outro ⓘ

  function posicionar() {
    if (!atual || balao.hidden) return;
    var r = atual.getBoundingClientRect();
    var largura = balao.offsetWidth;
    var altura = balao.offsetHeight;
    var margem = 12;
    var x = r.left + r.width / 2 - largura / 2;
    x = Math.max(margem, Math.min(x, window.innerWidth - largura - margem));
    var y = r.top - altura - 10;              // sobe acima do marcador
    if (y < margem) y = r.bottom + 10;        // sem espaço em cima: abre abaixo
    y = Math.max(margem, Math.min(y, window.innerHeight - altura - margem));
    balao.style.left = x + "px";
    balao.style.top = y + "px";
  }

  function abrir(botao, fixar) {
    if (atual && atual !== botao) atual.setAttribute("aria-expanded", "false");
    atual = botao;
    fixo = !!fixar;
    texto.textContent = botao.dataset.ref;
    link.href = botao.dataset.href;
    balao.hidden = false;
    botao.setAttribute("aria-expanded", "true");
    botao.setAttribute("aria-describedby", "ref-balao");
    posicionar();
  }

  function fechar() {
    if (atual) {
      atual.setAttribute("aria-expanded", "false");
      atual.removeAttribute("aria-describedby");
    }
    atual = null;
    fixo = false;
    balao.hidden = true;
  }

  botoes.forEach(function (botao) {
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-haspopup", "dialog");
    botao.addEventListener("mouseenter", function () { if (!fixo) abrir(botao, false); });
    botao.addEventListener("mouseleave", function () { if (!fixo && atual === botao) fechar(); });
    botao.addEventListener("focus", function () { if (!fixo) abrir(botao, false); });
    botao.addEventListener("blur", function () {
      // Mantém aberto se o foco foi para o link dentro do balão.
      setTimeout(function () {
        if (!fixo && atual === botao && !balao.contains(document.activeElement)) fechar();
      }, 0);
    });
    botao.addEventListener("click", function (ev) {
      ev.stopPropagation();
      if (atual === botao && fixo) fechar();
      else abrir(botao, true);
    });
  });

  balao.addEventListener("click", function (ev) { ev.stopPropagation(); });
  document.addEventListener("click", function () { if (fixo) fechar(); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && atual) { var b = atual; fechar(); b.focus(); }
  });
  window.addEventListener("resize", posicionar);
  window.addEventListener("scroll", posicionar, { passive: true });
})();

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
