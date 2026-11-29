---
title: "CDR Data API"
description: "Read-only JSON API for Captain Drawdown's CDR Databases: companies, researchers, papers and shops. Static files, no keys, OpenAPI description."
url: "/api/"
---

Read-only JSON, served as static files: no key, no sign-up. Every data file carries `version`, `as_of`, `license` and `cite_as` (the index and the statistics name the licences of all four tables). Current release **2026-12.2** (2026-11-28), 922 files.

| Endpoint | What you get |
|---|---|
| [`/api/v1/index.json`](/api/v1/index.json) | endpoints, version, licences, citation |
| [`/api/v1/stats.json`](/api/v1/stats.json) | headline numbers |
| [`/api/v1/companies.json`](/api/v1/companies.json) | all 903 published companies |
| `/api/v1/companies/{slug}.json` | one company, e.g. [`climeworks`](/api/v1/companies/climeworks.json) |
| [`/api/v1/countries.json`](/api/v1/countries.json) · [`/api/v1/pathways.json`](/api/v1/pathways.json) | companies per country and per pathway |
| [`/api/v1/researchers/by-country.json`](/api/v1/researchers/by-country.json) · [`by-pathway.json`](/api/v1/researchers/by-pathway.json) | listed researchers per country and per pathway |
| `/api/v1/researchers/top/{pathway}.json` | the top lists (up to 100 worldwide, up to 50 in Europe), e.g. [`enhanced-weathering`](/api/v1/researchers/top/enhanced-weathering.json) |
| [`/api/v1/companies-closed.json`](/api/v1/companies-closed.json) | companies whose end a source documents |
| [`/api/v1/shops.json`](/api/v1/shops.json) | shops with prices |
| [`/data/papers/meta.json`](/data/papers/meta.json) | the papers are no API endpoint: one static file per pathway under `/data/papers/`, named in this file with their column order |
| [`/api/v1/openapi.json`](/api/v1/openapi.json) | OpenAPI 3.0 description |

## Examples

```bash
curl -s https://captaindrawdown.com/api/v1/companies/climeworks.json
curl -s https://captaindrawdown.com/api/v1/researchers/top/dac.json
```

```python
import requests
r = requests.get("https://captaindrawdown.com/api/v1/companies.json").json()
europe = [c for c in r["data"] if c["region"] in ("EU27", "Europe (non-EU)")]
print(r["version"], len(europe), "European companies")
```

For assistants and agents: hand them the map, not a file. The [release manifest](/data/v1/latest/manifest.json) lists every file of the newest release with description, row count, size, licence and checksum; `/api/v1/index.json` lists the endpoints with one-line descriptions. Fetch the smallest file that answers the question and quote `version` and `cite_as` from the response. The API and `/data/v1/latest/` always serve the newest release; pin `/data/v1/<version>/` only for a result that must not change. The same data is available as versioned CSV and JSON files on GitHub ([dirkpaessler/cdr-databases](https://github.com/dirkpaessler/cdr-databases)) and under [/data/](/data/). Licences: companies CC BY-NC-SA 4.0; researchers, papers and shops CC BY 4.0.

## MCP server for Claude, ChatGPT and Cursor {#mcp}

`captain-drawdown-mcp` exposes the same data as ten MCP tools (`search_companies`, `company`, `stats`, `countries`, `pathways`, `researchers_by_country`, `researchers_by_pathway`, `top_researchers`, `shops`, `cite`). It runs locally over stdio, needs Python 3.10 or newer and no key.

```bash
pip install captain-drawdown-mcp            # PyPI; or: uvx captain-drawdown-mcp
# without PyPI access:
# pip install https://captaindrawdown.com/mcp/captain_drawdown_mcp-0.1.2-py3-none-any.whl
claude mcp add captain-drawdown -- captain-drawdown-mcp      # Claude Code
```

Claude Desktop or Cursor configuration:

```json
{"mcpServers": {"captain-drawdown": {"command": "captain-drawdown-mcp"}}}
```

Source distribution: [captain_drawdown_mcp-0.1.2.tar.gz](/mcp/captain_drawdown_mcp-0.1.2.tar.gz). The server code is MIT; the data keeps its licences.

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
