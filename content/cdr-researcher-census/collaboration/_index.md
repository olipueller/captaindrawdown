---
draft: false
hiddenInHomeList: true
title: "CDR Collaboration Atlas"
date: 2026-03-22T13:00:00+00:00
url: "/cdr-researcher-census/collaboration/"
description: "Interactive map of collaboration networks across 25,050+ CDR researchers — who works with whom, which institutions connect, and how CDR methods cross-pollinate."
type: "page"
build:
  render: always
  list: never
  publishResources: true
sitemap:
  _disable: true
---

## What This Page Shows

This atlas maps the co-authorship network of the **25,050 researchers** in my CDR Researcher Census (public scope: papers since 2021 on DAC, BECCS, enhanced weathering, ocean CDR, biochar, mineralization, biomass burial and cross-cutting CDR), built from OpenAlex. The 88,459 co-authorship links show who publishes with whom across institutions and countries, and which communities bridge different carbon dioxide removal methods. Names appear only for researchers in the public top lists; everyone else is counted, not named.

### How It Was Built

1. **Co-authorship networks**: Every paper co-authored by CDR researchers creates a connection in the network
2. **Louvain community detection**: Algorithmic clustering identified 74 distinct research communities that frequently publish together
3. **Pathway of a community**: the most common pathway among its members. A researcher's pathway comes from the census, where every paper is read, title and abstract, before it counts ([method](/cdr-researcher-census/method/))
4. **Bridge scoring**: Researchers with high network betweenness centrality — spanning multiple methods and geographies — are flagged as "bridge researchers"

### What the Data Means

- **Communities** = clusters of researchers who co-author papers frequently (strong scientific coupling)
- **Bridges** = individuals whose network position connects otherwise disconnected research areas
- **Cross-method links** = co-authorships between researchers from different CDR pathways
- **Institutions** = research centers where CDR work concentrates

<div style="background:var(--code-bg);border-left:4px solid #f0ad4e;border-radius:4px;padding:1rem 1.2rem;margin:1.5rem 0">
<strong>Experimental Analysis</strong>
<p style="margin:0.5rem 0 0">This collaboration analysis is <strong>highly experimental</strong>. Key limitations:</p>
<ul style="margin:0.4rem 0 0;padding-left:1.5rem;font-size:0.92em">
<li>Based on co-authorship data from <strong>OpenAlex</strong>, which has known disambiguation issues</li>
<li>Community detection is <strong>algorithmic</strong> — detected clusters are approximate, not ground truth</li>
<li>"Bridge researcher" scores use <strong>network metrics</strong> (betweenness centrality), not editorial judgment</li>
<li>CDR pathway assignment is <strong>automated</strong>: a language model reads the title and abstract of every paper</li>
<li>Data is from the <strong>latest census snapshot</strong> — updated monthly</li>
</ul>
</div>

---

<div class="stats-grid">
<div class="stat-card"><div class="stat-number">22,925</div><div class="stat-label">Connected Researchers</div></div>
<div class="stat-card"><div class="stat-number">88,459</div><div class="stat-label">Co-authorship Links</div></div>
<div class="stat-card"><div class="stat-number">74</div><div class="stat-label">Research Communities</div></div>
<div class="stat-card"><div class="stat-number">968</div><div class="stat-label">Cross-Method Bridges</div></div>
</div>

---

---

## CDR Method Collaboration Chord

How do CDR research methods connect through co-authorship? This chord diagram shows the flow of collaboration between pathways — thicker ribbons mean more co-authored papers linking researchers across methods.

<div id="chord-container" style="max-width:640px;margin:1.5rem auto;position:relative">
<svg id="chord-svg" viewBox="0 0 640 640" style="width:100%;height:auto"></svg>
</div>

