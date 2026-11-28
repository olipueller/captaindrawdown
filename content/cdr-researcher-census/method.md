---
title: "Census method: which works count"
description: "How the CDR Researcher Census decides which scientific works are about carbon dioxide removal, which pathway they belong to, and what is read out of each abstract."
url: "/cdr-researcher-census/method/"
---

The [CDR Researcher Census](/cdr-researcher-census/) and the [pathway pages](/cdr-researcher-census/pathways/) rest on one decision per work: is carbon dioxide removal its subject, and which pathway. This page says how I make it, and how every number on the site is counted.

## How each number is counted

The numbers on the [homepage](/), the pathway pages and the data pages link to their paragraph here.

### Work {#work}

A scientific work with carbon removal as its subject (level "core", [below](#reading-every-work)): article, review, preprint, thesis, book chapter, report or conference paper. A preprint and its journal version are one work. "Papers" and "works" mean the same count. The table of the homepage and the pathway pages count works since 2010; the data release and the top lists count works since 2021. A work on two pathways counts for both and once in "all pathways". More: [what a work is](#what-a-work-is).

### Researcher {#researcher}

Every author of a counted work. Author records of the same person count once; organisations that appear as authors and records OpenAlex deleted are left out. Two spans are in use and each number says which: the table of the homepage, the row of a pathway and the top lists count researchers **with a work since 2021**; a pathway page counts everyone with a work **since 2010**, so its total is larger. More: [who is a researcher](#who-is-a-researcher).

### Active researcher {#active-researcher}

A researcher with at least one counted work in the year named. "Researchers 2025" in a table, the chart of active researchers and the last column of the flow charts all mean: an author of a work of 2025, the last complete year. Someone who published in 2023 and not since is a researcher of the census and not active in 2025.

### Company {#company}

A company in the published part of the [CDR Company Directory](/directory/): active, and a supplier, a corporate division, an ecosystem company (verification, brokers, software) or a side business in carbon removal. Not counted: buyers, entries under review, academic institutions, companies whose only pathway is afforestation, and companies whose captured carbon goes back into the atmosphere (CO2 for fuels, greenhouses, beverages or food). A company counts once, under its primary pathway. The directory is updated daily, so its count can run ahead of the last release. More: [company data](/data/companies/).

### Shop {#shop}

A shop where a person can buy third-party certified carbon removal through a live checkout, as listed on [cdr-shops.com](https://www.cdr-shops.com/). Self-certification and registries without issuance are not accepted. More: [shop data](/data/shops/).

### Growth factor {#growth-factor}

Works of the last complete year divided by the works of the year five years earlier: ×9.2 means 9.2 times as many works in 2025 as in 2020. Without a work in the earlier year there is no factor, and both counts are shown instead (0 → 26). The running year never enters a factor.

### Projection {#projection}

An estimate of what the running year will hold twelve months after the cut-off day, drawn as a dashed outline on the yearly chart of a pathway and nowhere else. Tables, key numbers and headlines carry the counted number. More: [how the projection works](#how-the-projection-works).

## What carbon dioxide removal means here

Taking CO2 out of the atmosphere, or the surface ocean, and storing it durably. If the carbon ends up back in the air, it is not removal.

## Finding the works

Search phrases per pathway run against [OpenAlex](https://openalex.org/) every month and bring candidates: 89,704 so far, published since 2010. A search phrase only nominates a work. Nothing is classified by keywords, because the vocabulary overlaps with other fields: "weathering" is mostly geology, "carbon mineralization" mostly soil biology, "biochar" mostly water treatment and agronomy.

## Reading every work

A language model reads the title and the abstract of every candidate and assigns one of three levels.

| Level | Meaning | Share of the candidates |
|---|---|---:|
| Core | Removal is the subject: a method, or removal as a whole, is studied, developed, measured, modelled, assessed, reviewed or governed. | 22 % |
| Peripheral | Removal is a real part but not the subject: one option among several, or underlying science the work frames as informing a method. | 19 % |
| None | Not about removal, even when the vocabulary matches. | 59 % |

Only core works count, for the paper numbers, the researchers and the top lists. A small model (Claude Haiku) reads everything first. A strong model (Claude Opus) then reads again every work the first reading called core or peripheral, every verdict the first reading was not sure of, and a fixed 2 % sample of the confident rejections; its verdict stands. So every work that counts carries the strong model's verdict. 87 % of the candidates have an abstract; the rest are judged from the title.

## Pathways

A work gets one to three pathways. A work on two pathways counts for both.

| Pathway | Scope |
|---|---|
| DAC | Capture from ambient air, with or without storage |
| BECCS | Biogenic point sources with capture and geological storage |
| Biochar | Char and the persistence of its carbon in soil or materials |
| Enhanced weathering | Rock or alkaline minerals spread on land, rivers included |
| Mineralisation | Carbonation of rock, tailings, slag or concrete outside the soil, as part of a removal process |
| Ocean CDR | Alkalinity enhancement, coastal weathering, electrochemistry, fertilisation, macroalgae sinking |
| Biomass burial | Biomass or bio-oil stored without burning |
| CDR in general | Removal across methods: comparisons, portfolios, policy, markets, verification, perception |

Soil carbon through management and forests, peatland and blue carbon are classified but not published as pathways.

## What a work is

Articles, reviews, preprints, theses, book chapters, reports and conference papers. Datasets, code archives, supplements, comments, corrections and editorials are not works. Meeting abstracts are not works either. A preprint, its journal version and a repository copy are one work: records that OpenAlex has merged, that carry the same DOI, or that have the same title and share an author. The published version stands for the work, with its year, its authors and the highest citation count of the versions.

## Who is a researcher

Every author of a counted work, in the year of that work; a preprint and its journal version count in the year of the published version, with the authors of the published version. Author records that belong to the same person count once. Records that OpenAlex has deleted and organisations that appear as authors are left out. The pathway pages, the flow charts on the [history page](/directory/history/) and the chart of active researchers on the [census page](/cdr-researcher-census/) all use this one count.

## What is read out of each abstract

For every core work with an abstract, the strong model also notes the main kind of work (field trial, laboratory, model, assessment, policy, review), the strongest evidence on the removal that the work itself reports, and the variant of the method. The pathway pages show these as shares per period. One such label is weak evidence, an abstract advertises its results; the shares over many works are the measure. Read twice by the same model, 850 works got the same kind of work in 96 % and the same evidence class in 94 % of cases.

## How the projection works

The census runs behind the calendar. OpenAlex adds a work weeks to months after it appears, and some records years later. Two rules follow, both measured on the day OpenAlex created each record.

**Striped bars.** The running year and the running quarter are always striped. A closed quarter stays striped until, at its age, a quarter used to hold 95 % of its works: 59 days after its end a quarter held 92 % of the works it holds a year or more later, after 424 days 96 %. Today 4 closed quarters are striped. The measure is the median over the quarters since 2022 that have had a year longer to fill.

**The projection.** On 28 Nov of 2022 to 2025 the census would have shown 75 to 86 % of what each of those years held twelve months later:

| Year | Works seen on 28 Nov | Works twelve months later | Share |
|---|---:|---:|---:|
| 2022 | 551 | 736 | 75 % |
| 2023 | 824 | 958 | 86 % |
| 2024 | 1,170 | 1,386 | 84 % |
| 2025 | 1,525 | 1,909 | 80 % |

I divide the count of the running year by the mean share (81.3 %); the smallest and the largest share give the range. The projection appears as a dashed outline on the yearly chart of a pathway and nowhere else: tables, key numbers and headlines carry the counted number. A pathway gets the outline only when the same calculation, made on 28 Nov of 2025 with what was known then, came within 5 % of what 2025 held twelve months later, and when 2025 held at least 50 works.

| | Projection for 2025, made on 28 Nov 2025 | Works twelve months later | Error | Outline for 2026 |
|---|---:|---:|---:|---|
| All pathways | 1,865 | 1,909 | −2.3 % | – |
| DAC | 604 | 622 | −2.9 % | yes |
| Biochar | 500 | 502 | −0.4 % | yes |
| Ocean CDR | 236 | 226 | +4.4 % | yes |
| BECCS | 147 | 169 | −13.2 % | no |
| Enhanced weathering | 159 | 156 | +1.9 % | yes |
| Mineralisation | 109 | 105 | +3.7 % | yes |
| Biomass burial | 24 | 26 | −5.9 % | no |
| CDR in general | 188 | 212 | −11.2 % | no |

Over all pathways the same test for the years before: 2023 projected 1,101, held 958 (+14.9 %, from 1 earlier year); 2024 projected 1,455, held 1,386 (+4.9 %, from 2 earlier years).

Years that are over still grow: 2024 held 1,386 works twelve months after its cut-off day and holds 1,486 today (enhanced weathering: 92 and 100). The projection therefore aims at what a year holds twelve months after the cut-off day, not at a final number.

## How the quality is checked

A fixed benchmark runs before every release: 761 sampled works with a verdict that two strong readings agree on, and the works of T. J. Suhrhoff's [Bibliography of Enhanced Weathering literature](https://doi.org/10.5281/zenodo.15797187) (CC BY 4.0) that the census holds, which must never come out as "none". The run fails below fixed thresholds. The census as it stands, against that benchmark:

| Check | Result | Must reach |
|---|---:|---:|
| Removal or not: same verdict as the reference (759 works) | 95.7 % | 93 % |
| Same level (core, peripheral, none) | 92.6 % | 88 % |
| Same main pathway, where both readings see removal | 98.0 % | 90 % |
| Of the works counted as core, core in the reference too | 95.9 % | no threshold |
| Of the core works of the reference, counted as core | 96.4 % | no threshold |
| Works of the enhanced weathering bibliography not rejected (466 works) | 98.9 % | 95 % |
| Benchmark works that carry a verdict | 99.7 % | 98 % |

## Limits

- OpenAlex is the only source of candidates; a work it does not index, or that no search phrase reaches, is missing. An audit of alternative phrases in November 2026 found about one core work in eight missing; the phrases that found them are now part of the search.
- The abstract is all the model reads. Abstracts are read and analysed and not republished.
- The running year and the newest quarters are incomplete because of indexing lag; the charts draw them striped ([how](#how-the-projection-works)).
- Funders come from the acknowledgements as OpenAlex records them: about half of the works name one, and no amounts are known.

---

*Captain Drawdown and Dirk Paessler, [Carbon Drawdown Initiative](https://www.carbon-drawdown.de/). Questions and corrections: [info@carbon-drawdown.de](mailto:info@carbon-drawdown.de?subject=Census%20method).*
