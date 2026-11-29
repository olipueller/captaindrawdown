/* Top lists of a pathway (/data/researchers/<pathway>/): the page holds up to four lists (most active and
   most cited, world and Europe) as sections with their own anchors. This script shows one of them at a time,
   chosen by the two switches above the list, and filters its rows by a word. The shown list stands in the
   address as its anchor, so a link opens the list it names. Without this script all lists stand below each
   other (lib/data_pages.render_toplist_page). */
(function () {
  var secs = Array.prototype.slice.call(document.querySelectorAll('section.cd-rank'));
  var bar = document.getElementById('rankbar');
  if (!secs.length || !bar) return;
  var q = document.getElementById('rank-q'), count = document.getElementById('rank-count');
  var state = { rank: secs[0].dataset.rank, scope: secs[0].dataset.scope, all: false };
  // On a phone a list opens with its first 25 rows and a button for the rest (a top 100 was 9,000 px long).
  var narrow = !!(window.matchMedia && matchMedia('(max-width: 640px)').matches), FIRST = 25;
  function fold(s) { return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[‐-―]/g, '-').replace(/[‘’]/g, "'").toLowerCase(); }
  function current() {
    for (var i = 0; i < secs.length; i++) if (secs[i].dataset.rank === state.rank && secs[i].dataset.scope === state.scope) return secs[i];
    return secs[0];
  }
  function filter() {
    var cur = current(), t = fold((q && q.value || '').trim()), n = 0, rows = cur.querySelectorAll('tbody tr');
    for (var i = 0; i < rows.length; i++) {
      var ok = !t || fold(rows[i].textContent).indexOf(t) !== -1;
      if (ok) n++;
      rows[i].hidden = !ok || (narrow && !t && !state.all && n > FIRST);
    }
    var more = cur.querySelector('.cd-showmore');
    if (narrow && !more) {
      more = document.createElement('p'); more.className = 'cd-showmore';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'cd-btn';
      b.addEventListener('click', function () { state.all = true; filter(); });
      more.appendChild(b); cur.appendChild(more);
    }
    if (more) { more.hidden = !(narrow && !t && !state.all && rows.length > FIRST); more.firstChild.textContent = 'Show all ' + rows.length; }
    if (count) count.textContent = t ? n + ' of ' + rows.length : rows.length + (rows.length === 1 ? ' researcher' : ' researchers');
  }
  function show(write) {
    var cur = current();
    secs.forEach(function (s) { s.hidden = s !== cur; });
    bar.querySelectorAll('a[data-rank]').forEach(function (a) { a.setAttribute('aria-current', String(a.dataset.rank === cur.dataset.rank)); });
    bar.querySelectorAll('a[data-scope]').forEach(function (a) { a.setAttribute('aria-current', String(a.dataset.scope === cur.dataset.scope)); });
    filter();
    if (write) history.replaceState(null, '', location.pathname + location.search + '#' + cur.id);
  }
  function fromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    for (var i = 0; i < secs.length; i++) if (secs[i].id === id) { state.rank = secs[i].dataset.rank; state.scope = secs[i].dataset.scope; return true; }
    return false;
  }
  bar.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-rank], a[data-scope]');
    if (!a) return;
    e.preventDefault();
    if (a.dataset.rank) state.rank = a.dataset.rank;
    if (a.dataset.scope) state.scope = a.dataset.scope;
    show(true);
  });
  if (q) q.addEventListener('input', filter);
  window.addEventListener('hashchange', function () { if (fromHash()) show(false); });
  bar.hidden = false;
  fromHash();
  show(false);
})();
