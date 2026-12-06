/* Mobile menu: the hamburger toggles the link panel */
(function () {
  const nav = document.getElementById('navbar'), btn = document.getElementById('hamburger'), list = nav && nav.querySelector('.nav-links');
  if (!nav || !btn || !list) return;
  const home = document.createElement('li'); home.className = 'nav-home'; home.innerHTML = '<a href="index.html">Home</a>'; list.insertBefore(home, list.firstChild);
  const book = document.createElement('li'); book.className = 'nav-book'; book.innerHTML = '<a href="https://calendar.app.google/UeNvLahmQsVAirnE8" target="_blank" rel="noopener">Book a Free Strategy Call</a>'; list.appendChild(book);
  btn.setAttribute('tabindex', '0'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'nav-links-panel'); list.id = 'nav-links-panel';
  function set(open) {
    nav.classList.toggle('nav-open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  btn.addEventListener('click', function () { set(!nav.classList.contains('nav-open')); });
  btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
  list.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  addEventListener('resize', function () { if (innerWidth > 900) set(false); });
})();
