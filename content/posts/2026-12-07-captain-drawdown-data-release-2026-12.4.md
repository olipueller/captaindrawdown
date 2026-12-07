---
title: "Captain Drawdown Data: release 2026-12.4"
date: 2026-12-07T22:28:04.858021+01:00
slug: "captain-drawdown-data-release-2026-12.4"
description: "Release 2026-12.4 of Captain Drawdown's CDR Databases, data to 7 December 2026: what changed in the four tables, and why a number moved."
tags: ["data", "release", "Announcement"]
content_type: "type17_announcement"
hand_written: "true"
cover:
  image: "/charts/posts/captain-drawdown-data-release-2026-12.4/companies-by-pathway-and-role.png"
  alt: "Published carbon removal companies per pathway, suppliers and enabling companies: Biochar 357 and 61, CDR in general 0 and 132, DAC 82 and 24, BECCS 69 and 11, Enhanced Weathering 36 and 8, Ocean CDR 25 and 9, Mineralization 31 and 0, Biomass Burial 29 and 1."
  hidden: false
  hiddenInSingle: true
---

Release 2026-12.4 of my four carbon removal tables is out, data as of 7 December 2026. The table shows each headline number next to its change since release 2026-12.3.

| Headline number | 2026-12.4 | Change since 2026-12.3 |
|---|---:|---:|
| Published carbon removal companies | 875 | +6 |
| Companies based in Europe | 375 | +4 |
| Companies based in the United States | 258 | +0 |
| Researchers with papers on carbon removal since 2010 | 29,032 | +1,629 |
| Papers and preprints behind the census, since 2010 | 10,381 | +698 |
| Shops with a live checkout | 14 | +0 |

Published companies by primary pathway: Biochar 418 (+2), CDR in general (enabling, across pathways) 132 (+4), Direct air capture 106, Bioenergy with carbon capture (BECCS) 80, Enhanced weathering 44, Ocean CDR 34, Mineralization 31, Biomass burial 30.

![Published carbon removal companies by pathway, release 2026-12.4](/charts/posts/captain-drawdown-data-release-2026-12.4/companies-by-pathway-and-role.png)

## What changed

- Mineralization: research on injecting CO2 into basalt, peridotite and other reactive rock (Carbfix, Wallula) now counts as carbon removal research whatever the source of the CO2. That rock is where direct air capture in Iceland stores its CO2. Before, such work counted only when it named removal itself. A researcher's note pointed me to the gap. Counted mineralization works since 2010: 1,335, up from 642.
- I widened the search for mineralization: storage in basalt and peridotite, the British spelling mineralisation, and Carbfix by name. 1,592 works entered the census and were read under the same rule.
- A business-school teaching note on Carbfix left the papers table. It is not research.
- Companies: the finds of the December search are checked. Six join the directory, 17 wait under observation, eight were rejected and five were already listed under another name.
- No new Zenodo version with this release: Zenodo gets one version a month, the next with the update of 15 January 2027. The archived citation stays with release 2026-12.3.

## Use it

Use the data where it lives, not a copy: every way below reads the current release when you ask, and every answer names its version.

- Hand your assistant the map: the [release manifest](/data/v1/latest/manifest.json) lists every file of the newest release with what it holds, its row count, size, licence and checksum. Paste that one address into Claude, ChatGPT or Gemini and ask your question; the assistant picks the file and quotes the version. [llms.txt](/llms.txt) is the same front door in plain words.
- API: read-only JSON under [/api/v1/](/api/), always the newest release, every response with version, date, licence and citation; [index.json](/api/v1/index.json) lists the endpoints.
- Tools: the [MCP server](/api/#mcp-server-for-claude-chatgpt-and-cursor) reads the API live for Claude Code, Cursor and ChatGPT (`pip install captain-drawdown-mcp`).
- Spreadsheets and code: `https://captaindrawdown.com/data/v1/latest/companies.csv` is a fixed address for the newest release (Google Sheets `IMPORTDATA`, pandas, or the Hugging Face `datasets` library); each run pulls the current release.
- Pin a version only when a result must not change: the folder [`v1/2026-12.4/`](https://github.com/dirkpaessler/cdr-databases/tree/main/v1/2026-12.4) in the GitHub repository, the same files under `/data/v1/2026-12.4/`, with the [manifest](/data/v1/2026-12.4/manifest.json) listing checksums; a published release never changes.
- Cite: "Captain Drawdown and Dirk Paessler (2026). CDR Company Directory, version 2026-12.4. Carbon Drawdown Initiative. https://captaindrawdown.com/data/companies/ (CC licence, see page)."

Corrections go to info@carbon-drawdown.de and appear in the [changelog](/data/changelog/). Licences: companies CC BY-NC-SA 4.0; researchers, papers and shops CC BY 4.0.

_Chart as published on 7 December 2026. Current data: [CDR Company Directory](/directory/)._