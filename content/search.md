---
title: "Search"
description: "Companies, researcher profiles, pathways, data pages and articles of Captain Drawdown's CDR Databases."
url: "/search/"
hidemeta: true
ShowShareButtons: false
---

<div class="cd-sr" id="cd-sr">
<form class="cd-sr-form" role="search" onsubmit="return false"><input type="search" id="cd-sr-q" placeholder="Company, researcher, pathway, country…" aria-label="Search the site" autocomplete="off"></form>
<p class="cd-sr-status" id="cd-sr-status" aria-live="polite">Type a name or a word. For a scientific paper use the <a href="/papers/">paper search</a>.</p>
<div id="cd-sr-out"></div>
<noscript><p class="cd-note-line">The search needs JavaScript. Without it: the <a href="/sitemap/">site map</a>, the <a href="/directory/">company directory</a> and the <a href="/cdr-researcher-census/lookup/">researcher lookup</a>.</p></noscript>
</div>
<script type="module">
// Results grouped by kind (layout pass 2026-11-29): the best hits are read from the Pagefind index and sorted
// into companies, researchers, pages of data and articles by their address; each hit is a title and one line.
// A company is /directory/<its name>/; the directory itself, its pathway lists, the closed companies and the history
// page are pages of data, so that no hit under "Companies" carries the title of a list.
const LISTS = new Set(["beccs", "biochar", "biomass-burial", "cdr-in-general", "closed", "dac", "enhanced-weathering", "history", "mineralization", "ocean-cdr", "enabling-tech"]);
const isCompany = u => { const m = u.match(/^\/directory\/([^/]+)\/$/); return !!m && !LISTS.has(m[1]); };
const GROUPS = [
  ["Companies", isCompany],
  ["Researchers", u => u.startsWith("/cdr-researcher-census/researchers/")],
  ["Pathways, data and method", u => !u.startsWith("/posts/")],
  ["CDR Week and notes", u => true],
];
const BEST = 60, FIRST = 6;
const input = document.getElementById("cd-sr-q"), status = document.getElementById("cd-sr-status"), out = document.getElementById("cd-sr-out");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
let pagefind = null, run = 0;
async function load() {
  if (pagefind) return pagefind;
  try { pagefind = await import("/pagefind/pagefind.js"); await pagefind.init(); }
  catch (e) { status.textContent = "The search index is built when the site is published; it is not available in a local preview."; pagefind = null; }
  return pagefind;
}
function item(d) {
  const title = (d.meta && d.meta.title) || d.url;
  return `<a class="cd-sr-item" href="${esc(d.url)}"><b>${esc(title)}</b><span>${d.excerpt || ""}</span></a>`;
}
async function search(q) {
  const mine = ++run;
  history.replaceState(null, "", q ? "?q=" + encodeURIComponent(q) : location.pathname);
  if (!q) { out.innerHTML = ""; status.innerHTML = 'Type a name or a word. For a scientific paper use the <a href="/papers/">paper search</a>.'; return; }
  const pf = await load(); if (!pf) return;
  const res = await pf.search(q); if (mine !== run) return;
  const total = res.results.length;
  const data = await Promise.all(res.results.slice(0, BEST).map(r => r.data())); if (mine !== run) return;
  const groups = GROUPS.map(g => [g[0], []]);
  for (const d of data) { const i = GROUPS.findIndex(g => g[1](d.url)); groups[i][1].push(d); }
  const papers = `<a href="/papers/?q=${encodeURIComponent(q)}">Search the papers for “${esc(q)}”</a>`;
  status.innerHTML = total ? `${total.toLocaleString("en-US")} pages for “${esc(q)}”${total > BEST ? `; the ${BEST} best, by kind` : ""}. ${papers}.`
                           : `Nothing found for “${esc(q)}”. ${papers}.`;
  out.innerHTML = groups.filter(g => g[1].length).map(([name, list]) =>
    `<section class="cd-sr-group"><h2>${name}<span>${list.length}</span></h2>` + list.slice(0, FIRST).map(item).join("")
    + (list.length > FIRST ? `<div class="cd-sr-rest" hidden>${list.slice(FIRST).map(item).join("")}</div>`
       + `<button type="button" class="cd-sr-more">Show ${list.length - FIRST} more</button>` : "") + "</section>").join("");
}
out.addEventListener("click", e => { const b = e.target.closest(".cd-sr-more"); if (!b) return; b.previousElementSibling.hidden = false; b.remove(); });
let timer; input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => search(input.value.trim()), 220); });
const q0 = new URLSearchParams(location.search).get("q");
if (q0) { input.value = q0; search(q0.trim()); } else { input.focus(); }
</script>
