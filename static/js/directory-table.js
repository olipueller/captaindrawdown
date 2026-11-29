/* Captain Drawdown's CDR Databases — directory table (relaunch 2026-11).
   The rows are server-rendered (lib/directory_index.py); this script only
   filters and sorts them in place, keeps the count current, and draws the
   country map from the rows. No fetch, no cap. */
(function () {
  'use strict';
  const table = document.getElementById('company-table');
  if (!table) return;
  const tbody = table.tBodies[0];
  const rows = Array.from(tbody.rows);
  const q = document.getElementById('dir-q');
  const selRole = document.getElementById('dir-role');
  const roleDefault = selRole ? (selRole.dataset.default || '') : '';
  const selPathway = document.getElementById('dir-pathway');
  const selMethod = document.getElementById('dir-method');
  const selCountry = document.getElementById('dir-country');
  const selStatus = document.getElementById('dir-status');
  const selSize = document.getElementById('dir-size');
  const count = document.getElementById('dir-count');
  const empty = document.getElementById('dir-empty');
  const STATUS_ORDER = { active: 0, moderate: 1, suspect: 2, dead: 3 };
  let sortKey = 'name', sortDir = 1;
  // The slim bars of the head (pathway, region, status) filter the table; the region has no select of its own.
  const facets = document.getElementById('dir-facets');
  let region = '';
  // Until a filter is touched the bars count every company of the list (the figures above say 921); afterwards they
  // follow the table, role included, and the line under them says which view they count.
  let touched = false;
  const facetNote = facets ? facets.querySelector('.cd-facet-note') : null;
  const facetView = facets ? document.createElement('p') : null;
  if (facetView) { facetView.className = 'cd-facet-note cd-facet-view'; facets.appendChild(facetView); }
  // On a phone the table shows 40 rows at a time (667 suppliers as cards were 56,000 px); a filter or a sort starts over.
  const narrow = !!(window.matchMedia && matchMedia('(max-width: 640px)').matches);
  const STEP = 40;
  let limit = STEP, keepLimit = false, moreBtn = null;
  // Table or map and charts: one of the two sections shows (the links are jump marks without JavaScript).
  const viewSw = document.getElementById('dir-view');
  function showView(v) {
    if (!viewSw) return;
    for (const sec of document.querySelectorAll('.cd-view')) sec.hidden = sec.dataset.view !== v;
    for (const a of viewSw.querySelectorAll('a[data-view]')) a.setAttribute('aria-current', String(a.dataset.view === v));
  }
  function syncFacets() {
    if (!facets) return;
    for (const seg of facets.querySelectorAll('.cd-seg')) {
      const f = seg.closest('.cd-facet').dataset.facet;
      const cur = f === 'region' ? region : f === 'status' ? (selStatus ? selStatus.value : '') : (selPathway ? selPathway.value : '');
      seg.setAttribute('aria-pressed', String(cur !== '' && cur === seg.dataset.value));
    }
  }

  function apply() {
    const term = (q && q.value || '').trim().toLowerCase();
    const pw = selPathway && selPathway.value || '';
    const me = selMethod && selMethod.value || '';
    const co = selCountry && selCountry.value || '';
    const st = selStatus && selStatus.value || '';
    const sz = selSize && selSize.value || '';
    const ro = selRole ? selRole.value : '';
    // the table opens with the suppliers; `other` counts what the role filter alone holds back
    let shown = 0, other = 0;
    if (!keepLimit) limit = STEP;
    keepLimit = false;
    for (const r of tbody.rows) {
      const d = r.dataset;
      const rest = (!term || d.text.indexOf(term) !== -1) && (!pw || d.pathway === pw) && (!me || d.method === me) && (!co || d.country === co)
        && (!st || d.status === st) && (!sz || d.size === sz) && (!region || d.region === region);
      const ok = rest && (!ro || d.role === ro);
      if (rest && !ok) other++;
      if (ok) shown++;
      r.hidden = !ok || (narrow && shown > limit);
    }
    if (count) {
      const noun = ro === 'supplier' ? (shown === 1 ? ' supplier' : ' suppliers') : ro === 'enabling' ? (shown === 1 ? ' enabling company' : ' enabling companies') : (shown === 1 ? ' company' : ' companies');
      count.textContent = shown.toLocaleString('en') + noun;
      if (other) {
        const a = document.createElement('a');
        a.href = '?role=all#dir-filters';
        a.textContent = 'show ' + other.toLocaleString('en') + (ro === 'supplier' ? ' enabling' : ' more') + ' too';
        a.addEventListener('click', e => { e.preventDefault(); selRole.value = ''; touched = true; apply(); });
        count.append(' · ', a);
      }
    }
    if (empty) empty.hidden = shown > 0;
    if (narrow) {
      if (!moreBtn) {
        const p = document.createElement('p');
        p.className = 'cd-showmore';
        moreBtn = document.createElement('button');
        moreBtn.type = 'button';
        moreBtn.className = 'cd-btn';
        moreBtn.addEventListener('click', () => { limit += STEP; keepLimit = true; apply(); });
        p.appendChild(moreBtn);
        (table.closest('.cd-tablewrap') || table).insertAdjacentElement('afterend', p);
      }
      moreBtn.parentNode.hidden = shown <= limit;
      moreBtn.textContent = 'Show ' + Math.min(STEP, shown - limit) + ' more of ' + (shown - limit).toLocaleString('en');
    }
    // The numbers on the bars follow the table: each bar counts what the other filters (role included) leave,
    // so the head and the rows never disagree (the table opens with the suppliers).
    if (facets) {
      const n = { pathway: {}, region: {}, status: {} };
      let counted = 0, noRegion = 0;
      for (const r of rows) {
        const d = r.dataset;
        if (!((!term || d.text.indexOf(term) !== -1) && (!me || d.method === me) && (!co || d.country === co) && (!sz || d.size === sz) && (!touched || !ro || d.role === ro))) continue;
        counted++; if (!d.region) noRegion++;
        const okPw = !pw || d.pathway === pw, okSt = !st || d.status === st, okRe = !region || d.region === region;
        if (okSt && okRe) n.pathway[d.pathway] = (n.pathway[d.pathway] || 0) + 1;
        if (okPw && okSt) n.region[d.region] = (n.region[d.region] || 0) + 1;
        if (okPw && okRe) n.status[d.status] = (n.status[d.status] || 0) + 1;
      }
      for (const seg of facets.querySelectorAll('.cd-seg')) {
        const c = n[seg.closest('.cd-facet').dataset.facet][seg.dataset.value] || 0, num = seg.querySelector('b');
        if (num) num.textContent = c.toLocaleString('en');
        // the length of a bar is its count on the fixed scale of the head (data-max), nothing else
        const fill = seg.querySelector('.bar i'), top = parseFloat(facets.dataset.max) || 0;
        if (fill) fill.style.width = (top ? Math.min(100, 100 * c / top) : 0) + '%'; else seg.style.flexGrow = String(c);
        seg.classList.toggle('cd-seg--none', c === 0);
      }
      if (facetNote) { facetNote.hidden = noRegion === 0; facetNote.textContent = noRegion + (noRegion === 1 ? ' company' : ' companies') + ' without a known head-office country ' + (noRegion === 1 ? 'is' : 'are') + ' in no region.'; }
      if (facetView) {
        const what = !touched || !ro ? (counted === 1 ? ' company' : ' companies') : ro === 'supplier' ? (counted === 1 ? ' supplier' : ' suppliers') : (counted === 1 ? ' enabling company' : ' enabling companies');
        facetView.textContent = 'The bars count ' + counted.toLocaleString('en') + what + (touched ? ' of the current view' : '') + '. Click a row' + (document.getElementById('chart-directory-companies-world') ? ' or a country of the map' : '') + ' to filter the table' + (!touched && ro === 'supplier' ? ', which opens with the suppliers.' : '.');
      }
    }
    const params = new URLSearchParams();
    if (selRole && ro !== roleDefault) params.set('role', ro || 'all');
    if (term) params.set('q', term);
    if (pw) params.set('pathway', pw);
    if (me) params.set('method', me);
    if (co) params.set('country', co);
    if (st) params.set('status', st === 'moderate' ? 'no-recent-evidence' : st);
    if (sz) params.set('size', sz);
    if (region) params.set('region', region);
    const qs = params.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    syncFacets();
  }

  function keyOf(r) {
    const d = r.dataset;
    if (sortKey === 'size') return parseInt(d.size, 10) || 9;
    if (sortKey === 'status') return STATUS_ORDER[d.status] ?? 9;
    if (sortKey === 'role') return d.role === 'supplier' ? 0 : 1;
    return (d[sortKey] || '').toLowerCase();
  }

  function sort() {
    const sorted = rows.slice().sort((a, b) => {
      const ka = keyOf(a), kb = keyOf(b);
      if (ka < kb) return -sortDir;
      if (ka > kb) return sortDir;
      return a.dataset.name < b.dataset.name ? -1 : 1;
    });
    for (const r of sorted) tbody.appendChild(r);
    if (narrow) { keepLimit = false; apply(); }
    for (const th of table.tHead.rows[0].cells) {
      if (!th.dataset.sort) continue;
      th.setAttribute('aria-sort', th.dataset.sort === sortKey ? (sortDir === 1 ? 'ascending' : 'descending') : 'none');
    }
  }

  for (const th of table.tHead.rows[0].cells) {
    if (!th.dataset.sort) continue;
    th.tabIndex = 0;
    th.addEventListener('click', () => {
      if (sortKey === th.dataset.sort) sortDir = -sortDir; else { sortKey = th.dataset.sort; sortDir = 1; }
      sort();
    });
    th.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); th.click(); } });
  }
  // Full directory: a chosen pathway greys out the methods of the others.
  function methodGroups() {
    if (!selMethod || !selPathway) return;
    const pw = selPathway.value;
    for (const g of selMethod.querySelectorAll('optgroup')) {
      const off = !!pw && g.label !== pw;
      g.disabled = off; g.hidden = off;
      if (off && g.contains(selMethod.selectedOptions[0])) selMethod.value = '';
    }
  }
  if (selPathway) selPathway.addEventListener('input', methodGroups);
  // A method belongs to one role: choosing an enabling method while the table shows suppliers switches the role along.
  function roleOfMethod() {
    if (!selRole || !selMethod) return;
    const opt = selMethod.selectedOptions[0];
    const r = opt && opt.dataset.role;
    if (r && selRole.value && selRole.value !== r) selRole.value = r;
  }
  if (selMethod) selMethod.addEventListener('input', roleOfMethod);
  for (const el of [q, selRole, selPathway, selMethod, selCountry, selStatus, selSize]) {
    if (el) el.addEventListener('input', apply);
  }
  // The method list above the table filters it in place.
  for (const a of document.querySelectorAll('.cd-methodlist-name')) {
    a.addEventListener('click', e => {
      if (!selMethod) return;
      e.preventDefault();
      selMethod.value = selMethod.value === a.dataset.method ? '' : a.dataset.method;
      roleOfMethod();
      apply();
      document.getElementById('dir-filters').scrollIntoView({ block: 'start' });
    });
  }

  // One state "pathway chosen" (structure of 2026-11-29): a pathway picked on the full directory, by its bar or by
  // the select, leads to the directory of that pathway (/directory/<slug>/) with its filter line and its key
  // figures; role, region and status travel along in the address.
  function goPathway(v) {
    const params = new URLSearchParams();
    const ro = selRole ? selRole.value : roleDefault;
    if (selRole && touched && ro !== roleDefault) params.set('role', ro || 'all');
    if (selStatus && selStatus.value) params.set('status', selStatus.value === 'moderate' ? 'no-recent-evidence' : selStatus.value);
    if (region) params.set('region', region);
    const qs = params.toString();
    location.href = '/directory/' + v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '/' + (qs ? '?' + qs : '');
  }
  if (selPathway) selPathway.addEventListener('change', () => { if (selPathway.value) goPathway(selPathway.value); });

  if (facets) facets.addEventListener('click', e => {
    const seg = e.target.closest('.cd-seg');
    if (!seg) return;
    // a pathway, region or status that holds no supplier (CDR in general) opens with every role
    if (!touched && selRole && selRole.value === roleDefault && roleDefault) {
      const f0 = seg.closest('.cd-facet').dataset.facet, v0 = seg.dataset.value;
      const any = rows.some(r => r.dataset[f0] === v0 && r.dataset.role === roleDefault);
      if (!any) selRole.value = '';
    }
    touched = true;
    const f = seg.closest('.cd-facet').dataset.facet, v = seg.dataset.value;
    if (f === 'region') { region = region === v ? '' : v; if (selCountry) selCountry.value = ''; }
    else if (f === 'status' && selStatus) selStatus.value = selStatus.value === v ? '' : v;
    else if (f === 'pathway') { goPathway(v); return; }
    apply();
    showView('table');
  });
  if (viewSw) {
    viewSw.addEventListener('click', e => {
      const a = e.target.closest('a[data-view]');
      if (!a) return;
      e.preventDefault();
      showView(a.dataset.view);
      history.replaceState(null, '', location.pathname + location.search + (a.dataset.view === 'charts' ? '#charts' : ''));
    });
    showView(location.hash === '#charts' ? 'charts' : 'table');
  }

  // Deep links: /directory/?country=Germany&status=active
  const init = new URLSearchParams(location.search);
  if (selRole && init.get('role')) selRole.value = init.get('role') === 'all' ? '' : init.get('role');
  if (q && init.get('q')) q.value = init.get('q');
  // an old link /directory/?pathway=Biochar opens the directory of that pathway
  if (selPathway && init.get('pathway') && Array.from(selPathway.options).some(o => o.value === init.get('pathway'))) {
    const rest = new URLSearchParams(location.search); rest.delete('pathway');
    location.replace('/directory/' + init.get('pathway').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '/' + (rest.toString() ? '?' + rest.toString() : ''));
    return;
  }
  methodGroups();
  if (selMethod && init.get('method')) { selMethod.value = init.get('method'); if (!init.get('role')) roleOfMethod(); }
  if (selCountry && init.get('country')) selCountry.value = init.get('country');
  // ?status=no-recent-evidence is the public name; the stored key "moderate" keeps working in old links
  if (selStatus && init.get('status')) selStatus.value = init.get('status') === 'no-recent-evidence' ? 'moderate' : init.get('status');
  if (selSize && init.get('size')) selSize.value = init.get('size');
  if (init.get('region')) region = init.get('region');
  touched = Array.from(init.keys()).length > 0;
  apply();
  for (const el of [q, selPathway, selMethod, selCountry, selStatus, selSize, selRole]) if (el) el.addEventListener('input', () => { if (!touched) { touched = true; apply(); } });

  // Country map: the chart component draws it (shortcode "chart", static/charts/directory-companies-world.json)
  // and announces a click on a country; the table is filtered by it.
  const mapFig = document.getElementById('chart-directory-companies-world');
  if (mapFig) mapFig.addEventListener('cdc:select', e => {
    const name = e.detail && e.detail.name;
    if (!selCountry || !Array.from(selCountry.options).some(o => o.value === name)) return;
    selCountry.value = name;
    region = '';
    touched = true;
    apply();
    showView('table');
    history.replaceState(null, '', location.pathname + location.search);
    document.getElementById('all-companies')?.scrollIntoView({ behavior: 'smooth' });
  });
})();
