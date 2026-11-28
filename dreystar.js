(function () {
  'use strict';
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  var scrim = document.getElementById('menuScrim');
  var current = null;

  function panel(btnId, panelId, closeId) {
    var btn = document.getElementById(btnId);
    var el = document.getElementById(panelId);
    var close = document.getElementById(closeId);
    if (!btn || !el || !close) return null;
    var p = { btn: btn, el: el, close: close };
    btn.addEventListener('click', function () { open(p); });
    close.addEventListener('click', shut);
    Array.prototype.forEach.call(el.querySelectorAll('[data-menu-link]'), function (a) {
      a.addEventListener('click', shut);
    });
    return p;
  }
  function open(p) {
    if (current && current !== p) shut();
    current = p;
    p.el.classList.add('is-open');
    if (scrim) scrim.classList.add('is-open');
    p.btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    p.close.focus({ preventScroll: true });
  }
  function shut() {
    if (!current) return;
    var p = current; current = null;
    p.el.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    p.btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    p.btn.focus({ preventScroll: true });
  }

  panel('menuBtn', 'menu', 'menuClose');
  panel('sideBtn', 'side', 'sideClose');
  if (scrim) scrim.addEventListener('click', shut);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
})();
