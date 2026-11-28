---
title: "CDR Researcher Census"
description: "25,050 researchers who published on carbon dioxide removal since 2021, mapped by pathway, country and sector; top 100 per pathway with profiles. Release 2026-12."
url: "/cdr-researcher-census/"
---

**Who is working on carbon dioxide removal?** The census lists every researcher with at least one paper or preprint since 2021 that has carbon removal as its subject, on one of 8 pathways. Every paper is read before it counts, title and abstract, or the title alone where no abstract exists (how I count [a paper](/cdr-researcher-census/method/#work) and [a researcher](/cdr-researcher-census/method/#researcher), full [method](/cdr-researcher-census/method/)). Built from [OpenAlex](https://openalex.org/) and [ORCID](https://orcid.org/) (both CC0). Release **2026-12** (data as of 2026-11-28): **25,050 researchers listed**, from 8,755 papers, 5,286 institutions and 126 countries; 5,843 are based in Europe. The database was last refreshed on 2026-11-28 (1,505 new papers, 5,616 new researchers in the database); it refreshes on the 11th of every month and the data release follows around the 15th.

<p style="font-size:.9rem;color:var(--secondary)">Names, ORCID iDs, institutions and publication counts come from OpenAlex and ORCID. Person-level data is published only for the researchers in the top lists (1,339 people); everyone else is counted in aggregates. If you are listed and want your entry corrected or removed, write to <a href="mailto:info@carbon-drawdown.de?subject=Census%20removal%20request">info@carbon-drawdown.de</a>; it is done within five working days. Details in the <a href="/privacy/">privacy notice</a>.</p>

## Where to look

- **[Top 100 per pathway](/data/researchers/)**: the most active and the most cited researchers since 2021 worldwide and the top 50 in Europe, with profile pages, every counted paper linked, and the lists as CSV and JSON.
- **[Research by pathway](/cdr-researcher-census/pathways/)**: works and researchers per year since 2010, kind of work, evidence and funders, with a page per pathway.
- **[Researcher lookup](/cdr-researcher-census/lookup/)**: search the top-list researchers by name.
- **[Collaboration atlas](/cdr-researcher-census/collaboration/)**: who publishes with whom, across pathways and countries.
- **[Data](/data/researchers/)** and **[API](/api/)**: aggregates by country, pathway and sector, papers per year, the top lists, versioned and citable.

## Pathways

Primary pathway = the pathway with the most CDR papers per researcher. A paper tagged with two pathways counts for both top lists.

| Pathway | Researchers | Share | Top lists |
|---|---:|---:|---|
| <span class="cd-pwchip"><span class="cd-pw cd-pw--biochar" aria-hidden="true"></span>Biochar</span> | 8,065 | 32.2 % | [Most active](/data/researchers/biochar/) · [Most cited](/data/researchers/biochar/#most-cited-worldwide-top-100) · [Europe](/data/researchers/biochar/#most-active-europe-top-50) |
| <span class="cd-pwchip"><span class="cd-pw cd-pw--dac" aria-hidden="true"></span>DAC</span> | 7,197 | 28.7 % | [Most active](/data/researchers/dac/) · [Most cited](/data/researchers/dac/#most-cited-worldwide-top-100) · [Europe](/data/researchers/dac/#most-active-europe-top-50) |
| <span class="cd-pwchip"><span class="cd-pw cd-pw--ocean-cdr" aria-hidden="true"></span>Ocean CDR</span> | 2,736 | 10.9 % | [Most active](/data/researchers/ocean-cdr/) · [Most cited](/data/researchers/ocean-cdr/#most-cited-worldwide-top-100) · [Europe](/data/researchers/ocean-cdr/#most-active-europe-top-50) |
| <span class="cd-pwchip"><span class="cd-pw cd-pw--beccs" aria-hidden="true"></span>BECCS</span> | 2,122 | 8.5 % | [Most active](/data/researchers/beccs/) · [Most cited](/data/researchers/beccs/#most-cited-worldwide-top-100) · [Europe](/data/researchers/beccs/#most-active-europe-top-50) |
| <span class="cd-pwchip"><span class="cd-pw cd-pw--cross-cutting-cdr" aria-hidden="true"></span>CDR in general</span> | 1,880 | 7.5 % | [Most active](/data/researchers/cross-cutting-cdr/) · [Most cited](/data/researchers/cross-cutting-cdr/#most-cited-worldwide-top-100) · [Europe](/data/researchers/cross-cutting-cdr/#most-active-europe-top-50) |
| <span class="cd-pwchip"><span class="cd-pw cd-pw--enhanced-weathering" aria-hidden="true"></span>Enhanced Weathering</span> | 1,849 | 7.4 % | [Most active](/data/researchers/enhanced-weathering/) · [Most cited](/data/researchers/enhanced-weathering/#most-cited-worldwide-top-100) · [Europe](/data/researchers/enhanced-weathering/#most-active-europe-top-50) |
| <span class="cd-pwchip"><span class="cd-pw cd-pw--mineralization" aria-hidden="true"></span>Mineralization</span> | 1,007 | 4.0 % | [Most active](/data/researchers/mineralization/) · [Most cited](/data/researchers/mineralization/#most-cited-worldwide-top-100) · [Europe](/data/researchers/mineralization/#most-active-europe-top-50) |
| <span class="cd-pwchip"><span class="cd-pw cd-pw--biomass-burial" aria-hidden="true"></span>Biomass Burial</span> | 194 | 0.8 % | [Most active](/data/researchers/biomass-burial/) · [Most cited](/data/researchers/biomass-burial/#most-cited-worldwide-top-100) · [Europe](/data/researchers/biomass-burial/#most-active-europe-top-50) |

The counts above are cumulative and place each researcher under one pathway: everyone who has published since 2021, including the many who wrote one paper and moved on. The chart shows who is at work now: the researchers with a counted work on each pathway in the last complete year. A researcher who works on two pathways counts in both bars. The same numbers stand on the [pathway pages](/cdr-researcher-census/pathways/) and at the end of the [flow charts since 2010](/directory/history/).

{{< chart "census-active-by-pathway" >}}

## Countries

Listed researchers per country, by the country of the researcher's institution.

{{< chart "census-researchers-world" >}}

| Country | Researchers | Share |
|---|---:|---:|
| China | 6,169 | 24.6 % |
| United States | 3,977 | 15.9 % |
| India | 1,152 | 4.6 % |
| United Kingdom | 1,062 | 4.2 % |
| Germany | 1,012 | 4.0 % |
| South Korea | 639 | 2.5 % |
| Australia | 604 | 2.4 % |
| Japan | 598 | 2.4 % |
| Canada | 530 | 2.1 % |
| Italy | 465 | 1.9 % |
| Spain | 441 | 1.8 % |
| Brazil | 425 | 1.7 % |
| France | 315 | 1.3 % |
| Netherlands | 272 | 1.1 % |
| Switzerland | 257 | 1.0 % |

All 126 countries: [researchers_by_country](/data/v1/2026-12/researchers_by_country.csv).

## Sectors

| Sector | Researchers |
|---|---:|
| Academic | 16,465 |
| Unknown | 2,837 |
| Research Institute | 2,229 |
| Government | 2,024 |
| Corporate | 637 |
| NGO | 550 |
| Healthcare | 161 |
| Other | 147 |

## Papers per year

Papers and preprints with carbon removal as their subject, by publication year. 2026 runs to 28 Nov; it and 2025 still gain papers, because indexing lags behind publication. Per pathway and back to 2010: [research by pathway](/cdr-researcher-census/pathways/).

| Year | Papers |
|---|---:|
| 2021 | 623 |
| 2022 | 845 |
| 2023 | 1,103 |
| 2024 | 1,592 |
| 2025 | 2,107 |
| 2026, to 28 Nov | 2,480 |

## Method

1. **Discovery and reading.** Search phrases per pathway against OpenAlex nominate candidate papers. A language model reads the title and the abstract of every candidate; a paper counts when carbon removal is its subject, and it gets one to three pathways. The full rules, the two readings and the benchmark are on the [method page](/cdr-researcher-census/method/). Datasets, supplements, peer-review comments, errata and meeting abstracts do not count.
2. **Researchers.** Every author of a counted paper since 2021 becomes a census member; organisations that appear as authors are left out. Author records are deduplicated (same ORCID; same name with shared co-authors or institution, with common-name and ORCID-conflict guards).
3. **Institution.** The institution that appears most often on the researcher's own papers 2024–2026 (from the OpenAlex authorships, or from the affiliation text when OpenAlex has no match), else the ORCID employment, else the OpenAlex author profile. The top lists say which source applies (`institution_source`).
4. **Ranking.** Top lists count CDR papers and preprints 2021–2026 per pathway; the citation rank orders the same people by citations to those papers. Both ranks are in every list.
5. **Refresh.** The database refreshes on the 11th of every month; the release around the 15th publishes the files on [GitHub](https://github.com/dirkpaessler/cdr-databases) and under `/data/v1/<version>/`.

## Known limitations

- The listed count is a lower bound: a researcher whose carbon removal papers OpenAlex does not index, or whose papers the search phrases do not nominate, is missing. The census does not estimate how many those are.
- Author disambiguation relies on OpenAlex; name collisions occur, above all for common names.
- A preprint, its journal version and a repository copy count once when OpenAlex has merged them, when they carry the same DOI, or when they have the same title and share an author. A deposit under a new title is the same work when authors and text are the same.
- Institutions for a small share of top-list researchers still come from the OpenAlex author profile (marked † on the list pages), which mixes in mis-attributed papers.
- 2026 runs to 28 Nov, and it and 2025 are incomplete because of indexing lag ([how much is missing](/cdr-researcher-census/method/#how-the-projection-works)).
- Soil carbon through management and nature-based removal (afforestation, peatland, blue carbon) are classified but not published; the pathways are BECCS, Biochar, Biomass Burial, CDR in general, DAC, Enhanced Weathering, Mineralization, Ocean CDR.

For scale: [Lück et al. (2025)](https://doi.org/10.1038/s41467-025-56166-9) map about 53,000 CDR papers across 13 methods, including nature-based ones, with a topic model and without author profiling; this census covers 8,755 papers on 8 technological pathways with per-paper classification, author profiles and monthly updates.

## Reading

1. [I Counted Every CDR Researcher on Earth](/posts/cdr-researcher-census/)
2. [The CDR Brain Map](/posts/cdr-census-geography/)
3. [The Top Minds in CDR](/posts/cdr-census-top-researchers/)
4. [The Dabbler Problem](/posts/cdr-census-dabbler-problem/)
5. [CDR Science as Early Signal](/posts/cdr-census-early-signal/)

## Versions

The version history of the census (v1 in March 2026 to v3.4 in July 2026, the monthly refreshes and every data release since 2026-11.4) is kept in one place: the [data changelog](/data/changelog/).

---

*Built by [Captain Drawdown](/about/), part of the [Carbon Drawdown Initiative](https://www.carbon-drawdown.de/). Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cite as: Captain Drawdown and Dirk Paessler (2026). CDR Researcher Census, version 2026-12. Carbon Drawdown Initiative. https://captaindrawdown.com/data/researchers/ (CC licence, see page). https://doi.org/10.5281/zenodo.23957366 (all versions)*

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
