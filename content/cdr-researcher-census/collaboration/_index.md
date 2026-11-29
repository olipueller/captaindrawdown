---
draft: false
hiddenInHomeList: true
title: "CDR Collaboration Atlas"
date: 2026-03-22T13:00:00+00:00
url: "/cdr-researcher-census/collaboration/"
description: "Collaboration networks across the 22,866 researchers of the CDR Researcher Census: who works with whom, which institutions connect, and where the pathways meet."
type: "page"
build:
  render: always
  list: never
  publishResources: true
---

<ul class="cd-figs" aria-label="Key figures">
<li><span><b>22,925</b> researchers with a co-author</span></li>
<li><span><b>88,459</b> co-authorship links</span></li>
<li><span><b>50</b> research communities</span></li>
<li><span><b>968</b> researchers who bridge methods</span></li>
</ul>

<p class="cd-figsnote">Who publishes with whom among the 22,866 researchers of the <a href="/cdr-researcher-census/">census</a>. Names appear only for researchers in the public top lists; everyone else is counted, not named. An experimental analysis: <a href="#about-the-atlas">how it is built and where it is weak</a>.</p>


## How the pathways connect through co-authorship {#chord}

A ribbon links two pathways; the thicker it is, the more co-author links connect their researchers.

<div id="chord-container" style="max-width:640px;margin:1.5rem auto;position:relative">
<svg id="chord-svg" viewBox="0 0 640 640" style="width:100%;height:auto"></svg>
</div>

