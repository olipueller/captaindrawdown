---
title: "Data: Researchers"
description: "29,032 researchers who published on carbon dioxide removal since 2010: aggregates by country, pathway and sector plus top-100 lists per pathway. CC BY 4.0."
url: "/data/researchers/"
hideMeta: true
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "CDR Researcher Census",
  "description": "Researchers publishing on carbon dioxide removal since 2010, aggregated by country, pathway and sector, with top-100 lists per pathway.",
  "url": "https://captaindrawdown.com/data/researchers/",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "isAccessibleForFree": true,
  "creator": [
    {
      "@type": "Organization",
      "name": "Captain Drawdown (Carbon Drawdown Initiative)",
      "url": "https://captaindrawdown.com"
    },
    {
      "@type": "Person",
      "name": "Dirk Paessler",
      "@id": "https://orcid.org/0009-0002-6046-0984",
      "affiliation": {
        "@type": "Organization",
        "name": "Carbon Drawdown Initiative"
      }
    }
  ],
  "version": "2026-12.4",
  "dateModified": "2026-12-07",
  "keywords": [
    "carbon dioxide removal",
    "researchers",
    "bibliometrics",
    "OpenAlex",
    "ORCID",
    "census"
  ],
  "distribution": [
    {
      "@type": "DataDownload",
      "encodingFormat": "text/csv",
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12.4/researchers_by_country.csv"
    },
    {
      "@type": "DataDownload",
      "encodingFormat": "text/csv",
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12.4/researchers_by_pathway.csv"
    },
    {
      "@type": "DataDownload",
      "encodingFormat": "application/json",
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12.4/researchers_by_country.json"
    },
    {
      "@type": "DataDownload",
      "encodingFormat": "application/zip",
      "contentUrl": "https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.4/captaindrawdown-data-2026-12.4.zip"
    }
  ],
  "sameAs": [
    "https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.4"
  ]
}
</script>

<div class="cd-split">
<div class="cd-main">

