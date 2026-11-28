(function () {
  'use strict';
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  var menuBtn = document.getElementById('menuBtn');
  var menu = document.getElementById('menu');
  var menuClose = document.getElementById('menuClose');
  var scrim = document.getElementById('menuScrim');

  function isOpen() { return menu.classList.contains('is-open'); }
  function openMenu() {
    menu.classList.add('is-open');
    if (scrim) scrim.classList.add('is-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    menuClose.focus({ preventScroll: true });
  }
  function closeMenu() {
    if (!isOpen()) return;
    menu.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    menuBtn.focus({ preventScroll: true });
  }
  if (menuBtn && menu && menuClose) {
    menuBtn.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    if (scrim) scrim.addEventListener('click', closeMenu);
    Array.prototype.forEach.call(menu.querySelectorAll('[data-menu-link]'), function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }
})();
