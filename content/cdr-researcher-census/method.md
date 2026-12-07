---
title: "Census method: which works count"
description: "How the CDR Researcher Census decides which scientific works are about carbon dioxide removal, which pathway they belong to, and what is read out of each abstract."
url: "/cdr-researcher-census/method/"
---

<details class="cd-toc" open><summary>On this page</summary><ul><li><a href="#how-each-number-is-counted">How each number is counted</a></li><li><a href="#what-carbon-dioxide-removal-means-here">What carbon dioxide removal means here</a></li><li><a href="#finding-the-works">Finding the works</a></li><li><a href="#reading-every-work">Reading every work</a></li><li><a href="#pathways">Pathways</a></li><li><a href="#what-a-work-is">What a work is</a></li><li><a href="#top-lists">How the top lists rank</a></li><li><a href="#who-is-a-researcher">Who is a researcher</a></li><li><a href="#what-is-read-out-of-each-abstract">What is read out of each abstract</a></li><li><a href="#how-the-projection-works">How the projection works</a></li><li><a href="#charts-and-their-pictures">Charts and their pictures</a></li><li><a href="#how-the-quality-is-checked">How the quality is checked</a></li><li><a href="#limits">Limits</a></li></ul></details>
<script>if (window.matchMedia('(max-width: 980px)').matches) document.querySelector('details.cd-toc').open = false;</script>
<ul class="cd-figs cd-figs--method"><li><a href="#how-the-quality-is-checked"><b>759</b> works in the check</a></li><li><a href="#how-the-quality-is-checked"><b>94.9 %</b> same verdict, removal or not</a></li><li><a href="#how-the-quality-is-checked"><b>92.1 %</b> same level</a></li><li><a href="#how-the-quality-is-checked"><b>97.6 %</b> same main pathway</a></li></ul>

The [CDR Researcher Census](/cdr-researcher-census/) and the [pathway pages](/pathways/) rest on one decision per work: is carbon dioxide removal its subject, and which pathway. This page says how I make it, and how every number on the site is counted.

## How each number is counted {#how-each-number-is-counted}

The numbers on the [homepage](/), the pathway pages and the data pages link to their paragraph here.

### Work {#work}