<script>
(function(){
  const methods = ["Biochar", "DAC", "EW", "BECCS", "Ocean", "Mineral.", "Burial", "Cross-cutting"];
  const colors = ["#8c5a2b", "#2a7fa8", "#5e4fa2", "#6a8b1e", "#1bb5a5", "#6f6f6f", "#4e6b3a", "#a23b72"];
  const matrix = [[0, 297, 715, 678, 76, 127, 50, 374], [297, 0, 278, 683, 519, 176, 6, 990], [715, 278, 0, 157, 496, 331, 1, 245], [678, 683, 157, 0, 116, 20, 61, 810], [76, 519, 496, 116, 0, 111, 21, 634], [127, 176, 331, 20, 111, 0, 78, 31], [50, 6, 1, 61, 21, 78, 0, 41], [374, 990, 245, 810, 634, 31, 41, 0]];

  const svg = document.getElementById('chord-svg');
  const cx = 320, cy = 320, outerR = 270, innerR = 250, labelR = 295;
  const total = matrix.map(row => row.reduce((a,b)=>a+b,0));
  const grandTotal = total.reduce((a,b)=>a+b,0);
  const gap = 0.02;
  const totalGap = gap * methods.length;
  const available = 2 * Math.PI - totalGap;

  let angles = total.map(t => (t / grandTotal) * available);
  let starts = [];
  let cumAngle = -Math.PI/2;
  for(let i = 0; i < methods.length; i++){
    starts.push(cumAngle);
    cumAngle += angles[i] + gap;
  }

  function polarX(r, a){ return cx + r * Math.cos(a); }
  function polarY(r, a){ return cy + r * Math.sin(a); }

  let html = '';
  for(let i = 0; i < methods.length; i++){
    const s = starts[i], e = starts[i] + angles[i];
    const large = (e - s) > Math.PI ? 1 : 0;
    html += '<path d="M ' + polarX(outerR,s) + ' ' + polarY(outerR,s) + ' A ' + outerR + ' ' + outerR + ' 0 ' + large + ' 1 ' + polarX(outerR,e) + ' ' + polarY(outerR,e) + '" fill="none" stroke="' + colors[i] + '" stroke-width="20" stroke-linecap="round" opacity="0.85"/>';
    const midA = (s + e) / 2;
    const lx = polarX(labelR + 10, midA);
    const ly = polarY(labelR + 10, midA);
    const rot = midA*180/Math.PI + (midA > Math.PI/2 - 0.01 && midA < 3*Math.PI/2 + 0.01 ? 180 : 0);
    html += '<text x="' + lx + '" y="' + ly + '" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="600" font-family="Inter, Helvetica Neue, Arial, sans-serif" fill="currentColor" transform="rotate(' + rot + ', ' + lx + ', ' + ly + ')">' + methods[i] + '</text>';
  }

  const maxVal = Math.max(...matrix.flat());
  for(let i = 0; i < methods.length; i++){
    let subOffset_i = 0;
    for(let j = i+1; j < methods.length; j++){
      if(matrix[i][j] === 0) continue;
      const val = matrix[i][j];
      const w_i = (val / total[i]) * angles[i];
      const w_j = (val / total[j]) * angles[j];

      let subOffset_j = 0;
      for(let k = 0; k < i; k++){
        if(matrix[j][k] > 0) subOffset_j += (matrix[j][k] / total[j]) * angles[j];
      }

      const s_i = starts[i] + subOffset_i;
      const e_i = s_i + w_i;
      const s_j = starts[j] + subOffset_j;
      const e_j = s_j + w_j;
      const opacity = Math.min(0.6, 0.15 + (val / maxVal) * 0.45);

      html += '<path d="M ' + polarX(innerR,s_i) + ' ' + polarY(innerR,s_i) + ' A ' + innerR + ' ' + innerR + ' 0 0 1 ' + polarX(innerR,e_i) + ' ' + polarY(innerR,e_i) + ' Q ' + cx + ' ' + cy + ' ' + polarX(innerR,e_j) + ' ' + polarY(innerR,e_j) + ' A ' + innerR + ' ' + innerR + ' 0 0 1 ' + polarX(innerR,s_j) + ' ' + polarY(innerR,s_j) + ' Q ' + cx + ' ' + cy + ' ' + polarX(innerR,s_i) + ' ' + polarY(innerR,s_i) + ' Z" fill="' + colors[i] + '" opacity="' + opacity.toFixed(2) + '" stroke="' + colors[i] + '" stroke-width="0.5" stroke-opacity="0.3"><title>' + methods[i] + ' ↔ ' + methods[j] + ': ' + val.toLocaleString() + ' co-authored papers</title></path>';

      subOffset_i += w_i;
    }
  }

  svg.innerHTML = html;
})();
</script>

<div style="display:flex;flex-wrap:wrap;gap:0.8rem 1.2rem;justify-content:center;margin:1rem 0;font-family:var(--font-sans);font-size:14px">
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#8c5a2b;display:inline-block"></span> Biochar</span>
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#2a7fa8;display:inline-block"></span> DAC</span>
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#5e4fa2;display:inline-block"></span> Enhanced Weathering</span>
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#6a8b1e;display:inline-block"></span> BECCS</span>
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#1bb5a5;display:inline-block"></span> Ocean CDR</span>
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#6f6f6f;display:inline-block"></span> Mineralization</span>
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#4e6b3a;display:inline-block"></span> Biomass Burial</span>
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#a23b72;display:inline-block"></span> Cross-cutting CDR</span>
</div>

<p style="text-align:center;font-family:var(--font-sans);font-size:14px;color:var(--ink-muted);margin-top:0.5rem">Hover over a ribbon to see the number of co-authored papers; ribbon thickness is proportional to it.</p>

## How CDR Methods Cross-Pollinate

This matrix shows co-authorship links between researchers from different CDR methods. Higher numbers = more collaboration.

