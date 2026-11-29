---
title: "Data"
description: "Captain Drawdown's CDR Databases: one open dataset on carbon dioxide removal in four tables, companies, researchers, papers and shops. CSV and JSON, one release a month, citable."
url: "/data/"
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "Captain Drawdown's CDR Databases",
  "description": "Open data on carbon dioxide removal in four tables: companies, researchers, papers and shops. One monthly release, CSV and JSON.",
  "url": "https://captaindrawdown.com/data/",
  "license": [
    "https://creativecommons.org/licenses/by/4.0/",
    "https://creativecommons.org/licenses/by-nc-sa/4.0/"
  ],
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
  "version": "2026-12.1",
  "dateModified": "2026-11-28",
  "keywords": [
    "carbon dioxide removal",
    "CDR",
    "companies",
    "researchers",
    "papers",
    "shops",
    "open data"
  ],
  "distribution": [
    {
      "@type": "DataDownload",
      "encodingFormat": "application/json",
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12.1/manifest.json"
    },
    {
      "@type": "DataDownload",
      "encodingFormat": "application/zip",
      "contentUrl": "https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.1/captaindrawdown-data-2026-12.1.zip"
    }
  ],
  "sameAs": [
    "https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.1"
  ],
  "hasPart": [
    {
      "@type": "Dataset",
      "name": "Companies",
      "url": "https://captaindrawdown.com/data/companies/",
      "license": "https://creativecommons.org/licenses/by-nc-sa/4.0/"
    },
    {
      "@type": "Dataset",
      "name": "Researchers",
      "url": "https://captaindrawdown.com/data/researchers/",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    {
      "@type": "Dataset",
      "name": "Papers",
      "url": "https://captaindrawdown.com/data/papers/",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    {
      "@type": "Dataset",
      "name": "Shops",
      "url": "https://captaindrawdown.com/data/shops/",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    }
  ]
}
</script>

<p class="cd-keyline"><a href="/data/companies/"><b>921</b><span>companies</span></a><a href="/data/researchers/"><b>23,192</b><span>researchers</span></a><a href="/data/papers/"><b>7,379</b><span>papers since 2021</span></a><a href="/data/shops/"><b>14</b><span>shops</span></a></p>

One dataset in four tables. [What changed in release 2026-12.1](/data/changelog/).

| Table | What is in it | Licence | |
|---|---|---|---|
| [Companies](/data/companies/) | 667 suppliers and 254 enabling companies in 68 countries, each with pathway, method and status, 21 closed companies in a file of their own | CC BY-NC-SA 4.0 | [files and fields](/data/companies/) |
| [Researchers](/data/researchers/) | 23,192 researchers in 125 countries as aggregates; the most active and most cited per pathway by name | CC BY 4.0 | [files and fields](/data/researchers/) |
| [Papers](/data/papers/) | 7,379 counted works since 2021 per year; 2,637 of them are listed by title behind the top lists | CC BY 4.0 | [files and fields](/data/papers/) |
| [Shops](/data/shops/) | 14 shops where a person can buy certified removal, with price and certifier | CC BY 4.0 | [the list](/data/shops/) |

## Licence {#licence}

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for everything except the company table, which is [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): the list the directory started from carries that licence, and until that is cleared the table keeps it.

## Cite as {#cite}

> Captain Drawdown and Dirk Paessler (2026). Captain Drawdown's CDR Databases, version 2026-12.1. Carbon Drawdown Initiative. https://captaindrawdown.com/data/ (CC licence, see page).

A single table has its own citation and DOI on its page. Zenodo archives the tables as three records ([companies](https://doi.org/10.5281/zenodo.23957359), [researchers and papers](https://doi.org/10.5281/zenodo.23957367), [shops](https://doi.org/10.5281/zenodo.23957405)).

## Get the data

- **Files:** every release is a folder of CSV and JSON files with a [manifest](/data/v1/latest/manifest.json) (description, row count, checksum per file): [`/data/v1/2026-12.1/`](/data/v1/2026-12.1/manifest.json) for this release, `/data/v1/latest/` for the newest.
- **GitHub:** [dirkpaessler/cdr-databases](https://github.com/dirkpaessler/cdr-databases) holds every release as a folder ([`v1/2026-12.1/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.1)) and as [one zip](https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.1/captaindrawdown-data-2026-12.1.zip).
- **API:** read-only JSON under [`/api/v1/`](/api/); [`index.json`](/api/v1/index.json) lists the endpoints.
- **MCP server:** `pip install captain-drawdown-mcp` ([PyPI](https://pypi.org/project/captain-drawdown-mcp/)) gives Claude, ChatGPT and Cursor the data as tools; setup on the [API page](/api/#mcp-server-for-claude-chatgpt-and-cursor).
- **Assistants:** paste the address of the [manifest](/data/v1/latest/manifest.json) into Claude, ChatGPT or Gemini and ask; [llms.txt](/llms.txt) says the same in plain words.
- **Hugging Face:** [cdr-company-directory](https://huggingface.co/datasets/carbondrawdowninitiative/cdr-company-directory), [cdr-researcher-census](https://huggingface.co/datasets/carbondrawdowninitiative/cdr-researcher-census) and [cdr-shops](https://huggingface.co/datasets/carbondrawdowninitiative/cdr-shops).

Use `latest`, the API or the MCP server for current numbers; pin `/data/v1/2026-12.1/` for a result that must not change.

## How the tables are made

- **Companies:** names come from carbon registries, public lists, news and web searches; a company is published once its own website or a registry confirms it. [Method](/data/companies/#method) · [how the status is set](/data/companies/#status)
- **Researchers and papers:** OpenAlex nominates papers, a language model reads each one, and a paper counts when carbon removal is its subject; its authors are the researchers. [Method](/cdr-researcher-census/method/)
- **Shops:** a hand-checked list of shops with a live checkout and third-party certified removal. [Listing rules](/data/shops/#method)

## Corrections and removal

Write to [info@carbon-drawdown.de](mailto:info@carbon-drawdown.de?subject=Captain%20Drawdown%20data%20correction). Personal data: see the [privacy notice](/privacy/).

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