"Papers" is the name of the database and of its pages; the unit that is counted is the work. A scientific work with carbon removal as its subject (level "core", [below](#reading-every-work)): article, review, commentary in a journal, preprint, thesis, book chapter, report or conference paper. Meeting abstracts, slides, posters, patents, project deliverables and magazine pieces are not works. A preprint and its journal version are one work. "Papers" and "works" mean the same count. The table of the homepage and the pathway pages count works since 2010; the data release and the top lists count works since 2021. A work on two pathways counts for both and once in "all pathways". More: [what a work is](#what-a-work-is).

### Researcher {#researcher}

Every author of a counted work. Author records of the same person count once; organisations that appear as authors and records OpenAlex deleted are left out. One span for the count, one for the rankings: every number of researchers (the homepage table, the row of a pathway, countries, sectors, the pathway pages) counts everyone with a work **since 2010**; the top lists rank by the works **since 2021**, and a list page says how many of the pathway's researchers have such a work. More: [who is a researcher](#who-is-a-researcher).

### Active researcher {#active-researcher}

A researcher with at least one counted work in the year named. "Researchers 2025" in a table, the chart of active researchers and the last column of the flow charts all mean: an author of a work of 2025, the last complete year. Someone who published in 2023 and not since is a researcher of the census and not active in 2025.

### Company {#company}

A company in the published part of the [CDR Company Directory](/directory/): active, with a role (supplier: removes carbon itself; enabling: equipment, inputs or services), and with carbon removal as its core business, a division or a side business. Not counted: buyers, entries under review, academic institutions, companies whose only pathway is afforestation, and companies whose captured carbon goes back into the atmosphere (CO2 for fuels, greenhouses, beverages or food). A company counts once, under its primary pathway. Corrections are applied as they come in and the search for new companies runs monthly, so the directory can run ahead of the last release by a few entries. More: [company data](/data/companies/).

### Shop {#shop}

A shop where a person can buy third-party certified carbon removal through a live checkout, as listed on [cdr-shops.com](https://www.cdr-shops.com/). Self-certification and registries without issuance are not accepted. More: [shop data](/data/shops/).

### Growth factor {#growth-factor}

Works of the last complete year divided by the works of the year five years earlier: ×8.9 means 8.9 times as many works in 2025 as in 2020. Without a work in the earlier year there is no factor, and both counts are shown instead (0 → 22). The running year never enters a factor.

### Projection {#projection}

An estimate of what the running year will hold twelve months after the cut-off day, drawn as a dashed outline on the yearly chart of a pathway and nowhere else. Tables, key numbers and headlines carry the counted number. More: [how the projection works](#how-the-projection-works).

## What carbon dioxide removal means here {#what-carbon-dioxide-removal-means-here}

Taking CO2 out of the atmosphere, or the surface ocean, and storing it durably, for decades or longer. If the carbon ends up back in the air, it is not removal. Two tests follow from that, and they hold for every pathway.

### What happens to the carbon {#fate-of-the-carbon}

A work that captures CO2 only to turn it into something that returns it to the air within months or a few years is net zero at best, not removal, and does not count: fuels, e-fuels, methanol, synthetic hydrocarbons, syngas, urea, other short-lived chemicals, carbonated drinks, CO2 for greenhouses. A work goes out on this ground only when it says so itself. When a work does not say what happens to the captured carbon, I assume that negative emissions are the goal and count it. A work that names storage and use side by side counts. Carbon bound in durable products (carbonates, concrete, solid carbon, long-lived building materials) is stored.

- Counts: a study of amine sorbents for direct air capture that never says where the CO2 goes.
- Does not count: CO2 from air converted into methanol.

### How long it stays stored {#storage-time}

The storage has to last for decades or longer. Carbon in living biomass or in an ecosystem that can release it again within days to years is a temporary store, like a forest. Kelp, seaweed or sargassum that is grown or harvested and then sunk into the deep sea counts, under Ocean CDR. Natural or restored kelp forests, seaweed beds, seagrass meadows, mangroves and salt marshes (blue carbon) are filed with forests and ecosystems, which are classified and not published as a pathway.

- Counts: sinking farmed kelp to the deep seafloor.
- Does not count: the carbon stocks of kelp forests and seagrass meadows.

Both tests have applied since 28 November 2026. The works they could touch were read again, with one more document where the abstract left the answer open ([below](#reading-every-work)).

## Finding the works {#finding-the-works}

Search phrases per pathway run against [OpenAlex](https://openalex.org/) every month and bring candidates: 91,679 so far, published since 2010. A search phrase only nominates a work. Nothing is classified by keywords, because the vocabulary overlaps with other fields: "weathering" is mostly geology, "carbon mineralization" mostly soil biology, "biochar" mostly water treatment and agronomy.

## Reading every work {#reading-every-work}

A language model reads the title and the abstract of every candidate and assigns one of three levels.

| Level | Meaning | Share of the candidates |
|---|---|---:|
| Core | Removal is the subject: a method, or removal as a whole, is studied, developed, measured, modelled, assessed, reviewed or governed. | 22 % |
| Peripheral | Removal is a real part but not the subject: one option among several, or underlying science the work frames as informing a method. | 19 % |
| None | Not about removal, even when the vocabulary matches. | 59 % |

Only core works count, for the paper numbers, the researchers and the top lists. A small model (Claude Haiku) reads everything first. A strong model (Claude Opus) then reads again every work the first reading called core or peripheral, every verdict the first reading was not sure of, and a fixed 2 % sample of the confident rejections; its verdict stands. So every work that counts carries the strong model's verdict. 87 % of the candidates have an abstract; the rest are judged from the title. Of the 10,381 counted works on the published pathways, 719 (6.9 %) were judged from the title alone.

Where an abstract points to a short-lived use of the carbon or to a temporary store and leaves open whether that is all the work is about, the strong model reads again with one more document: the open full text, or else the publisher's page. Where neither can be fetched, the first reading stands. So far 136 works got this second reading. For 3 works the verdict was agreed by hand, by Dirk Paessler and me, where the model read the work differently; the list with date and reason is part of the open code.

## Pathways {#pathways}

A work gets one to three pathways. A work on two pathways counts for both.

| Pathway | Scope |
|---|---|
| DAC | Capture from ambient air, with storage or with no word on what happens to the CO2 ([test](#fate-of-the-carbon)) |
| BECCS | Biogenic point sources with capture and geological storage |
| Biochar | Char and the persistence of its carbon in soil or materials |
| Enhanced weathering | Rock or alkaline minerals spread on land; alkalinity added to inland waters: rivers, wastewater treatment plants, pit lakes |
| Mineralization | Carbonation of rock, tailings, slag or concrete outside the soil, as part of a removal process |
| Ocean CDR | Only what goes directly into the sea: alkalinity enhancement, minerals such as olivine in the open ocean, on beaches or in coastal waters, electrochemistry, fertilization, macroalgae sinking ([test](#storage-time)) |
| Biomass burial | Biomass or bio-oil stored without burning: buried or injected underground, sunk in the deep sea, or bound in long-lived materials such as buildings |
| CDR in general | Removal across methods: comparisons, portfolios, policy, markets, verification, perception |

Minerals put into the sea are Ocean CDR and not also enhanced weathering. Soil carbon through management and forests, peatland and blue carbon are classified but not published as pathways.

## What a work is {#what-a-work-is}

OpenAlex files many things as "article" or "report" that are no scientific work. The line I draw:

| Counts | Does not count |
|---|---|
| Journal articles, reviews, book chapters, conference papers | Abstracts of meeting contributions (EGU, Goldschmidt, ECS, GSA, EAGE, One Ocean Science and others) |
| Preprints, also on SSRN | Slides, posters and recorded talks, wherever they are hosted |
| Theses | Patents |
| Technical reports of research laboratories | Calls for proposals, crowdfunding pages, registrations of a study |
| Uploads on ResearchGate | Brochures, outreach texts, essays by or for school pupils |
| Commentaries, perspectives and comments in journals | Magazine pieces, blog posts, news briefings |
| | Project deliverables of EU projects, submissions to consultations |
| | Editors' notes and abstracting-service entries on another work, book reviews |
| | Withdrawn and retracted records, repository entries with no text behind them |
| | Datasets, code archives, supplements, news items, corrections, editorials |

The rule reads what the record itself says: DOI, type, title, venue and the first words of the abstract. The rule is written down in the code, one line per kind. On the census as it stands, 1,790 records that the reading called core are left out this way, 1,392 of them meeting abstracts.

A preprint, its journal version and a repository copy are one work: records that OpenAlex has merged, that carry the same DOI, or that have the same title and share an author. A copy whose title lost its spaces or gained a version mark is the same title, and a deposit under a new title is the same work when it has the same authors and the same text. The published version stands for the work, with its authors, the highest citation count of the versions and the year of the earliest published version.

Where a record sits says what it is: a record with the DOI of a preprint server is a preprint, a deposit on a repository a report, whatever type it carries. A commentary or perspective in a journal counts when carbon removal is its subject (since 29 November 2026; 98 such works). The authors of a work stand in the order of its bibliographic record. A short list of well-known works is checked every month: each is counted, or carries the reason why not.

The chapters of one book count as one work of an author who wrote several of them, and so do the chapters of one edition of a report. A chapter that is only "Summary", "Introduction" or the name of a country is no work.

## How the top lists rank {#top-lists}

From release 2026-12.1 on:

- Equal value, equal rank. Two researchers with the same activity score share a rank, shown as =12; the next rank is the one after the block (1, 2, 2, 4).
- A list needs at least two counted works, the most-active and the most-cited list alike. One paper is no ranking of a person (for the most-cited lists since the release of 15 December 2026).
- A list ends where the tie at its cut-off begins. If place 100 and place 101 share a score, nobody with that score is on the list. A list can therefore be shorter than 100 (or 50 for Europe), and its heading says how long it is.
- Who is on no list has no profile page.

Carbon Drawdown Initiative publishes this website and has researchers of its own in the census. They are counted and ranked by the same rules, and the lists and their profile pages say so.

## Who is a researcher {#who-is-a-researcher}

Every author of a counted work, in the year of that work; a preprint and its journal version count in the year of the published version, with the authors of the published version. Author records that belong to the same person count once. When OpenAlex puts one author of a paper on it twice, under two records with the same name, the paper is credited once: to the record whose institution the co-authors share, and a namesake in another field loses the paper. Records that OpenAlex has deleted and organisations that appear as authors are left out. The pathway pages, the flow charts on the [history page](/directory/history/) and the chart of active researchers on the [census page](/cdr-researcher-census/) all use this one count.

## What is read out of each abstract {#what-is-read-out-of-each-abstract}

For every core work with an abstract, the strong model also notes the main kind of work (field trial, laboratory, model, assessment, policy, review), the strongest evidence on the removal that the work itself reports, and the variant of the method. The pathway pages show these as shares per period. One such label is weak evidence, an abstract advertises its results; the shares over many works are the measure. Read twice by the same model, 838 works got the same kind of work in 96 % and the same evidence class in 94 % of cases.

## How the projection works {#how-the-projection-works}

The census runs behind the calendar. OpenAlex adds a work weeks to months after it appears, and some records years later. Two rules follow, both measured on the day OpenAlex created each record.

**Striped bars.** The running year and the running quarter are always striped. A closed quarter stays striped until, at its age, a quarter used to hold 95 % of its works: 68 days after its end a quarter held 93 % of the works it holds a year or more later, after 341 days 95 %. Today 3 closed quarters are striped. The measure is the median over the quarters since 2022 that have had a year longer to fill.

**The projection.** On 7 Dec of 2022 to 2025 the census would have shown 76 to 90 % of what each of those years held twelve months later:

| Year | Works seen on 7 Dec | Works twelve months later | Share |
|---|---:|---:|---:|
| 2022 | 526 | 688 | 76 % |
| 2023 | 799 | 890 | 90 % |
| 2024 | 1,161 | 1,310 | 89 % |
| 2025 | 1,458 | 1,764 | 83 % |

I divide the count of the running year by the mean share (84.4 %); the smallest and the largest share give the range. The projection appears as a dashed outline on the yearly chart of a pathway and nowhere else: tables, key numbers and headlines carry the counted number. A pathway gets the outline only when the same calculation, made on 7 Dec of 2025 with what was known then, came within 5 % of what 2025 held twelve months later, and when 2025 held at least 50 works.

| | Projection for 2025, made on 7 Dec 2025 | Works twelve months later | Error | Outline for 2026 |
|---|---:|---:|---:|---|
| All pathways | 1,716 | 1,764 | −2.7 % | – |
| DAC | 459 | 481 | −4.6 % | yes |
| Biochar | 477 | 476 | +0.2 % | yes |
| Ocean CDR | 178 | 171 | +3.9 % | yes |
| BECCS | 133 | 150 | −11.3 % | no |
| Enhanced weathering | 153 | 151 | +1.3 % | yes |
| Mineralization | 213 | 221 | −3.6 % | yes |
| Biomass burial | 20 | 22 | −9.0 % | no |
| CDR in general | 179 | 189 | −5.3 % | no |

Over all pathways the same test for the years before: 2023 projected 1,045, held 890 (+17.4 %, from 1 earlier year); 2024 projected 1,397, held 1,310 (+6.6 %, from 2 earlier years).

Years that are over still grow: 2024 held 1,310 works twelve months after its cut-off day and holds 1,382 today (enhanced weathering: 82 and 89). The projection therefore aims at what a year holds twelve months after the cut-off day, not at a final number.

## Charts and their pictures {#charts-and-their-pictures}

The bar and line charts of the pathway pages are interactive: values under the pointer, series switched on and off, a table view, the data as CSV. Each chart also exists as a picture, which is what loads without JavaScript and what the download gives. Picture and interactive chart are drawn from the same numbers by the same code, so they cannot show different things.

The first chart of a pathway's overview page sets papers, researchers and companies side by side, each as an index that is 100 in 2020 (or in the first later year in which all three reach five). Papers and researchers are the counts of this census per year. The line of companies counts the companies of the directory that are listed today and whose core business is carbon removal, from the year their domain was registered: the directory holds no founding year, and the domain year is a stand-in for it. Companies that closed before today are missing from that line, so its early years are a little low.

Two charts are counted from the paper file of the release. The dot cloud of the paper database draws every counted work once, under its main pathway, at its year and its citations as OpenAlex counts them; a work without a citation stands in the band below 1. The cohort table of the census page sorts researchers by the year of their first counted work since 2010 and says what share has a counted work one to five years later and in any later year. The census begins in 2010, so the cohorts begin in 2012; a second work in the year of the first does not count as publishing again; cells that rest on the last calendar year are outlined, because that year still gains works.

## How the quality is checked {#how-the-quality-is-checked}

A fixed benchmark runs before every release: 761 sampled works with a verdict that two strong readings agree on, and the works of T. J. Suhrhoff's [Bibliography of Enhanced Weathering literature](https://doi.org/10.5281/zenodo.15797187) (CC BY 4.0) that the census holds, which must never come out as "none". The run fails below fixed thresholds. The census as it stands, against that benchmark:

| Check | Result | Must reach |
|---|---:|---:|
| Removal or not: same verdict as the reference (759 works) | 94.9 % | 93 % |
| Same level (core, peripheral, none) | 92.1 % | 88 % |
| Same main pathway, where both readings see removal | 97.6 % | 90 % |
| Of the works counted as core, core in the reference too | 96.1 % | no threshold |
| Of the core works of the reference, counted as core | 95.0 % | no threshold |
| Works of the enhanced weathering bibliography not rejected (466 works) | 98.9 % | 95 % |
| Benchmark works that carry a verdict | 99.7 % | 98 % |

## Limits {#limits}

- OpenAlex is the only source of candidates; a work it does not index, or that no search phrase reaches, is missing. An audit of alternative phrases in November 2026 found about one core work in eight missing; the phrases that found them are now part of the search.
- The abstract is all the model reads, except where one more document settles what happens to the carbon. Abstracts, publisher pages and full texts are read and analysed and not republished.
- Some publishers turn every script away; a work behind such a wall whose abstract leaves the fate of the carbon open keeps the verdict of the abstract.
- The running year and the newest quarters are incomplete because of indexing lag; the charts draw them striped ([how](#how-the-projection-works)).
- Funders come from the acknowledgements as OpenAlex records them: about half of the works name one, and no amounts are known.

---

*Captain Drawdown and Dirk Paessler, [Carbon Drawdown Initiative](https://www.carbon-drawdown.de/). Questions and corrections: [info@carbon-drawdown.de](mailto:info@carbon-drawdown.de?subject=Census%20method).*