<div style="overflow-x:auto;margin:1.5rem 0">
<table style="border-collapse:collapse;font-size:0.82em;min-width:500px">
<tr><th style="padding:6px 8px"></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px">Biochar</th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px">DAC</th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px">EW</th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px">BECCS</th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px">Ocean</th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px">Mineral.</th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px">Burial</th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px">Cross-cutting</th>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Biochar</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ Biochar: 31,921">32k</td>
<td style="padding:4px;text-align:center;background:rgb(195,201,225);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ DAC: 297">297</td>
<td style="padding:4px;text-align:center;background:rgb(110,125,182);color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ Enhanced Weathering: 715">715</td>
<td style="padding:4px;text-align:center;background:rgb(118,131,186);color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ BECCS: 678">678</td>
<td style="padding:4px;text-align:center;background:rgb(239,241,247);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Ocean CDR: 76">76</td>
<td style="padding:4px;text-align:center;background:rgb(229,231,242);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Mineralization: 127">127</td>
<td style="padding:4px;text-align:center;background:rgb(244,245,249);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Biomass Burial: 50">50</td>
<td style="padding:4px;text-align:center;background:rgb(179,187,217);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ General CDR: 374">374</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">DAC</td>
<td style="padding:4px;text-align:center;background:rgb(195,201,225);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Biochar: 297">297</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ DAC: 32,676">33k</td>
<td style="padding:4px;text-align:center;background:rgb(198,204,226);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Enhanced Weathering: 278">278</td>
<td style="padding:4px;text-align:center;background:rgb(117,130,186);color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ BECCS: 683">683</td>
<td style="padding:4px;text-align:center;background:rgb(150,160,202);color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ Ocean CDR: 519">519</td>
<td style="padding:4px;text-align:center;background:rgb(219,223,237);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Mineralization: 176">176</td>
<td style="padding:4px;text-align:center;background:rgb(253,253,254);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Biomass Burial: 6">6</td>
<td style="padding:4px;text-align:center;background:rgb(55,75,155);color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ General CDR: 990">990</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">EW</td>
<td style="padding:4px;text-align:center;background:rgb(110,125,182);color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Biochar: 715">715</td>
<td style="padding:4px;text-align:center;background:rgb(198,204,226);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ DAC: 278">278</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Enhanced Weathering: 9,646">9.6k</td>
<td style="padding:4px;text-align:center;background:rgb(223,226,239);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ BECCS: 157">157</td>
<td style="padding:4px;text-align:center;background:rgb(154,164,204);color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Ocean CDR: 496">496</td>
<td style="padding:4px;text-align:center;background:rgb(188,194,221);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Mineralization: 331">331</td>
<td style="padding:4px;text-align:center;background:rgb(254,254,254);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Biomass Burial: 1">1</td>
<td style="padding:4px;text-align:center;background:rgb(205,210,230);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ General CDR: 245">245</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">BECCS</td>
<td style="padding:4px;text-align:center;background:rgb(118,131,186);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ Biochar: 678">678</td>
<td style="padding:4px;text-align:center;background:rgb(117,130,186);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ DAC: 683">683</td>
<td style="padding:4px;text-align:center;background:rgb(223,226,239);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Enhanced Weathering: 157">157</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ BECCS: 6,726">6.7k</td>
<td style="padding:4px;text-align:center;background:rgb(231,233,243);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Ocean CDR: 116">116</td>
<td style="padding:4px;text-align:center;background:rgb(250,251,252);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Mineralization: 20">20</td>
<td style="padding:4px;text-align:center;background:rgb(242,243,248);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Biomass Burial: 61">61</td>
<td style="padding:4px;text-align:center;background:rgb(91,107,173);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ General CDR: 810">810</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Ocean</td>
<td style="padding:4px;text-align:center;background:rgb(239,241,247);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Biochar: 76">76</td>
<td style="padding:4px;text-align:center;background:rgb(150,160,202);color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ DAC: 519">519</td>
<td style="padding:4px;text-align:center;background:rgb(154,164,204);color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Enhanced Weathering: 496">496</td>
<td style="padding:4px;text-align:center;background:rgb(231,233,243);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ BECCS: 116">116</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Ocean CDR: 12,732">13k</td>
<td style="padding:4px;text-align:center;background:rgb(232,234,243);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Mineralization: 111">111</td>
<td style="padding:4px;text-align:center;background:rgb(250,251,252);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Biomass Burial: 21">21</td>
<td style="padding:4px;text-align:center;background:rgb(126,139,190);color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ General CDR: 634">634</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Mineral.</td>
<td style="padding:4px;text-align:center;background:rgb(229,231,242);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Biochar: 127">127</td>
<td style="padding:4px;text-align:center;background:rgb(219,223,237);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ DAC: 176">176</td>
<td style="padding:4px;text-align:center;background:rgb(188,194,221);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Enhanced Weathering: 331">331</td>
<td style="padding:4px;text-align:center;background:rgb(250,251,252);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ BECCS: 20">20</td>
<td style="padding:4px;text-align:center;background:rgb(232,234,243);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Ocean CDR: 111">111</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Mineralization ↔ Mineralization: 3,034">3.0k</td>
<td style="padding:4px;text-align:center;background:rgb(239,240,247);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Biomass Burial: 78">78</td>
<td style="padding:4px;text-align:center;background:rgb(248,249,251);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ General CDR: 31">31</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Burial</td>
<td style="padding:4px;text-align:center;background:rgb(244,245,249);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Biochar: 50">50</td>
<td style="padding:4px;text-align:center;background:rgb(253,253,254);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ DAC: 6">6</td>
<td style="padding:4px;text-align:center;background:rgb(254,254,254);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Enhanced Weathering: 1">1</td>
<td style="padding:4px;text-align:center;background:rgb(242,243,248);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ BECCS: 61">61</td>
<td style="padding:4px;text-align:center;background:rgb(250,251,252);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Ocean CDR: 21">21</td>
<td style="padding:4px;text-align:center;background:rgb(239,240,247);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Mineralization: 78">78</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Biomass Burial: 502">502</td>
<td style="padding:4px;text-align:center;background:rgb(246,247,250);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ General CDR: 41">41</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Cross-cutting</td>
<td style="padding:4px;text-align:center;background:rgb(179,187,217);color:#333;min-width:50px;font-size:0.85em" title="General CDR ↔ Biochar: 374">374</td>
<td style="padding:4px;text-align:center;background:rgb(55,75,155);color:#fff;min-width:50px;font-size:0.85em" title="General CDR ↔ DAC: 990">990</td>
<td style="padding:4px;text-align:center;background:rgb(205,210,230);color:#333;min-width:50px;font-size:0.85em" title="General CDR ↔ Enhanced Weathering: 245">245</td>
<td style="padding:4px;text-align:center;background:rgb(91,107,173);color:#fff;min-width:50px;font-size:0.85em" title="General CDR ↔ BECCS: 810">810</td>
<td style="padding:4px;text-align:center;background:rgb(126,139,190);color:#fff;min-width:50px;font-size:0.85em" title="General CDR ↔ Ocean CDR: 634">634</td>
<td style="padding:4px;text-align:center;background:rgb(248,249,251);color:#333;min-width:50px;font-size:0.85em" title="General CDR ↔ Mineralization: 31">31</td>
<td style="padding:4px;text-align:center;background:rgb(246,247,250);color:#333;min-width:50px;font-size:0.85em" title="General CDR ↔ Biomass Burial: 41">41</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="General CDR ↔ General CDR: 6,810">6.8k</td>
</tr>
</table></div>

