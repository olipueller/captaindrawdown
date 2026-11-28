---
title: "CDR Shops — Data"
description: "14 shops where individuals can buy certified carbon removal, with prices and ratings. CC BY 4.0."
url: "/data/shops/"
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "CDR Shops",
  "description": "Shops where individuals can buy certified carbon dioxide removal, with prices, methods, certifiers and delivery times.",
  "url": "https://captaindrawdown.com/data/shops/",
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
  "version": "2026-12",
  "dateModified": "2026-11-28",
  "keywords": [
    "carbon dioxide removal",
    "shops",
    "prices",
    "biochar",
    "direct air capture"
  ],
  "distribution": [
    {
      "@type": "DataDownload",
      "encodingFormat": "text/csv",
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12/shops.csv"
    },
    {
      "@type": "DataDownload",
      "encodingFormat": "application/json",
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12/shops.json"
    },
    {
      "@type": "DataDownload",
      "encodingFormat": "application/zip",
      "contentUrl": "https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12/captaindrawdown-data-2026-12.zip"
    }
  ],
  "sameAs": [
    "https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12"
  ]
}
</script>

<div class="cd-split">
<div class="cd-main">

**14 shops** in release 2026-12 (data as of 2026-11-28; [how a shop counts](/cdr-researcher-census/method/#shop)): every shop I know of where a person can buy certified carbon removal with a live credit-card checkout, listed on [cdr-shops.com](https://www.cdr-shops.com/) with price, method, certifier, delivery time and ratings for MRV, certification and delivery.

<a class="cd-shot" href="https://www.cdr-shops.com/" title="Open cdr-shops.com"><img src="/images/cdr-shops-home.jpg" alt="Screenshot of the cdr-shops.com homepage: the list of shops that sell certified carbon removal to individuals" loading="lazy"></a>

Listing rules: a live checkout and third-party certified removal; self-certification and registries without issuance are not accepted. Prices are re-checked monthly.

</div>
<aside class="cd-aside"><div class="cd-panel"><h4>Release</h4><p>2026-12 · data as of 2026-11-28</p><span class="num">14</span><span class="lbl">shops with live prices</span><h4>Download</h4><ul><li><a href="https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12">GitHub folder</a> · <a href="https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12/captaindrawdown-data-2026-12.zip">zip</a></li><li>shops: <a href="/data/v1/2026-12/shops.csv">CSV</a> · <a href="/data/v1/2026-12/shops.json">JSON</a></li></ul><h4>Licence</h4><p><a href="https://creativecommons.org/licenses/by/4.0/"><span class="lic">CC BY 4.0</span></a></p><h4>Cite as</h4><p class="cite">Captain Drawdown and Dirk Paessler (2026). CDR Shops, version 2026-12. Carbon Drawdown Initiative. https://captaindrawdown.com/data/shops/ (CC licence, see page). https://doi.org/10.5281/zenodo.23957404 (all versions)</p><p>DOI, all versions <a href="https://doi.org/10.5281/zenodo.23957404">10.5281/zenodo.23957404</a><br><small>Zenodo holds version 2026-11.4 (<a href="https://doi.org/10.5281/zenodo.23957405">10.5281/zenodo.23957405</a>); release 2026-12 follows</small></p><p><small><a href="#cite">BibTeX</a></small></p><h4>Use the data</h4><ul><li><a href="https://github.com/dirkpaessler/cdr-databases">GitHub repository</a></li><li><a href="/api/v1/shops.json">JSON API</a></li><li><a href="/api/#mcp">MCP server</a></li><li><a href="https://huggingface.co/datasets/carbondrawdowninitiative/cdr-shops">Hugging Face</a></li><li><a href="/data/v1/2026-12/manifest.json">Manifest, checksums</a></li></ul><h4>Corrections</h4><p><a href="mailto:info@carbon-drawdown.de">info@carbon-drawdown.de</a>, in the next release; <a href="/data/changelog/">changelog</a></p></div></aside>
</div>

## Download

All files of release 2026-12 on GitHub: [folder `v1/2026-12/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12) · [one zip](https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12/captaindrawdown-data-2026-12.zip) · [manifest](/data/v1/2026-12/manifest.json). The links below are the same files served by this site.

| File | Rows | Size | Format |
|---|---|---|---|
| shops | 14 | 2 KB | [CSV](/data/v1/2026-12/shops.csv) · [JSON](/data/v1/2026-12/shops.json) |

## Fields

- **name, url, listing_url**: the shop and my listing.
- **method_group, method, purchase, price, price_unit, delivery_time, certifier**: what you buy, for how much, when it is delivered and who certifies it.
- **rating_mrv, rating_certification, rating_delivery**: my A to D ratings, explained on the listing page.

## Method

Shops are added only when a live checkout exists and the removal is third-party certified; self-certification and registries without issuance are not accepted. Prices are checked monthly by an automated run and corrected by hand.

## Versions

This page describes release **2026-12** (data as of 2026-11-28). Every release is a folder in the public GitHub repository [dirkpaessler/cdr-databases](https://github.com/dirkpaessler/cdr-databases) ([`v1/2026-12/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12), the newest also under `v1/latest/`) and a [GitHub release](https://github.com/dirkpaessler/cdr-databases/releases/tag/release-2026-12) with everything as one zip; this site serves the same files under `/data/v1/2026-12/` and [`/data/v1/latest/`](/data/v1/latest/manifest.json). The [manifest](/data/v1/2026-12/manifest.json) lists every file with row counts and SHA-256 checksums. Releases appear monthly, around the 15th; corrections between releases are listed in the [changelog](/data/changelog/), and issues can be opened on GitHub.

## Licence and citation

Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). DOI of all versions: [10.5281/zenodo.23957404](https://doi.org/10.5281/zenodo.23957404) (Zenodo; the archive holds version 2026-11.4, release 2026-12 follows). Cite as:

> Captain Drawdown and Dirk Paessler (2026). CDR Shops, version 2026-12. Carbon Drawdown Initiative. https://captaindrawdown.com/data/shops/ (CC licence, see page). https://doi.org/10.5281/zenodo.23957404 (all versions)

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
