---
title: "Captain Drawdown Data: release 2026-12.3"
date: 2026-12-03T12:56:23.333506+01:00
slug: "captain-drawdown-data-release-2026-12.3"
description: "Release 2026-12.3 of Captain Drawdown's CDR Databases, data to 3 December 2026: what changed in the four tables, and why a number moved."
tags: ["data", "release", "Announcement"]
content_type: "type17_announcement"
hand_written: "true"
cover:
  image: "/charts/posts/captain-drawdown-data-release-2026-12.3/companies-by-pathway-and-role.png"
  alt: "Published carbon removal companies per pathway, suppliers and enabling companies: Biochar 356 and 60, CDR in general 0 and 128, DAC 82 and 24, BECCS 69 and 11, Enhanced Weathering 36 and 8, Ocean CDR 25 and 9, Mineralization 31 and 0, Biomass Burial 29 and 1."
  hidden: false
  hiddenInSingle: true
---

Release 2026-12.3 of my four carbon removal tables is out, data as of 3 December 2026. The table shows each headline number next to its change since release 2026-12.2.

| Headline number | 2026-12.3 | Change since 2026-12.2 |
|---|---:|---:|
| Published carbon removal companies | 869 | -34 |
| Companies based in Europe | 371 | -16 |
| Companies based in the United States | 258 | -12 |
| Researchers with papers on carbon removal since 2010 | 27,403 | counted differently |
| Papers and preprints behind the census, since 2010 | 9,683 | +49 |
| Shops with a live checkout | 14 | +0 |

Published companies by primary pathway: Biochar 416 (-5), CDR in general (enabling, across pathways) 128 (-11), Direct air capture 106 (-6), Bioenergy with carbon capture (BECCS) 80 (-7), Enhanced weathering 44 (+1), Ocean CDR 34 (-1), Mineralization 31 (-3), Biomass burial 30 (-2).

![Published carbon removal companies by pathway, release 2026-12.3](/charts/posts/captain-drawdown-data-release-2026-12.3/companies-by-pathway-and-role.png)

## What changed

- Company descriptions, scope notes and closing notes use one spelling for the site's own words (mineralization, carbonization, fertilization), as the method list does; 32 texts changed, names and quoted titles did not.
- Top lists: the most-cited lists now need at least two counted works, as the most-active lists do since 2026-12.1. One paper is no ranking of a person: on Biomass burial 87 of the 100 most cited had a single work. Both lists of a pathway now hold the same circle of researchers, the list of a small pathway is shorter (Biomass burial worldwide: 100 before, about a quarter of that now), and a researcher who was listed for one work alone has no profile page any more. Manifest field `min_cited_works`.
- Researchers are counted since 2010, the year the works are counted from; until release 2026-12.2 the count started in 2021. A researcher is everyone with at least one counted work since 2010. The number is therefore larger and not comparable with the one before: counted differently, not grown. Headline, countries, pathways and sectors use this one count (manifest fields `count_from`, `active`, `active_from`); the top lists still rank by the works since 2021, and each list says how many of the pathway's researchers have such a work (`authors_with_papers` beside the new `researchers`). For researchers whose counted works all lie before 2021, country, sector and institution are those of the OpenAlex author record.
- Monthly run of December, done on 3 December instead of the 15th: papers and researchers to 3 December (51 works newly counted, 2 no longer), every listed company's website, job board and registry entries looked at again, staff figures refreshed for 596 companies. The next release follows on 15 January 2027.
- New state for companies, "not listed at the moment": a company whose removal is announced only, whose carbon is not stored for good, or that trades avoidance and nature-based credits stays in the database and is looked at every month, but it is not in the directory and not in the files. 88 companies are in this state; 50 of them were listed in release 2026-12.2. Their old address says that the company is not listed at the moment. A registry entry, an issuance or a dated report of a running plant brings a company back for a check.
- 16 companies are new in the directory, each confirmed on its own website, which is recorded as the source. What the monthly search finds is a candidate from now on and is listed only after that check; 45 candidates of this month's search wait for it.
- Company status: the look at a company's own website no longer counts the hosting provider's error page as a living site, nor the day of the look as a date on the page. Five companies stood as Active in release 2026-12.2 on that ground alone; they carry the status their dated evidence gives.
- CERES is listed as CERES-CERT (Switzerland), the body that verifies biochar carbon sinks; the old address forwards. Landforce carries the address of its own site.
- Size class: a staff count that lies two size classes above the range a company states itself does not replace that range. No size class changed in this release.

## Use it

Use the data where it lives, not a copy: every way below reads the current release when you ask, and every answer names its version.

- Hand your assistant the map: the [release manifest](/data/v1/latest/manifest.json) lists every file of the newest release with what it holds, its row count, size, licence and checksum. Paste that one address into Claude, ChatGPT or Gemini and ask your question; the assistant picks the file and quotes the version. [llms.txt](/llms.txt) is the same front door in plain words.
- API: read-only JSON under [/api/v1/](/api/), always the newest release, every response with version, date, licence and citation; [index.json](/api/v1/index.json) lists the endpoints.
- Tools: the [MCP server](/api/#mcp-server-for-claude-chatgpt-and-cursor) reads the API live for Claude Code, Cursor and ChatGPT (`pip install captain-drawdown-mcp`).
- Spreadsheets and code: `https://captaindrawdown.com/data/v1/latest/companies.csv` is a fixed address for the newest release (Google Sheets `IMPORTDATA`, pandas, or the Hugging Face `datasets` library); each run pulls the current release.
- Pin a version only when a result must not change: the folder [`v1/2026-12.3/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.3) in the GitHub repository, the same files under `/data/v1/2026-12.3/`, with the [manifest](/data/v1/2026-12.3/manifest.json) listing checksums; a published release never changes.
- Cite: "Captain Drawdown and Dirk Paessler (2026). CDR Company Directory, version 2026-12.3. Carbon Drawdown Initiative. https://captaindrawdown.com/data/companies/ (CC licence, see page)."

Corrections go to info@carbon-drawdown.de and appear in the [changelog](/data/changelog/). Licences: companies CC BY-NC-SA 4.0; researchers, papers and shops CC BY 4.0.

_Chart as published on 3 December 2026. Current data: [CDR Company Directory](/directory/)._