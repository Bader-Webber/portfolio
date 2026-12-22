/* Small progressive enhancements. Every page works without this file. */
(function () {
  var root = document.documentElement;

  /* ---- theme toggle (system default, remembered per visitor) ---- */
  function stored() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem('theme', v); } catch (e) {} }
  var saved = stored();
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    function label() { btn.setAttribute('aria-label', currentTheme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); }
    label();
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next); store(next); label();
    });
  });

  /* ---- local time in State College, PA ---- */
  var clocks = document.querySelectorAll('[data-clock]');
  function tick() {
    var t;
    try {
      t = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    } catch (e) { return; }
    clocks.forEach(function (c) { c.textContent = 'PA ' + t; c.setAttribute('title', 'Local time in State College, PA'); });
  }
  if (clocks.length) { tick(); setInterval(tick, 30000); }

  /* ---- reveal on scroll ---- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    root.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---- image lightbox: any <a data-zoom href="full.webp"> ---- */
  var zooms = document.querySelectorAll('a[data-zoom]');
  if (zooms.length && typeof HTMLDialogElement === 'function') {
    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Image viewer');
    dlg.innerHTML = '<button class="close" type="button" aria-label="Close image">✕</button><img alt=""><p></p>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector('img'), cap = dlg.querySelector('p');
    dlg.querySelector('.close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    zooms.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var inner = a.querySelector('img');
        img.src = a.getAttribute('href');
        img.alt = inner ? inner.alt : '';
        var fc = a.closest('figure') && a.closest('figure').querySelector('figcaption');
        cap.textContent = fc ? fc.textContent.trim() : '';
        dlg.showModal();
      });
    });
  }

  /* ---- copy email ---- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var note = document.getElementById(btn.getAttribute('aria-describedby'));
      var text = btn.getAttribute('data-copy');
      function done(msg) { if (note) { note.textContent = msg; setTimeout(function () { note.textContent = ''; }, 2500); } }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done('Email copied'); }, function () { done(text); });
      } else { done(text); }
    });
  });

  /* ---- footer year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
