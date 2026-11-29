/* The paper list of a researcher profile: filter by pathway and year, order by year or citations, and
   show the first rows only until "Show all" (layout pass 2026-11-29: a profile ran to 18,000 px on a phone).
   Without this script the table shows every row. */
(function () {
  document.querySelectorAll('.cd-pp').forEach(function (box) {
    var tb = box.querySelector('tbody'), bar = box.querySelector('.cd-pp-bar');
    var btn = box.querySelector('.cd-pp-all'), out = box.querySelector('.cd-pp-n');
    if (!tb || !bar || !btn) return;
    var rows = Array.prototype.slice.call(tb.rows), first = +box.dataset.first || 10, all = false;
    function val(f) { var s = bar.querySelector('[data-f="' + f + '"]'); return s ? s.value : ''; }
    function draw() {
      var pw = val('pw'), year = val('year'), byCit = val('order') === 'cit', match = 0, shown = 0;
      rows.sort(function (a, b) {
        var y = b.dataset.y - a.dataset.y, c = b.dataset.c - a.dataset.c;
        return byCit ? (c || y) : (y || c);
      });
      rows.forEach(function (r) {
        tb.appendChild(r);
        var ok = (!pw || r.dataset.pw.split('; ').indexOf(pw) >= 0) && (!year || r.dataset.y === year);
        if (ok) match++;
        var vis = ok && (all || match <= first);
        r.hidden = !vis;
        if (vis) shown++;
      });
      out.textContent = shown < match ? shown + ' of ' + match + ' works' : match + (match === 1 ? ' work' : ' works');
      btn.hidden = match <= shown;
      btn.textContent = 'Show all ' + match + ' works';
    }
    if (rows.length > 3) bar.hidden = false;
    bar.addEventListener('change', draw);
    btn.addEventListener('click', function () { all = true; draw(); });
    draw();
  });
})();
