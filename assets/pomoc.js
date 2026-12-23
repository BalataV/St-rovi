// Drobnosti pro návrhy 41 až 50: odpočet, lišta, hledání, záložky, seznam úkolů, plán, okénka.
(function () {
  var $ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };
  var dny = Math.ceil((Date.UTC(2027, 5, 12) - Date.now()) / 864e5);
  $('[data-odpocet]').forEach(function (e) {
    if (dny < 1) { e.textContent = dny === 0 ? 'Je to dnes!' : 'Už jsme svoje.'; return; }
    e.innerHTML = '<b>' + dny + '</b> ' + (dny === 1 ? 'den' : dny < 5 ? 'dny' : 'dní') + ' do svatby';
  });
  var lista = document.querySelector('.lista'), cil = document.getElementById('prijdu');
  if (lista && cil && window.IntersectionObserver) {
    var vidi = new Set();
    var io = new IntersectionObserver(function (z) {
      z.forEach(function (x) { x.isIntersecting ? vidi.add(x.target) : vidi.delete(x.target); });
      lista.classList.toggle('pryc', vidi.size > 0);
    });
    [cil, document.querySelector('.pata')].concat($('[data-bezlisty]')).forEach(function (x) { if (x) io.observe(x); });
  }
  // Zvýraznění zkušebních textů otevře i sbalené odpovědi.
  var zk = document.getElementById('zkt');
  if (zk) zk.addEventListener('change', function () {
    if (zk.checked) $('.fq details').forEach(function (d) { d.removeAttribute('name'); d.open = true; });
  });
  // Hledání v otázkách
  var h = document.getElementById('hledej');
  if (h) {
    var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    h.addEventListener('input', function () {
      var q = norm(h.value.trim()), n = 0;
      $('.fq details').forEach(function (d) {
        var ok = !q || norm(d.textContent + ' ' + (d.dataset.slova || '')).includes(q); d.hidden = !ok; if (ok) n++;
      });
      document.getElementById('nic').hidden = n > 0;
    });
    $('[data-hledej]').forEach(function (b) { b.addEventListener('click', function () { h.value = b.dataset.hledej; h.dispatchEvent(new Event('input')); }); });
  }
  // Záložky podle adresy (#program), tlačítko zpět funguje
  var pan = $('[data-panel]');
  if (pan.length) {
    var ukaz = function (posun) {
      var id = location.hash.slice(1), el = id && document.getElementById(id), p = el && el.closest('[data-panel]') || pan[0];
      pan.forEach(function (x) { x.hidden = x !== p; });
      $('[data-zalozky] a').forEach(function (a) { a.getAttribute('href') === '#' + p.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
      if (posun) { var r = document.querySelector('[data-zalozky]').getBoundingClientRect(); if (r.top < 0 || p === el) scrollTo({ top: Math.min(scrollY, scrollY + r.top), behavior: 'instant' }); }
    };
    document.documentElement.style.scrollBehavior = 'auto';
    addEventListener('hashchange', function () { ukaz(true); }); ukaz(false);
  }
  // Seznam úkolů si pamatuje jen tenhle prohlížeč
  var uk = $('[data-ukol]');
  if (uk.length) {
    var stav = {}; try { stav = JSON.parse(localStorage.getItem('svatba-ukoly')) || {}; } catch (e) {}
    var poc = document.getElementById('hotovo');
    var spocti = function () { var n = uk.filter(function (i) { return i.checked; }).length; poc.textContent = n === uk.length ? 'Hotovo všech ' + n + '. Už jen přijet.' : 'Hotovo ' + n + ' z ' + uk.length; };
    uk.forEach(function (i) { i.checked = !!stav[i.dataset.ukol]; i.addEventListener('change', function () { stav[i.dataset.ukol] = i.checked; try { localStorage.setItem('svatba-ukoly', JSON.stringify(stav)); } catch (e) {} spocti(); }); });
    spocti();
  }
  // Plán podle hosta
  var plan = document.getElementById('volba');
  if (plan) {
    var pre = function (e) {
      var v = $('input:checked', plan).map(function (i) { return i.value; });
      $('[data-pro]').forEach(function (e) { e.hidden = !e.dataset.pro.split(' ').some(function (x) { return v.includes(x); }); });
      if (!e || !e.target || e.target.name !== 'noc') return;
      var s = document.querySelector('[name=spani][value=' + ({ postel: 'postel', stan: 'stan', domu: 'nespim' })[plan.elements.noc.value] + ']'); if (s) s.checked = true;
    };
    plan.addEventListener('change', pre); pre();
  }
  // Okénka s podrobnostmi
  $('[data-okno]').forEach(function (b) { b.addEventListener('click', function () { document.getElementById(b.dataset.okno).showModal(); }); });
  $('dialog').forEach(function (d) { d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-zavri]')) d.close(); }); });
})();