**29,032 researchers listed** in release 2026-12.4 (data as of 2026-12-07; how I count [a researcher](/cdr-researcher-census/method/#researcher) and [a paper](/cdr-researcher-census/method/#work)): every author with at least one paper since 2010 that has carbon removal as its subject, on one of 8 pathways, from 10,381 papers, 5,864 institutions and 132 countries. 7,118 listed researchers are based in Europe. 24,384 of the 29,032 have a paper since 2021; the top lists rank those.

Profiles, ranks and counts of a person are published only for the researchers in the top lists per pathway; everyone else is counted in the aggregates. The [paper search](/papers/) names the authors of each counted work as its bibliographic record does, and nothing else about them. The [census page](/cdr-researcher-census/) shows the researchers of each pathway, the [lookup](/cdr-researcher-census/lookup/) finds a listed researcher by name.

</div>
<aside class="cd-aside"><div class="cd-panel"><p class="cd-panel-h">Release</p><p>2026-12.4 · data as of 2026-12-07</p><span class="num">29,032</span><span class="lbl">researchers listed</span><p class="cd-panel-h">Download</p><ul><li><a href="https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.4">GitHub folder</a> · <a href="https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.4/captaindrawdown-data-2026-12.4.zip">zip</a></li><li>researchers_by_country: <a href="/data/v1/2026-12.4/researchers_by_country.csv">CSV</a> · <a href="/data/v1/2026-12.4/researchers_by_country.json">JSON</a></li><li>researchers_by_pathway: <a href="/data/v1/2026-12.4/researchers_by_pathway.csv">CSV</a> · <a href="/data/v1/2026-12.4/researchers_by_pathway.json">JSON</a></li><li>researchers_by_country_pathway: <a href="/data/v1/2026-12.4/researchers_by_country_pathway.csv">CSV</a> · <a href="/data/v1/2026-12.4/researchers_by_country_pathway.json">JSON</a></li><li>researchers_by_sector: <a href="/data/v1/2026-12.4/researchers_by_sector.csv">CSV</a> · <a href="/data/v1/2026-12.4/researchers_by_sector.json">JSON</a></li><li>cdr_papers_by_year: <a href="/data/v1/2026-12.4/cdr_papers_by_year.csv">CSV</a> · <a href="/data/v1/2026-12.4/cdr_papers_by_year.json">JSON</a></li><li><a href="#download">All files</a></li></ul><p class="cd-panel-h">Licence</p><p><a href="https://creativecommons.org/licenses/by/4.0/"><span class="lic">CC BY 4.0</span></a></p><p class="cd-panel-h">Cite as</p><p class="cite">Captain Drawdown and Dirk Paessler (2026). CDR Researcher Census, version 2026-12.4. Carbon Drawdown Initiative. https://captaindrawdown.com/data/researchers/ (CC licence, see page). https://doi.org/10.5281/zenodo.23957366 (all versions)</p><p>DOI, all versions <a href="https://doi.org/10.5281/zenodo.23957366">10.5281/zenodo.23957366</a><br><small>Zenodo holds version 2026-12.3 (<a href="https://doi.org/10.5281/zenodo.24794737">10.5281/zenodo.24794737</a>); Zenodo archives one version a month, the next with the update of 15 January 2027</small></p><p><small><a href="#cite">BibTeX</a></small></p><p class="cd-panel-h">Use the data</p><ul><li><a href="https://github.com/dirkpaessler/cdr-databases">GitHub repository</a></li><li><a href="/api/v1/researchers/by-pathway.json">JSON API</a></li><li><a href="/api/#mcp">MCP server</a></li><li><a href="https://huggingface.co/datasets/carbondrawdowninitiative/cdr-researcher-census">Hugging Face</a></li><li><a href="/data/v1/2026-12.4/manifest.json">Manifest, checksums</a></li></ul><p class="cd-panel-h">Corrections</p><p><a href="mailto:info@carbon-drawdown.de">info@carbon-drawdown.de</a>, in the next release; <a href="/data/changelog/">changelog</a></p></div></aside>
</div>

## Top researchers per pathway

Two lists per pathway, each worldwide (up to 100) and for Europe (up to 50): **most active**, where every CDR paper since 2021 counts with a weight that halves every three years (`activity_score`; ties by paper count, then citations), and **most cited**, by citations to those papers. Every row carries its rank in the other ordering (`rank_by_citations` or `rank_by_activity`) and per-year paper counts, so you can re-rank for any year. Each pathway has its own page with all four tables. Institution comes from the researcher's own papers 2024–2026 where at least three carry one (`institution_source` = works, or works_raw when taken from the affiliation text), else from the ORCID record (orcid), else from the OpenAlex author profile (openalex, the least reliable source).

| Pathway | Researchers with papers since 2010 | Most active | Most cited | Europe on the most-active list | Lists |
|---|---|---|---|---|---|
| [DAC](/data/researchers/dac/) | 7,059 | Christopher W. Jones | Christopher W. Jones | 23 of 99 | [page](/data/researchers/dac/) · [active CSV](/data/v1/2026-12.4/top100_dac.csv) · [Europe CSV](/data/v1/2026-12.4/top50_europe_dac.csv) · [cited CSV](/data/v1/2026-12.4/top100_cited_dac.csv) |
| [BECCS](/data/researchers/beccs/) | 3,258 | William Joe Sagues | Marco Mazzotti | 71 of 100 | [page](/data/researchers/beccs/) · [active CSV](/data/v1/2026-12.4/top100_beccs.csv) · [Europe CSV](/data/v1/2026-12.4/top50_europe_beccs.csv) · [cited CSV](/data/v1/2026-12.4/top100_cited_beccs.csv) |
| [Enhanced Weathering](/data/researchers/enhanced-weathering/) | 2,158 | Noah J. Planavsky | David J. Beerling | 54 of 100 | [page](/data/researchers/enhanced-weathering/) · [active CSV](/data/v1/2026-12.4/top100_enhanced-weathering.csv) · [Europe CSV](/data/v1/2026-12.4/top50_europe_enhanced-weathering.csv) · [cited CSV](/data/v1/2026-12.4/top100_cited_enhanced-weathering.csv) |
| [Ocean CDR](/data/researchers/ocean-cdr/) | 2,683 | Lennart T. Bach | Lennart T. Bach | 48 of 100 | [page](/data/researchers/ocean-cdr/) · [active CSV](/data/v1/2026-12.4/top100_ocean-cdr.csv) · [Europe CSV](/data/v1/2026-12.4/top50_europe_ocean-cdr.csv) · [cited CSV](/data/v1/2026-12.4/top100_cited_ocean-cdr.csv) |
| [Biochar](/data/researchers/biochar/) | 10,861 | Nikolas Hagemann | Johannes Lehmann | 34 of 97 | [page](/data/researchers/biochar/) · [active CSV](/data/v1/2026-12.4/top100_biochar.csv) · [Europe CSV](/data/v1/2026-12.4/top50_europe_biochar.csv) · [cited CSV](/data/v1/2026-12.4/top100_cited_biochar.csv) |
| [Mineralization](/data/researchers/mineralization/) | 3,941 | Herbert T. Schaef | Éric H. Oelkers | 20 of 100 | [page](/data/researchers/mineralization/) · [active CSV](/data/v1/2026-12.4/top100_mineralization.csv) · [Europe CSV](/data/v1/2026-12.4/top50_europe_mineralization.csv) · [cited CSV](/data/v1/2026-12.4/top100_cited_mineralization.csv) |
| [Biomass Burial](/data/researchers/biomass-burial/) | 360 | Ning Zeng | Daniel L. Sanchez | 10 of 25 | [page](/data/researchers/biomass-burial/) · [active CSV](/data/v1/2026-12.4/top100_biomass-burial.csv) · [Europe CSV](/data/v1/2026-12.4/top50_europe_biomass-burial.csv) · [cited CSV](/data/v1/2026-12.4/top100_cited_biomass-burial.csv) |
| [CDR in general](/data/researchers/cross-cutting-cdr/) | 2,660 | Benjamin K. Sovacool | Benjamin K. Sovacool | 65 of 99 | [page](/data/researchers/cross-cutting-cdr/) · [active CSV](/data/v1/2026-12.4/top100_cross-cutting-cdr.csv) · [Europe CSV](/data/v1/2026-12.4/top50_europe_cross-cutting-cdr.csv) · [cited CSV](/data/v1/2026-12.4/top100_cited_cross-cutting-cdr.csv) |

## Download

All files of release 2026-12.4 on GitHub: [folder `v1/2026-12.4/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.4) · [one zip](https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.4/captaindrawdown-data-2026-12.4.zip) · [manifest](/data/v1/2026-12.4/manifest.json). The links below are the same files served by this site.

| File | Rows | Size | Format |
|---|---|---|---|
| researchers_by_country | 133 | 3 KB | [CSV](/data/v1/2026-12.4/researchers_by_country.csv) · [JSON](/data/v1/2026-12.4/researchers_by_country.json) |
| researchers_by_pathway | 8 | < 1 KB | [CSV](/data/v1/2026-12.4/researchers_by_pathway.csv) · [JSON](/data/v1/2026-12.4/researchers_by_pathway.json) |
| researchers_by_country_pathway | 575 | 9 KB | [CSV](/data/v1/2026-12.4/researchers_by_country_pathway.csv) · [JSON](/data/v1/2026-12.4/researchers_by_country_pathway.json) |
| researchers_by_sector | 8 | < 1 KB | [CSV](/data/v1/2026-12.4/researchers_by_sector.csv) · [JSON](/data/v1/2026-12.4/researchers_by_sector.json) |
| top100_dac | 99 | 25 KB | [CSV](/data/v1/2026-12.4/top100_dac.csv) · [JSON](/data/v1/2026-12.4/top100_dac.json) |
| top50_europe_dac | 49 | 12 KB | [CSV](/data/v1/2026-12.4/top50_europe_dac.csv) · [JSON](/data/v1/2026-12.4/top50_europe_dac.json) |
| top100_cited_dac | 100 | 25 KB | [CSV](/data/v1/2026-12.4/top100_cited_dac.csv) · [JSON](/data/v1/2026-12.4/top100_cited_dac.json) |
| top50_europe_cited_dac | 50 | 12 KB | [CSV](/data/v1/2026-12.4/top50_europe_cited_dac.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cited_dac.json) |
| top100_beccs | 100 | 25 KB | [CSV](/data/v1/2026-12.4/top100_beccs.csv) · [JSON](/data/v1/2026-12.4/top100_beccs.json) |
| top50_europe_beccs | 49 | 12 KB | [CSV](/data/v1/2026-12.4/top50_europe_beccs.csv) · [JSON](/data/v1/2026-12.4/top50_europe_beccs.json) |
| top100_cited_beccs | 99 | 25 KB | [CSV](/data/v1/2026-12.4/top100_cited_beccs.csv) · [JSON](/data/v1/2026-12.4/top100_cited_beccs.json) |
| top50_europe_cited_beccs | 49 | 13 KB | [CSV](/data/v1/2026-12.4/top50_europe_cited_beccs.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cited_beccs.json) |
| top100_enhanced-weathering | 100 | 25 KB | [CSV](/data/v1/2026-12.4/top100_enhanced-weathering.csv) · [JSON](/data/v1/2026-12.4/top100_enhanced-weathering.json) |
| top50_europe_enhanced-weathering | 50 | 12 KB | [CSV](/data/v1/2026-12.4/top50_europe_enhanced-weathering.csv) · [JSON](/data/v1/2026-12.4/top50_europe_enhanced-weathering.json) |
| top100_cited_enhanced-weathering | 99 | 25 KB | [CSV](/data/v1/2026-12.4/top100_cited_enhanced-weathering.csv) · [JSON](/data/v1/2026-12.4/top100_cited_enhanced-weathering.json) |
| top50_europe_cited_enhanced-weathering | 50 | 12 KB | [CSV](/data/v1/2026-12.4/top50_europe_cited_enhanced-weathering.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cited_enhanced-weathering.json) |
| top100_ocean-cdr | 100 | 26 KB | [CSV](/data/v1/2026-12.4/top100_ocean-cdr.csv) · [JSON](/data/v1/2026-12.4/top100_ocean-cdr.json) |
| top50_europe_ocean-cdr | 49 | 13 KB | [CSV](/data/v1/2026-12.4/top50_europe_ocean-cdr.csv) · [JSON](/data/v1/2026-12.4/top50_europe_ocean-cdr.json) |
| top100_cited_ocean-cdr | 100 | 26 KB | [CSV](/data/v1/2026-12.4/top100_cited_ocean-cdr.csv) · [JSON](/data/v1/2026-12.4/top100_cited_ocean-cdr.json) |
| top50_europe_cited_ocean-cdr | 50 | 13 KB | [CSV](/data/v1/2026-12.4/top50_europe_cited_ocean-cdr.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cited_ocean-cdr.json) |
| top100_biochar | 97 | 24 KB | [CSV](/data/v1/2026-12.4/top100_biochar.csv) · [JSON](/data/v1/2026-12.4/top100_biochar.json) |
| top50_europe_biochar | 48 | 12 KB | [CSV](/data/v1/2026-12.4/top50_europe_biochar.csv) · [JSON](/data/v1/2026-12.4/top50_europe_biochar.json) |
| top100_cited_biochar | 100 | 25 KB | [CSV](/data/v1/2026-12.4/top100_cited_biochar.csv) · [JSON](/data/v1/2026-12.4/top100_cited_biochar.json) |
| top50_europe_cited_biochar | 49 | 12 KB | [CSV](/data/v1/2026-12.4/top50_europe_cited_biochar.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cited_biochar.json) |
| top100_mineralization | 100 | 25 KB | [CSV](/data/v1/2026-12.4/top100_mineralization.csv) · [JSON](/data/v1/2026-12.4/top100_mineralization.json) |
| top50_europe_mineralization | 48 | 11 KB | [CSV](/data/v1/2026-12.4/top50_europe_mineralization.csv) · [JSON](/data/v1/2026-12.4/top50_europe_mineralization.json) |
| top100_cited_mineralization | 94 | 23 KB | [CSV](/data/v1/2026-12.4/top100_cited_mineralization.csv) · [JSON](/data/v1/2026-12.4/top100_cited_mineralization.json) |
| top50_europe_cited_mineralization | 50 | 12 KB | [CSV](/data/v1/2026-12.4/top50_europe_cited_mineralization.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cited_mineralization.json) |
| top100_biomass-burial | 25 | 6 KB | [CSV](/data/v1/2026-12.4/top100_biomass-burial.csv) · [JSON](/data/v1/2026-12.4/top100_biomass-burial.json) |
| top50_europe_biomass-burial | 10 | 2 KB | [CSV](/data/v1/2026-12.4/top50_europe_biomass-burial.csv) · [JSON](/data/v1/2026-12.4/top50_europe_biomass-burial.json) |
| top100_cited_biomass-burial | 25 | 6 KB | [CSV](/data/v1/2026-12.4/top100_cited_biomass-burial.csv) · [JSON](/data/v1/2026-12.4/top100_cited_biomass-burial.json) |
| top50_europe_cited_biomass-burial | 10 | 2 KB | [CSV](/data/v1/2026-12.4/top50_europe_cited_biomass-burial.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cited_biomass-burial.json) |
| top100_cross-cutting-cdr | 99 | 25 KB | [CSV](/data/v1/2026-12.4/top100_cross-cutting-cdr.csv) · [JSON](/data/v1/2026-12.4/top100_cross-cutting-cdr.json) |
| top50_europe_cross-cutting-cdr | 49 | 13 KB | [CSV](/data/v1/2026-12.4/top50_europe_cross-cutting-cdr.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cross-cutting-cdr.json) |
| top100_cited_cross-cutting-cdr | 100 | 26 KB | [CSV](/data/v1/2026-12.4/top100_cited_cross-cutting-cdr.csv) · [JSON](/data/v1/2026-12.4/top100_cited_cross-cutting-cdr.json) |
| top50_europe_cited_cross-cutting-cdr | 50 | 13 KB | [CSV](/data/v1/2026-12.4/top50_europe_cited_cross-cutting-cdr.csv) · [JSON](/data/v1/2026-12.4/top50_europe_cited_cross-cutting-cdr.json) |

## Fields

| Field | What it holds |
|---|---|
| <span id="field-researchers_by_country"></span>`researchers_by_country` | country_code, region, listed researchers, share. |
| <span id="field-researchers_by_pathway"></span><span id="field-researchers_by_sector"></span><span id="field-researchers_by_country_pathway"></span>`researchers_by_pathway`, `researchers_by_sector`, `researchers_by_country_pathway` | listed researchers per primary pathway, sector and country-pathway pair. |
| <span id="field-top100_*"></span><span id="field-top50_europe_*"></span>`top100_*`, `top50_europe_*` (most active) | rank, rank_scope (world or europe: the list the two ranks of the row belong to), rank_by_citations, activity_score, name, orcid, institution, institution_source, country_code, region, cdr_papers_2021_2026, papers per year, cdr_citations, h_index_all_fields, profile_url, openalex_id. |
| <span id="field-top100_cited_*"></span><span id="field-top50_europe_cited_*"></span>`top100_cited_*`, `top50_europe_cited_*` (most cited) | the same columns with rank by citations and rank_by_activity. |
- The papers behind the lists and the papers per year are the [papers table](/data/papers/).

## Method

Search phrases per pathway nominate papers in OpenAlex; a language model reads the title and the abstract of each one, and a paper counts when carbon removal is its subject ([method](/cdr-researcher-census/method/)); authors are deduplicated and enriched from ORCID (institution and country) where an ORCID iD exists. Primary pathway is the pathway with the most papers. Published aggregates never go below country-pathway level; person-level data is published only for the top lists. Fields that are model estimates (career stage, CDR commitment, trajectory) stay internal. Details: [about the census](/cdr-researcher-census/).

## Personal data

Names, ORCID iDs, institutions and publication counts of researchers in the top lists are processed on the basis of legitimate interest (Art. 6(1)(f) GDPR) from public scholarly records (OpenAlex, ORCID). If you are listed and want your entry corrected or removed, write to [info@carbon-drawdown.de](mailto:info@carbon-drawdown.de?subject=Census%20removal%20request) and it is done within five working days. Full notice: [privacy](/privacy/).

## Versions

This page describes release **2026-12.4** (data as of 2026-12-07). Every release is a folder in the public GitHub repository [dirkpaessler/cdr-databases](https://github.com/dirkpaessler/cdr-databases) ([`v1/2026-12.4/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.4), the newest also under `v1/latest/`) and a [GitHub release](https://github.com/dirkpaessler/cdr-databases/releases/tag/release-2026-12.4) with everything as one zip; this site serves the same files under `/data/v1/2026-12.4/` and [`/data/v1/latest/`](/data/v1/latest/manifest.json). The [manifest](/data/v1/2026-12.4/manifest.json) lists every file with row counts and SHA-256 checksums. Releases appear monthly, around the 15th; corrections between releases are listed in the [changelog](/data/changelog/), and issues can be opened on GitHub.

## Licence and citation

Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). DOI of all versions: [10.5281/zenodo.23957366](https://doi.org/10.5281/zenodo.23957366) (Zenodo; the archive holds version 2026-12.3; Zenodo archives one version a month, the next with the update of 15 January 2027). Cite as:

> Captain Drawdown and Dirk Paessler (2026). CDR Researcher Census, version 2026-12.4. Carbon Drawdown Initiative. https://captaindrawdown.com/data/researchers/ (CC licence, see page). https://doi.org/10.5281/zenodo.23957366 (all versions)

## Corrections and removal

Found an error, or want an entry about you or your company corrected or removed? Write to [info@carbon-drawdown.de](mailto:info@carbon-drawdown.de?subject=Captain%20Drawdown%20data%20correction) with the row and the correction. I answer within five working days and list the change in the next release. How we handle personal data is explained in the [privacy notice](/privacy/).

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
