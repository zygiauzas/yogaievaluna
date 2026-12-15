// Phone menu: opens and closes the header menu.
(function () {
  var header = document.getElementById('SITE_HEADER');
  var button = header && header.querySelector('.phone-menu-button');
  if (!button) return;
  function set(open) {
    header.classList.toggle('phone-menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  button.addEventListener('click', function () { set(!header.classList.contains('phone-menu-open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('phone-menu-open')) { set(false); button.focus(); }
  });
  document.addEventListener('click', function (e) { if (!header.contains(e.target)) set(false); });
})();
