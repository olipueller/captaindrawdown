---
draft: false
hiddenInHomeList: true
title: "CDR Collaboration Atlas"
date: 2026-03-22T13:00:00+00:00
url: "/cdr-researcher-census/collaboration/"
description: "Collaboration networks across the 24,384 researchers of the CDR Researcher Census: who works with whom, which institutions connect, and where the pathways meet."
type: "page"
build:
  render: always
  list: never
  publishResources: true
---

<ul class="cd-figs" aria-label="Key figures">
<li><span><b>21,231</b> researchers with a co-author</span></li>
<li><span><b>81,668</b> co-authorship links</span></li>
<li><span><b>50</b> research communities</span></li>
<li><span><b>869</b> researchers who bridge methods</span></li>
</ul>

<p class="cd-figsnote">Who publishes with whom among the 24,384 researchers of the <a href="/cdr-researcher-census/">census</a>. Names appear only for researchers in the public top lists; everyone else is counted, not named. An experimental analysis: <a href="#about-the-atlas">how it is built and where it is weak</a>.</p>


## How the pathways connect through co-authorship {#chord}

A ribbon links two pathways; the thicker it is, the more co-author links connect their researchers.

<div id="chord-container" style="max-width:640px;margin:1.5rem auto;position:relative">
<svg id="chord-svg" viewBox="0 0 640 640" style="width:100%;height:auto"></svg>
</div>

