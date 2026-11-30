/* Paper search of captaindrawdown.com/papers/ (2026-11-29).
   Reads static/data/papers/meta.json (labels, counts, the 50 most cited works) for the first paint and the
   file of a pathway when it is needed; searches, filters and sorts in the browser. The view is kept in the
   address (?q=&pathway=&from=&to=&kind=&study=&evidence=&sort=). Rows: scripts/lib/paper_table.py, compact(). */
(function () {
  "use strict";
  var root = document.getElementById("cd-ps"); if (!root) return;
  var BASE = root.getAttribute("data-base"), PAGE = (window.matchMedia && matchMedia("(max-width: 640px)").matches) ? 20 : 50;   // a phone shows 20 at a time
  var $ = function (id) { return document.getElementById(id); };
  var el = {q: $("ps-q"), pathway: $("ps-pathway"), from: $("ps-from"), to: $("ps-to"), kind: $("ps-kind"), study: $("ps-study"),
            evidence: $("ps-evidence"), sort: $("ps-sort"), reset: $("ps-reset"), count: $("ps-count"), csv: $("ps-csv"),
            copy: $("ps-copy"), list: $("ps-list"), more: $("ps-more")};
  var KEYS = ["q", "pathway", "from", "to", "kind", "study", "evidence", "sort"];
  var state = {q: "", pathway: "", from: "", to: "", kind: "", study: "", evidence: "", sort: "cited"};
  var meta = null, files = {}, all = null, hits = [], shown = PAGE, loading = 0;

  function esc(s) { return String(s === null || s === undefined ? "" : s).replace(/[&<>"]/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  /* The search key: accents off, every kind of hyphen a hyphen, every apostrophe an apostrophe, markup off.
     The same folding as the researcher lookup and as lib/paper_table.fold. */
  function fold(s) {
    return String(s || "").replace(/<[^>]+>/g, "").normalize("NFKD").replace(/[̀-ͯ]/g, "")
      .replace(/[‐-―−­-]/g, "-").replace(/[‘’ʼ`´']/g, "")
      .replace(/\s+/g, " ").toLowerCase().trim().replace(/\b(co|ch|so|no|nh|h|o|n) ([2-4])\b/g, "$1$2");
  }

  function decode(rows, d) {
    return rows.map(function (r) {
      var authors = r[5] ? r[5].split("|") : [], linked = {};
      if (r[12]) r[12].split(";").forEach(function (p) { var i = p.indexOf(":"); linked[+p.slice(0, i)] = p.slice(i + 1); });
      var w = {id: r[0], title: r[1], year: r[2], kind: d.kinds[r[3]] || "", venue: d.venues[r[4]] || "", authors: authors, n: r[6], cited: r[7],
               link: r[8].indexOf("d:") === 0 ? "https://doi.org/" + r[8].slice(2) : r[8], study: d.studies[r[9]] || "", evidence: d.evidence[r[10]] || "",
               mask: r[11], linked: linked, ordered: r[13] !== 0};
      w.key = fold(w.title + " | " + authors.join(" | ") + " | " + w.venue);
      w.sortTitle = fold(w.title);
      return w;
    });
  }

  function getJSON(name) {
    return fetch(BASE + name).then(function (r) { if (!r.ok) throw new Error(name + " " + r.status); return r.json(); });
  }
  function loadFile(s) {
    if (!files[s]) files[s] = getJSON(s + ".json").then(function (d) { return decode(d.rows, d); });
    return files[s];
  }
  function loadAll() {
    if (!all) all = Promise.all(meta.order.map(loadFile)).then(function (parts) {
      var seen = {}, out = [];
      parts.forEach(function (rows) { rows.forEach(function (w) { if (!seen[w.id]) { seen[w.id] = 1; out.push(w); } }); });
      return out;
    });
    return all;
  }

  function readAddress() {
    var p = new URLSearchParams(location.search);
    KEYS.forEach(function (k) { if (p.has(k)) state[k] = p.get(k); });
    if (["cited", "new", "old", "title"].indexOf(state.sort) < 0) state.sort = "cited";
    // earlier names of "CDR in general" in an address
    if (state.pathway === "cross-cutting-cdr" || state.pathway === "general-cdr") state.pathway = "cdr-in-general";
    if (meta.order.indexOf(state.pathway) < 0) state.pathway = "";
  }
  function writeAddress() {
    var p = new URLSearchParams();
    KEYS.forEach(function (k) { if (state[k] && !(k === "sort" && state[k] === "cited")) p.set(k, state[k]); });
    var q = p.toString();
    history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
  }
  function fillControls() {
    el.q.value = state.q; el.pathway.value = state.pathway; el.from.value = state.from; el.to.value = state.to;
    el.kind.value = state.kind; el.study.value = state.study; el.evidence.value = state.evidence; el.sort.value = state.sort;
  }
  function options(select, labels) {
    labels.forEach(function (l) { if (!l) return; var o = document.createElement("option"); o.value = slug(l); o.textContent = l; select.appendChild(o); });
  }
  function filtered() { return !!(state.q || state.from || state.to || state.kind || state.study || state.evidence); }

  function tabs() {
    // the chosen pathway shows as a filter line (partials/pathway-filter.html); nav.cd-pwtabs is the markup before 2026-11-29
    document.querySelectorAll("nav.cd-pwfilter[data-pathway], nav.cd-pwtabs[data-pathway]").forEach(function (n) {
      n.hidden = n.getAttribute("data-pathway") !== state.pathway;
    });
  }

  function match(rows) {
    var words = fold(state.q).split(" ").filter(Boolean);
    var from = parseInt(state.from, 10) || 0, to = parseInt(state.to, 10) || 9999;
    var out = rows.filter(function (w) {
      if (w.year < from || w.year > to) return false;
      if (state.kind && slug(w.kind) !== state.kind) return false;
      if (state.study && slug(w.study) !== state.study) return false;
      if (state.evidence && slug(w.evidence) !== state.evidence) return false;
      for (var i = 0; i < words.length; i++) if (w.key.indexOf(words[i]) < 0) return false;
      return true;
    });
    var by = {cited: function (a, b) { return b.cited - a.cited || b.year - a.year; },
              "new": function (a, b) { return b.year - a.year || b.cited - a.cited; },
              old: function (a, b) { return a.year - b.year || b.cited - a.cited; },
              title: function (a, b) { return a.sortTitle < b.sortTitle ? -1 : a.sortTitle > b.sortTitle ? 1 : 0; }};
    return out.sort(by[state.sort]);
  }

  function authorsHtml(w) {
    var name = function (i) { return w.linked[i] ? '<a href="/cdr-researcher-census/researchers/' + esc(w.linked[i]) + '/">' + esc(w.authors[i]) + "</a>" : esc(w.authors[i]); };
    if (!w.authors.length) return w.n > 1 ? fmt(w.n) + " authors" : "";
    var all = ' <button type="button" class="ps-all" data-id="' + esc(w.id) + '" aria-expanded="false">' + fmt(w.n) + " authors</button>";
    /* no author order in the record: the number, and the names by name behind the button; never a first or last author */
    if (!w.ordered) return w.n <= 3 && w.authors.length === w.n ? w.authors.map(function (_, i) { return name(i); }).join(", ") : all.trim();
    if (w.n <= 3 && w.authors.length === w.n) return w.authors.map(function (_, i) { return name(i); }).join(", ");
    var last = w.authors.length === w.n ? " … " + name(w.authors.length - 1) : "";
    return name(0) + last + ' <button type="button" class="ps-all" data-id="' + esc(w.id) + '" aria-expanded="false">' + fmt(w.n) + " authors</button>";
  }
  function allAuthorsHtml(w) {
    var names = w.authors.map(function (_, i) { return w.linked[i] ? '<a href="/cdr-researcher-census/researchers/' + esc(w.linked[i]) + '/">' + esc(w.authors[i]) + "</a>" : esc(w.authors[i]); });
    var rest = w.n - w.authors.length;
    return (w.ordered ? "" : "By name: ") + names.join(", ") + (rest > 0 ? " and " + fmt(rest) + " more" : "");
  }
  function pathwayTags(w) {
    return meta.pathways.map(function (p, i) {
      return (w.mask >> i) & 1 ? '<span class="pwtag" style="--c: var(--pathway-' + p.token + ')"><i></i>' + esc(p.label) + "</span>" : "";
    }).join("");
  }
  function rowHtml(w) {
    var facts = [String(w.year), esc(w.kind), esc(w.venue)].filter(Boolean).join(" · ");
    var study = [w.study, w.evidence].filter(Boolean).map(esc).join(" · ");
    return '<li><div class="t"><a href="' + esc(w.link) + '" rel="noopener">' + w.title + "</a></div>" +
      '<div class="c"><b>' + fmt(w.cited) + "</b>citations</div>" +
      '<div class="a">' + authorsHtml(w) + "</div>" +
      '<div class="m">' + facts + "</div>" +
      '<div class="m">' + pathwayTags(w) + study + "</div></li>";
  }

  function render() {
    var label = "";
    meta.pathways.forEach(function (p) { if (p.slug === state.pathway) label = p.label; });
    var total = hits.total !== undefined ? hits.total : hits.length;
    var what = fmt(total) + "</b> " + (total === 1 ? "work" : "works") + (label ? " on " + esc(label) : "") +
      (filtered() ? " match" + (total === 1 ? "es" : "") : " since " + meta.year_from);
    el.count.innerHTML = "<b>" + what;
    el.list.innerHTML = hits.slice(0, shown).map(rowHtml).join("");
    if (!total) el.list.innerHTML = '<li class="cd-ps-empty">No work matches. Try fewer words, another spelling or a wider span of years.</li>';
    el.more.hidden = shown >= total;
    if (!el.more.hidden) el.more.textContent = "Show " + Math.min(PAGE, total - shown) + " more of " + fmt(total - shown);
    el.csv.hidden = !total; el.copy.hidden = false;
    el.reset.hidden = !(filtered() || state.pathway || state.sort !== "cited");
    // the bird's-eye view of the entry page (chart and doors) gives way to the list once the visitor searches,
    // filters, sorts or arrives with a pathway chosen
    var land = document.getElementById("ps-landing");
    if (land) land.hidden = !el.reset.hidden;
    tabs();
  }

  // The key figures of the page follow a chosen pathway (2026-11-29): counted from the rows of its file.
  function figs(rows) {
    var a = document.getElementById("ps-figs"), b = document.getElementById("ps-figs-pw");
    if (!a || !b) return;
    if (!state.pathway || !rows) { a.hidden = false; b.hidden = true; return; }
    var label = "", since = 0, field = 0, venues = {};
    meta.pathways.forEach(function (p) { if (p.slug === state.pathway) label = p.label; });
    rows.forEach(function (w) { if (w.year >= 2021) since++; if (slug(w.evidence) === "measured-in-the-field-or-a-plant") field++; if (w.venue) venues[w.venue] = 1; });
    b.innerHTML = "<li><span><b>" + fmt(rows.length) + "</b> counted works on " + esc(label) + " since " + meta.year_from + "</span></li>" +
      "<li><span><b>" + fmt(since) + "</b> since 2021</span></li>" +
      '<li><a href="/papers/?pathway=' + esc(state.pathway) + '&amp;evidence=measured-in-the-field-or-a-plant"><b>' + fmt(field) + "</b> measured in the field or a plant</a></li>" +
      "<li><span><b>" + fmt(Object.keys(venues).length) + "</b> journals and sources</span></li>";
    a.hidden = true; b.hidden = false;
  }

  function apply(keep) {
    if (!keep) shown = PAGE;
    writeAddress();
    var ticket = ++loading;
    // First paint without a filter: the 50 most cited works stand in meta.json; the rest loads behind them.
    if (!state.pathway && !filtered() && state.sort === "cited" && !all) {
      hits = decode(meta.top, meta); hits.total = meta.total; hits.partial = true;
      render(); figs(null); el.more.hidden = true;
      loadAll().then(function () { if (ticket === loading) apply(true); });
      return;
    }
    if (!hits.length) el.count.textContent = "Loading the papers …";
    (state.pathway ? loadFile(state.pathway) : loadAll()).then(function (rows) {
      if (ticket !== loading) return;
      hits = match(rows); render(); figs(state.pathway ? rows : null);
    }, function () { el.count.textContent = "The paper files could not be loaded. Please reload the page."; });
  }

  function csv() {
    var q = function (c) { c = c === null || c === undefined ? "" : String(c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; };
    var plain = function (t) { var d = document.createElement("div"); d.innerHTML = t; return d.textContent; };
    var head = ["title", "year", "kind", "venue", "authors", "number_of_authors", "pathways", "citations", "link", "study", "evidence_on_removal", "openalex_id"];
    var lines = [head.join(",")].concat(hits.map(function (w) {
      var pw = meta.pathways.filter(function (p, i) { return (w.mask >> i) & 1; }).map(function (p) { return p.label; }).join("; ");
      return [plain(w.title), w.year, w.kind, w.venue, w.authors.join("; "), w.n, pw, w.cited, w.link, w.study, w.evidence, "https://openalex.org/" + w.id].map(q).join(",");
    }));
    var blob = new Blob(["﻿" + lines.join("\n") + "\n"], {type: "text/csv;charset=utf-8"});
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "captain-drawdown-papers" + (state.pathway ? "-" + state.pathway : "") + "-" + meta.as_of + ".csv";
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  var timer = null;
  function changed() { KEYS.forEach(function (k) { state[k] = el[k].value.trim(); }); apply(); }
  function wire() {
    el.q.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(changed, 160); });
    ["pathway", "kind", "study", "evidence", "sort", "from", "to"].forEach(function (k) { el[k].addEventListener("change", changed); });
    el.reset.addEventListener("click", function () { KEYS.forEach(function (k) { state[k] = k === "sort" ? "cited" : ""; }); fillControls(); apply(); el.q.focus(); });
    el.more.addEventListener("click", function () { shown += PAGE; render(); });
    el.csv.addEventListener("click", function () {
      if (hits.partial) loadAll().then(function (rows) { hits = match(rows); csv(); }); else csv();
    });
    el.copy.addEventListener("click", function () {
      var done = function (ok) { el.copy.textContent = ok ? "Link copied" : location.href; setTimeout(function () { el.copy.textContent = "Copy link to this view"; }, 2200); };
      try { navigator.clipboard.writeText(location.href).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
    });
    el.list.addEventListener("click", function (ev) {
      var b = ev.target.closest("button.ps-all"); if (!b) return;
      var w = null; hits.forEach(function (h) { if (h.id === b.getAttribute("data-id")) w = h; });
      if (w) b.parentNode.innerHTML = allAuthorsHtml(w);
    });
  }

  /* The chart of all works above the list (cd-chart.js, a cloud of dots) carries no titles. It asks here for the
     title of a dot, and a click on a dot searches for that work. The rows are the ones the search loads anyway. */
  var byId = null, indexing = false;
  window.CD_POINT_INFO = function (kind, id) {
    if (kind !== "papers" || !meta) return null;
    if (!byId) {
      if (!indexing) { indexing = true; loadAll().then(function (rows) { var m = {}; rows.forEach(function (w) { m[w.id] = w; }); byId = m; }); }
      return null;
    }
    var w = byId["W" + id];
    return w ? {title: String(w.title).replace(/<[^>]+>/g, ""), link: w.link} : null;
  };
  document.addEventListener("cdc:point", function (ev) {
    var d = ev.detail || {}, info = d.info === "papers" ? window.CD_POINT_INFO("papers", d.id) : null;
    if (!info) return;
    state.q = info.title; fillControls(); apply();
    var list = document.getElementById("results"); if (list && list.scrollIntoView) list.scrollIntoView({block: "start"});
  });

  el.count.textContent = "Loading the papers …";   // set here, so a page without JavaScript shows no loading line
  getJSON("meta.json").then(function (m) {
    meta = m;
    options(el.kind, m.kinds); options(el.study, m.studies); options(el.evidence, m.evidence);
    el.from.placeholder = m.year_from; el.from.min = m.year_from; el.to.max = m.year_to; el.from.max = m.year_to; el.to.min = m.year_from;
    readAddress(); fillControls(); wire();
    // On a phone the finer filters fold away unless one of them is set, so the list starts in the first screen.
    var adv = document.getElementById("ps-adv");
    if (adv && window.matchMedia && window.matchMedia("(max-width: 720px)").matches && !(state.from || state.to || state.kind || state.study || state.evidence)) adv.open = false;
    apply();
    if (!state.pathway) window.CD_POINT_INFO("papers", 0);      // the titles for the dots of the chart, from the rows this view loads anyway
  }, function () { el.count.textContent = "The paper files could not be loaded. Please reload the page."; });
})();