---

## Top Country Collaborations

The strongest international research partnerships in CDR, measured by co-authored papers.

<div style="margin:1.5rem 0">
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:100%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">2,955 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">United Kingdom ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:38%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">1,119 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Australia ↔ China</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:36%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">1,050 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ United Kingdom</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:33%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">972 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Hong Kong</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:25%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">730 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">South Korea ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:21%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">634 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Germany ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:19%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">573 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Canada ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:19%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">568 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">India ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:16%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">476 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Germany ↔ United Kingdom</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:16%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">472 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Australia ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:15%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">442 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Canada ↔ China</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:14%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">426 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Singapore</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:14%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">407 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Germany</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:12%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">357 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ France</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:12%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">351 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Belgium ↔ Germany</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:11%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">325 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ South Korea</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:11%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">318 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Switzerland ↔ United Kingdom</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:11%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">316 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Japan</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:10%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">309 papers</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Spain</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:10%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">306 papers</span></div>
</div>

---

## Bridge Researchers

These researchers connect the most CDR methods through their co-authorship network — the rare people who span biochar, DAC, ocean CDR, and more. Click names to visit their researcher profile.

<div style="overflow-x:auto;margin:1.5rem 0">
<table style="width:100%;border-collapse:collapse;font-size:0.88em">
<thead><tr>
<th style="text-align:left;padding:0.5rem;border-bottom:2px solid var(--border)">#</th>
<th style="text-align:left;padding:0.5rem;border-bottom:2px solid var(--border)">Researcher</th>
<th style="text-align:center;padding:0.5rem;border-bottom:2px solid var(--border)">Methods</th>
<th style="text-align:center;padding:0.5rem;border-bottom:2px solid var(--border)">Co-authors</th>
<th style="text-align:left;padding:0.5rem;border-bottom:2px solid var(--border)">Primary</th>
<th style="text-align:left;padding:0.5rem;border-bottom:2px solid var(--border)">Institution</th>
<th style="text-align:left;padding:0.5rem;border-bottom:2px solid var(--border)">Country</th>
</tr></thead><tbody>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">1</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/noah-j-planavsky-a5031830/" style="text-decoration:none;color:inherit"><strong>Noah J. Planavsky</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">141</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Yale University</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">2</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/phil-renforth-a5011758/" style="text-decoration:none;color:inherit"><strong>Phil Renforth</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">7</td><td style="padding:0.4rem 0.5rem;text-align:center">173</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Heriot-Watt University</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">3</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/christopher-w-jones-a5052807/" style="text-decoration:none;color:inherit"><strong>Christopher W. Jones</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">95</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">4</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ryan-p-lively-a5021581/" style="text-decoration:none;color:inherit"><strong>Ryan P. Lively</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">100</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">5</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/lennart-t-bach-a5044360/" style="text-decoration:none;color:inherit"><strong>Lennart T. Bach</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">83</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Tasmania</td><td style="padding:0.4rem 0.5rem">Australia</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">6</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/david-j-beerling-a5073877/" style="text-decoration:none;color:inherit"><strong>David J. Beerling</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">153</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Sheffield</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">7</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/sara-vicca-a5006929/" style="text-decoration:none;color:inherit"><strong>Sara Vicca</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">123</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Antwerp</td><td style="padding:0.4rem 0.5rem">Belgium</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">8</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ulf-riebesell-a5005675/" style="text-decoration:none;color:inherit"><strong>Ulf Riebesell</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">102</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">GEOMAR Helmholtz Centre for Ocean Research Kiel</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">9</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/andreas-oschlies-a5063745/" style="text-decoration:none;color:inherit"><strong>Andreas Oschlies</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">110</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">GEOMAR Helmholtz Centre for Ocean Research Kiel</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">10</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/christopher-t-reinhard-a5061963/" style="text-decoration:none;color:inherit"><strong>Christopher T. Reinhard</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">78</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">11</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/raymond-r-tan-a5016388/" style="text-decoration:none;color:inherit"><strong>Raymond R. Tan</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">51</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">De La Salle University</td><td style="padding:0.4rem 0.5rem">Philippines</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">12</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/matthew-j-realff-a5078923/" style="text-decoration:none;color:inherit"><strong>Matthew J. Realff</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">81</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">13</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jens-hartmann-a5019869/" style="text-decoration:none;color:inherit"><strong>Jens Hartmann</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">125</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Universität Hamburg</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">14</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/kathleen-b-aviso-a5009843/" style="text-decoration:none;color:inherit"><strong>Kathleen B. Aviso</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">42</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">De La Salle University</td><td style="padding:0.4rem 0.5rem">Philippines</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">15</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ian-power-a5058336/" style="text-decoration:none;color:inherit"><strong>Ian Power</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">58</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Trent University</td><td style="padding:0.4rem 0.5rem">Canada</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">16</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/daniel-cw-tsang-a5076771/" style="text-decoration:none;color:inherit"><strong>Daniel C.W. Tsang</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">60</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Hong Kong University of Science and Technology</td><td style="padding:0.4rem 0.5rem">Hong Kong</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">17</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/niall-mac-dowell-a5002701/" style="text-decoration:none;color:inherit"><strong>Niall Mac Dowell</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Imperial College London</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">18</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/mathias-fridahl-a5081929/" style="text-decoration:none;color:inherit"><strong>Mathias Fridahl</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">52</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Linköping University</td><td style="padding:0.4rem 0.5rem">Sweden</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">19</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/xuancan-zhu-a5072713/" style="text-decoration:none;color:inherit"><strong>Xuancan Zhu</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">67</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Shanghai Jiao Tong University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">20</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/marco-mazzotti-a5038211/" style="text-decoration:none;color:inherit"><strong>Marco Mazzotti</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">36</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">ETH Zurich</td><td style="padding:0.4rem 0.5rem">Switzerland</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">21</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/simon-h-pang-a5037709/" style="text-decoration:none;color:inherit"><strong>Simon H. Pang</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">64</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Lawrence Livermore National Laboratory</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">22</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/benjamin-k-sovacool-a5088822/" style="text-decoration:none;color:inherit"><strong>Benjamin K. Sovacool</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">37</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Boston University</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">23</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jay-fuhrman-a5034052/" style="text-decoration:none;color:inherit"><strong>Jay Fuhrman</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">93</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Joint Global Change Research Institute</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">24</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ondrej-masek-a5087096/" style="text-decoration:none;color:inherit"><strong>Ondřej Mašek</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">92</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Edinburgh</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">25</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/nikolas-hagemann-a5062868/" style="text-decoration:none;color:inherit"><strong>Nikolas Hagemann</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">84</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Ithaka Institute for Carbon Strategies</td><td style="padding:0.4rem 0.5rem">Switzerland</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">26</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/pete-smith-a5028843/" style="text-decoration:none;color:inherit"><strong>Pete Smith</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">85</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Aberdeen</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">27</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jia-li-a5100613/" style="text-decoration:none;color:inherit"><strong>Jia Li</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">58</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Lingnan University</td><td style="padding:0.4rem 0.5rem">Hong Kong</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">28</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/t-alan-hatton-a5046348/" style="text-decoration:none;color:inherit"><strong>T. Alan Hatton</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">47</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Massachusetts Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">29</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/mijndert-van-der-spek-a5062642/" style="text-decoration:none;color:inherit"><strong>Mijndert van der Spek</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">70</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Heriot-Watt University</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">30</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/sabine-fuss-a5011197/" style="text-decoration:none;color:inherit"><strong>Sabine Fuss</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">57</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Potsdam Institute for Climate Impact Research</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">31</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/spyros-foteinis-a5057305/" style="text-decoration:none;color:inherit"><strong>Spyros Foteinis</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">89</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Heriot-Watt University</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">32</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/wilfried-rickels-a5020112/" style="text-decoration:none;color:inherit"><strong>Wilfried Rickels</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">43</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Kiel Institute for the World Economy</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">33</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/daniel-l-sanchez-a5016864/" style="text-decoration:none;color:inherit"><strong>Daniel L. Sanchez</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">60</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of California, Berkeley</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">34</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/rafael-m-santos-a5100699/" style="text-decoration:none;color:inherit"><strong>Rafael M. Santos</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">25</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Guelph</td><td style="padding:0.4rem 0.5rem">Canada</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">35</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/radu-custelcean-a5064099/" style="text-decoration:none;color:inherit"><strong>Radu Custelcean</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">1</td><td style="padding:0.4rem 0.5rem;text-align:center">54</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Oak Ridge National Laboratory</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">36</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/david-p-keller-a5068205/" style="text-decoration:none;color:inherit"><strong>David P. Keller</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">86</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">GEOMAR Helmholtz Centre for Ocean Research Kiel</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">37</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/chad-m-baum-a5057828/" style="text-decoration:none;color:inherit"><strong>Chad M. Baum</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">36</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Aarhus University</td><td style="padding:0.4rem 0.5rem">Denmark</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">38</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jihua-liu-a5100629/" style="text-decoration:none;color:inherit"><strong>Jihua Liu</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Shandong University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">39</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/bruno-glaser-a5027366/" style="text-decoration:none;color:inherit"><strong>Bruno Glaser</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">48</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Martin Luther University Halle-Wittenberg</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">40</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/matthew-gidden-a5012881/" style="text-decoration:none;color:inherit"><strong>Matthew Gidden</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">81</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Climate Analytics</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">41</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/oliver-geden-a5016996/" style="text-decoration:none;color:inherit"><strong>Oliver Geden</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">60</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Stiftung Wissenschaft und Politik, German Insti…</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">42</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jordi-sardans-a5061849/" style="text-decoration:none;color:inherit"><strong>Jordi Sardans</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">89</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">CREAF - Centre de Recerca Ecològica i Aplicacio…</td><td style="padding:0.4rem 0.5rem">Spain</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">43</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ke-sun-a5066774/" style="text-decoration:none;color:inherit"><strong>Ke Sun</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">54</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Beijing Normal University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">44</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/michael-d-tyka-a5073201/" style="text-decoration:none;color:inherit"><strong>Michael D. Tyka</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">1</td><td style="padding:0.4rem 0.5rem;text-align:center">40</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Google (United States)</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">45</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/dongyeun-koh-a5082658/" style="text-decoration:none;color:inherit"><strong>Dong‐Yeun Koh</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">58</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Korea Advanced Institute of Science and Technology</td><td style="padding:0.4rem 0.5rem">South Korea</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">46</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/hamed-sanei-a5054476/" style="text-decoration:none;color:inherit"><strong>Hamed Sanei</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">37</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Aarhus University</td><td style="padding:0.4rem 0.5rem">Denmark</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">47</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/l-jiang-a5071854/" style="text-decoration:none;color:inherit"><strong>L. Jiang</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">48</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Zhejiang University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">48</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/david-t-ho-a5080281/" style="text-decoration:none;color:inherit"><strong>David T. Ho</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">52</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Hawaiʻi at Mānoa</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">49</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/shuai-deng-a5068203/" style="text-decoration:none;color:inherit"><strong>Shuai Deng</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">49</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Tianjin University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">50</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/arthur-vienne-a5086565/" style="text-decoration:none;color:inherit"><strong>Arthur Vienne</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">67</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Antwerp</td><td style="padding:0.4rem 0.5rem">Belgium</td></tr>
</tbody></table></div>

