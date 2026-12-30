// Nexo: menú, efectos de desplazamiento y calculadora de precio (página estática).
(function () {
  "use strict";
  var USD_POR_USUARIO = 8;
  var USD_IMPLEMENTACION = 1000;
  var find = function (s) { return document.querySelector(s); };

  var menuButton = find("[data-menu-button]");
  var navPanel = find("[data-nav-panel]");
  function setMenu(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    navPanel.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }
  menuButton.addEventListener("click", function () { setMenu(menuButton.getAttribute("aria-expanded") !== "true"); });
  navPanel.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  window.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    find("[data-scroll-progress]").style.setProperty("--progress", (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4));
    find("[data-site-header]").classList.toggle("is-scrolled", window.scrollY > 18);
    find("[data-back-top]").classList.toggle("is-visible", window.scrollY > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  find("[data-year]").textContent = String(new Date().getFullYear());

  var number = find("[data-users]");
  var range = find("[data-users-range]");
  var usd = function (n) { return "USD " + n.toLocaleString("en-US"); };
  function calculate(value) {
    var users = Math.max(1, Math.min(10000, Math.round(Number(value) || 1)));
    range.value = String(Math.min(users, Number(range.max)));
    var monthly = users * USD_POR_USUARIO;
    find("[data-monthly]").textContent = usd(monthly);
    find("[data-first]").textContent = usd(monthly + USD_IMPLEMENTACION);
    return users;
  }
  number.addEventListener("input", function () { calculate(number.value); });
  number.addEventListener("change", function () { number.value = String(calculate(number.value)); });
  range.addEventListener("input", function () { number.value = range.value; calculate(range.value); });
  calculate(number.value);
})();
