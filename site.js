// Lingua: ?lang=xx, poi la scelta salvata, poi la lingua del browser, altrimenti inglese.
(function () {
  var T = window.WR_TEXT, langs = Object.keys(T);
  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && T[q]) return q;
    try { var s = localStorage.getItem('wr_lang'); if (s && T[s]) return s; } catch (e) {}
    var list = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).slice(0, 2).toLowerCase();
      if (T[c]) return c;
    }
    return 'en';
  }
  function apply(l) {
    var t = T[l] || T.en;
    document.documentElement.lang = l === 'zh' ? 'zh-Hans' : l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      el.textContent = t[k] || T.en[k] || el.textContent;
    });
    document.title = t.meta_title;
    var m = document.querySelector('meta[name="description"]'); if (m) m.content = t.meta_desc;
    document.getElementById('lang').value = l;
  }
  var sel = document.getElementById('lang');
  sel.addEventListener('change', function () {
    try { localStorage.setItem('wr_lang', sel.value); } catch (e) {}
    apply(sel.value);
  });
  apply(pick());

  // Comparsa morbida delle sezioni
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 }) : null;
  document.querySelectorAll('.reveal').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  // Barra in alto più scura dopo lo scorrimento
  var top = document.querySelector('.top');
  addEventListener('scroll', function () { top.classList.toggle('solid', scrollY > 40); }, { passive: true });
})();
