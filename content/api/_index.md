---
title: "CDR Data API"
description: "Read-only JSON API for Captain Drawdown's CDR Databases: companies, researchers, papers and shops. Static files, no keys, OpenAPI description."
url: "/api/"
---

Read-only JSON, served as static files: no key, no sign-up. Every data file carries `version`, `as_of`, `license` and `cite_as` (the index and the statistics name the licences of all four tables). Current release **2026-12.4** (2026-12-07), 921 files.

| Endpoint | What you get |
|---|---|
| [`/api/v1/index.json`](/api/v1/index.json) | endpoints, version, licences, citation |
| [`/api/v1/stats.json`](/api/v1/stats.json) | headline numbers |
| [`/api/v1/companies.json`](/api/v1/companies.json) | all 875 published companies |
| `/api/v1/companies/{slug}.json` | one company, e.g. [`climeworks`](/api/v1/companies/climeworks.json) |
| [`/api/v1/countries.json`](/api/v1/countries.json) · [`/api/v1/pathways.json`](/api/v1/pathways.json) | companies per country and per pathway |
| [`/api/v1/researchers/by-country.json`](/api/v1/researchers/by-country.json) · [`by-pathway.json`](/api/v1/researchers/by-pathway.json) | researchers per country and per pathway (everyone with a counted work since 2010) |
| `/api/v1/researchers/top/{pathway}.json` | the top lists (up to 100 worldwide, up to 50 in Europe), e.g. [`enhanced-weathering`](/api/v1/researchers/top/enhanced-weathering.json) |
| [`/api/v1/companies-closed.json`](/api/v1/companies-closed.json) | companies whose end a source documents |
| [`/api/v1/shops.json`](/api/v1/shops.json) | shops with prices |
| [`/api/v1/papers/by-year.json`](/api/v1/papers/by-year.json) | counted works per publication year, all pathways and each one |
| `/api/v1/papers/by-pathway/{pathway}.json` | the counted works of one pathway, most cited first, e.g. [`enhanced-weathering`](/api/v1/papers/by-pathway/enhanced-weathering.json) |
| `/api/v1/papers/most-cited/{pathway}.json` · `/api/v1/papers/start-here/{pathway}.json` · [`/api/v1/papers/landmarks.json`](/api/v1/papers/landmarks.json) | the lists of the paper pages: the 25 most cited works of a pathway (e.g. [`dac`](/api/v1/papers/most-cited/dac.json)), ten works to begin with (e.g. [`biochar`](/api/v1/papers/start-here/biochar.json)), the most cited work of each year |
| [`/api/v1/papers.json`](/api/v1/papers.json) | all 10,381 counted works in one file (about 5 MB): title, year, kind, venue, authors, pathways, citations, kind of study and of evidence, link; no abstracts |
| [`/api/v1/openapi.json`](/api/v1/openapi.json) | OpenAPI 3.0 description |

## Examples

```bash
curl -s https://captaindrawdown.com/api/v1/companies/climeworks.json
curl -s https://captaindrawdown.com/api/v1/researchers/top/dac.json
curl -s https://captaindrawdown.com/api/v1/papers/most-cited/enhanced-weathering.json
```

```python
import requests
r = requests.get("https://captaindrawdown.com/api/v1/companies.json").json()
europe = [c for c in r["data"] if c["region"] in ("EU27", "Europe (non-EU)")]
print(r["version"], len(europe), "European companies")

p = requests.get("https://captaindrawdown.com/api/v1/papers/by-pathway/ocean-cdr.json").json()
field = [w for w in p["data"] if w["evidence"] == "Measured in the field or a plant"]
print(p["count"], "works on ocean CDR,", len(field), "with measurements in the field or at a plant")
```

For assistants and agents: hand them the map, not a file. The [release manifest](/data/v1/latest/manifest.json) lists every file of the newest release with description, row count, size, licence and checksum; `/api/v1/index.json` lists the endpoints with one-line descriptions. Fetch the smallest file that answers the question and quote `version` and `cite_as` from the response. The API and `/data/v1/latest/` always serve the newest release; pin `/data/v1/<version>/` only for a result that must not change. The same data is available as versioned CSV and JSON files on GitHub ([dirkpaessler/cdr-databases](https://github.com/dirkpaessler/cdr-databases)) and under [/data/](/data/). Licences: companies CC BY-NC-SA 4.0; researchers, papers and shops CC BY 4.0.

## MCP server for Claude, ChatGPT and Cursor {#mcp}

`captain-drawdown-mcp` exposes the same data as 17 MCP tools: `stats`, `search_companies`, `company`, `closed_companies`, `countries`, `pathways`, `researchers_by_country`, `researchers_by_pathway`, `top_researchers`, `search_papers`, `paper`, `most_cited_papers`, `start_here_papers`, `landmark_papers`, `papers_by_year`, `shops`, `cite`. It runs locally over stdio, needs Python 3.10 or newer and no key. The paper tools (search by title, author or journal with filters for pathway, year, kind and evidence; the most cited works; ten works to begin with) came with version 0.2.0: `pip install -U captain-drawdown-mcp`.

```bash
pip install captain-drawdown-mcp            # PyPI; or: uvx captain-drawdown-mcp
# without PyPI access:
# pip install https://captaindrawdown.com/mcp/captain_drawdown_mcp-0.2.0-py3-none-any.whl
claude mcp add captain-drawdown -- captain-drawdown-mcp      # Claude Code
```

Claude Desktop or Cursor configuration:

```json
{"mcpServers": {"captain-drawdown": {"command": "captain-drawdown-mcp"}}}
```

Source distribution: [captain_drawdown_mcp-0.2.0.tar.gz](/mcp/captain_drawdown_mcp-0.2.0.tar.gz). The server code is MIT; the data keeps its licences.

## Corrections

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