---

## Research Communities by CDR Method

A community is a cluster in the co-authorship network: researchers who publish with each other far more than with the rest of the census (Louvain method on the weighted co-author graph). 50 communities were found; the three largest per pathway are shown. Each card names the community's size, the share of its members whose primary pathway is the dominant one, the most common country and institution of its members, and its most connected members among the researchers with a profile page.


## Biochar

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 36: Biochar, 406 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 86% of the members work mainly on Biochar · 81% are based in China · most common institution: Chinese Academy of Sciences</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jordi-sardans-a5061849/">Jordi Sardans</a>, <a href="/cdr-researcher-census/researchers/ke-sun-a5066774/">Ke Sun</a>, <a href="/cdr-researcher-census/researchers/josep-penuelas-a5016893/">Josep Peñuelas</a>, <a href="/cdr-researcher-census/researchers/yalan-chen-a5007453/">Yalan Chen</a>, <a href="/cdr-researcher-census/researchers/yunying-fang-a5005260/">Yunying Fang</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 46: Biochar, 273 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 80% of the members work mainly on Biochar · 23% are based in Germany · most common institution: University of Nottingham</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/nikolas-hagemann-a5062868/">Nikolas Hagemann</a>, <a href="/cdr-researcher-census/researchers/bruno-glaser-a5027366/">Bruno Glaser</a>, <a href="/cdr-researcher-census/researchers/hanspeter-schmidt-a5065464/">Hans‐Peter Schmidt</a>, <a href="/cdr-researcher-census/researchers/jens-leifeld-a5078135/">Jens Leifeld</a>, <a href="/cdr-researcher-census/researchers/claudia-kammann-a5061014/">Claudia Kammann</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 31: Biochar, 272 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 91% of the members work mainly on Biochar · 69% are based in China · most common institution: Northwest A&F University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/kadambot-h-m-siddique-a5082109/">Kadambot H. M. Siddique</a>, <a href="/cdr-researcher-census/researchers/zhongyi-qu-a5031916/">Zhongyi Qu</a>, <a href="/cdr-researcher-census/researchers/nanthi-bolan-a5007065/">Nanthi Bolan</a> and 7 more without a profile page</p>
</div>

