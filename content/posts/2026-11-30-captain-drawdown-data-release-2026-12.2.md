---
title: "Data release 2026-12.2: stricter counting, eight pathways and a table of papers"
date: 2026-11-30T10:08:23.527592+01:00
slug: "captain-drawdown-data-release-2026-12.2"
description: "Release 2026-12.2 of Captain Drawdown's CDR Databases, data to 28 November 2026: 903 companies, 22,866 researchers, 9,634 papers and 14 shops, and what changed since the first release of 5 November."
tags: ["data", "release", "Announcement"]
content_type: "type17_announcement"
hand_written: "true"
cover:
  image: "/charts/posts/captain-drawdown-data-release-2026-12.2/companies-by-pathway-and-role.png"
  alt: "Published carbon removal companies per pathway, suppliers and enabling companies: Biochar 357 and 64, CDR in general 0 and 139, DAC 85 and 27, BECCS 76 and 11, Enhanced Weathering 35 and 8, Ocean CDR 26 and 9, Mineralization 34 and 0, Biomass Burial 31 and 1."
  hidden: false
  hiddenInSingle: true
---

Release 2026-12.2 of my carbon removal databases is out, with data to 28 November 2026. This is the first note since [release 2026-11 of 5 November](/posts/captain-drawdown-data-release-2026-11/), and it sums up the six releases in between. **Most numbers are smaller than three weeks ago. The field did not shrink: I count more strictly.**

| | 2026-11 | 2026-12.2 | Change |
|---|---:|---:|---|
| Published companies | 913 | 903 | −10 |
| Countries with a published company | 65 | 68 | +3 |
| Companies based in Europe | 403 | 387 | −16 |
| Companies based in the United States | 273 | 270 | −3 |
| Closed companies, on a list of their own | none | 34 | new |
| Researchers with a counted work since 2021 | 55,865 | 22,866 | counted differently |
| Works since 2021 behind the census | 15,896 | 7,198 | counted differently |
| Works since 2010 in the papers table | none | 9,634 | new |
| Pathways with top lists | 6 | 8 | +2 |
| Shops with a live checkout | 14 | 14 | no change |

The two census rows cannot be subtracted from each other. In 2026-11 keyword patterns sorted the papers; now every paper is read and counts only when carbon removal is its subject.

![Published carbon removal companies per pathway, suppliers and enabling companies, release 2026-12.2](/charts/posts/captain-drawdown-data-release-2026-12.2/companies-by-pathway-and-role.png)

## Research: every paper is read

Keyword patterns also caught papers that share a method's vocabulary without being about removal: biochar as an adsorbent or fertiliser, natural rock weathering, soil science. Now a language model reads title and abstract of every paper, and a second, stronger reading confirms each paper that counts. The calibrated estimate that stood beside the listed count is gone, because reading removes the wrong entries directly; the listed count is a lower bound. Mineralization and biomass burial are pathways of their own, eight in all. How a paper is read is on the [method page](/cdr-researcher-census/method/).

## What counts as a work

A preprint, its journal version and a repository copy are one work. Preprints, theses, technical reports and commentaries in journals count; meeting abstracts, slides, posters, patents and project deliverables do not. A work that captures CO2 only to turn it into fuel does not count, and storage has to last for decades or longer.

All 9,634 counted works since 2010 are in a new table, `papers`, with title, year, kind, venue, authors, pathways and citations. The [Papers page](/papers/) searches it.

## Researchers and top lists

Two records of one person are merged, and a namesake loses the paper that is not theirs. Researchers with the same score share a rank. The most-active lists hold researchers with at least two counted works, so a list can be shorter than 100. 1,274 researchers stand on a list and have a profile.

## Companies: role, pathway, method

The monthly search of 16 November added 152 companies. A review of every entry followed, against one rule: the directory holds companies that remove carbon and keep it stored, and the companies that equip or serve them. Entries that were one company twice are merged. Companies that only handle nature-based or avoidance credits, turn the carbon into fuel or handle fossil CO2 left the published list. The 34 companies whose end a source documents have [a list of their own](/directory/closed/).

Every company now has a role, one pathway and one method from a fixed list: 644 suppliers remove carbon, 259 enabling companies equip and serve them. "Enabling Tech" is no pathway any more. An enabling company stands with the pathway it works for, and those that serve several stand under "CDR in general".

The status rests on dated evidence that names the company. In this release 447 companies are Active, 431 have no recent evidence, which says nothing against a company, 8 are Suspect and 17 Likely dead.

## Shops

14 shops, with no change in listing, price or rating. The [Shops page](/shops/) shows them in the order of their rating.

## Where the data are

The four tables are on the [data page](/data/) as CSV and JSON, in the [GitHub repository](https://github.com/dirkpaessler/cdr-databases), on Hugging Face and behind the [API](/api/). The [changelog](/data/changelog/) has every change of every release, with the reason for each number that moved.

Zenodo archives this release under three DOIs: companies [10.5281/zenodo.24677322](https://doi.org/10.5281/zenodo.24677322), researchers and papers [10.5281/zenodo.24677329](https://doi.org/10.5281/zenodo.24677329), shops [10.5281/zenodo.24677420](https://doi.org/10.5281/zenodo.24677420). The DOIs of all versions are [10.5281/zenodo.23957358](https://doi.org/10.5281/zenodo.23957358), [10.5281/zenodo.23957366](https://doi.org/10.5281/zenodo.23957366) and [10.5281/zenodo.23957404](https://doi.org/10.5281/zenodo.23957404).

The next release is due on 15 December 2026. The most-cited lists will then follow the two-work rule of the most-active lists.

_Chart as published on 30 November 2026. Current data: [CDR Company Directory](/directory/)._
