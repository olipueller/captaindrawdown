---
title: "Data: Shops"
description: "The table of the 14 shops as CSV and JSON: pathway, price per tonne, certifier, delivery time and rating, with every field described."
url: "/data/shops/"
hideMeta: true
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
  "version": "2026-12.4",
  "dateModified": "2026-12-07",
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
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12.4/shops.csv"
    },
    {
      "@type": "DataDownload",
      "encodingFormat": "application/json",
      "contentUrl": "https://captaindrawdown.com/data/v1/2026-12.4/shops.json"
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

The shops themselves, to compare and to filter: [the list of the 14 shops](/shops/). This page holds the files and describes their fields.

## Download {#download}

All files of release 2026-12.4 on GitHub: [folder `v1/2026-12.4/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.4) · [one zip](https://github.com/dirkpaessler/cdr-databases/releases/download/release-2026-12.4/captaindrawdown-data-2026-12.4.zip) · [manifest](/data/v1/2026-12.4/manifest.json). The links below are the same files served by this site.

| File | Rows | Size | Format |
|---|---|---|---|
| shops | 14 | 4 KB | [CSV](/data/v1/2026-12.4/shops.csv) · [JSON](/data/v1/2026-12.4/shops.json) |

## Fields

| Field | What it holds |
|---|---|
| <span id="field-name"></span><span id="field-slug"></span><span id="field-profile_url"></span>`name`, `slug`, `profile_url` | the shop as the company directory names it, and its entry there. |
| <span id="field-url"></span><span id="field-listing_url"></span>`url`, `listing_url` | the checkout page of the shop, and the list on cdr-shops.com. |
| <span id="field-pathway"></span><span id="field-method_group"></span><span id="field-method"></span>`pathway`, `method_group`, `method` | what is sold: the pathway of the removal the shop sells, in the names the directory uses ("Several pathways" for a portfolio; a marketplace that sells one pathway stands under that pathway here, while its directory entry is under CDR in general), the group used on cdr-shops.com, and the method in the shop's words. |
| <span id="field-purchase"></span>`purchase` | one-time, subscription or both. |
| <span id="field-price_amount"></span><span id="field-price_max"></span><span id="field-price_currency"></span><span id="field-price_text"></span><span id="field-price_unit"></span>`price_amount`, `price_max`, `price_currency`, `price_text`, `price_unit` | the price per tonne of CO2 as a number, the upper end where the shop gives a range, the currency (ISO code) and the price as the shop shows it. Currencies are not converted. |
| <span id="field-delivery_time"></span>`delivery_time` | when the removal is delivered, in one wording ("under 1 year", "about 6 years", "2028 to 2030"); empty where the shop states none. |
| <span id="field-certifier"></span>`certifier` | who certifies the removal; empty where my survey names none. |
| <span id="field-rating_mrv"></span><span id="field-rating_certification"></span><span id="field-rating_delivery"></span>`rating_mrv`, `rating_certification`, `rating_delivery` | A to C. The table on the [shops page](/shops/) stands in the order of the rating, the best first: the three grades added up, on a tie the better MRV grade, then certification, then delivery, then the name. The files keep the order of the names. |
| <span id="field-note"></span>`note` | a condition of the purchase, for example a fee at checkout. |

## Listing rules {#method}

A shop is listed when it has a live checkout and sells removal that a third party certifies; self-certification and registries without issuance are not accepted. Prices are checked monthly by an automated run and corrected by hand. The rating is A to C for the measurement behind the removal (MRV), the certification and the delivery, in this order; [how the ratings work](https://www.cdr-shops.com/how-to-choose-cdr/).

## Licence and citation {#licence}

Licence: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). DOI of all versions: [10.5281/zenodo.23957404](https://doi.org/10.5281/zenodo.23957404) (Zenodo; the archive holds version 2026-12.3; Zenodo archives one version a month, the next with the update of 15 January 2027). Cite as:

> Captain Drawdown and Dirk Paessler (2026). CDR Shops, version 2026-12.4. Carbon Drawdown Initiative. https://captaindrawdown.com/data/shops/ (CC licence, see page). https://doi.org/10.5281/zenodo.23957404 (all versions)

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