## Cross-cutting CDR

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 30: Cross-cutting CDR, 310 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span> 47% of the members work mainly on Cross-cutting CDR · 23% are based in United Kingdom · most common institution: International Institute for Applied Systems Analysis</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/mathias-fridahl-a5081929/">Mathias Fridahl</a>, <a href="/cdr-researcher-census/researchers/benjamin-k-sovacool-a5088822/">Benjamin K. Sovacool</a>, <a href="/cdr-researcher-census/researchers/chad-m-baum-a5057828/">Chad M. Baum</a>, <a href="/cdr-researcher-census/researchers/matthew-gidden-a5012881/">Matthew Gidden</a>, <a href="/cdr-researcher-census/researchers/oliver-geden-a5016996/">Oliver Geden</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 6: Cross-cutting CDR, 234 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span> 56% of the members work mainly on Cross-cutting CDR · 22% are based in Germany · most common institution: ETH Zurich</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/sabine-fuss-a5011197/">Sabine Fuss</a>, <a href="/cdr-researcher-census/researchers/mark-workman-a5041613/">Mark Workman</a>, <a href="/cdr-researcher-census/researchers/joeri-rogelj-a5017820/">Joeri Rogelj</a>, <a href="/cdr-researcher-census/researchers/liam-a-bullock-a5076444/">Liam A. Bullock</a>, <a href="/cdr-researcher-census/researchers/aidong-yang-a5067371/">Aidong Yang</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 63: Cross-cutting CDR, 218 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">Cross-cutting CDR</span> 44% of the members work mainly on Cross-cutting CDR · 44% are based in United States · most common institution: Tianjin University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jay-fuhrman-a5034052/">Jay Fuhrman</a>, <a href="/cdr-researcher-census/researchers/haewon-mcjeon-a5062879/">Haewon McJeon</a>, <a href="/cdr-researcher-census/researchers/jeffrey-dankwa-ampah-a5044399/">Jeffrey Dankwa Ampah</a>, <a href="/cdr-researcher-census/researchers/humphrey-adun-a5027923/">Humphrey Adun</a>, <a href="/cdr-researcher-census/researchers/steven-j-davis-a5021527/">Steven J. Davis</a> and 5 more without a profile page</p>
</div>