<script>
(function(){
  const methods = ["Biochar", "DAC", "EW", "BECCS", "Ocean", "Mineral.", "Burial", "General"];
  const colors = ["#8c5a2b", "#2a7fa8", "#5e4fa2", "#6a8b1e", "#1bb5a5", "#6f6f6f", "#4e6b3a", "#a23b72"];
  const matrix = [[0, 271, 694, 588, 95, 121, 32, 208], [271, 0, 181, 646, 386, 461, 5, 859], [694, 181, 0, 161, 541, 341, 7, 294], [588, 646, 161, 0, 135, 31, 47, 724], [95, 386, 541, 135, 0, 202, 9, 519], [121, 461, 341, 31, 202, 0, 47, 46], [32, 5, 7, 47, 9, 47, 0, 32], [208, 859, 294, 724, 519, 46, 32, 0]];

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
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ Biochar: 30,618">31k</td>
<td style="padding:4px;text-align:center;background:rgb(191,198,223);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ DAC: 271">271</td>
<td style="padding:4px;text-align:center;background:rgb(93,109,174);color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ Enhanced Weathering: 694">694</td>
<td style="padding:4px;text-align:center;background:rgb(118,131,186);color:#fff;min-width:50px;font-size:0.85em" title="Biochar ↔ BECCS: 588">588</td>
<td style="padding:4px;text-align:center;background:rgb(232,235,243);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Ocean CDR: 95">95</td>
<td style="padding:4px;text-align:center;background:rgb(226,229,240);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Mineralization: 121">121</td>
<td style="padding:4px;text-align:center;background:rgb(247,248,251);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ Biomass Burial: 32">32</td>
<td style="padding:4px;text-align:center;background:rgb(206,211,230);color:#333;min-width:50px;font-size:0.85em" title="Biochar ↔ CDR in general: 208">208</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">DAC</td>
<td style="padding:4px;text-align:center;background:rgb(191,198,223);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Biochar: 271">271</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ DAC: 25,436">25k</td>
<td style="padding:4px;text-align:center;background:rgb(212,217,233);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Enhanced Weathering: 181">181</td>
<td style="padding:4px;text-align:center;background:rgb(104,119,179);color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ BECCS: 646">646</td>
<td style="padding:4px;text-align:center;background:rgb(165,174,210);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Ocean CDR: 386">386</td>
<td style="padding:4px;text-align:center;background:rgb(147,158,201);color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ Mineralization: 461">461</td>
<td style="padding:4px;text-align:center;background:rgb(253,253,254);color:#333;min-width:50px;font-size:0.85em" title="DAC ↔ Biomass Burial: 5">5</td>
<td style="padding:4px;text-align:center;background:rgb(55,75,155);color:#fff;min-width:50px;font-size:0.85em" title="DAC ↔ CDR in general: 859">859</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Enhanced Weathering</td>
<td style="padding:4px;text-align:center;background:rgb(93,109,174);color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Biochar: 694">694</td>
<td style="padding:4px;text-align:center;background:rgb(212,217,233);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ DAC: 181">181</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Enhanced Weathering: 8,747">8.7k</td>
<td style="padding:4px;text-align:center;background:rgb(217,221,236);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ BECCS: 161">161</td>
<td style="padding:4px;text-align:center;background:rgb(129,141,192);color:#fff;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Ocean CDR: 541">541</td>
<td style="padding:4px;text-align:center;background:rgb(175,183,215);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Mineralization: 341">341</td>
<td style="padding:4px;text-align:center;background:rgb(253,253,254);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ Biomass Burial: 7">7</td>
<td style="padding:4px;text-align:center;background:rgb(186,193,220);color:#333;min-width:50px;font-size:0.85em" title="Enhanced Weathering ↔ CDR in general: 294">294</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">BECCS</td>
<td style="padding:4px;text-align:center;background:rgb(118,131,186);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ Biochar: 588">588</td>
<td style="padding:4px;text-align:center;background:rgb(104,119,179);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ DAC: 646">646</td>
<td style="padding:4px;text-align:center;background:rgb(217,221,236);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Enhanced Weathering: 161">161</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ BECCS: 5,955">6.0k</td>
<td style="padding:4px;text-align:center;background:rgb(223,226,239);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Ocean CDR: 135">135</td>
<td style="padding:4px;text-align:center;background:rgb(247,248,251);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Mineralization: 31">31</td>
<td style="padding:4px;text-align:center;background:rgb(244,245,249);color:#333;min-width:50px;font-size:0.85em" title="BECCS ↔ Biomass Burial: 47">47</td>
<td style="padding:4px;text-align:center;background:rgb(86,103,170);color:#fff;min-width:50px;font-size:0.85em" title="BECCS ↔ CDR in general: 724">724</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Ocean CDR</td>
<td style="padding:4px;text-align:center;background:rgb(232,235,243);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Biochar: 95">95</td>
<td style="padding:4px;text-align:center;background:rgb(165,174,210);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ DAC: 386">386</td>
<td style="padding:4px;text-align:center;background:rgb(129,141,192);color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Enhanced Weathering: 541">541</td>
<td style="padding:4px;text-align:center;background:rgb(223,226,239);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ BECCS: 135">135</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Ocean CDR: 9,455">9.5k</td>
<td style="padding:4px;text-align:center;background:rgb(207,212,231);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Mineralization: 202">202</td>
<td style="padding:4px;text-align:center;background:rgb(252,253,253);color:#333;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ Biomass Burial: 9">9</td>
<td style="padding:4px;text-align:center;background:rgb(134,146,194);color:#fff;min-width:50px;font-size:0.85em" title="Ocean CDR ↔ CDR in general: 519">519</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Mineralization</td>
<td style="padding:4px;text-align:center;background:rgb(226,229,240);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Biochar: 121">121</td>
<td style="padding:4px;text-align:center;background:rgb(147,158,201);color:#fff;min-width:50px;font-size:0.85em" title="Mineralization ↔ DAC: 461">461</td>
<td style="padding:4px;text-align:center;background:rgb(175,183,215);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Enhanced Weathering: 341">341</td>
<td style="padding:4px;text-align:center;background:rgb(247,248,251);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ BECCS: 31">31</td>
<td style="padding:4px;text-align:center;background:rgb(207,212,231);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Ocean CDR: 202">202</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Mineralization ↔ Mineralization: 3,189">3.2k</td>
<td style="padding:4px;text-align:center;background:rgb(244,245,249);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ Biomass Burial: 47">47</td>
<td style="padding:4px;text-align:center;background:rgb(244,245,249);color:#333;min-width:50px;font-size:0.85em" title="Mineralization ↔ CDR in general: 46">46</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">Biomass Burial</td>
<td style="padding:4px;text-align:center;background:rgb(247,248,251);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Biochar: 32">32</td>
<td style="padding:4px;text-align:center;background:rgb(253,253,254);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ DAC: 5">5</td>
<td style="padding:4px;text-align:center;background:rgb(253,253,254);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Enhanced Weathering: 7">7</td>
<td style="padding:4px;text-align:center;background:rgb(244,245,249);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ BECCS: 47">47</td>
<td style="padding:4px;text-align:center;background:rgb(252,253,253);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Ocean CDR: 9">9</td>
<td style="padding:4px;text-align:center;background:rgb(244,245,249);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Mineralization: 47">47</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ Biomass Burial: 394">394</td>
<td style="padding:4px;text-align:center;background:rgb(247,248,251);color:#333;min-width:50px;font-size:0.85em" title="Biomass Burial ↔ CDR in general: 32">32</td>
</tr>
<tr><td style="padding:4px 8px;font-weight:600;white-space:nowrap;font-size:0.9em">CDR in general</td>
<td style="padding:4px;text-align:center;background:rgb(206,211,230);color:#333;min-width:50px;font-size:0.85em" title="CDR in general ↔ Biochar: 208">208</td>
<td style="padding:4px;text-align:center;background:rgb(55,75,155);color:#fff;min-width:50px;font-size:0.85em" title="CDR in general ↔ DAC: 859">859</td>
<td style="padding:4px;text-align:center;background:rgb(186,193,220);color:#333;min-width:50px;font-size:0.85em" title="CDR in general ↔ Enhanced Weathering: 294">294</td>
<td style="padding:4px;text-align:center;background:rgb(86,103,170);color:#fff;min-width:50px;font-size:0.85em" title="CDR in general ↔ BECCS: 724">724</td>
<td style="padding:4px;text-align:center;background:rgb(134,146,194);color:#fff;min-width:50px;font-size:0.85em" title="CDR in general ↔ Ocean CDR: 519">519</td>
<td style="padding:4px;text-align:center;background:rgb(244,245,249);color:#333;min-width:50px;font-size:0.85em" title="CDR in general ↔ Mineralization: 46">46</td>
<td style="padding:4px;text-align:center;background:rgb(247,248,251);color:#333;min-width:50px;font-size:0.85em" title="CDR in general ↔ Biomass Burial: 32">32</td>
<td style="padding:4px;text-align:center;background:#555;color:#fff;min-width:50px;font-size:0.85em" title="CDR in general ↔ CDR in general: 5,923">5.9k</td>
</tr>
</table></div>

---

## The strongest links between countries

The strongest international research partnerships in CDR, measured by co-author links: a paper counts once for every pair of its authors in the two countries, so the numbers are larger than the count of papers.

<div style="margin:1.5rem 0">
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:100%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">2,517 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Australia ↔ China</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:40%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">995 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">United Kingdom ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:39%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">989 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ United Kingdom</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:36%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">901 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Hong Kong</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:27%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">678 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Canada ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:21%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">540 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">South Korea ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:20%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">513 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Germany ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:20%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">509 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">India ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:17%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">431 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Canada ↔ China</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:17%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">426 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Germany ↔ United Kingdom</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:16%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">398 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Australia ↔ United States</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:15%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">374 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ France</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:14%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">342 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Germany</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:13%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">330 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Spain</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:12%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">290 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Singapore</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:12%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">290 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Belgium ↔ Germany</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:11%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">285 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ Japan</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:11%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">276 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">China ↔ South Korea</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:10%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">245 links</span></div>
<div style="display:flex;align-items:center;margin:0.4rem 0;font-family:var(--font-sans);font-size:15px;line-height:22px"><span style="width:240px;flex-shrink:0;font-weight:600;color:var(--ink)">Switzerland ↔ Germany</span><div style="height:18px;background:var(--petrol);border-radius:3px;width:10%;min-width:3px"></div><span style="margin-left:10px;color:var(--ink-muted);font-variant-numeric:tabular-nums;white-space:nowrap">244 links</span></div>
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
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">1</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/phil-renforth-a5011758/" style="text-decoration:none;color:inherit"><strong>Phil Renforth</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">7</td><td style="padding:0.4rem 0.5rem;text-align:center">167</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Heriot-Watt University</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">2</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/christopher-w-jones-a5052807/" style="text-decoration:none;color:inherit"><strong>Christopher W. Jones</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">93</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">3</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/noah-j-planavsky-a5031830/" style="text-decoration:none;color:inherit"><strong>Noah J. Planavsky</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">132</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Yale University</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">4</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ryan-p-lively-a5021581/" style="text-decoration:none;color:inherit"><strong>Ryan P. Lively</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">99</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">5</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/lennart-t-bach-a5044360/" style="text-decoration:none;color:inherit"><strong>Lennart T. Bach</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">80</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Tasmania</td><td style="padding:0.4rem 0.5rem">Australia</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">6</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/david-j-beerling-a5073877/" style="text-decoration:none;color:inherit"><strong>David J. Beerling</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">149</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Sheffield</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">7</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/andreas-oschlies-a5063745/" style="text-decoration:none;color:inherit"><strong>Andreas Oschlies</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">98</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">GEOMAR Helmholtz Centre for Ocean Research Kiel</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">8</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/raymond-r-tan-a5016388/" style="text-decoration:none;color:inherit"><strong>Raymond R. Tan</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">52</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">De La Salle University</td><td style="padding:0.4rem 0.5rem">Philippines</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">9</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/sara-vicca-a5006929/" style="text-decoration:none;color:inherit"><strong>Sara Vicca</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">118</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Antwerp</td><td style="padding:0.4rem 0.5rem">Belgium</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">10</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ulf-riebesell-a5005675/" style="text-decoration:none;color:inherit"><strong>Ulf Riebesell</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">91</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">GEOMAR Helmholtz Centre for Ocean Research Kiel</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">11</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/matthew-j-realff-a5078923/" style="text-decoration:none;color:inherit"><strong>Matthew J. Realff</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">79</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">12</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/christopher-t-reinhard-a5061963/" style="text-decoration:none;color:inherit"><strong>Christopher T. Reinhard</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">75</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Georgia Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">13</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/kathleen-b-aviso-a5009843/" style="text-decoration:none;color:inherit"><strong>Kathleen B. Aviso</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">44</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">De La Salle University</td><td style="padding:0.4rem 0.5rem">Philippines</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">14</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jens-hartmann-a5019869/" style="text-decoration:none;color:inherit"><strong>Jens Hartmann</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">121</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Universität Hamburg</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">15</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/benjamin-k-sovacool-a5088822/" style="text-decoration:none;color:inherit"><strong>Benjamin K. Sovacool</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">38</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Boston University</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">16</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/nikolas-hagemann-a5062868/" style="text-decoration:none;color:inherit"><strong>Nikolas Hagemann</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">84</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Ithaka Institute for Carbon Strategies</td><td style="padding:0.4rem 0.5rem">Switzerland</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">17</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/daniel-cw-tsang-a5076771/" style="text-decoration:none;color:inherit"><strong>Daniel C.W. Tsang</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">60</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Hong Kong University of Science and Technology</td><td style="padding:0.4rem 0.5rem">Hong Kong</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">18</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/mathias-fridahl-a5081929/" style="text-decoration:none;color:inherit"><strong>Mathias Fridahl</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">51</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Linköping University</td><td style="padding:0.4rem 0.5rem">Sweden</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">19</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/marco-mazzotti-a5038211/" style="text-decoration:none;color:inherit"><strong>Marco Mazzotti</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">36</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">ETH Zurich</td><td style="padding:0.4rem 0.5rem">Switzerland</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">20</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/niall-mac-dowell-a5002701/" style="text-decoration:none;color:inherit"><strong>Niall Mac Dowell</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">52</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Imperial College London</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">21</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ian-power-a5058336/" style="text-decoration:none;color:inherit"><strong>Ian Power</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6f6f6f;color:#fff">Mineralization</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Trent University</td><td style="padding:0.4rem 0.5rem">Canada</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">22</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/pete-smith-a5028843/" style="text-decoration:none;color:inherit"><strong>Pete Smith</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">84</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Aberdeen</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">23</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jay-fuhrman-a5034052/" style="text-decoration:none;color:inherit"><strong>Jay Fuhrman</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">91</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Joint Global Change Research Institute</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">24</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jia-li-a5100613/" style="text-decoration:none;color:inherit"><strong>Jia Li</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">54</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Lingnan University</td><td style="padding:0.4rem 0.5rem">Hong Kong</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">25</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ondrej-masek-a5087096/" style="text-decoration:none;color:inherit"><strong>Ondřej Mašek</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">82</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Edinburgh</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">26</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/chad-m-baum-a5057828/" style="text-decoration:none;color:inherit"><strong>Chad M. Baum</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">39</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Aarhus University</td><td style="padding:0.4rem 0.5rem">Denmark</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">27</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/t-alan-hatton-a5046348/" style="text-decoration:none;color:inherit"><strong>T. Alan Hatton</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">45</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Massachusetts Institute of Technology</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">28</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/simon-h-pang-a5037709/" style="text-decoration:none;color:inherit"><strong>Simon H. Pang</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">5</td><td style="padding:0.4rem 0.5rem;text-align:center">71</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Lawrence Livermore National Laboratory</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">29</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jihua-liu-a5100629/" style="text-decoration:none;color:inherit"><strong>Jihua Liu</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Shandong University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">30</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/daniel-l-sanchez-a5016864/" style="text-decoration:none;color:inherit"><strong>Daniel L. Sanchez</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">60</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of California, Berkeley</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">31</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/xuancan-zhu-a5072713/" style="text-decoration:none;color:inherit"><strong>Xuancan Zhu</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">1</td><td style="padding:0.4rem 0.5rem;text-align:center">54</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Shanghai Jiao Tong University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">32</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/mijndert-van-der-spek-a5062642/" style="text-decoration:none;color:inherit"><strong>Mijndert van der Spek</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">67</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Heriot-Watt University</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">33</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/rafael-m-santos-a5100699/" style="text-decoration:none;color:inherit"><strong>Rafael M. Santos</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">1</td><td style="padding:0.4rem 0.5rem;text-align:center">22</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Guelph</td><td style="padding:0.4rem 0.5rem">Canada</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">34</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/bruno-glaser-a5027366/" style="text-decoration:none;color:inherit"><strong>Bruno Glaser</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">1</td><td style="padding:0.4rem 0.5rem;text-align:center">47</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Martin Luther University Halle-Wittenberg</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">35</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/spyros-foteinis-a5057305/" style="text-decoration:none;color:inherit"><strong>Spyros Foteinis</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">7</td><td style="padding:0.4rem 0.5rem;text-align:center">91</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Heriot-Watt University</td><td style="padding:0.4rem 0.5rem">United Kingdom</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">36</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/jordi-sardans-a5061849/" style="text-decoration:none;color:inherit"><strong>Jordi Sardans</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">88</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">CREAF - Centre de Recerca Ecològica i Aplicacio…</td><td style="padding:0.4rem 0.5rem">Spain</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">37</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ahhyung-alissa-park-a5046175/" style="text-decoration:none;color:inherit"><strong>Ah‐Hyung Alissa Park</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">42</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of California, Los Angeles</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">38</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/radu-custelcean-a5064099/" style="text-decoration:none;color:inherit"><strong>Radu Custelcean</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">1</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Oak Ridge National Laboratory</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">39</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/sabine-fuss-a5011197/" style="text-decoration:none;color:inherit"><strong>Sabine Fuss</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">58</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Potsdam Institute for Climate Impact Research</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">40</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/ke-sun-a5066774/" style="text-decoration:none;color:inherit"><strong>Ke Sun</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Beijing Normal University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">41</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/dongyeun-koh-a5082658/" style="text-decoration:none;color:inherit"><strong>Dong‐Yeun Koh</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">57</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Korea Advanced Institute of Science and Technology</td><td style="padding:0.4rem 0.5rem">South Korea</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">42</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/josep-penuelas-a5016893/" style="text-decoration:none;color:inherit"><strong>Josep Peñuelas</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">87</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Consejo Superior de Investigaciones Científicas</td><td style="padding:0.4rem 0.5rem">Spain</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">43</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/hamed-sanei-a5054476/" style="text-decoration:none;color:inherit"><strong>Hamed Sanei</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">37</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Aarhus University</td><td style="padding:0.4rem 0.5rem">Denmark</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">44</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/david-p-keller-a5068205/" style="text-decoration:none;color:inherit"><strong>David P. Keller</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">75</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">GEOMAR Helmholtz Centre for Ocean Research Kiel</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">45</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/l-jiang-a5071854/" style="text-decoration:none;color:inherit"><strong>L. Jiang</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">49</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Zhejiang University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">46</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/philip-w-boyd-a5091179/" style="text-decoration:none;color:inherit"><strong>Philip W. Boyd</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">2</td><td style="padding:0.4rem 0.5rem;text-align:center">47</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Tasmania</td><td style="padding:0.4rem 0.5rem">Australia</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">47</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/matthew-gidden-a5012881/" style="text-decoration:none;color:inherit"><strong>Matthew Gidden</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">6</td><td style="padding:0.4rem 0.5rem;text-align:center">83</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Climate Analytics</td><td style="padding:0.4rem 0.5rem">Germany</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">48</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/yihe-miao-a5086130/" style="text-decoration:none;color:inherit"><strong>Yihe Miao</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">1</td><td style="padding:0.4rem 0.5rem;text-align:center">53</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Shanghai Jiao Tong University</td><td style="padding:0.4rem 0.5rem">China</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">49</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/david-t-ho-a5080281/" style="text-decoration:none;color:inherit"><strong>David T. Ho</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">4</td><td style="padding:0.4rem 0.5rem;text-align:center">51</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">University of Hawaiʻi at Mānoa</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
<tr style="border-bottom:1px solid var(--border)"><td style="padding:0.4rem 0.5rem">50</td><td style="padding:0.4rem 0.5rem"><a href="/cdr-researcher-census/researchers/chinmayee-v-subban-a5062579/" style="text-decoration:none;color:inherit"><strong>Chinmayee V. Subban</strong></a></td><td style="padding:0.4rem 0.5rem;text-align:center">3</td><td style="padding:0.4rem 0.5rem;text-align:center">55</td><td style="padding:0.4rem 0.5rem"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span></td><td style="padding:0.4rem 0.5rem;font-size:0.9em">Pacific Northwest National Laboratory</td><td style="padding:0.4rem 0.5rem">United States</td></tr>
</tbody></table></div>

---

## Research communities by pathway

A community is a cluster in the co-authorship network: researchers who publish with each other far more than with the rest of the census (Louvain method on the weighted co-author graph). The method finds many small clusters; the 50 largest communities are kept, and the three largest per pathway are shown. Each card names the community's size, the share of its members whose primary pathway is the dominant one, the most common country and institution of its members, and its most connected members among the researchers with a profile page.


## Biochar

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 62: Biochar, 423 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 84% of the members work mainly on Biochar · 67% are based in China · most common institution: Zhejiang A & F University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jordi-sardans-a5061849/">Jordi Sardans</a>, <a href="/cdr-researcher-census/researchers/ke-sun-a5066774/">Ke Sun</a>, <a href="/cdr-researcher-census/researchers/josep-penuelas-a5016893/">Josep Peñuelas</a>, <a href="/cdr-researcher-census/researchers/yalan-chen-a5007453/">Yalan Chen</a>, <a href="/cdr-researcher-census/researchers/yunying-fang-a5005260/">Yunying Fang</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 39: Biochar, 266 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 78% of the members work mainly on Biochar · 25% are based in Germany · most common institution: Universität Hamburg</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/nikolas-hagemann-a5062868/">Nikolas Hagemann</a>, <a href="/cdr-researcher-census/researchers/bruno-glaser-a5027366/">Bruno Glaser</a>, <a href="/cdr-researcher-census/researchers/jens-leifeld-a5078135/">Jens Leifeld</a>, <a href="/cdr-researcher-census/researchers/hanspeter-schmidt-a5065464/">Hans‐Peter Schmidt</a>, <a href="/cdr-researcher-census/researchers/claudia-kammann-a5061014/">Claudia Kammann</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 44: Biochar, 232 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#8c5a2b;color:#fff">Biochar</span> 73% of the members work mainly on Biochar · 18% are based in China · most common institution: Universidade de São Paulo</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/ondrej-masek-a5087096/">Ondřej Mašek</a>, <a href="/cdr-researcher-census/researchers/david-ac-manning-a5016005/">David A.C. Manning</a>, <a href="/cdr-researcher-census/researchers/saran-sohi-a5082861/">Saran Sohi</a>, <a href="/cdr-researcher-census/researchers/wolfram-buss-a5038598/">Wolfram Buss</a>, <a href="/cdr-researcher-census/researchers/mark-mba-wright-a5032583/">Mark Mba Wright</a> and 2 more without a profile page</p>
</div>

## CDR in general

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 14: CDR in general, 388 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span> 62% of the members work mainly on CDR in general · 24% are based in United Kingdom · most common institution: University of Oxford</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/benjamin-k-sovacool-a5088822/">Benjamin K. Sovacool</a>, <a href="/cdr-researcher-census/researchers/chad-m-baum-a5057828/">Chad M. Baum</a>, <a href="/cdr-researcher-census/researchers/sabine-fuss-a5011197/">Sabine Fuss</a>, <a href="/cdr-researcher-census/researchers/matthew-gidden-a5012881/">Matthew Gidden</a>, <a href="/cdr-researcher-census/researchers/mark-workman-a5041613/">Mark Workman</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 30: CDR in general, 225 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span> 44% of the members work mainly on CDR in general · 45% are based in United States · most common institution: Tianjin University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jay-fuhrman-a5034052/">Jay Fuhrman</a>, <a href="/cdr-researcher-census/researchers/haewon-mcjeon-a5062879/">Haewon McJeon</a>, <a href="/cdr-researcher-census/researchers/jeffrey-dankwa-ampah-a5044399/">Jeffrey Dankwa Ampah</a>, <a href="/cdr-researcher-census/researchers/humphrey-adun-a5027923/">Humphrey Adun</a>, <a href="/cdr-researcher-census/researchers/andres-f-clarens-a5019693/">Andrés F. Clarens</a> and 4 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 7: CDR in general, 81 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#a23b72;color:#fff">CDR in general</span> 100% of the members work mainly on CDR in general · 62% are based in South Korea · most common institution: Seoul National University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jongseong-kug-a5091389/">Jong‐Seong Kug</a>, <a href="/cdr-researcher-census/researchers/soonil-an-a5033866/">Soon‐Il An</a>, <a href="/cdr-researcher-census/researchers/sangwook-yeh-a5031307/">Sang‐Wook Yeh</a>, <a href="/cdr-researcher-census/researchers/jongsoo-shin-a5079999/">Jongsoo Shin</a></p>
</div>

## Ocean CDR

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 47: Ocean CDR, 265 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 83% of the members work mainly on Ocean CDR · 64% are based in United States · most common institution: Pacific Northwest National Laboratory</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/david-t-ho-a5080281/">David T. Ho</a>, <a href="/cdr-researcher-census/researchers/chinmayee-v-subban-a5062579/">Chinmayee V. Subban</a>, <a href="/cdr-researcher-census/researchers/michael-d-tyka-a5073201/">Michael D. Tyka</a>, <a href="/cdr-researcher-census/researchers/jessica-cross-a5031991/">Jessica Cross</a>, <a href="/cdr-researcher-census/researchers/matthew-c-long-a5055580/">Matthew C. Long</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 29: Ocean CDR, 233 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 38% of the members work mainly on Ocean CDR · 36% are based in Germany · most common institution: GEOMAR Helmholtz Centre for Ocean Research Kiel</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/andreas-oschlies-a5063745/">Andreas Oschlies</a>, <a href="/cdr-researcher-census/researchers/mathias-fridahl-a5081929/">Mathias Fridahl</a>, <a href="/cdr-researcher-census/researchers/david-p-keller-a5068205/">David P. Keller</a>, <a href="/cdr-researcher-census/researchers/kenneth-mollersten-a5081022/">Kenneth Möllersten</a>, <a href="/cdr-researcher-census/researchers/wilfried-rickels-a5020112/">Wilfried Rickels</a> and 3 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 12: Ocean CDR, 202 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#1bb5a5;color:#fff">Ocean CDR</span> 96% of the members work mainly on Ocean CDR · 26% are based in Germany · most common institution: University of Tasmania</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/lennart-t-bach-a5044360/">Lennart T. Bach</a>, <a href="/cdr-researcher-census/researchers/ulf-riebesell-a5005675/">Ulf Riebesell</a>, <a href="/cdr-researcher-census/researchers/philip-w-boyd-a5091179/">Philip W. Boyd</a>, <a href="/cdr-researcher-census/researchers/kai-g-schulz-a5091734/">Kai G. Schulz</a>, <a href="/cdr-researcher-census/researchers/silvan-urs-goldenberg-a5011298/">Silvan Urs Goldenberg</a> and 5 more without a profile page</p>
</div>

## Enhanced Weathering

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 8: Enhanced Weathering, 332 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 81% of the members work mainly on Enhanced Weathering · 51% are based in United States · most common institution: Yale University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/noah-j-planavsky-a5031830/">Noah J. Planavsky</a>, <a href="/cdr-researcher-census/researchers/david-j-beerling-a5073877/">David J. Beerling</a>, <a href="/cdr-researcher-census/researchers/christopher-t-reinhard-a5061963/">Christopher T. Reinhard</a>, <a href="/cdr-researcher-census/researchers/tim-jesper-suhrhoff-a5081686/">Tim Jesper Suhrhoff</a>, <a href="/cdr-researcher-census/researchers/yoshiki-kanzaki-a5017547/">Yoshiki Kanzaki</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 40: Enhanced Weathering, 187 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 51% of the members work mainly on Enhanced Weathering · 75% are based in China · most common institution: Chinese Academy of Sciences</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/daniel-s-goll-a5063381/">Daniel S. Goll</a>, <a href="/cdr-researcher-census/researchers/yunting-fang-a5012369/">Yunting Fang</a>, <a href="/cdr-researcher-census/researchers/philippe-ciais-a5070378/">Philippe Ciais</a>, <a href="/cdr-researcher-census/researchers/wei-li-a5100318/">Wei Li</a>, <a href="/cdr-researcher-census/researchers/ang-wang-a5055145/">Ang Wang</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 54: Enhanced Weathering, 158 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#5e4fa2;color:#fff">Enhanced Weathering</span> 92% of the members work mainly on Enhanced Weathering · 26% are based in Belgium · most common institution: University of Antwerp</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/sara-vicca-a5006929/">Sara Vicca</a>, <a href="/cdr-researcher-census/researchers/jens-hartmann-a5019869/">Jens Hartmann</a>, <a href="/cdr-researcher-census/researchers/arthur-vienne-a5086565/">Arthur Vienne</a>, <a href="/cdr-researcher-census/researchers/xavier-dupla-a5010537/">Xavier Dupla</a>, <a href="/cdr-researcher-census/researchers/thorben-amann-a5051923/">Thorben Amann</a> and 5 more without a profile page</p>
</div>

## BECCS

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 65: BECCS, 297 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 28% of the members work mainly on BECCS · 30% are based in United States · most common institution: ETH Zurich</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/marco-mazzotti-a5038211/">Marco Mazzotti</a>, <a href="/cdr-researcher-census/researchers/daniel-l-sanchez-a5016864/">Daniel L. Sanchez</a>, <a href="/cdr-researcher-census/researchers/william-joe-sagues-a5008564/">William Joe Sagues</a>, <a href="/cdr-researcher-census/researchers/jessica-strefler-a5056511/">Jessica Strefler</a>, <a href="/cdr-researcher-census/researchers/andre-bardow-a5054788/">André Bardow</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 16: BECCS, 176 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 58% of the members work mainly on BECCS · 27% are based in Sweden · most common institution: Chalmers University of Technology</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/filip-johnsson-a5027528/">Filip Johnsson</a>, <a href="/cdr-researcher-census/researchers/simon-harvey-a5109635/">Simon Harvey</a>, <a href="/cdr-researcher-census/researchers/elin-svensson-a5078271/">Elin Svensson</a>, <a href="/cdr-researcher-census/researchers/pawe-ziokowski-a5022146/">Paweł Ziółkowski</a>, <a href="/cdr-researcher-census/researchers/dariusz-mikielewicz-a5028768/">Dariusz Mikielewicz</a> and 3 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 37: BECCS, 113 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6a8b1e;color:#fff">BECCS</span> 56% of the members work mainly on BECCS · 45% are based in China · most common institution: State Key Laboratory of Coal Combustion</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/haiping-yang-a5024934/">Haiping Yang</a>, <a href="/cdr-researcher-census/researchers/hanping-chen-a5007450/">Hanping Chen</a>, <a href="/cdr-researcher-census/researchers/hailong-li-a5100440/">Hailong Li</a>, <a href="/cdr-researcher-census/researchers/pietro-bartocci-a5082211/">Pietro Bartocci</a>, <a href="/cdr-researcher-census/researchers/beibei-dong-a5112316/">Beibei Dong</a> and 4 more without a profile page</p>
</div>

## DAC

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 18: DAC, 279 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 38% of the members work mainly on DAC · 21% are based in United Kingdom · most common institution: Heriot-Watt University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/phil-renforth-a5011758/">Phil Renforth</a>, <a href="/cdr-researcher-census/researchers/mijndert-van-der-spek-a5062642/">Mijndert van der Spek</a>, <a href="/cdr-researcher-census/researchers/spyros-foteinis-a5057305/">Spyros Foteinis</a>, <a href="/cdr-researcher-census/researchers/aidong-yang-a5067371/">Aidong Yang</a>, <a href="/cdr-researcher-census/researchers/liam-a-bullock-a5076444/">Liam A. Bullock</a> and 5 more without a profile page</p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 41: DAC, 228 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 86% of the members work mainly on DAC · 29% are based in United States · most common institution: Korea Advanced Institute of Science and Technology</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/t-alan-hatton-a5046348/">T. Alan Hatton</a>, <a href="/cdr-researcher-census/researchers/ahhyung-alissa-park-a5046175/">Ah‐Hyung Alissa Park</a>, <a href="/cdr-researcher-census/researchers/dongyeun-koh-a5082658/">Dong‐Yeun Koh</a>, <a href="/cdr-researcher-census/researchers/aqil-jamal-a5080031/">Aqil Jamal</a>, <a href="/cdr-researcher-census/researchers/injun-park-a5065407/">Injun Park</a></p>
</div>
<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 23: DAC, 222 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#2a7fa8;color:#fff">DAC</span> 81% of the members work mainly on DAC · 69% are based in China · most common institution: Shanghai Jiao Tong University</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/jia-li-a5100613/">Jia Li</a>, <a href="/cdr-researcher-census/researchers/xuancan-zhu-a5072713/">Xuancan Zhu</a>, <a href="/cdr-researcher-census/researchers/yihe-miao-a5086130/">Yihe Miao</a>, <a href="/cdr-researcher-census/researchers/tianshu-ge-a5063310/">Tianshu Ge</a>, <a href="/cdr-researcher-census/researchers/liang-huang-a5101884/">Liang Huang</a> and 4 more without a profile page</p>
</div>

## Mineralization

<div style="background:var(--surface-2);border-radius:8px;padding:1rem 1.2rem;margin:0.8rem 0">
<h3 style="margin:0 0 0.5rem 0;font-size:1em">Community 43: Mineralization, 171 researchers</h3>
<p style="margin:0 0 0.4rem;font-family:var(--font-sans);font-size:15px;line-height:22px;color:var(--ink)"><span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:0.75em;font-weight:600;background:#6f6f6f;color:#fff">Mineralization</span> 43% of the members work mainly on Mineralization · 27% are based in Australia · most common institution: Commonwealth Scientific and Industrial Research Orga…</p>
<p style="margin:0;font-family:var(--font-sans);font-size:14px;line-height:20px;color:var(--ink-muted)">Most connected members: <a href="/cdr-researcher-census/researchers/ian-power-a5058336/">Ian Power</a>, <a href="/cdr-researcher-census/researchers/sasha-wilson-a5073578/">Sasha Wilson</a>, <a href="/cdr-researcher-census/researchers/thomas-ray-jones-a5010157/">Thomas Ray Jones</a>, <a href="/cdr-researcher-census/researchers/carlos-paulo-a5077581/">Carlos Paulo</a>, <a href="/cdr-researcher-census/researchers/gordon-southam-a5051582/">Gordon Southam</a> and 4 more without a profile page</p>
</div>

## Biomass Burial

*No research communities detected for Biomass Burial in this dataset.*


<details class="cd-more" id="about-the-atlas">
<summary>How the atlas is built and where it is weak</summary>

This atlas maps the co-authorship network of the **24,384 researchers** in my CDR Researcher Census (public scope: papers since 2021 on DAC, BECCS, enhanced weathering, ocean CDR, biochar, mineralization, biomass burial and CDR in general), built from OpenAlex. The 81,668 co-authorship links show who publishes with whom across institutions and countries, and which communities bridge different carbon dioxide removal methods.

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

