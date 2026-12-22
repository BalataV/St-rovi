// Odesílání odpovědí do Supabase. Klíč je veřejný (publishable): dovoluje jen přidat odpověď, ne číst.
(function () {
  var URL_API = 'https://cjuwjuakdzhcdrgfgrhj.supabase.co/rest/v1/rsvp_simona_antonie';
  var KLIC = 'sb_publishable_x2J3JjTE9hVJzLCUq_S6Xw_qsxUDL1I';

  document.querySelectorAll('form[data-rsvp]').forEach(function (form) {
    var stav = form.querySelector('.rsvp-stav');
    var tlacitko = form.querySelector('button[type=submit]');
    var spani = form.querySelectorAll('[name=spani]');

    // Kde bude host spát, je povinné jen pro toho, kdo přijede.
    form.addEventListener('change', function () {
      var jede = form.elements.ucast.value === 'ano';
      spani.forEach(function (i) { i.required = jede; });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (tlacitko.disabled) return;
      var d = new FormData(form);
      var jede = d.get('ucast') === 'ano';
      var jmeno = d.get('jmeno').trim();
      var prijmeni = d.get('prijmeni').trim();
      if (!jmeno || !prijmeni) { stav.textContent = 'Vyplňte prosím jméno i příjmení.'; return; }

      tlacitko.disabled = true;
      stav.textContent = 'Odesíláme…';
      try {
        var r = await fetch(URL_API, {
          method: 'POST',
          headers: { apikey: KLIC, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify({
            jmeno: jmeno,
            prijmeni: prijmeni,
            ucast: jede,
            deti: jede ? Number(d.get('deti')) : 0,
            spani: jede ? d.get('spani') : null,
            jidlo: jede ? d.get('jidlo') : null,
            alergie: (jede && d.get('alergie').trim()) || null
          })
        });
        if (!r.ok) throw new Error(r.status);
        Array.from(form.children).forEach(function (el) { if (el !== stav) el.remove(); });
        stav.style.fontSize = '1.5em';
        stav.style.lineHeight = '1.35';
        stav.textContent = jede
          ? 'Děkujeme, ' + jmeno + '! Odpověď máme. Těšíme se na vás.'
          : 'Děkujeme za odpověď, ' + jmeno + '. Budete nám chybět.';
        stav.tabIndex = -1;
        stav.focus({ preventScroll: true });
        stav.scrollIntoView({ block: 'center' });
      } catch (err) {
        tlacitko.disabled = false;
        stav.textContent = 'Odeslání se nepovedlo. Zkontrolujte připojení a zkuste to prosím znovu, vyplněné údaje tu zůstaly.';
      }
    });
  });
})();
