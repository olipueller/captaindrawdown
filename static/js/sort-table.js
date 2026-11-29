/* Sort a table by a click on a column head: <table data-sortable>, <th data-sort="text|num">; a cell may carry
   its sort value in data-v. (layout pass 2026-11-29, first used by /directory/closed/) */
(function () {
  document.querySelectorAll('table[data-sortable]').forEach(function (t) {
    var body = t.tBodies[0];
    if (!body) return;
    t.querySelectorAll('thead th[data-sort]').forEach(function (th) {
      var i = th.cellIndex;
      th.tabIndex = 0; th.setAttribute('role', 'button'); th.style.cursor = 'pointer';
      function sort() {
        var dir = th.getAttribute('aria-sort') === 'ascending' ? -1 : 1, num = th.dataset.sort === 'num';
        t.querySelectorAll('thead th').forEach(function (o) { o.removeAttribute('aria-sort'); });
        th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
        var rows = Array.prototype.slice.call(body.rows);
        rows.sort(function (a, b) {
          var x = a.cells[i].dataset.v || a.cells[i].textContent.trim().toLowerCase();
          var y = b.cells[i].dataset.v || b.cells[i].textContent.trim().toLowerCase();
          if (num) { x = parseFloat(x); y = parseFloat(y); if (isNaN(x)) x = Infinity; if (isNaN(y)) y = Infinity; }
          return (x > y ? 1 : x < y ? -1 : 0) * dir;
        });
        rows.forEach(function (r) { body.appendChild(r); });
      }
      th.addEventListener('click', sort);
      th.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sort(); } });
    });
  });
})();
