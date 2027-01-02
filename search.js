(function () {
  var q = document.getElementById('q'), out = document.getElementById('results'), latest = document.getElementById('latest');
  var rows = null;
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().replace(/ё/g, 'е'); }
  function show() {
    var words = norm(q.value).split(/\s+/).filter(Boolean);
    if (!words.length) { out.hidden = true; latest.hidden = false; return; }
    var hits = rows.filter(function (r) { var h = r.h; return words.every(function (w) { return h.indexOf(w) >= 0; }); }).slice(0, 50);
    out.innerHTML = hits.length ? hits.map(function (r) {
      return '<li><a href="' + esc(r.u) + '"><b>' + esc(r.k) + '</b> ' + esc(r.t) + '</a><small>' + esc(r.s) + '</small></li>';
    }).join('') : '<li>Ничего не нашлось. Архив пополняется с ноября 2026 года.</li>';
    out.hidden = false; latest.hidden = true;
  }
  q.addEventListener('input', function () {
    if (rows) return show();
    fetch('search.json').then(function (r) { return r.json(); }).then(function (data) {
      rows = data.map(function (r) { r.h = norm(r.k + ' ' + r.t + ' ' + r.s); return r; });
      show();
    });
  });
  var m = location.hash.match(/^#q=(.+)/);
  if (m) { q.value = decodeURIComponent(m[1]); q.dispatchEvent(new Event('input')); }
})();
