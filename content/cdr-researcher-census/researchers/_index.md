---
title: "Top researchers"
description: "The most active and the most cited researchers on carbon removal since 2021, per pathway, worldwide and in Europe: choose a pathway."
url: "/cdr-researcher-census/researchers/"
hideMeta: true
---

<ul class="cd-figs" aria-label="Key figures">
<li><span><b>8</b> pathways</span></li>
<li><span><b>32</b> lists</span></li>
<li><a href="/cdr-researcher-census/lookup/"><b>1,153</b> researchers with a profile</a></li>
<li><a href="/cdr-researcher-census/"><b>29,032</b> researchers in the census</a></li>
</ul>

<p class="cd-birdh">Choose a pathway</p>

<nav class="cd-doors cd-doors--pw" aria-label="Top researchers per pathway"><a class="cd-door" href="/data/researchers/biochar/" style="--c: var(--pathway-biochar)"><span class="t">Biochar <span class="go" aria-hidden="true">→</span></span><span class="d">97 most active and 100 most cited worldwide, 48 and 49 in Europe, of 8,497 researchers with a work on the pathway since 2021.</span></a><a class="cd-door" href="/data/researchers/dac/" style="--c: var(--pathway-dac)"><span class="t">DAC <span class="go" aria-hidden="true">→</span></span><span class="d">99 most active and 100 most cited worldwide, 49 and 50 in Europe, of 6,367 researchers with a work on the pathway since 2021.</span></a><a class="cd-door" href="/data/researchers/mineralization/" style="--c: var(--pathway-mineralization)"><span class="t">Mineralization <span class="go" aria-hidden="true">→</span></span><span class="d">100 most active and 94 most cited worldwide, 48 and 50 in Europe, of 3,338 researchers with a work on the pathway since 2021.</span></a><a class="cd-door" href="/data/researchers/ocean-cdr/" style="--c: var(--pathway-ocean)"><span class="t">Ocean CDR <span class="go" aria-hidden="true">→</span></span><span class="d">100 most active and 100 most cited worldwide, 49 and 50 in Europe, of 2,468 researchers with a work on the pathway since 2021.</span></a><a class="cd-door" href="/data/researchers/beccs/" style="--c: var(--pathway-beccs)"><span class="t">BECCS <span class="go" aria-hidden="true">→</span></span><span class="d">100 most active and 99 most cited worldwide, 49 and 49 in Europe, of 2,443 researchers with a work on the pathway since 2021.</span></a><a class="cd-door" href="/data/researchers/cross-cutting-cdr/" style="--c: var(--pathway-cross-cutting)"><span class="t">CDR in general <span class="go" aria-hidden="true">→</span></span><span class="d">99 most active and 100 most cited worldwide, 49 and 50 in Europe, of 2,277 researchers with a work on the pathway since 2021.</span></a><a class="cd-door" href="/data/researchers/enhanced-weathering/" style="--c: var(--pathway-erw)"><span class="t">Enhanced Weathering <span class="go" aria-hidden="true">→</span></span><span class="d">100 most active and 99 most cited worldwide, 50 and 50 in Europe, of 2,015 researchers with a work on the pathway since 2021.</span></a><a class="cd-door" href="/data/researchers/biomass-burial/" style="--c: var(--pathway-biomass-burial)"><span class="t">Biomass Burial <span class="go" aria-hidden="true">→</span></span><span class="d">25 most active and 25 most cited worldwide, 10 and 10 in Europe, of 329 researchers with a work on the pathway since 2021.</span></a></nav>

<details class="cd-more">
<summary>How the lists are made and who has a profile</summary>

Per pathway there are two lists, worldwide (up to 100) and in Europe (up to 50): the most active researchers (counted works since 2021, each weighted by its age) and the most cited (citations to those works). Researchers with the same score share a rank, every list needs at least two counted works, and a list ends where the tie at its cut-off begins ([what counts as a work](/cdr-researcher-census/method/#work), [who counts as a researcher](/cdr-researcher-census/method/#researcher)).

Profile pages exist for the researchers on these lists ({{< profile-scope >}}). Everyone else in the census is counted in the aggregates by country, pathway and sector only. The [lookup](/cdr-researcher-census/lookup/) finds a listed researcher by name; the files of all lists are on the [data page](/data/researchers/). Corrections and removal: [info@carbon-drawdown.de](mailto:info@carbon-drawdown.de?subject=Census%20removal%20request), details in the [privacy notice](/privacy/).

</details>

<script>
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a || !window.goatcounter || !window.goatcounter.count) { return; }
  var h = a.getAttribute('href') || '';
  if (/^\/(data\/v1\/|api\/v1\/|mcp\/)/.test(h)) {
    window.goatcounter.count({ path: 'download:' + h, title: (a.textContent || '').trim().slice(0, 60), event: true });
  }
});
</script>
