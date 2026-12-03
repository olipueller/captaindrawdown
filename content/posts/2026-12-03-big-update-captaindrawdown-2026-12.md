---
title: "Big update to captaindrawdown.com: Interactively dive into the data behind the CDR industry with 119 graphs and even more databases"
date: 2026-12-03T17:03:19.843572+01:00
slug: "big-update-captaindrawdown-2026-12"
tags: ["data", "website"]
content_type: "type5_handwritten"
hand_written: "true"
description: "captaindrawdown.com now starts from eight carbon removal pathways and four open databases: 9,683 searchable papers, 27,403 researchers, 869 companies and 14 shops, shown in 119 interactive charts. With the data update of release 2026-12.3."
cover:
  image: "/images/posts/big-update-captaindrawdown-2026-12/infographic-1920x1080.png"
  alt: "Infographic: carbon dioxide removal in data. 27,403 researchers, 9,683 papers, about 6,500 employees, 869 companies and 14 shops, in 8 pathways, tracked over 16 years."
  hidden: false
---

I have rebuilt captaindrawdown.com. The site now starts from eight carbon removal pathways and four databases, the scientific papers are a database of their own with 9,683 searchable works, and 119 charts are interactive and can be downloaded with their data (data was updated, too, with little change).

## One table opens the site: eight pathways across research and industry

The home page is one table. Each of the eight pathways has a row: works per year since 2010 as a small line, the growth from 2020 to 2025, and the number of papers, researchers, suppliers, enabling companies and shops. Every number is a link to the list behind it.

![The home page of captaindrawdown.com: one table with eight pathways and their papers, researchers, companies and shops](/images/posts/big-update-captaindrawdown-2026-12/shot-home.png)

## Scientific papers are now a database of their own

Until November the papers were the raw material behind the researcher census and could not be looked at. Now they have their own entry in the menu. The [paper search](https://captaindrawdown.com/papers/) covers 9,683 scientific works on carbon removal since 2010, by title, author or journal, with filters for pathway, year, kind of work and kind of evidence. 826 of the works report measurements in the field or at a plant, and the works come from 1,972 journals and other sources.

![The papers page: a search field and a chart with one dot per work, by year and citations](/images/posts/big-update-captaindrawdown-2026-12/shot-papers.png)

One chart shows every work as a dot, by year and by citations. **The 96 most cited works, one in a hundred, hold 25% of all 372,893 citations, and 2,537 of the 9,683 works have none yet.** For readers who want a way in there are three lists per pathway: the 25 most cited works, the most cited work of each year, and ten works to start with, picked by a fixed rule.

A language model read every work, title and abstract, before it was counted, and the versions of one work (preprint, article, repository copy) count once.

## 119 charts are interactive, and each one can be taken away

Every chart on the data pages now shows its values on hover, switches to a table of the same numbers, opens at full size, and offers its picture as PNG, its data as CSV and a line to cite it. The PNG is drawn from the same definition as the chart on the page, so a picture in a slide deck shows what the site shows. Of the 119 charts, 99 are bar charts, 11 line charts, 4 point charts, 2 maps and 2 heat maps. A year that is not over yet is drawn dashed.

## Each pathway has one page with research and industry side by side

A [pathway page](https://captaindrawdown.com/pathways/) starts with one sentence on what the pathway is and one chart that sets papers, researchers and companies on the same scale, 2020 = 100%.

![The pathway page for enhanced weathering: key figures and one chart with papers, researchers and companies since 2010](/images/posts/big-update-captaindrawdown-2026-12/shot-pathway.png)

Enhanced weathering is the example in the picture: 685 works and 2,142 researchers since 2010, 36 suppliers, 8 enabling companies and 2 shops. In 2025 the pathway had 151 works, 653 researchers and 37 companies, and its yearly works have grown 8.9 times since 2020. Only ocean CDR grew faster, 14.2 times.

## Researchers are counted from 2010, and one table shows who stays

The census now counts everyone with a counted work since 2010: 27,403 researchers in 130 countries and at 5,734 institutions. 1,125 of them have a profile, because they are on one of the 32 lists of the most active and the most cited researchers.

A new table follows each year's newcomers. Of the 5,425 researchers whose first counted work appeared between 2012 and 2020, 1,970 have published on carbon removal again in a later year. **That is 36%: two of three newcomers have, so far, written about carbon removal once.**

## Companies carry a role, a method and a status with a date

Each of the 869 companies in the [directory](https://captaindrawdown.com/directory/) has a role (628 suppliers remove carbon themselves, 241 enabling companies equip and serve them), a pathway and a method from a fixed list. The status rests on a dated sign of activity in the last twelve months that names the company: 436 companies have one. Companies whose end is documented are on a list of their own (34). 88 more are not listed at the moment, because their own text shows an announcement and no removal yet; they stay under observation and return when a plant, a project or a registry entry appears.

## The data update: release 2026-12.3 changed little

1. Works: 9,683 since 2010, 49 more than five days earlier (51 new, 2 dropped).
2. Researchers: now counted from 2010, which gives 27,403. By the old count from 2021 the number moved from 22,866 to 23,059.
3. Companies: 869 instead of 903. 16 are new, and 50 moved off the list into observation.
4. Rankings: a place on a list of the most cited now needs two counted works, as the lists of the most active already did. 1,125 researchers have a profile instead of 1,274.
5. Staff: the 468 suppliers with removal as their core business employ about 6,500 people. This is an estimate from the number of LinkedIn members who name a company as their employer, and no company is shown with its figure.
6. A correction: five companies stood as active in the last release because my website check had read the day of its own visit as a date on the page. That is fixed.

The next update is due on 15 January 2027.

## What the site still does not do

It counts people, papers and companies, not tonnes. Its sources are in English, so companies in China, Japan and South Korea are under-covered. It holds no deals, prices or policies. And a language model reads the papers and writes the company descriptions, by rules that are on the method pages; where it is wrong, I want to hear it.

## Use it

Everything is free: [pathways](https://captaindrawdown.com/pathways/), [companies](https://captaindrawdown.com/directory/), [researchers](https://captaindrawdown.com/cdr-researcher-census/), [papers](https://captaindrawdown.com/papers/) and [shops](https://captaindrawdown.com/data/shops/), as CSV and JSON on the [data page](https://captaindrawdown.com/data/), through the [API](https://captaindrawdown.com/api/), and for Claude, ChatGPT and Cursor through the MCP server. The company table is licensed CC BY-NC-SA 4.0, everything else CC BY 4.0.

Corrections go to info@carbon-drawdown.de and appear in the [changelog](https://captaindrawdown.com/data/changelog/) with the next release.