<script>
(function(){
  const methods = ["Biochar", "DAC", "EW", "BECCS", "Ocean", "Mineral.", "Burial", "General"];
  const colors = ["#8c5a2b", "#2a7fa8", "#5e4fa2", "#6a8b1e", "#1bb5a5", "#6f6f6f", "#4e6b3a", "#a23b72"];
  const matrix = [[0, 300, 696, 631, 77, 125, 38, 244], [300, 0, 189, 717, 425, 296, 4, 924], [696, 189, 0, 167, 628, 306, 4, 297], [631, 717, 167, 0, 145, 19, 43, 807], [77, 425, 628, 145, 0, 146, 16, 604], [125, 296, 306, 19, 146, 0, 78, 35], [38, 4, 4, 43, 16, 78, 0, 40], [244, 924, 297, 807, 604, 35, 40, 0]];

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
<span style="display:flex;align-items:center;gap:6px"><span style="width:12px;height:12px;border-radius:50%;background:#a23b72;display:inline-block"></span> CDR in general</span>
</div>

<p style="text-align:center;font-family:var(--font-sans);font-size:14px;color:var(--ink-muted);margin-top:0.5rem">Hover over a ribbon to see the number of co-author links; ribbon thickness is proportional to it.</p>

## How the pathways connect

This matrix shows co-authorship links between researchers from different CDR methods. Higher numbers = more collaboration.

<div style="overflow-x:auto;margin:1.5rem 0">
<table style="border-collapse:collapse;font-size:0.82em;min-width:500px">
<tr><th style="padding:6px 8px"></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px"><abbr title="Biochar" style="text-decoration:none">Biochar</abbr></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px"><abbr title="DAC" style="text-decoration:none">DAC</abbr></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px"><abbr title="Enhanced Weathering" style="text-decoration:none">EW</abbr></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px"><abbr title="BECCS" style="text-decoration:none">BECCS</abbr></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px"><abbr title="Ocean CDR" style="text-decoration:none">Ocean</abbr></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px"><abbr title="Mineralization" style="text-decoration:none">Mineral.</abbr></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px"><abbr title="Biomass Burial" style="text-decoration:none">Burial</abbr></th>
<th style="padding:6px 4px;text-align:center;font-size:0.85em;writing-mode:vertical-lr;transform:rotate(180deg);height:80px"><abbr title="CDR in general" style="text-decoration:none">General</abbr></th>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Biochar</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ Biochar: 30,923">31k</td>
<td style="padding:4px;text-align:center;background:rgb(190,196,222);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ DAC: 300">300</td>
<td style="padding:4px;text-align:center;background:rgb(104,119,179);color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ Enhanced Weathering: 696">696</td>
<td style="padding:4px;text-align:center;background:rgb(118,132,186);color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ BECCS: 631">631</td>
<td style="padding:4px;text-align:center;background:rgb(238,240,246);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Ocean CDR: 77">77</td>
<td style="padding:4px;text-align:center;background:rgb(227,230,241);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Mineralization: 125">125</td>
<td style="padding:4px;text-align:center;background:rgb(246,247,250);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Biomass Burial: 38">38</td>
<td style="padding:4px;text-align:center;background:rgb(202,207,228);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ CDR in general: 244">244</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">DAC</td>
<td style="padding:4px;text-align:center;background:rgb(190,196,222);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Biochar: 300">300</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ DAC: 28,464">28k</td>
<td style="padding:4px;text-align:center;background:rgb(214,218,234);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Enhanced Weathering: 189">189</td>
<td style="padding:4px;text-align:center;background:rgb(99,115,177);color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ BECCS: 717">717</td>
<td style="padding:4px;text-align:center;background:rgb(163,172,209);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Ocean CDR: 425">425</td>
<td style="padding:4px;text-align:center;background:rgb(190,197,222);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Mineralization: 296">296</td>
<td style="padding:4px;text-align:center;background:rgb(254,254,254);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Biomass Burial: 4">4</td>
<td style="padding:4px;text-align:center;background:rgb(55,75,155);color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ CDR in general: 924">924</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Enhanced Weathering</td>
<td style="padding:4px;text-align:center;background:rgb(104,119,179);color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Biochar: 696">696</td>
<td style="padding:4px;text-align:center;background:rgb(214,218,234);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ DAC: 189">189</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Enhanced Weathering: 9,365">9.4k</td>
<td style="padding:4px;text-align:center;background:rgb(218,222,236);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ BECCS: 167">167</td>
<td style="padding:4px;text-align:center;background:rgb(119,132,187);color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Ocean CDR: 628">628</td>
<td style="padding:4px;text-align:center;background:rgb(188,195,221);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Mineralization: 306">306</td>
<td style="padding:4px;text-align:center;background:rgb(254,254,254);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Biomass Burial: 4">4</td>
<td style="padding:4px;text-align:center;background:rgb(190,197,222);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ CDR in general: 297">297</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">BECCS</td>
<td style="padding:4px;text-align:center;background:rgb(118,132,186);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ Biochar: 631">631</td>
<td style="padding:4px;text-align:center;background:rgb(99,115,177);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ DAC: 717">717</td>
<td style="padding:4px;text-align:center;background:rgb(218,222,236);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Enhanced Weathering: 167">167</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ BECCS: 6,224">6.2k</td>
<td style="padding:4px;text-align:center;background:rgb(223,226,239);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Ocean CDR: 145">145</td>
<td style="padding:4px;text-align:center;background:rgb(250,251,252);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Mineralization: 19">19</td>
<td style="padding:4px;text-align:center;background:rgb(245,246,250);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Biomass Burial: 43">43</td>
<td style="padding:4px;text-align:center;background:rgb(80,97,167);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ CDR in general: 807">807</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Ocean CDR</td>
<td style="padding:4px;text-align:center;background:rgb(238,240,246);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Biochar: 77">77</td>
<td style="padding:4px;text-align:center;background:rgb(163,172,209);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ DAC: 425">425</td>
<td style="padding:4px;text-align:center;background:rgb(119,132,187);color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Enhanced Weathering: 628">628</td>
<td style="padding:4px;text-align:center;background:rgb(223,226,239);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ BECCS: 145">145</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Ocean CDR: 10,540">11k</td>
<td style="padding:4px;text-align:center;background:rgb(223,226,239);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Mineralization: 146">146</td>
<td style="padding:4px;text-align:center;background:rgb(251,251,253);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Biomass Burial: 16">16</td>
<td style="padding:4px;text-align:center;background:rgb(124,137,189);color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ CDR in general: 604">604</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Mineralization</td>
<td style="padding:4px;text-align:center;background:rgb(227,230,241);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Biochar: 125">125</td>
<td style="padding:4px;text-align:center;background:rgb(190,197,222);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ DAC: 296">296</td>
<td style="padding:4px;text-align:center;background:rgb(188,195,221);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Enhanced Weathering: 306">306</td>
<td style="padding:4px;text-align:center;background:rgb(250,251,252);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ BECCS: 19">19</td>
<td style="padding:4px;text-align:center;background:rgb(223,226,239);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Ocean CDR: 146">146</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Mineralization ↔ Mineralization: 3,022">3.0k</td>
<td style="padding:4px;text-align:center;background:rgb(238,239,246);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Biomass Burial: 78">78</td>
<td style="padding:4px;text-align:center;background:rgb(247,248,251);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ CDR in general: 35">35</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Biomass Burial</td>
<td style="padding:4px;text-align:center;background:rgb(246,247,250);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Biochar: 38">38</td>
<td style="padding:4px;text-align:center;background:rgb(254,254,254);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ DAC: 4">4</td>
<td style="padding:4px;text-align:center;background:rgb(254,254,254);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Enhanced Weathering: 4">4</td>
<td style="padding:4px;text-align:center;background:rgb(245,246,250);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ BECCS: 43">43</td>
<td style="padding:4px;text-align:center;background:rgb(251,251,253);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Ocean CDR: 16">16</td>
<td style="padding:4px;text-align:center;background:rgb(238,239,246);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Mineralization: 78">78</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Biomass Burial: 453">453</td>
<td style="padding:4px;text-align:center;background:rgb(246,247,250);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ CDR in general: 40">40</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">CDR in general</td>
<td style="padding:4px;text-align:center;background:rgb(202,207,228);color:#333;min-width:50px;font-size:0.85em" title="CDR in general ↔ Biochar: 244">244</td>
<td style="padding:4px;text-align:center;background:rgb(55,75,155);color:#fff;min-width:50px;font-size:0.85em" title="CDR in general ↔ DAC: 924">924</td>
<td style="padding:4px;text-align:center;background:rgb(190,197,222);color:#333;min-width:50px;font-size:0.85em" title="CDR in general ↔ Enhanced Weathering: 297">297</td>
<td style="padding:4px;text-align:center;background:rgb(80,97,167);color:#fff;min-width:50px;font-size:0.85em" title="CDR in general ↔ BECCS: 807">807</td>
<td style="padding:4px;text-align:center;background:rgb(124,137,189);color:#fff;min-width:50px;font-size:0.85em" title="CDR in general ↔ Ocean CDR: 604">604</td>
<td style="padding:4px;text-align:center;background:rgb(247,248,251);color:#333;min-width:50px;font-size:0.85em" title="CDR in general ↔ Mineralization: 35">35</td>
<td style="padding:4px;text-align:center;background:rgb(246,247,250);color:#333;min-width:50px;font-size:0.85em" title="CDR in general ↔ Biomass Burial: 40">40</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="CDR in general ↔ CDR in general: 6,692">6.7k</td>
</tr>
</table></div>

---

## The strongest links between countries

The strongest international research partnerships in CDR, measured by co-author links: a paper counts once for every pair of its authors in the two countries, so the numbers are larger than the count of papers.

<div style="margin:1.5rem 0">
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:100%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">2,955 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">United Kingdom ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:38%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">1,119 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Australia ↔ China</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:36%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">1,050 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ United Kingdom</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:33%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">972 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Hong Kong</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:25%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">730 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">South Korea ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:21%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">634 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Germany ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:19%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">573 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Canada ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:19%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">568 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">India ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:16%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">476 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Germany ↔ United Kingdom</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:16%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">472 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Australia ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:15%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">442 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Canada ↔ China</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:14%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">426 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Singapore</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:14%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">407 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Germany</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:12%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">357 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ France</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:12%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">351 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Belgium ↔ Germany</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:11%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">325 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ South Korea</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:11%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">318 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Switzerland ↔ United Kingdom</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:11%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">316 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Japan</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:10%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">309 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Spain</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:10%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">306 links</span></div>
</div>

---

## Researchers who bridge pathways

These researchers connect the most CDR methods through their co-authorship network: the people who span biochar, DAC, ocean CDR and more. Click names to visit their researcher profile.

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
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">11</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/raymond-r-tan-a5016388/" style="text-decoration:none;color:inherit"><strong>Raymond R. Tan</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">51</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">De La Salle University</td><td style="padding:0.4rem 0.5rem">Philippines</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">12</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/matthew-j-realff-a5078923/" style="text-decoration:none;color:inherit"><strong>Matthew J. Realff</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">81</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">13</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jens-hartmann-a5019869/" style="text-decoration:none;color:inherit"><strong>Jens Hartmann</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">125</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Universität Hamburg</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">14</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/kathleen-b-aviso-a5009843/" style="text-decoration:none;color:inherit"><strong>Kathleen B. Aviso</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">42</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">De La Salle University</td><td style="padding:0.4rem 0.5rem">Philippines</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">15</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ian-power-a5058336/" style="text-decoration:none;color:inherit"><strong>Ian Power</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">58</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6f6f6f;color:#fff">Mineralization</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Trent University</td><td style="padding:0.4rem 0.5rem">Canada</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">16</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/daniel-cw-tsang-a5076771/" style="text-decoration:none;color:inherit"><strong>Daniel C.W. Tsang</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">60</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Hong Kong University of Science and Technology</td><td style="padding:0.4rem 0.5rem">Hong Kong</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">17</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/niall-mac-dowell-a5002701/" style="text-decoration:none;color:inherit"><strong>Niall Mac Dowell</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Imperial College London</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">18</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/mathias-fridahl-a5081929/" style="text-decoration:none;color:inherit"><strong>Mathias Fridahl</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">52</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Linköping University</td><td style="padding:0.4rem 0.5rem">Sweden</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">19</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/xuancan-zhu-a5072713/" style="text-decoration:none;color:inherit"><strong>Xuancan Zhu</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">67</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Shanghai Jiao Tong University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">20</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/marco-mazzotti-a5038211/" style="text-decoration:none;color:inherit"><strong>Marco Mazzotti</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">36</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">ETH Zurich</td><td style="padding:0.4rem 0.5rem">Switzerland</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">21</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/simon-h-pang-a5037709/" style="text-decoration:none;color:inherit"><strong>Simon H. Pang</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">64</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Lawrence Livermore National Laboratory</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">22</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/benjamin-k-sovacool-a5088822/" style="text-decoration:none;color:inherit"><strong>Benjamin K. Sovacool</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">37</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Boston University</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">23</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jay-fuhrman-a5034052/" style="text-decoration:none;color:inherit"><strong>Jay Fuhrman</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">93</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Joint Global Change Research Institute</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">24</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ondrej-masek-a5087096/" style="text-decoration:none;color:inherit"><strong>Ondřej Mašek</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">92</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Edinburgh</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">25</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/nikolas-hagemann-a5062868/" style="text-decoration:none;color:inherit"><strong>Nikolas Hagemann</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">84</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Ithaka Institute for Carbon Strategies</td><td style="padding:0.4rem 0.5rem">Switzerland</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">26</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/pete-smith-a5028843/" style="text-decoration:none;color:inherit"><strong>Pete Smith</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">85</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Aberdeen</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">27</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jia-li-a5100613/" style="text-decoration:none;color:inherit"><strong>Jia Li</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">58</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Lingnan University</td><td style="padding:0.4rem 0.5rem">Hong Kong</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">28</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/t-alan-hatton-a5046348/" style="text-decoration:none;color:inherit"><strong>T. Alan Hatton</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">47</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Massachusetts Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">29</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/mijndert-van-der-spek-a5062642/" style="text-decoration:none;color:inherit"><strong>Mijndert van der Spek</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">70</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Heriot-Watt University</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">30</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/sabine-fuss-a5011197/" style="text-decoration:none;color:inherit"><strong>Sabine Fuss</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">57</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Potsdam Institute for Climate Impact Research</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">31</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/spyros-foteinis-a5057305/" style="text-decoration:none;color:inherit"><strong>Spyros Foteinis</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">89</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Heriot-Watt University</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">32</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/wilfried-rickels-a5020112/" style="text-decoration:none;color:inherit"><strong>Wilfried Rickels</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">43</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Kiel Institute for the World Economy</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">33</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/daniel-l-sanchez-a5016864/" style="text-decoration:none;color:inherit"><strong>Daniel L. Sanchez</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">60</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of California, Berkeley</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">34</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/rafael-m-santos-a5100699/" style="text-decoration:none;color:inherit"><strong>Rafael M. Santos</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">25</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Guelph</td><td style="padding:0.4rem 0.5rem">Canada</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">35</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/radu-custelcean-a5064099/" style="text-decoration:none;color:inherit"><strong>Radu Custelcean</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">1</td><td style="padding:0.4rem 0.5rem;text-align:center">54</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Oak Ridge National Laboratory</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">36</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/david-p-keller-a5068205/" style="text-decoration:none;color:inherit"><strong>David P. Keller</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">86</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">GEOMAR Helmholtz Centre for Ocean Research Kiel</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">37</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/chad-m-baum-a5057828/" style="text-decoration:none;color:inherit"><strong>Chad M. Baum</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">36</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Aarhus University</td><td style="padding:0.4rem 0.5rem">Denmark</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">38</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jihua-liu-a5100629/" style="text-decoration:none;color:inherit"><strong>Jihua Liu</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Shandong University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">39</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/bruno-glaser-a5027366/" style="text-decoration:none;color:inherit"><strong>Bruno Glaser</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">48</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Martin Luther University Halle-Wittenberg</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">40</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/matthew-gidden-a5012881/" style="text-decoration:none;color:inherit"><strong>Matthew Gidden</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">81</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Climate Analytics</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">41</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/oliver-geden-a5016996/" style="text-decoration:none;color:inherit"><strong>Oliver Geden</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">60</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Stiftung Wissenschaft und Politik, German Insti…</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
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

## Research communities by pathway

A community is a cluster in the co-authorship network: researchers who publish with each other far more than with the rest of the census (Louvain method on the weighted co-author graph). The method finds many small clusters; the 50 largest communities are kept, and the three largest per pathway are shown. Each card names the community's size, the share of its members whose primary pathway is the dominant one, the most common country and institution of its members, and its most connected members among the researchers with a profile page.


## Biochar

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 36: Biochar, 406 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 85% of the members work mainly on Biochar · 80% are based in China · most common institution: Zhejiang A & F University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jordi-sardans-a5061849/">Jordi Sardans</a>, <a href="/cdr-researcher-census/researchers/ke-sun-a5066774/">Ke Sun</a>, <a href="/cdr-researcher-census/researchers/josep-penuelas-a5016893/">Josep Peñuelas</a>, <a href="/cdr-researcher-census/researchers/yalan-chen-a5007453/">Yalan Chen</a>, <a href="/cdr-researcher-census/researchers/yunying-fang-a5005260/">Yunying Fang</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 46: Biochar, 273 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 78% of the members work mainly on Biochar · 23% are based in Germany · most common institution: University of Nottingham</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/nikolas-hagemann-a5062868/">Nikolas Hagemann</a>, <a href="/cdr-researcher-census/researchers/bruno-glaser-a5027366/">Bruno Glaser</a>, <a href="/cdr-researcher-census/researchers/hanspeter-schmidt-a5065464/">Hans‐Peter Schmidt</a>, <a href="/cdr-researcher-census/researchers/jens-leifeld-a5078135/">Jens Leifeld</a>, <a href="/cdr-researcher-census/researchers/claudia-kammann-a5061014/">Claudia Kammann</a> and 4 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 31: Biochar, 272 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 89% of the members work mainly on Biochar · 69% are based in China · most common institution: Northwest A&F University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/kadambot-h-m-siddique-a5082109/">Kadambot H. M. Siddique</a>, <a href="/cdr-researcher-census/researchers/zhongyi-qu-a5031916/">Zhongyi Qu</a>, <a href="/cdr-researcher-census/researchers/nanthi-bolan-a5007065/">Nanthi Bolan</a></p>
</div>

## CDR in general

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 30: CDR in general, 310 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span> 42% of the members work mainly on CDR in general · 23% are based in United Kingdom · most common institution: International Institute for Applied Systems Analysis</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/mathias-fridahl-a5081929/">Mathias Fridahl</a>, <a href="/cdr-researcher-census/researchers/benjamin-k-sovacool-a5088822/">Benjamin K. Sovacool</a>, <a href="/cdr-researcher-census/researchers/chad-m-baum-a5057828/">Chad M. Baum</a>, <a href="/cdr-researcher-census/researchers/matthew-gidden-a5012881/">Matthew Gidden</a>, <a href="/cdr-researcher-census/researchers/oliver-geden-a5016996/">Oliver Geden</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 6: CDR in general, 234 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span> 56% of the members work mainly on CDR in general · 23% are based in Germany · most common institution: Potsdam Institute for Climate Impact Research</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/sabine-fuss-a5011197/">Sabine Fuss</a>, <a href="/cdr-researcher-census/researchers/mark-workman-a5041613/">Mark Workman</a>, <a href="/cdr-researcher-census/researchers/joeri-rogelj-a5017820/">Joeri Rogelj</a>, <a href="/cdr-researcher-census/researchers/liam-a-bullock-a5076444/">Liam A. Bullock</a>, <a href="/cdr-researcher-census/researchers/aidong-yang-a5067371/">Aidong Yang</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 63: CDR in general, 218 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span> 46% of the members work mainly on CDR in general · 44% are based in United States · most common institution: Tianjin University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jay-fuhrman-a5034052/">Jay Fuhrman</a>, <a href="/cdr-researcher-census/researchers/haewon-mcjeon-a5062879/">Haewon McJeon</a>, <a href="/cdr-researcher-census/researchers/jeffrey-dankwa-ampah-a5044399/">Jeffrey Dankwa Ampah</a>, <a href="/cdr-researcher-census/researchers/humphrey-adun-a5027923/">Humphrey Adun</a>, <a href="/cdr-researcher-census/researchers/andres-f-clarens-a5019693/">Andrés F. Clarens</a> and 3 more without a profile page</p>
</div>

## Ocean CDR

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 59: Ocean CDR, 284 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 84% of the members work mainly on Ocean CDR · 46% are based in United States · most common institution: Pacific Northwest National Laboratory</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/michael-d-tyka-a5073201/">Michael D. Tyka</a>, <a href="/cdr-researcher-census/researchers/david-t-ho-a5080281/">David T. Ho</a>, <a href="/cdr-researcher-census/researchers/chinmayee-v-subban-a5062579/">Chinmayee V. Subban</a>, <a href="/cdr-researcher-census/researchers/matthew-d-eisaman-a5005365/">Matthew D. Eisaman</a>, <a href="/cdr-researcher-census/researchers/matthew-c-long-a5055580/">Matthew C. Long</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 53: Ocean CDR, 281 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 63% of the members work mainly on Ocean CDR · 55% are based in China · most common institution: Shandong University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jihua-liu-a5100629/">Jihua Liu</a>, <a href="/cdr-researcher-census/researchers/yubin-hu-a5040781/">Yubin Hu</a>, <a href="/cdr-researcher-census/researchers/liwen-zheng-a5081995/">Liwen Zheng</a>, <a href="/cdr-researcher-census/researchers/wei-fan-a5101681/">Wei Fan</a>, <a href="/cdr-researcher-census/researchers/wen-zhuang-a5017591/">Wen Zhuang</a></p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 58: Ocean CDR, 249 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 42% of the members work mainly on Ocean CDR · 19% are based in United Kingdom · most common institution: Heriot-Watt University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/phil-renforth-a5011758/">Phil Renforth</a>, <a href="/cdr-researcher-census/researchers/mijndert-van-der-spek-a5062642/">Mijndert van der Spek</a>, <a href="/cdr-researcher-census/researchers/spyros-foteinis-a5057305/">Spyros Foteinis</a>, <a href="/cdr-researcher-census/researchers/susana-garcia-a5044341/">Susana García</a>, <a href="/cdr-researcher-census/researchers/john-f-young-a5108406/">John F. Young</a> and 5 more without a profile page</p>
</div>

## Enhanced Weathering

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 15: Enhanced Weathering, 315 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 76% of the members work mainly on Enhanced Weathering · 43% are based in United States · most common institution: Yale University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/noah-j-planavsky-a5031830/">Noah J. Planavsky</a>, <a href="/cdr-researcher-census/researchers/david-j-beerling-a5073877/">David J. Beerling</a>, <a href="/cdr-researcher-census/researchers/christopher-t-reinhard-a5061963/">Christopher T. Reinhard</a>, <a href="/cdr-researcher-census/researchers/tim-jesper-suhrhoff-a5081686/">Tim Jesper Suhrhoff</a>, <a href="/cdr-researcher-census/researchers/yoshiki-kanzaki-a5017547/">Yoshiki Kanzaki</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 10: Enhanced Weathering, 209 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 46% of the members work mainly on Enhanced Weathering · 60% are based in China · most common institution: Chinese Academy of Sciences</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/philippe-ciais-a5070378/">Philippe Ciais</a>, <a href="/cdr-researcher-census/researchers/daniel-s-goll-a5063381/">Daniel S. Goll</a>, <a href="/cdr-researcher-census/researchers/yunting-fang-a5012369/">Yunting Fang</a>, <a href="/cdr-researcher-census/researchers/wei-li-a5100318/">Wei Li</a>, <a href="/cdr-researcher-census/researchers/ang-wang-a5055145/">Ang Wang</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 3: Enhanced Weathering, 164 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 39% of the members work mainly on Enhanced Weathering · 24% are based in Canada · most common institution: University of Alberta</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/ian-power-a5058336/">Ian Power</a>, <a href="/cdr-researcher-census/researchers/rafael-m-santos-a5100699/">Rafael M. Santos</a>, <a href="/cdr-researcher-census/researchers/sasha-wilson-a5073578/">Sasha Wilson</a>, <a href="/cdr-researcher-census/researchers/carlos-paulo-a5077581/">Carlos Paulo</a>, <a href="/cdr-researcher-census/researchers/yi-wai-chiang-a5024380/">Yi Wai Chiang</a> and 5 more without a profile page</p>
</div>

## BECCS

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 29: BECCS, 245 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 27% of the members work mainly on BECCS · 60% are based in United States · most common institution: North Carolina State University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/daniel-l-sanchez-a5016864/">Daniel L. Sanchez</a>, <a href="/cdr-researcher-census/researchers/william-joe-sagues-a5008564/">William Joe Sagues</a>, <a href="/cdr-researcher-census/researchers/benjamin-z-houlton-a5072170/">Benjamin Z. Houlton</a>, <a href="/cdr-researcher-census/researchers/corinne-d-scown-a5018132/">Corinne D. Scown</a>, <a href="/cdr-researcher-census/researchers/ning-zeng-a5081386/">Ning Zeng</a> and 4 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 7: BECCS, 153 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 70% of the members work mainly on BECCS · 30% are based in Sweden · most common institution: Chalmers University of Technology</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/filip-johnsson-a5027528/">Filip Johnsson</a>, <a href="/cdr-researcher-census/researchers/simon-harvey-a5109635/">Simon Harvey</a>, <a href="/cdr-researcher-census/researchers/simon-roussanaly-a5006945/">Simon Roussanaly</a>, <a href="/cdr-researcher-census/researchers/rahul-anantharaman-a5061021/">Rahul Anantharaman</a>, <a href="/cdr-researcher-census/researchers/dariusz-mikielewicz-a5028768/">Dariusz Mikielewicz</a> and 4 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 51: BECCS, 130 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 48% of the members work mainly on BECCS · 45% are based in China · most common institution: State Key Laboratory of Coal Combustion</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/haiping-yang-a5024934/">Haiping Yang</a>, <a href="/cdr-researcher-census/researchers/alberto-abad-a5100666/">Alberto Abad</a>, <a href="/cdr-researcher-census/researchers/hanping-chen-a5007450/">Hanping Chen</a>, <a href="/cdr-researcher-census/researchers/pietro-bartocci-a5082211/">Pietro Bartocci</a>, <a href="/cdr-researcher-census/researchers/hailong-li-a5100440/">Hailong Li</a> and 5 more without a profile page</p>
</div>

## DAC

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 21: DAC, 231 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 70% of the members work mainly on DAC · 50% are based in China · most common institution: Shanghai Jiao Tong University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/xuancan-zhu-a5072713/">Xuancan Zhu</a>, <a href="/cdr-researcher-census/researchers/jia-li-a5100613/">Jia Li</a>, <a href="/cdr-researcher-census/researchers/yihe-miao-a5086130/">Yihe Miao</a>, <a href="/cdr-researcher-census/researchers/tianshu-ge-a5063310/">Tianshu Ge</a>, <a href="/cdr-researcher-census/researchers/shigenori-fujikawa-a5053164/">Shigenori Fujikawa</a> and 4 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 48: DAC, 218 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 82% of the members work mainly on DAC · 74% are based in United States · most common institution: Georgia Institute of Technology</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/christopher-w-jones-a5052807/">Christopher W. Jones</a>, <a href="/cdr-researcher-census/researchers/ryan-p-lively-a5021581/">Ryan P. Lively</a>, <a href="/cdr-researcher-census/researchers/matthew-j-realff-a5078923/">Matthew J. Realff</a>, <a href="/cdr-researcher-census/researchers/simon-h-pang-a5037709/">Simon H. Pang</a>, <a href="/cdr-researcher-census/researchers/david-s-sholl-a5031523/">David S. Sholl</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 19: DAC, 197 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 91% of the members work mainly on DAC · 81% are based in United States · most common institution: Oak Ridge National Laboratory</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/radu-custelcean-a5064099/">Radu Custelcean</a>, <a href="/cdr-researcher-census/researchers/diana-stamberga-a5070443/">Diāna Stamberga</a>, <a href="/cdr-researcher-census/researchers/michelle-k-kidder-a5064754/">Michelle K. Kidder</a>, <a href="/cdr-researcher-census/researchers/sean-mccoy-a5001684/">Sean McCoy</a>, <a href="/cdr-researcher-census/researchers/keju-an-a5040806/">Keju An</a> and 3 more without a profile page</p>
</div>

## Mineralization

*No research communities detected for Mineralization in this dataset.*


## Biomass Burial

*No research communities detected for Biomass Burial in this dataset.*


<details class="cd-more" id="about-the-atlas">
<summary>How the atlas is built and where it is weak</summary>

This atlas maps the co-authorship network of the **22,866 researchers** in my CDR Researcher Census (public scope: papers since 2021 on DAC, BECCS, enhanced weathering, ocean CDR, biochar, mineralization, biomass burial and CDR in general), built from OpenAlex. The 88,459 co-authorship links show who publishes with whom across institutions and countries, and which communities bridge different carbon dioxide removal methods.

**How it was built**

1. **Co-authorship network**: every paper co-authored by CDR researchers creates a connection in the network.
2. **Louvain community detection**: algorithmic clustering finds the clusters of researchers who often publish together; the 50 largest are the communities of this page.
3. **Pathway of a community**: the most common pathway among its members. A researcher's pathway comes from the census ([method](/cdr-researcher-census/method/)).
4. **Bridge scoring**: researchers with high betweenness centrality, who span several methods and countries, are flagged as bridge researchers.

**What the terms mean**

- **Communities**: clusters of researchers who co-author papers frequently.
- **Bridges**: individuals whose position in the network connects research areas that are otherwise apart.
- **Cross-method links**: co-authorships between researchers of different pathways.

**Where it is weak**

- It rests on co-authorship data from OpenAlex, which has known problems telling authors apart.
- Community detection is algorithmic: the clusters are approximate.
- Bridge scores are network metrics, not an editorial judgment.
- The pathway of a paper is assigned by a language model that reads title and abstract.
- The data is the latest census snapshot, updated monthly.

</details>