## Ocean CDR

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 59: Ocean CDR, 284 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 95% of the members work mainly on Ocean CDR · 49% are based in United States · most common institution: Pacific Northwest National Laboratory</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/michael-d-tyka-a5073201/">Michael D. Tyka</a>, <a href="/cdr-researcher-census/researchers/david-t-ho-a5080281/">David T. Ho</a>, <a href="/cdr-researcher-census/researchers/chinmayee-v-subban-a5062579/">Chinmayee V. Subban</a>, <a href="/cdr-researcher-census/researchers/matthew-d-eisaman-a5005365/">Matthew D. Eisaman</a>, <a href="/cdr-researcher-census/researchers/matthew-c-long-a5055580/">Matthew C. Long</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 53: Ocean CDR, 281 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 89% of the members work mainly on Ocean CDR · 64% are based in China · most common institution: Shandong University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jihua-liu-a5100629/">Jihua Liu</a>, <a href="/cdr-researcher-census/researchers/nianzhi-jiao-a5024666/">Nianzhi Jiao</a>, <a href="/cdr-researcher-census/researchers/yongyu-zhang-a5073152/">Yongyu Zhang</a>, <a href="/cdr-researcher-census/researchers/yubin-hu-a5040781/">Yubin Hu</a>, <a href="/cdr-researcher-census/researchers/liwen-zheng-a5081995/">Liwen Zheng</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 58: Ocean CDR, 249 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 49% of the members work mainly on Ocean CDR · 19% are based in United Kingdom · most common institution: Heriot-Watt University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/phil-renforth-a5011758/">Phil Renforth</a>, <a href="/cdr-researcher-census/researchers/mijndert-van-der-spek-a5062642/">Mijndert van der Spek</a>, <a href="/cdr-researcher-census/researchers/spyros-foteinis-a5057305/">Spyros Foteinis</a>, <a href="/cdr-researcher-census/researchers/susana-garcia-a5044341/">Susana García</a>, <a href="/cdr-researcher-census/researchers/john-f-young-a5108406/">John F. Young</a> and 5 more without a profile page</p>
</div>

## Enhanced Weathering

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 15: Enhanced Weathering, 315 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 80% of the members work mainly on Enhanced Weathering · 45% are based in United States · most common institution: Yale University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/noah-j-planavsky-a5031830/">Noah J. Planavsky</a>, <a href="/cdr-researcher-census/researchers/david-j-beerling-a5073877/">David J. Beerling</a>, <a href="/cdr-researcher-census/researchers/christopher-t-reinhard-a5061963/">Christopher T. Reinhard</a>, <a href="/cdr-researcher-census/researchers/tim-jesper-suhrhoff-a5081686/">Tim Jesper Suhrhoff</a>, <a href="/cdr-researcher-census/researchers/yoshiki-kanzaki-a5017547/">Yoshiki Kanzaki</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 10: Enhanced Weathering, 209 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 46% of the members work mainly on Enhanced Weathering · 62% are based in China · most common institution: Chinese Academy of Sciences</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/philippe-ciais-a5070378/">Philippe Ciais</a>, <a href="/cdr-researcher-census/researchers/daniel-s-goll-a5063381/">Daniel S. Goll</a>, <a href="/cdr-researcher-census/researchers/yunting-fang-a5012369/">Yunting Fang</a>, <a href="/cdr-researcher-census/researchers/wei-li-a5100318/">Wei Li</a>, <a href="/cdr-researcher-census/researchers/ang-wang-a5055145/">Ang Wang</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 3: Enhanced Weathering, 164 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 41% of the members work mainly on Enhanced Weathering · 25% are based in Canada · most common institution: University of Alberta</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/ian-power-a5058336/">Ian Power</a>, <a href="/cdr-researcher-census/researchers/rafael-m-santos-a5100699/">Rafael M. Santos</a>, <a href="/cdr-researcher-census/researchers/sasha-wilson-a5073578/">Sasha Wilson</a>, <a href="/cdr-researcher-census/researchers/carlos-paulo-a5077581/">Carlos Paulo</a>, <a href="/cdr-researcher-census/researchers/yi-wai-chiang-a5024380/">Yi Wai Chiang</a> and 5 more without a profile page</p>
</div>

