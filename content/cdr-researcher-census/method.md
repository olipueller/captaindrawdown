---
title: "Census method: which works count"
description: "How the CDR Researcher Census decides which scientific works are about carbon dioxide removal, which pathway they belong to, and what is read out of each abstract."
url: "/cdr-researcher-census/method/"
---

The [CDR Researcher Census](/cdr-researcher-census/) and the [pathway pages](/cdr-researcher-census/pathways/) rest on one decision per work: is carbon dioxide removal its subject, and which pathway. This page says how I make it.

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
| Cross-cutting | Removal across methods: portfolios, policy, verification, markets, perception |

Soil carbon through management and forests, peatland and blue carbon are classified but not published as pathways.

## What a work is

Articles, reviews, preprints, theses, book chapters, reports and conference papers. Datasets, code archives, supplements, comments, corrections and editorials are not works. Meeting abstracts are not works either. A preprint and its journal version are one work, matched by DOI or title.

## Who is a researcher

Every author of a counted work, in the year of that work; a preprint and its journal version count in the year of the published version. Author records that belong to the same person count once. Records that OpenAlex has deleted and organisations that appear as authors are left out. The pathway pages, the flow charts on the [history page](/directory/history/) and the chart of active researchers on the [census page](/cdr-researcher-census/) all use this one count.

## What is read out of each abstract

For every core work with an abstract, the strong model also notes the main kind of work (field trial, laboratory, model, assessment, policy, review), the strongest evidence on the removal that the work itself reports, and the variant of the method. The pathway pages show these as shares per period. One such label is weak evidence, an abstract advertises its results; the shares over many works are the measure. Read twice by the same model, 850 works got the same kind of work in 96 % and the same evidence class in 94 % of cases.

## How the quality is checked

A fixed benchmark runs before every release: 761 sampled works with a verdict that two strong readings agree on, and the works of T. J. Suhrhoff's [Bibliography of Enhanced Weathering literature](https://doi.org/10.5281/zenodo.15797187) (CC BY 4.0) that the census holds, which must never come out as "none". The run fails below fixed thresholds.

## Limits

- OpenAlex is the only source of candidates; a work it does not index, or that no search phrase reaches, is missing. An audit of alternative phrases in November 2026 found about one core work in eight missing; the phrases that found them are now part of the search.
- The abstract is all the model reads. Abstracts are read and analysed and not republished.
- The last two years are incomplete because of indexing lag.
- Funders come from the acknowledgements as OpenAlex records them: about half of the works name one, and no amounts are known.

---

*Captain Drawdown and Dirk Paessler, [Carbon Drawdown Initiative](https://www.carbon-drawdown.de/). Questions and corrections: [info@carbon-drawdown.de](mailto:info@carbon-drawdown.de?subject=Census%20method).*
