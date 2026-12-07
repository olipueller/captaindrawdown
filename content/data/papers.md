---
title: "Data: Papers"
description: "Scientific works on carbon dioxide removal since 2021, counted per year, and the works behind the top researcher lists by title."
url: "/data/papers/"
hideMeta: true
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "CDR Papers",
  "description": "Scientific works on carbon dioxide removal since 2021, read and counted by pathway: works per year and the works behind the top researcher lists.",
  "url": "https://captaindrawdown.com/data/papers/",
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
    "papers",
    "bibliometrics",
    "OpenAlex"
  ],
  "distribution": [
    {
      "@type": "DataDownload",
      "encodingFormat": "text/csv",
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12.4/cdr_papers_by_year.csv"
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

<p class="cd-keyline"><a href="#download"><b>7,703</b><span>counted works since 2021</span></a><a href="#by-pathway"><b>2,826</b><span>listed by title</span></a><a href="/pathways/compare/"><b>8</b><span>pathways</span></a></p>

A work counts when carbon removal is its subject, each work once ([how a work counts](/cdr-researcher-census/method/#work)). 2,826 works are listed by title: every work that counts for a researcher on one of the top lists, one row per person and work.

Works per year since 2010 with their kind and evidence stand on the [pathway pages](/pathways/compare/). Every counted work since 2010 can be searched by title, author and journal in the [paper search](/papers/). The same rows are the table `papers` of the release ([CSV](/data/v1/2026-12.4/papers.csv), [JSON](/data/v1/2026-12.4/papers.json)) and the API under `/api/v1/papers/` ([endpoints](/api/)): all works, the works of one pathway, the most cited, the landmarks and ten works to begin with.

## Works behind the top lists {#by-pathway}

| Pathway | Works of the listed researchers | See also |
|---|---|---|
| DAC | [CSV](/data/v1/2026-12.4/top100_dac_papers.csv) · [JSON](/data/v1/2026-12.4/top100_dac_papers.json) | [top researchers](/data/researchers/dac/) · [pathway page](/pathways/dac/#research) |
| BECCS | [CSV](/data/v1/2026-12.4/top100_beccs_papers.csv) · [JSON](/data/v1/2026-12.4/top100_beccs_papers.json) | [top researchers](/data/researchers/beccs/) · [pathway page](/pathways/beccs/#research) |
| Enhanced Weathering | [CSV](/data/v1/2026-12.4/top100_enhanced-weathering_papers.csv) · [JSON](/data/v1/2026-12.4/top100_enhanced-weathering_papers.json) | [top researchers](/data/researchers/enhanced-weathering/) · [pathway page](/pathways/enhanced-weathering/#research) |
| Ocean CDR | [CSV](/data/v1/2026-12.4/top100_ocean-cdr_papers.csv) · [JSON](/data/v1/2026-12.4/top100_ocean-cdr_papers.json) | [top researchers](/data/researchers/ocean-cdr/) · [pathway page](/pathways/ocean-cdr/#research) |
| Biochar | [CSV](/data/v1/2026-12.4/top100_biochar_papers.csv) · [JSON](/data/v1/2026-12.4/top100_biochar_papers.json) | [top researchers](/data/researchers/biochar/) · [pathway page](/pathways/biochar/#research) |
| Mineralization | [CSV](/data/v1/2026-12.4/top100_mineralization_papers.csv) · [JSON](/data/v1/2026-12.4/top100_mineralization_papers.json) | [top researchers](/data/researchers/mineralization/) · [pathway page](/pathways/mineralization/#research) |
| Biomass Burial | [CSV](/data/v1/2026-12.4/top100_biomass-burial_papers.csv) · [JSON](/data/v1/2026-12.4/top100_biomass-burial_papers.json) | [top researchers](/data/researchers/biomass-burial/) · [pathway page](/pathways/biomass-burial/#research) |
| CDR in general | [CSV](/data/v1/2026-12.4/top100_cross-cutting-cdr_papers.csv) · [JSON](/data/v1/2026-12.4/top100_cross-cutting-cdr_papers.json) | [top researchers](/data/researchers/cross-cutting-cdr/) · [pathway page](/pathways/cdr-in-general/#research) |

## Download {#download}

All files of release 2026-12.4 on GitHub: [folder `v1/2026-12.4/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.4) · [one zip](https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.4/captaindrawdown-data-2026-12.4.zip) · [manifest](/data/v1/2026-12.4/manifest.json). The links below are the same files served by this site.

| File | Rows | Size | Format |
|---|---|---|---|
| cdr_papers_by_year | 6 | < 1 KB | [CSV](/data/v1/2026-12.4/cdr_papers_by_year.csv) · [JSON](/data/v1/2026-12.4/cdr_papers_by_year.json) |
| papers | 10,381 | 3,643 KB | [CSV](/data/v1/2026-12.4/papers.csv) · [JSON](/data/v1/2026-12.4/papers.json) |
| top100_dac_papers | 1,554 | 370 KB | [CSV](/data/v1/2026-12.4/top100_dac_papers.csv) · [JSON](/data/v1/2026-12.4/top100_dac_papers.json) |
| top100_beccs_papers | 756 | 190 KB | [CSV](/data/v1/2026-12.4/top100_beccs_papers.csv) · [JSON](/data/v1/2026-12.4/top100_beccs_papers.json) |
| top100_enhanced-weathering_papers | 1,215 | 320 KB | [CSV](/data/v1/2026-12.4/top100_enhanced-weathering_papers.csv) · [JSON](/data/v1/2026-12.4/top100_enhanced-weathering_papers.json) |
| top100_ocean-cdr_papers | 1,083 | 271 KB | [CSV](/data/v1/2026-12.4/top100_ocean-cdr_papers.csv) · [JSON](/data/v1/2026-12.4/top100_ocean-cdr_papers.json) |
| top100_biochar_papers | 1,109 | 284 KB | [CSV](/data/v1/2026-12.4/top100_biochar_papers.csv) · [JSON](/data/v1/2026-12.4/top100_biochar_papers.json) |
| top100_mineralization_papers | 988 | 257 KB | [CSV](/data/v1/2026-12.4/top100_mineralization_papers.csv) · [JSON](/data/v1/2026-12.4/top100_mineralization_papers.json) |
| top100_biomass-burial_papers | 68 | 17 KB | [CSV](/data/v1/2026-12.4/top100_biomass-burial_papers.csv) · [JSON](/data/v1/2026-12.4/top100_biomass-burial_papers.json) |
| top100_cross-cutting-cdr_papers | 990 | 238 KB | [CSV](/data/v1/2026-12.4/top100_cross-cutting-cdr_papers.csv) · [JSON](/data/v1/2026-12.4/top100_cross-cutting-cdr_papers.json) |

## Fields

| Field | What it holds |
|---|---|
| <span id="field-cdr_papers_by_year"></span>`cdr_papers_by_year` | year, papers: counted works per publication year from 2021; the sum is the number above. |
| <span id="field-top100_*_papers"></span>`top100_*_papers` | one row per person and counted work: rank, rank_europe, rank_cited, rank_cited_europe (the person's rank in the four lists of the pathway, empty where the person is not on a list), name, openalex_id, paper_id, year, title (without markup), cited_by_count, paper_pathways, url (the DOI where there is one), counted_with (set when the work counts together with other chapters of one book). |

Titles, years and citation counts are bibliographic facts from [OpenAlex](https://openalex.org/) (CC0). Abstracts are read for the classification and are not part of the data.

## Licence and citation {#licence}

Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); the papers table is part of the researcher census. DOI of all versions: [10.5281/zenodo.23957366](https://doi.org/10.5281/zenodo.23957366) (Zenodo; the archive holds version 2026-12.3; Zenodo archives one version a month, the next with the update of 15 January 2027). Cite as:

> Captain Drawdown and Dirk Paessler (2026). CDR Researcher Census, version 2026-12.4. Carbon Drawdown Initiative. https://captaindrawdown.com/data/researchers/ (CC licence, see page). https://doi.org/10.5281/zenodo.23957366 (all versions)

All four tables, the release and the changelog: [Data](/data/).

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