## BECCS

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 29: BECCS, 245 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 29% of the members work mainly on BECCS · 62% are based in United States · most common institution: North Carolina State University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/daniel-l-sanchez-a5016864/">Daniel L. Sanchez</a>, <a href="/cdr-researcher-census/researchers/william-joe-sagues-a5008564/">William Joe Sagues</a>, <a href="/cdr-researcher-census/researchers/benjamin-z-houlton-a5072170/">Benjamin Z. Houlton</a>, <a href="/cdr-researcher-census/researchers/corinne-d-scown-a5018132/">Corinne D. Scown</a>, <a href="/cdr-researcher-census/researchers/ning-zeng-a5081386/">Ning Zeng</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 7: BECCS, 153 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 79% of the members work mainly on BECCS · 37% are based in Sweden · most common institution: Chalmers University of Technology</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/filip-johnsson-a5027528/">Filip Johnsson</a>, <a href="/cdr-researcher-census/researchers/simon-harvey-a5109635/">Simon Harvey</a>, <a href="/cdr-researcher-census/researchers/simon-roussanaly-a5006945/">Simon Roussanaly</a>, <a href="/cdr-researcher-census/researchers/rahul-anantharaman-a5061021/">Rahul Anantharaman</a>, <a href="/cdr-researcher-census/researchers/dariusz-mikielewicz-a5028768/">Dariusz Mikielewicz</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 51: BECCS, 130 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 52% of the members work mainly on BECCS · 44% are based in China · most common institution: State Key Laboratory of Coal Combustion</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/haiping-yang-a5024934/">Haiping Yang</a>, <a href="/cdr-researcher-census/researchers/alberto-abad-a5100666/">Alberto Abad</a>, <a href="/cdr-researcher-census/researchers/hanping-chen-a5007450/">Hanping Chen</a>, <a href="/cdr-researcher-census/researchers/pietro-bartocci-a5082211/">Pietro Bartocci</a>, <a href="/cdr-researcher-census/researchers/hailong-li-a5100440/">Hailong Li</a> and 5 more without a profile page</p>
</div>

## DAC

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 21: DAC, 231 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 85% of the members work mainly on DAC · 58% are based in China · most common institution: Shanghai Jiao Tong University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/xuancan-zhu-a5072713/">Xuancan Zhu</a>, <a href="/cdr-researcher-census/researchers/jia-li-a5100613/">Jia Li</a>, <a href="/cdr-researcher-census/researchers/yihe-miao-a5086130/">Yihe Miao</a>, <a href="/cdr-researcher-census/researchers/tianshu-ge-a5063310/">Tianshu Ge</a>, <a href="/cdr-researcher-census/researchers/shigenori-fujikawa-a5053164/">Shigenori Fujikawa</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 48: DAC, 218 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 89% of the members work mainly on DAC · 77% are based in United States · most common institution: Georgia Institute of Technology</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/christopher-w-jones-a5052807/">Christopher W. Jones</a>, <a href="/cdr-researcher-census/researchers/ryan-p-lively-a5021581/">Ryan P. Lively</a>, <a href="/cdr-researcher-census/researchers/matthew-j-realff-a5078923/">Matthew J. Realff</a>, <a href="/cdr-researcher-census/researchers/simon-h-pang-a5037709/">Simon H. Pang</a>, <a href="/cdr-researcher-census/researchers/david-s-sholl-a5031523/">David S. Sholl</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 19: DAC, 197 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 95% of the members work mainly on DAC · 83% are based in United States · most common institution: Oak Ridge National Laboratory</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/radu-custelcean-a5064099/">Radu Custelcean</a>, <a href="/cdr-researcher-census/researchers/diana-stamberga-a5070443/">Diāna Stamberga</a>, <a href="/cdr-researcher-census/researchers/michelle-k-kidder-a5064754/">Michelle K. Kidder</a>, <a href="/cdr-researcher-census/researchers/sean-mccoy-a5001684/">Sean McCoy</a>, <a href="/cdr-researcher-census/researchers/keju-an-a5040806/">Keju An</a> and 5 more without a profile page</p>
</div>

## Mineralization

*No research communities detected for Mineralization in this dataset.*


## Biomass Burial

*No research communities detected for Biomass Burial in this dataset.*

