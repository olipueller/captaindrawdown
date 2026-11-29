---
title: "Data"
description: "Captain Drawdown's CDR Databases: one open dataset in four tables, as CSV and JSON, with one release a month. Free to use and to cite."
url: "/data/"
hideChildren: true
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
  "version": "2026-12.2",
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
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12.2/manifest.json"
    },
    {
      "@type": "DataDownload",
      "encodingFormat": "application/zip",
      "contentUrl": "https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.2/captaindrawdown-data-2026-12.2.zip"
    }
  ],
  "sameAs": [
    "https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.2"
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

<ul class="cd-figs" aria-label="Key figures">
<li><span><b>4</b> tables</span></li>
<li><a href="/data/changelog/"><b>2026-12.2</b> release, one a month</a></li>
<li><span><b>28 Nov 2026</b> data day</span></li>
<li><a href="#licence"><b>CC BY 4.0</b> licence; the company table CC BY-NC-SA 4.0</a></li>
</ul>

<table class="cd-datasets"><thead><tr><th>Table</th><th>Rows</th><th>What is in it</th><th>Joined by</th><th>Licence</th></tr></thead><tbody><tr><th scope="row"><a href="/data/companies/">Companies</a></th><td class="n"><b>903</b> <span>companies</span></td><td class="what">644 suppliers and 259 enabling companies in 68 countries, each with pathway, method and status, 34 closed companies in a file of their own</td><td class="join"><code class="cd-key">pathway</code> · <code>slug</code></td><td class="lic">CC BY-NC-SA 4.0</td></tr><tr><th scope="row"><a href="/data/researchers/">Researchers</a></th><td class="n"><b>22,866</b> <span>researchers</span></td><td class="what">aggregates by country, pathway and sector for 125 countries; the most active and most cited per pathway by name</td><td class="join"><code class="cd-key">pathway</code> · <code>openalex_id</code></td><td class="lic">CC BY 4.0</td></tr><tr><th scope="row"><a href="/data/papers/">Papers</a></th><td class="n"><b>9,634</b> <span>works since 2010</span></td><td class="what">every counted work with title, year, kind, authors, pathways and citations; 2,600 of them are listed by title behind the top lists</td><td class="join"><code class="cd-key">pathway</code> · <code>paper_id</code></td><td class="lic">CC BY 4.0</td></tr><tr><th scope="row"><a href="/data/shops/">Shops</a></th><td class="n"><b>14</b> <span>shops</span></td><td class="what">where a person can buy certified removal, with price and certifier</td><td class="join"><code class="cd-key">pathway</code> · <code>slug</code> of the company</td><td class="lic">CC BY 4.0</td></tr></tbody></table>

<p class="cd-tablenote">The pathway is the key the four tables share: a company, a top list of researchers, a paper and a shop each carry one of the eight pathways, so a question about a pathway can be asked of all four. Earlier releases stay online as they were published; corrections and removals apply from the release in which they are made.</p>

<nav class="cd-doors cd-doors--six" aria-label="Where to go from here"><a class="cd-door" href="/data/companies/"><span class="t">Company table <span class="n">903</span> <span class="go" aria-hidden="true">→</span></span><span class="d">Files and fields of the directory, the rule behind each status, and the closed companies as a file of their own.</span></a><a class="cd-door" href="/data/researchers/"><span class="t">Researcher tables <span class="n">22,866</span> <span class="go" aria-hidden="true">→</span></span><span class="d">Aggregates by country, pathway and sector, and the top lists per pathway as files.</span></a><a class="cd-door" href="/data/papers/"><span class="t">Paper table <span class="n">9,634</span> <span class="go" aria-hidden="true">→</span></span><span class="d">Every counted work as one file, and the works behind the top lists.</span></a><a class="cd-door" href="/data/shops/"><span class="t">Shop table <span class="n">14</span> <span class="go" aria-hidden="true">→</span></span><span class="d">Prices, certifiers, delivery times and ratings as a file.</span></a><a class="cd-door" href="/api/"><span class="t">API and MCP <span class="go" aria-hidden="true">→</span></span><span class="d">The same tables as read-only JSON, and as tools for Claude, ChatGPT and Cursor.</span></a><a class="cd-door" href="/data/changelog/"><span class="t">Changelog <span class="go" aria-hidden="true">→</span></span><span class="d">What changed with each release, and why a number moved.</span></a></nav>

## Use the data {#get}

<div class="cd-use"><div><b>Files</b><span>Every release is a folder of CSV and JSON files with a <a href="/data/v1/latest/manifest.json">manifest</a> (description, row count and checksum per file): <a href="/data/v1/2026-12.2/manifest.json"><code>/data/v1/2026-12.2/</code></a> for this release, <code>/data/v1/latest/</code> for the newest.</span></div><div><b>GitHub</b><span><a href="https://github.com/dirkpaessler/cdr-databases">dirkpaessler/cdr-databases</a> holds every release as a folder (<a href="https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.2"><code>v1/2026-12.2/</code></a>) and as <a href="https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.2/captaindrawdown-data-2026-12.2.zip">one zip</a>.</span></div><div><b>API</b><span>Read-only JSON under <a href="/api/"><code>/api/v1/</code></a>; <a href="/api/v1/index.json"><code>index.json</code></a> lists the endpoints.</span></div><div><b>MCP server</b><span><code>pip install captain-drawdown-mcp</code> (<a href="https://pypi.org/project/captain-drawdown-mcp/">PyPI</a>) gives Claude, ChatGPT and Cursor the data as tools; setup on the <a href="/api/#mcp">API page</a>.</span></div><div><b>Assistants</b><span>Paste the address of the <a href="/data/v1/latest/manifest.json">manifest</a> into Claude, ChatGPT or Gemini and ask; <a href="/llms.txt">llms.txt</a> says the same in plain words.</span></div><div><b>Hugging Face</b><span><a href="https://huggingface.co/datasets/carbondrawdowninitiative/cdr-company-directory">cdr-company-directory</a>, <a href="https://huggingface.co/datasets/carbondrawdowninitiative/cdr-researcher-census">cdr-researcher-census</a> and <a href="https://huggingface.co/datasets/carbondrawdowninitiative/cdr-shops">cdr-shops</a>.</span></div></div>

Three lines to start, with curl, Python or R:

```
curl -O https://captaindrawdown.com/data/v1/latest/companies.csv
python -c "import pandas as pd; print(pd.read_csv('https://captaindrawdown.com/data/v1/latest/companies.csv').head())"
Rscript -e "head(read.csv('https://captaindrawdown.com/data/v1/latest/companies.csv'))"
```

Use `latest`, the API or the MCP server for current numbers; pin `/data/v1/2026-12.2/` for a result that must not change.

## Licence {#licence}

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for everything except the company table, which is [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): the list the directory started from carries that licence, and until that is cleared the table keeps it.

## Cite as {#cite-dataset}

> Captain Drawdown and Dirk Paessler (2026). Captain Drawdown's CDR Databases, version 2026-12.2. Carbon Drawdown Initiative. https://captaindrawdown.com/data/ (CC licence, see page).

A single table has its own citation and DOI: open "Cite this data" at the end of this page or of the table's page. Zenodo archives the tables as three records ([companies](https://doi.org/10.5281/zenodo.23957359), [researchers and papers](https://doi.org/10.5281/zenodo.23957367), [shops](https://doi.org/10.5281/zenodo.23957405)).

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
