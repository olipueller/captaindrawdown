/* Captain Drawdown chart component: one spec, two outputs.

   A chart is described once, as a JSON spec written by scripts/lib/chart_spec.py
   (static/charts/<name>.json). This file draws that spec twice:
     - on the website, as the interactive frame that replaces the PNG of a
       <figure class="cdc"> (shortcode "chart") once JavaScript runs;
     - in a browser without a window (scripts/lib/chart_png.py), as the PNG
       itself, through CDChart.renderStatic().
   Frame (title, key, source, logo) and drawing are the same code in both, so
   the picture and the live chart cannot show different things. Colours and
   fonts are read from the design tokens (CSS custom properties). */
(function () {
  "use strict";

  var ECHARTS = window.CD_CHART_ECHARTS || "/vendor/echarts/5.5.0/echarts.min.js";
  var BASE = window.CD_CHART_BASE || "";
  var LOGO = BASE + "/images/cdi-logo-320.png";
  var WIDE = 560;                       // plot width from which end labels and value labels are drawn
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var T = null;

  function tokens() {
    if (T) return T;
    var cs = getComputedStyle(document.documentElement);
    var v = function (name, fallback) { return (cs.getPropertyValue(name) || "").trim() || fallback; };
    T = {ink: v("--ink", "#15262c"), muted: v("--ink-muted", "#56666b"), line: v("--line", "#d9dfde"),
         surface: v("--surface-1", "#ffffff"), surface2: v("--surface-2", "#eef2f2"), petrol: v("--petrol", "#0e5a6a"),
         sans: v("--font-sans", "Inter, Arial, sans-serif")};
    return T;
  }

  function fmt(n) {
    if (n === null || n === undefined || n === "") return "";
    if (typeof n !== "number") return String(n);
    return (Math.round(n * 10) / 10).toLocaleString("en-US");
  }
  function alpha(hex, a) {
    var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
    return m ? "rgba(" + parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) + "," + a + ")" : hex;
  }
  function isDark(hex) {            // white text reads better than ink on this colour (as lib/crameri.is_dark)
    var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex); if (!m) return false;
    var lin = [1, 2, 3].map(function (i) { var c = parseInt(m[i], 16) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2] < 0.30;
  }
  function esc(s) {
    return String(s === null || s === undefined ? "" : s).replace(/[&<>"]/g, function (c) {
      return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c];
    });
  }
  function dot(c) {
    return '<span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + c + ';margin-right:6px"></span>';
  }
  function day(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) return iso || "";
    return (+m[3]) + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m[2] - 1] + " " + m[1];
  }
  function sourceLine(spec) {
    var parts = ["Source: " + spec.source];
    if (spec.as_of) parts.push("Data to " + day(spec.as_of));
    if (spec.licence) parts.push(spec.licence);
    return parts.join(" · ");
  }

  /* ── options ──────────────────────────────────────────────────────────── */

  function tooltipBase() {
    var t = tokens();
    return {confine: true, backgroundColor: t.surface, borderColor: t.line, borderWidth: 1, padding: [8, 10],
            textStyle: {color: t.ink, fontSize: 12, fontFamily: t.sans},
            extraCssText: "box-shadow:0 6px 20px " + alpha(t.ink, 0.1) + ";max-width:300px;white-space:normal;"};
  }
  function axisLabel(size) {
    var t = tokens();
    return {color: t.muted, fontSize: size || 12, fontFamily: t.sans};
  }
  function stripes() {
    return {symbol: "rect", symbolSize: 1, dashArrayX: [1, 0], dashArrayY: [2, 3], rotation: -Math.PI / 4, color: alpha(tokens().surface, 0.8)};
  }
  function visibleSeries(spec, st) {
    return (spec.series || []).filter(function (s) { return st.on[s.name] !== false; });
  }

  function barsOption(spec, st, wide) {
    var t = tokens(), horiz = spec.orient === "horizontal", cats = spec.x.categories;
    var percent = spec.stack === "percent", stacked = !!spec.stack;
    var inc = {}; (spec.incomplete || []).forEach(function (i) { inc[i] = true; });
    var vis = visibleSeries(spec, st), proj = spec.projection, big = st.scale || 1;
    var totals = cats.map(function (_, i) { return vis.reduce(function (a, s) { return a + (s.values[i] || 0); }, 0); });
    var width = spec.dense ? "82%" : "72%";
    // the text at the end of a whole bar belongs to the whole bar: with a series switched off the plain total is shown
    var ends = wide && spec.x.end_labels && vis.length === spec.series.length ? spec.x.end_labels : null;
    var endRoom = (ends || totals.map(fmt)).reduce(function (m, s) { return Math.max(m, String(s).length); }, 2) * 6.6 + 14;
    var series = vis.map(function (s, si) {
      var top = si === vis.length - 1;
      var label = {show: false};
      if (spec.labels === "segment") {
        label = {show: true, position: "inside", color: s.label_color || t.ink, fontSize: 11.5 * big, fontFamily: t.sans,
                 formatter: function (p) { return p.value >= 7 ? String(Math.round(p.value)) : ""; }};
      } else if (spec.labels === "custom" && s.labels) {
        label = {show: true, position: horiz ? "right" : "top", color: t.ink, fontSize: 12 * big, fontFamily: t.sans,
                 formatter: function (p) { return s.labels[p.dataIndex]; }};
      } else if (spec.labels === "total" && top && (wide || horiz)) {
        label = {show: true, position: horiz ? "right" : "top", color: t.ink, fontSize: 11.5 * big, fontFamily: t.sans, distance: 4,
                 formatter: function (p) { return ends ? ends[p.dataIndex] : fmt(totals[p.dataIndex]); }};
      }
      return {
        type: "bar", name: s.name, stack: stacked ? "a" : undefined, barWidth: stacked || vis.length === 1 ? width : undefined,
        itemStyle: {color: s.color}, emphasis: {focus: "none"}, label: label, labelLayout: {hideOverlap: true},
        data: s.values.map(function (v, i) {
          var colour = s.colors ? s.colors[i] : s.color, d = {value: v};
          if (s.colors || inc[i]) d.itemStyle = inc[i] ? {color: colour, decal: stripes()} : {color: colour};
          // a number on stripes needs a plain ground to be read
          if (inc[i] && spec.labels === "segment") d.label = {backgroundColor: colour, padding: [2, 4], borderRadius: 3};
          return d;
        })
      };
    });
    if (proj && vis.length === spec.series.length) {
      series.push({
        type: "bar", name: "Projection", barGap: "-100%", barWidth: width, silent: true, z: 1,
        itemStyle: {color: alpha(t.surface, 0), borderColor: proj.color || t.petrol, borderType: "dashed", borderWidth: 1.5},
        label: {show: true, position: "top", formatter: wide ? proj.label : proj.short_label, color: proj.color || t.petrol,
                fontWeight: 600, fontSize: 12 * big, fontFamily: t.sans, distance: 6},
        labelLayout: function (p) { return {x: p.rect.x + p.rect.width, y: p.rect.y - 7, align: "right", verticalAlign: "bottom"}; },
        data: cats.map(function (_, i) { return i === proj.index ? proj.expected : "-"; })
      });
    }
    var shown = spec.x.axis_labels;
    var catAxis = {
      type: "category", data: cats, inverse: horiz, axisTick: {show: false}, axisLine: {lineStyle: {color: t.ink}},
      axisLabel: Object.assign(axisLabel(12 * big), {
        hideOverlap: true, interval: shown || horiz ? 0 : "auto", lineHeight: 15 * big,
        formatter: shown ? function (v, i) { return shown[i]; } : undefined,
        width: horiz && !wide ? 104 : undefined, overflow: horiz && !wide ? "break" : undefined})
    };
    var vmax = percent ? 100 : (spec.y && spec.y.max) || undefined;
    var valAxis = {
      type: "value", max: vmax, show: !(spec.y && spec.y.hidden), axisTick: {show: false}, splitNumber: horiz && !wide ? 3 : 5,
      axisLabel: Object.assign(axisLabel(12 * big), {formatter: function (v) { return fmt(v) + (percent ? " %" : ""); }}),
      splitLine: {lineStyle: {color: t.line}}
    };
    var tip = Object.assign(tooltipBase(), {
      trigger: "axis", axisPointer: {type: "shadow", shadowStyle: {color: alpha(t.petrol, 0.07)}},
      formatter: function (ps) {
        var i = ps[0].dataIndex, name = (spec.x.tooltip_labels || cats)[i];
        var out = "<b>" + esc(name) + (inc[i] && spec.incomplete_short ? ", " + esc(spec.incomplete_short) : "") + "</b>";
        vis.forEach(function (s) {
          var c = s.colors ? s.colors[i] : s.color, text = s.labels ? s.labels[i] : fmt(s.values[i]) + (percent ? " %" : "");
          out += "<br>" + dot(c) + (vis.length > 1 || !s.labels ? esc(s.name) + " " : "") + "<b>" + esc(text) + "</b>";
        });
        if (stacked && !percent && vis.length > 1) out += "<br>Total <b>" + fmt(totals[i]) + "</b>";
        if (spec.counts) out += "<br>" + fmt(spec.counts[i]) + " " + esc(spec.unit || "works");
        if (proj && i === proj.index) out += "<br>" + esc(proj.tooltip || proj.label);
        return out;
      }
    });
    var grid = horiz ? {left: 8, right: (spec.labels === "custom" ? (wide ? 190 : 120) : spec.labels === "total" ? endRoom : 24) * big, top: 8, bottom: 8, containLabel: true}
                     : {left: 8, right: 14, top: (proj ? 34 : 22) * big, bottom: 4, containLabel: true};
    return {grid: grid, tooltip: tip, xAxis: horiz ? valAxis : catAxis, yAxis: horiz ? catAxis : valAxis, series: series};
  }

  function linesOption(spec, st, wide) {
    var t = tokens(), cats = spec.x.categories, vis = visibleSeries(spec, st), big = st.scale || 1;
    var ends = wide && spec.end_labels !== false;
    // room at the right for the longest end label ("Enhanced weathering 1,016")
    var room = vis.reduce(function (m, s) { return Math.max(m, (s.end || ((s.short || s.name) + " " + fmt(s.values[s.values.length - 1]))).length); }, 8) * 6.9 + 16;
    // a running period: from `dashed_from` on a line is dashed (two series, the label sits at the end of the second)
    var df = spec.dashed_from, series = [];
    vis.forEach(function (s) {
      var base = {
        type: "line", name: s.name, symbol: "circle", showSymbol: false, symbolSize: 6,
        lineStyle: {color: s.color, width: 2.2 * big}, itemStyle: {color: s.color}, emphasis: {focus: df == null ? "series" : "none"}
      };
      var label = {
        endLabel: {show: ends, color: s.color, fontSize: 12 * big, fontFamily: t.sans, distance: 6, padding: [2, 0],
                   fontWeight: s.end ? 600 : 400,
                   formatter: function (p) { return s.end || ((s.short || s.name) + " " + fmt(p.value)); }},
        labelLayout: {moveOverlap: "shiftY"}
      };
      if (df == null || s.solid) { series.push(Object.assign({}, base, label, {data: s.values})); return; }
      // a running period: the label names the last complete value, so it stands at that point (to its upper left,
      // clear of the dashed stretch that runs on), not at the end of the dashed line
      var atPoint = {endLabel: Object.assign({}, label.endLabel, {backgroundColor: "#ffffff", padding: [2, 4], borderRadius: 2}),
                     labelLayout: {moveOverlap: "shiftY", align: "right", dx: -14, dy: -13 * big}};
      var named = !!s.end;   // only a line with its own end text ("481 works in 2025") moves its label to the point
      series.push(Object.assign({}, base, named ? atPoint : {}, {data: s.values.map(function (v, i) { return i <= df ? v : null; })}));
      series.push(Object.assign({}, base, named ? {} : label, {data: s.values.map(function (v, i) { return i >= df ? v : null; }),
        lineStyle: {color: s.color, width: 2.2 * big, type: [4, 4], opacity: 0.8}}));
    });
    if (spec.baseline != null && series.length) {
      // `baseline_label`: a word at the right end of the line ("half" at 50%)
      series[0].markLine = {silent: true, symbol: "none", animation: false,
                            label: spec.baseline_label
                              ? {show: true, position: "end", formatter: spec.baseline_label, color: t.muted, fontSize: 11 * big, fontFamily: t.sans, distance: 4}
                              : {show: false},
                            lineStyle: {color: t.muted, width: 1, type: [2, 3]}, data: [{yAxis: spec.baseline}]};
    }
    // the point where the lines of an index meet: a ring on top of the lines with its label ("2020:" / "100%") at it,
    // so that the chart says by itself where every line starts (Dirk, 2026-11-29)
    var bm = spec.base_mark;
    if (bm && series.length && cats[bm.index] != null) {
      series.push({type: "scatter", name: "", silent: true, animation: false, z: 10, tooltip: {show: false},
        data: [[cats[bm.index], bm.value]], symbol: "circle", symbolSize: 13 * big,
        itemStyle: {color: "#ffffff", borderColor: t.ink, borderWidth: 2 * big, opacity: 1},
        // two lines, the year above the value ("2020:" / "100%"), on a white ground; `place` puts the label where
        // it covers no line: above or below the ring, centred or drawn to the left
        label: (function () {
          var parts = String(bm.label || "").split("\n"), place = bm.place || "top", left = /left$/.test(place);
          return {show: !!bm.label, position: /^bottom/.test(place) ? "bottom" : "top", distance: 5 * big,
                  offset: left ? [-24 * big, 0] : [0, 0], align: "center",
                  formatter: parts.length > 1 ? "{y|" + parts[0] + "}\n{v|" + parts.slice(1).join(" ") + "}" : parts[0],
                  rich: {y: {color: t.muted, fontSize: 11 * big, fontWeight: 500, fontFamily: t.sans, lineHeight: 14 * big, align: "center"},
                         v: {color: t.ink, fontSize: 12 * big, fontWeight: 600, fontFamily: t.sans, lineHeight: 15 * big, align: "center"}},
                  color: t.ink, fontSize: 12 * big, fontWeight: 600, fontFamily: t.sans,
                  backgroundColor: "rgba(255,255,255,0.92)", padding: [1, 4], borderRadius: 2};
        })()});
    }
    var unit = (spec.y && spec.y.unit) || "";
    var tip = Object.assign(tooltipBase(), {
      trigger: "axis", axisPointer: {type: "line", lineStyle: {color: t.muted, type: "solid", opacity: 0.5}},
      formatter: function (ps) {
        var i = ps[0].dataIndex;
        var rows = vis.map(function (s) { return {s: s, v: (s.real || s.values)[i]}; });
        if (!vis.some(function (s) { return s.real; })) rows.sort(function (a, b) { return (b.v || 0) - (a.v || 0); });
        // `tooltip_both`: the value with its unit and the count behind it ("41% · 135"), largest share first
        if (spec.tooltip_both) rows.sort(function (a, b) { return (b.s.values[i] || 0) - (a.s.values[i] || 0); });
        return "<b>" + esc((spec.x.tooltip_labels || cats)[i]) + "</b><br>" + rows.map(function (r) {
          var val = spec.tooltip_both && r.s.real ? fmt(Math.round(r.s.values[i])) + unit + " · " + fmt(r.v) : fmt(r.v);
          return dot(r.s.color) + esc(r.s.name) + ' <b style="float:right;margin-left:14px">' + val + "</b>";
        }).join("<br>");
      }
    });
    return {
      grid: {left: 8, right: (ends && !(df != null && vis.every(function (s) { return s.end && !s.solid; })) ? room : spec.baseline_label ? 40 : 18) * big, top: (bm && spec.y && spec.y.max != null && bm.value >= spec.y.max ? 44 : df == null ? 14 : 22) * big, bottom: 4, containLabel: true}, tooltip: tip,
      xAxis: {type: "category", boundaryGap: false, data: cats, axisTick: {show: false}, axisLine: {lineStyle: {color: t.ink}},
              axisLabel: Object.assign(axisLabel(12 * big), {hideOverlap: true})},
      yAxis: {type: "value", max: (spec.y && spec.y.max) || undefined, axisTick: {show: false},
              axisLabel: Object.assign(axisLabel(12 * big), {formatter: function (v) { return fmt(v) + unit; }}),
              splitLine: {lineStyle: {color: t.line}}},
      series: series
    };
  }

  /* A cloud (spec.cloud): thousands of dots from a file of their own, rows [x, y, id]. x is spread within its year,
     so the dots of one year do not stand in a line; a y of 0 has no place on a logarithmic axis and is drawn in a
     band below 1. The slider zooms the years; wheel, pinch and drag work in the full view only, so the page still
     scrolls past the chart. */
  function spread(i) { return (((i * 2654435761) >>> 0) % 1000) / 1000 - 0.5; }
  function cloudData(spec) {
    if (spec._cloud) return spec._cloud;
    spec._cloud = (spec.series || []).map(function (s, si) {
      return (s.points || []).map(function (p, i) {
        var k = i * 7 + si * 101 + p[0] * 13 + p[1];
        return [p[0] + spread(k) * 0.84, p[1] > 0 ? p[1] : 0.5 * Math.pow(1.5, spread(k * 31 + 5)), p[2], p[0], p[1]];
      });
    });
    return spec._cloud;
  }
  function cloudZoom(st) {             // the zoomed range survives a redraw
    if (st.cz === 0) { st.cz = null; return [{}, {}, {}]; }
    var o = st.chart && st.chart.getOption && st.chart.getOption();
    var keep = function (z) { return z && (z.start > 0.01 || z.end < 99.99) ? {start: z.start, end: z.end} : {}; };
    return o && o.dataZoom && o.dataZoom.length >= 2 ? [keep(o.dataZoom[0]), keep(o.dataZoom[1]), keep(o.dataZoom[0])] : [{}, {}, {}];
  }
  function cloudOption(spec, st, wide) {
    var t = tokens(), big = st.scale || 1, x = spec.x || {}, y = spec.y || {}, c = spec.cloud, data = cloudData(spec);
    var unit = c.unit || "", zoom = cloudZoom(st), slider = !st.fixed;
    var known = function (id) { return window.CD_POINT_INFO ? window.CD_POINT_INFO(c.info, id) : null; };
    var series = [], marks = [];
    (spec.series || []).forEach(function (s, si) {
      if (st.on[s.name] === false) return;
      // from 4 pixels on the large mode of ECharts draws circles, below it squares
      series.push({type: "scatter", name: s.name, data: data[si], symbolSize: (wide ? 4.6 : 4) * big, large: true, largeThreshold: 600,
                   progressive: 0, itemStyle: {color: s.color, opacity: wide ? 0.5 : 0.42}, emphasis: {scale: 2.2, itemStyle: {opacity: 1, borderColor: t.ink, borderWidth: 1}}});
    });
    (c.marks || []).forEach(function (m) {
      var s = spec.series[m[0]], p = data[m[0]] && data[m[0]][m[1]];
      if (!s || !p || !wide || st.on[s.name] === false) return;          // a phone has no room for names; the tooltip has them
      marks.push({value: p, name: s.name, title: m[2], label: {position: m[3] || "right"}});
    });
    var cut = 40;
    series.push({type: "scatter", name: "named", data: marks, symbolSize: 11 * big, z: 5,
                 itemStyle: {color: "rgba(0,0,0,0)", borderColor: t.ink, borderWidth: 1.4 * big},
                 label: {show: true, distance: 6 * big, color: t.ink, fontSize: (wide ? 11.5 : 10.5) * big, fontFamily: t.sans, textBorderColor: t.surface, textBorderWidth: 3 * big,
                         formatter: function (p) { var n = p.data.title || ""; return n.length > cut ? n.slice(0, cut - 1).replace(/\s+$/, "") + "…" : n; }},
                 labelLayout: {hideOverlap: true}});
    var pow10 = function (v) { var l = Math.log(v) / Math.LN10; return Math.abs(l - Math.round(l)) < 1e-6; };
    return {
      grid: {left: 8, right: 14 * big, top: (y.name ? 30 : 12) * big, bottom: (slider ? 40 : 6) * big, containLabel: true},
      tooltip: Object.assign(tooltipBase(), {trigger: "item", formatter: function (p) {
        var d = p.data.value || p.data, info = p.data.title ? {title: p.data.title} : known(d[2]);
        return (info && info.title ? "<b>" + esc(info.title) + "</b><br>" : "") + esc(d[3]) + " · " + esc(p.data.value ? p.name : p.seriesName) + " · <b>" + fmt(d[4]) + "</b> " + esc(unit);
      }}),
      xAxis: {type: "value", min: x.min, max: x.max, minInterval: 1, axisTick: {show: false}, axisLine: {lineStyle: {color: t.ink}}, splitLine: {show: false},
              axisLabel: Object.assign(axisLabel(12 * big), {formatter: function (v) { return Math.abs(v - Math.round(v)) < 0.01 ? String(Math.round(v)) : ""; }})},
      yAxis: {type: "log", min: y.min, max: y.max, axisTick: {show: false}, axisLine: {show: false}, splitLine: {lineStyle: {color: t.line}},
              name: y.name || "", nameLocation: "end", nameGap: 12 * big, nameTextStyle: {color: t.muted, fontSize: 12 * big, fontFamily: t.sans, align: "left"},
              axisLabel: Object.assign(axisLabel(12 * big), {formatter: function (v) { return v < 1 ? "0" : pow10(v) ? fmt(v) : ""; }})},
      dataZoom: [Object.assign({type: "inside", xAxisIndex: 0, filterMode: "none", disabled: !st.full}, zoom[0]),
                 Object.assign({type: "inside", yAxisIndex: 0, filterMode: "none", disabled: !st.full}, zoom[1])].concat(slider ? [
                 Object.assign({type: "slider", xAxisIndex: 0, filterMode: "none", height: 16, bottom: 8, borderColor: t.line, fillerColor: alpha(t.petrol, 0.12),
                                handleStyle: {color: t.petrol}, moveHandleSize: 0, showDetail: false, showDataShadow: false, brushSelect: false}, zoom[2])] : []),
      series: series
    };
  }

  function pointsOption(spec, st, wide) {
    if (spec.cloud) return cloudOption(spec, st, wide);
    var t = tokens(), vis = visibleSeries(spec, st), big = st.scale || 1, x = spec.x || {}, y = spec.y || {};
    var lab = spec.labels === "all";
    var tip = Object.assign(tooltipBase(), {trigger: "item", formatter: function (p) {
      return "<b>" + esc(p.data[2] || p.seriesName) + "</b><br>" + esc(x.name || "x") + " <b>" + fmt(p.data[0]) + "</b><br>" + esc(y.name || "y") + " <b>" + fmt(p.data[1]) + "</b>";
    }});
    var axis = function (a, isX) {
      return {type: a.log ? "log" : "value", min: a.min, max: a.max, scale: !a.log, axisTick: {show: false},
              axisLine: isX ? {lineStyle: {color: t.ink}} : {show: false}, splitLine: isX ? {show: false} : {lineStyle: {color: t.line}},
              name: a.name || "", nameLocation: isX ? "middle" : "end", nameGap: (isX ? 28 : 14) * big,
              nameTextStyle: {color: t.muted, fontSize: 12 * big, fontFamily: t.sans, align: isX ? "center" : "left"},
              axisLabel: Object.assign(axisLabel(12 * big), {formatter: function (v) { return a.integer ? String(v) : fmt(v); }})};
    };
    return {
      grid: {left: 8, right: (lab ? 56 : 18) * big, top: (y.name ? 34 : 14) * big, bottom: (x.name ? 26 : 4) * big, containLabel: true}, tooltip: tip,
      xAxis: axis(x, true), yAxis: axis(y, false),
      series: vis.map(function (s) {
        return {type: "scatter", name: s.name, symbolSize: (spec.size || 7.5) * big, data: s.points,
                itemStyle: {color: s.color, opacity: lab ? 0.85 : 0.55, borderColor: t.surface, borderWidth: lab ? 1.2 : 0.6},
                label: {show: lab, position: "right", distance: 5, color: t.ink, fontSize: 12 * big, fontFamily: t.sans,
                        formatter: function (p) { return p.data[2] || ""; }},
                labelLayout: {hideOverlap: true},
                emphasis: {scale: lab ? 1.15 : 1.6, itemStyle: {opacity: 1, borderColor: t.ink, borderWidth: 1.5}}};
      })
    };
  }

  function heatmapOption(spec, st, wide) {
    var t = tokens(), cols = spec.x.categories, rows = spec.y.categories, big = st.scale || 1, n = spec.scale.length;
    var colNames = !wide && spec.x.short ? spec.x.short : cols, rowNames = !wide && spec.y.short ? spec.y.short : rows;
    var step = function (v) { var p = spec.max ? (v || 0) / spec.max : 0; return spec.scale[Math.max(0, Math.min(n - 1, Math.round(p * (n - 1))))]; };
    var data = [], empty = [], inc = {}, cellUnit = spec.unit === "%" ? "%" : "";
    (spec.incomplete_cells || []).forEach(function (rc) { inc[rc[0] + ":" + rc[1]] = true; });
    rows.forEach(function (_, r) { cols.forEach(function (_, c) {
      var v = spec.values[r][c];
      if (v === null || v === undefined) { empty.push([c, r, 0]); return; }      // a cell without a number: a year that has not happened
      var d = {value: [c, r, v], label: {color: isDark(step(v)) ? t.surface : t.ink}};
      // a cell that rests on a period still filling up: a dashed outline, as the lines of unfinished years are dashed
      if (inc[r + ":" + c]) d.itemStyle = {borderColor: t.ink, borderWidth: 1.3 * big, borderType: [4 * big, 3 * big]};
      data.push(d);
    }); });
    // outlined cells are drawn last, so no neighbour paints over an edge of their outline
    data.sort(function (a, b) { return (a.itemStyle ? 1 : 0) - (b.itemStyle ? 1 : 0); });
    var show = function (v) { return spec.decimals ? (Math.round(v * Math.pow(10, spec.decimals)) / Math.pow(10, spec.decimals)).toLocaleString("en-US") : fmt(v); };
    return {
      grid: {left: 8, right: 8, top: 6, bottom: 4, containLabel: true},
      tooltip: Object.assign(tooltipBase(), {trigger: "item", formatter: function (p) {
        if (p.seriesIndex === 1) return "";
        return "<b>" + esc(rows[p.value[1]]) + "</b><br>" + esc(cols[p.value[0]]) + " <b>" + show(p.value[2]) + esc(spec.unit || "") + "</b>" +
               (inc[p.value[1] + ":" + p.value[0]] && spec.incomplete_label ? "<br>" + esc(spec.incomplete_label) : "");
      }}),
      // the scale of the spec (Crameri steps written by lib/chart_spec), from 0 to the largest value
      visualMap: {show: false, type: "continuous", min: 0, max: spec.max || 1, dimension: 2, seriesIndex: 0, inRange: {color: spec.scale}},
      xAxis: {type: "category", data: cols, position: "top", axisTick: {show: false}, axisLine: {show: false}, splitArea: {show: false},
              axisLabel: Object.assign(axisLabel((wide ? 12 : 11) * big), {interval: 0, width: (wide ? 130 : 52) * big, overflow: "break", lineHeight: 15 * big,
                                                                             formatter: function (v, i) { return colNames[i]; }})},
      yAxis: {type: "category", data: rows, inverse: true, axisTick: {show: false}, axisLine: {show: false}, splitArea: {show: false},
              axisLabel: Object.assign(axisLabel((wide ? 12 : 11) * big), {interval: 0, width: wide ? undefined : 96, overflow: wide ? undefined : "truncate",
                                                                             formatter: function (v, i) { return rowNames[i]; }})},
      // the cells with numbers lie above the empty ones, whose border would paint over a dashed outline beside them
      series: [{type: "heatmap", data: data, z: 3, itemStyle: {borderColor: t.surface, borderWidth: 2},
                label: {show: true, fontSize: (wide ? 12.5 : 11) * big, fontFamily: t.sans, formatter: function (p) { return fmt(Math.round(p.value[2])) + cellUnit; }},
                emphasis: {itemStyle: {borderColor: t.ink, borderWidth: 1.5}}},
               {type: "heatmap", data: empty, silent: true, itemStyle: {color: t.surface2, borderColor: t.surface, borderWidth: 2}, label: {show: false}, emphasis: {disabled: true}}]
    };
  }

  /* Equal Earth projection (Savrič, Patterson, Jenny 2018): equal areas, so a country's colour covers its true share of the map */
  var EE = {a1: 1.340264, a2: -0.081106, a3: 0.000893, a4: 0.003796, m: Math.sqrt(3) / 2};
  function eeProject(p) {
    var l = p[0] * Math.PI / 180, th = Math.asin(EE.m * Math.sin(p[1] * Math.PI / 180)), t2 = th * th, t6 = t2 * t2 * t2;
    return [100 * l * Math.cos(th) / (EE.m * (EE.a1 + 3 * EE.a2 * t2 + t6 * (7 * EE.a3 + 9 * EE.a4 * t2))),
            -100 * th * (EE.a1 + EE.a2 * t2 + t6 * (EE.a3 + EE.a4 * t2))];
  }
  function eeUnproject(p) {
    var x = p[0] / 100, y = -p[1] / 100, th = y, t2, t6, f, i;
    for (i = 0; i < 12; i++) {
      t2 = th * th; t6 = t2 * t2 * t2;
      f = th * (EE.a1 + EE.a2 * t2 + t6 * (EE.a3 + EE.a4 * t2)) - y;
      th -= f / (EE.a1 + 3 * EE.a2 * t2 + t6 * (7 * EE.a3 + 9 * EE.a4 * t2));
      if (Math.abs(f) < 1e-9) break;
    }
    t2 = th * th; t6 = t2 * t2 * t2;
    return [EE.m * x * (EE.a1 + 3 * EE.a2 * t2 + t6 * (7 * EE.a3 + 9 * EE.a4 * t2)) / Math.cos(th) * 180 / Math.PI,
            Math.asin(Math.max(-1, Math.min(1, Math.sin(th) / EE.m))) * 180 / Math.PI];
  }

  var WORLD = null, WORLD_NAMES = {}, worldLoading = null, worldReady = false;
  function loadWorld() {
    WORLD = WORLD || window.CD_CHART_WORLD || null;
    if (WORLD) return Promise.resolve();
    if (!worldLoading) {
      worldLoading = fetch(BASE + "/vendor/naturalearth/world-110m.json").then(function (r) {
        if (!r.ok) throw new Error("world map did not load");
        return r.json();
      }).then(function (j) { WORLD = j; }, function (e) { worldLoading = null; throw e; });
    }
    return worldLoading;
  }
  function registerWorld() {
    if (worldReady) return;
    echarts.registerMap("cd-world", WORLD);
    WORLD.features.forEach(function (f) { WORLD_NAMES[f.properties.iso] = f.properties.name; });
    worldReady = true;
  }
  function mapView(st) {            // zoom and centre survive a redraw
    var z = st.map || (st.map = {zoom: 1, center: null});
    if (st.chart && st.full) {
      var cur = (st.chart.getOption().series || [])[0];
      if (cur && cur.zoom) { z.zoom = cur.zoom; z.center = cur.center || null; }
    }
    return z;
  }
  function mapOption(spec, st) {
    var t = tokens(), by = {}, z = mapView(st);
    spec.countries.forEach(function (c) { by[c.code] = c; });
    var s = {type: "map", map: "cd-world", nameProperty: "iso", projection: {project: eeProject, unproject: eeUnproject},
             roam: !!st.full, zoom: z.zoom, scaleLimit: {min: 1, max: 12}, left: 4, right: 4, top: 6, bottom: 6,
             selectedMode: false, label: {show: false}, cursor: spec.selectable ? "pointer" : "default",
             itemStyle: {areaColor: t.surface2, borderColor: t.surface, borderWidth: 0.6},
             emphasis: {label: {show: false}, itemStyle: {areaColor: t.surface2, borderColor: t.ink, borderWidth: 1}},
             data: spec.countries.map(function (c) {
               var col = spec.bins[c.bin].color;
               return {name: c.code, value: c.value, itemStyle: {areaColor: col}, emphasis: {itemStyle: {areaColor: col}}};
             })};
    if (z.center) s.center = z.center;
    return {
      tooltip: Object.assign(tooltipBase(), {trigger: "item", formatter: function (p) {
        var c = by[p.name], name = c ? c.name : WORLD_NAMES[p.name];
        if (!name) return "";
        return "<b>" + esc(name) + "</b><br>" + (c ? "<b>" + fmt(c.value) + "</b> " + esc(c.value === 1 && spec.unit_one ? spec.unit_one : spec.unit) : "no " + esc(spec.unit));
      }}),
      series: [s]
    };
  }

  function option(spec, st, width) {
    var wide = width >= WIDE * (st.scale || 1) * 0.999;
    var o = spec.kind === "lines" ? linesOption(spec, st, wide) : spec.kind === "points" ? pointsOption(spec, st, wide)
          : spec.kind === "heatmap" ? heatmapOption(spec, st, wide) : spec.kind === "map" ? mapOption(spec, st) : barsOption(spec, st, wide);
    o.animation = !(reduce || st.fixed);
    o.animationDuration = 350;
    o.textStyle = {fontFamily: tokens().sans};
    o.aria = {enabled: true, label: {description: spec.alt || spec.title}};
    return o;
  }

  /* ── frame ────────────────────────────────────────────────────────────── */

  function keysHtml(spec, st) {
    var S = spec.series || [], showKey = spec.show_key === undefined ? S.length > 1 : spec.show_key;
    var toggles = showKey && S.length > 1 && !st.fixed;
    var plain = function (sw, text) { return '<span class="cdc-key">' + sw + esc(text) + "</span>"; };
    var out = showKey ? S.map(function (s) {
      var sw = '<span class="cdc-sw" style="background-color:' + s.color + '"></span>';
      return toggles
        ? '<button type="button" class="cdc-key" data-k="' + esc(s.name) + '" aria-pressed="' + (st.on[s.name] !== false) + '">' + sw + esc(s.name)
          + (s.end_short ? '<span class="cdc-key-n"> ' + esc(s.end_short) + "</span>" : "")
          + (s.key ? '<span class="cdc-key-x"> ' + esc(s.key) + "</span>" : "") + "</button>"
        : '<span class="cdc-key">' + sw + esc(s.name) + (s.key ? '<span class="cdc-key-x"> ' + esc(s.key) + "</span>" : "") + "</span>";
    }) : [];
    if (spec.dashed_from != null && spec.dashed_label) {
      out.push(plain('<span class="cdc-sw cdc-sw--dash"></span>', spec.dashed_label));
    }
    if ((spec.incomplete || []).length && spec.incomplete_label) {
      out.push(plain('<span class="cdc-sw cdc-sw--stripe" style="background-color:' + (spec.incomplete_color || S[0].color) + '"></span>', spec.incomplete_label));
    }
    if (spec.projection && spec.projection.key) {
      out.push(plain('<span class="cdc-sw cdc-sw--dash"' + (spec.projection.color ? ' style="border-color:' + spec.projection.color + '"' : "") + "></span>", spec.projection.key));
    }
    if (spec.kind === "map") {
      spec.bins.forEach(function (b) { out.push(plain('<span class="cdc-sw" style="background-color:' + b.color + '"></span>', b.label)); });
      out.push(plain('<span class="cdc-sw cdc-sw--none"></span>', "none"));
    }
    if (spec.kind === "heatmap" && (spec.incomplete_cells || []).length && spec.incomplete_label) {
      out.push(plain('<span class="cdc-sw cdc-sw--dash"></span>', spec.incomplete_label));
    }
    if (spec.kind === "heatmap") {
      out.push(plain('<span class="cdc-ramp" style="background-image:linear-gradient(90deg,' + spec.scale.join(",") + ')"></span>', "0 to " + fmt(spec.max) + (spec.unit || "")));
    }
    // keys that carry the numbers of the lines (the phone shows them nowhere else) wrap; they never scroll out of sight
    st.manyKeys = out.length > 3 && !(spec.series || []).some(function (s) { return s.end_short; });
    return out.join("");
  }

  function tableHtml(spec) {
    var tb = spec.table;
    return '<table class="cdc-t"><thead><tr>' + tb.columns.map(function (c) { return "<th scope=\"col\">" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      tb.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return (i ? "<td>" : '<th scope="row">') + esc(typeof c === "number" ? fmt(c) : c) + (i ? "</td>" : "</th>"); }).join("") + "</tr>"; }).join("") +
      "</tbody></table>";
  }
  function csvText(spec) {
    var q = function (c) { c = c === null || c === undefined ? "" : String(c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; };
    var lines = [spec.table.columns].concat(spec.table.rows).map(function (r) { return r.map(q).join(","); });
    lines.push("", q("# " + spec.title + ". " + sourceLine(spec)));
    return lines.join("\n") + "\n";
  }

  function build(fig, spec, st) {
    fig.classList.add("cdc--live");
    if (st.fixed) fig.classList.add("cdc--static", "cdc--" + st.format);
    var id = fig.id || "";
    var tools = st.fixed ? "" :
      '<div class="cdc-tools"><div class="cdc-seg" role="group" aria-label="View">' +
      '<button type="button" data-v="chart" aria-pressed="true">Chart</button><button type="button" data-v="table" aria-pressed="false">Table</button></div>' +
      (spec.kind === "map" ? '<div class="cdc-seg cdc-mapz" role="group" aria-label="Map zoom"><button type="button" data-z="in" aria-label="Zoom in">+</button>' +
        '<button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="reset">Reset</button></div>' : "") +
      (spec.cloud ? '<div class="cdc-seg cdc-mapz" role="group" aria-label="Zoom"><button type="button" data-z="reset">Reset zoom</button></div>' : "") +
      '<button type="button" class="cdc-btn cdc-zoom" aria-expanded="false" title="Zoom to full"><span aria-hidden="true">⤢</span> <span class="cdc-zoom-t">Zoom to full</span></button></div>';
    var actions = st.fixed ? "" :
      '<div class="cdc-actions"><a class="cdc-act" href="' + esc(spec.png) + '" download>Download PNG</a>' +
      '<button type="button" class="cdc-act cdc-csv">Download CSV</button>' +
      '<button type="button" class="cdc-act cdc-link" aria-expanded="false">Link and citation</button></div>';
    var keys = keysHtml(spec, st);
    if (spec.kind === "map" || spec.kind === "heatmap") fig.classList.add("cdc--" + spec.kind);
    fig.innerHTML =
      '<div class="cdc-head"><h3 class="cdc-title">' + esc(spec.title) + "</h3>" + (spec.subtitle ? '<p class="cdc-sub">' + esc(spec.subtitle) + "</p>" : "") + "</div>" +
      (spec.insight ? '<p class="cdc-insight">' + esc(spec.insight) + "</p>" : "") +
      '<div class="cdc-bar"><div class="cdc-keys' + (st.manyKeys ? " cdc-keys--many" : "") + '">' + keys + "</div>" + tools + "</div>" +
      '<div class="cdc-plot" role="img" aria-label="' + esc(spec.alt || spec.title) + '"></div>' +
      '<div class="cdc-table" hidden tabindex="0" role="region" aria-label="Data of the chart as a table"></div>' +
      (spec.note ? '<p class="cdc-note">' + esc(spec.note) + "</p>" : "") +
      '<div class="cdc-foot"><div class="cdc-srcbox"><div class="cdc-src">' + esc(sourceLine(spec)) + "</div>" + actions + "</div>" +
      '<img class="cdc-logo" src="' + LOGO + '" alt="Carbon Drawdown Initiative" width="80" height="40"></div>' +
      (st.fixed ? "" : '<div class="cdc-cite" hidden></div>');
    st.fig = fig; st.plot = fig.querySelector(".cdc-plot"); st.tableEl = fig.querySelector(".cdc-table"); st.keysEl = fig.querySelector(".cdc-keys");
    if (st.fixed) return;

    st.keysEl.addEventListener("click", function (ev) {
      var b = ev.target.closest("button.cdc-key"); if (!b) return;
      var k = b.getAttribute("data-k"), onCount = visibleSeries(spec, st).length;
      if (st.on[k] !== false) { if (onCount > 1) st.on[k] = false; } else st.on[k] = true;
      st.keysEl.innerHTML = keysHtml(spec, st);
      var again = st.keysEl.querySelector('[data-k="' + (window.CSS && CSS.escape ? CSS.escape(k) : k) + '"]'); if (again) again.focus();
      draw(spec, st);
    });
    var mapz = fig.querySelector(".cdc-mapz");
    if (mapz) mapz.addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b || !st.chart) return;
      if (spec.cloud) { st.cz = 0; draw(spec, st); return; }
      var z = mapView(st), how = b.getAttribute("data-z");
      if (how === "reset") { z.zoom = 1; z.center = null; } else z.zoom = Math.max(1, Math.min(12, z.zoom * (how === "in" ? 1.6 : 1 / 1.6)));
      if (z.zoom === 1) z.center = null;
      st.chart.setOption(option(spec, st, st.plot.clientWidth), true);
    });
    fig.querySelector(".cdc-seg:not(.cdc-mapz)").addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      st.view = b.getAttribute("data-v");
      fig.querySelectorAll(".cdc-seg:not(.cdc-mapz) button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      st.plot.hidden = st.view !== "chart"; st.tableEl.hidden = st.view !== "table";
      if (st.view === "table" && !st.tableEl.firstChild) st.tableEl.innerHTML = tableHtml(spec);
      if (st.view === "chart") draw(spec, st);
    });
    fig.querySelector(".cdc-zoom").addEventListener("click", function () { zoom(st, !st.full); });
    fig.querySelector(".cdc-csv").addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csvText(spec)], {type: "text/csv;charset=utf-8"}));
      a.download = (spec.id || "chart").split("/").pop() + ".csv";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
    fig.querySelector(".cdc-link").addEventListener("click", function (ev) {
      var box = fig.querySelector(".cdc-cite"), btn = ev.currentTarget, url = location.origin + location.pathname + (id ? "#" + id : "");
      if (!box.firstChild) {
        var cite = (fig.getAttribute("data-citation") || spec.cite || "").trim();
        box.innerHTML = '<label>Link to this chart<input type="text" readonly value="' + esc(url) + '"></label>' +
          (cite ? '<label>Citation<textarea readonly rows="3">' + esc(cite + " Chart: " + spec.title + ". " + url) + "</textarea></label>" : "") +
          '<p class="cdc-cite-hint">Select a field and copy it. The chart and its data are ' + esc(spec.licence || "CC BY 4.0") + ".</p>";
        box.addEventListener("focusin", function (e) { if (e.target.select) e.target.select(); });
      }
      box.hidden = !box.hidden; btn.setAttribute("aria-expanded", String(!box.hidden));
      if (!box.hidden) box.querySelector("input").focus();
    });
  }

  function zoom(st, on) {
    var fig = st.fig, btn = fig.querySelector(".cdc-zoom");
    if (on) {
      st.hold = document.createElement("div"); st.hold.style.height = fig.offsetHeight + "px"; st.hold.className = "cdc-hold";
      fig.parentNode.insertBefore(st.hold, fig);
      fig.classList.add("cdc--full"); fig.setAttribute("role", "dialog"); fig.setAttribute("aria-modal", "true"); fig.setAttribute("aria-label", st.spec.title);
      document.body.classList.add("cdc-full-open");
    } else {
      fig.classList.remove("cdc--full"); fig.removeAttribute("role"); fig.removeAttribute("aria-modal"); fig.removeAttribute("aria-label");
      if (st.hold) { st.hold.remove(); st.hold = null; }
      document.body.classList.remove("cdc-full-open");
    }
    st.full = on;
    btn.setAttribute("aria-expanded", String(on));
    btn.querySelector(".cdc-zoom-t").textContent = on ? "Close" : "Zoom to full"; btn.title = on ? "Close" : "Zoom to full";
    btn.firstElementChild.textContent = on ? "×" : "⤢";
    btn.focus();
    if (st.chart) st.chart.resize();
    draw(st.spec, st);
  }

  /* ── drawing ──────────────────────────────────────────────────────────── */

  var loading = null;
  function loadEcharts() {
    if (window.echarts) return Promise.resolve();
    if (!loading) {
      loading = new Promise(function (resolve, reject) {
        var s = document.createElement("script"); s.src = ECHARTS; s.async = true;
        s.onload = function () { resolve(); }; s.onerror = function () { loading = null; reject(new Error("ECharts did not load")); };
        document.head.appendChild(s);
      });
    }
    return loading;
  }

  function draw(spec, st) {
    if (!window.echarts || st.view === "table" || !st.near) return;
    if (spec.kind === "map") registerWorld();
    if (!st.chart) {
      st.chart = echarts.init(st.plot, null, {renderer: "canvas"});
      if (spec.kind === "map" && spec.selectable) {
        // a click on a country with a value is announced to the page (the directory filters its table by it)
        var names = {}; spec.countries.forEach(function (c) { names[c.code] = c; });
        st.chart.on("click", function (p) {
          var c = names[p.name]; if (!c) return;
          if (st.full) zoom(st, false);
          st.fig.dispatchEvent(new CustomEvent("cdc:select", {bubbles: true, detail: {code: c.code, name: c.name, value: c.value}}));
        });
      }
      if (spec.cloud && !st.fixed && window.matchMedia && window.matchMedia("(hover: hover)").matches) {
        // a click on a dot is announced to the page (the paper search shows the work); a tap on a phone opens the tooltip instead
        st.chart.on("click", function (p) {
          var d = p.data && (p.data.value || p.data); if (!d) return;
          if (st.full) zoom(st, false);
          st.fig.dispatchEvent(new CustomEvent("cdc:point", {bubbles: true, detail: {info: spec.cloud.info, id: d[2], x: d[3], y: d[4]}}));
        });
        st.chart.getZr().on("mousemove", function (e) { st.chart.getZr().setCursorStyle(e.target ? "pointer" : "default"); });
      }
      if (window.ResizeObserver && !st.fixed) {
        new ResizeObserver(function () {
          if (!st.chart || st.plot.hidden) return;
          var w = st.plot.clientWidth;
          st.chart.resize();
          if ((w >= WIDE) !== st.wasWide) draw(spec, st);
        }).observe(st.plot);
      }
    }
    var w = st.plot.clientWidth;
    st.wasWide = w >= WIDE;
    var o = option(spec, st, w);          // reads the map view before the old option goes
    st.chart.setOption(o, true);
  }

  function failed(st) {
    // without the library the picture stays the chart
    st.plot.innerHTML = '<img src="' + esc(st.spec.png) + '" alt="' + esc(st.spec.alt || st.spec.title) + '">';
    st.plot.classList.add("cdc-plot--png");
  }

  function mount(fig) {
    var holder = fig.querySelector('script[type="application/json"]');
    if (!holder || fig.classList.contains("cdc--live")) return;
    var spec;
    try { spec = JSON.parse(holder.textContent); } catch (e) { return; }
    var st = {spec: spec, on: {}, view: "chart", near: false, fixed: false, scale: 1};
    build(fig, spec, st);
    var start = function () {
      st.near = true;
      var dots = spec.cloud ? fetch(BASE + spec.cloud.data).then(function (r) { if (!r.ok) throw new Error("points " + r.status); return r.json(); })
        .then(function (j) { spec.series.forEach(function (s, i) { s.points = j.series[i] || []; }); }) : null;
      Promise.all([loadEcharts(), spec.kind === "map" ? loadWorld() : null, dots]).then(function () { draw(spec, st); }, function () { failed(st); });
    };
    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (es) {
        if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); }
      }, {rootMargin: "500px 0px"});
      io.observe(fig);
    } else start();
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && st.full) zoom(st, false); });
  }

  /* ── the picture: the same frame at a fixed size, measured ────────────── */

  function measure(st) {
    var fig = st.fig, box = fig.getBoundingClientRect(), problems = [];
    var inside = function (r) { return r.left >= box.left - 1 && r.right <= box.right + 1 && r.top >= box.top - 1 && r.bottom <= box.bottom + 1; };
    [".cdc-title", ".cdc-sub", ".cdc-keys", ".cdc-note", ".cdc-src", ".cdc-logo", ".cdc-plot"].forEach(function (sel) {
      var el = fig.querySelector(sel); if (!el) return;
      var r = el.getBoundingClientRect();
      if (!inside(r)) problems.push(sel + " leaves the frame");
      if (el.scrollWidth > el.clientWidth + 1) problems.push(sel + " is cut off");
    });
    var logo = fig.querySelector(".cdc-logo"), src = fig.querySelector(".cdc-src");
    var W = st.chart.getWidth(), H = st.chart.getHeight(), texts = 0;
    st.chart.getZr().storage.getDisplayList(true).forEach(function (el) {
      if (el.type !== "tspan" || el.invisible || !el.style || !el.style.text) return;
      // the text's own box in canvas coordinates (getPaintRect would add the repaint margin)
      var r; try { r = el.getBoundingRect().clone(); if (el.transform) r.applyTransform(el.transform); } catch (e) { return; }
      texts += 1;
      if (r.x < -1 || r.y < -1 || r.x + r.width > W + 1 || r.y + r.height > H + 1) problems.push('chart text "' + el.style.text + '" is cut off');
    });
    var plot = st.plot.getBoundingClientRect();
    if (plot.height < 160) problems.push("plot is only " + Math.round(plot.height) + " px high");
    return {ok: !problems.length, problems: problems, texts: texts, width: Math.round(box.width), height: Math.round(box.height),
            logo: !!(logo && logo.complete && logo.naturalWidth > 0), source: src ? src.textContent : ""};
  }

  function renderStatic(host, spec, format, scale) {
    host.innerHTML = "";
    var fig = document.createElement("figure"); fig.className = "cdc"; host.appendChild(fig);
    var st = {spec: spec, on: {}, view: "chart", near: true, fixed: true, format: format || "web", scale: scale || 1};
    build(fig, spec, st);
    var logo = fig.querySelector(".cdc-logo");
    var ready = [document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(),
                 new Promise(function (res) { if (logo.complete) res(); else { logo.onload = res; logo.onerror = res; } })];
    return Promise.all(ready).then(function () {
      return new Promise(function (resolve) {
        if (spec.kind === "map") { WORLD = WORLD || window.CD_CHART_WORLD; registerWorld(); }
        st.chart = echarts.init(st.plot, null, {renderer: "canvas"});
        st.chart.on("finished", function () { resolve(measure(st)); });
        st.chart.setOption(option(spec, st, st.plot.clientWidth), true);
      });
    });
  }

  /* ── a chart that stays a picture (shortcode "chart-image"): the frame's zoom, nothing else ───── */

  function mountImage(fig) {
    var btn = fig.querySelector(".cdc-zoom"); if (!btn || fig.getAttribute("data-wired")) return;
    fig.setAttribute("data-wired", "1"); btn.hidden = false;
    var hold = null, full = false;
    var set = function (on) {
      if (on) {
        hold = document.createElement("div"); hold.style.height = fig.offsetHeight + "px"; hold.className = "cdc-hold";
        fig.parentNode.insertBefore(hold, fig);
        fig.classList.add("cdc--full"); fig.setAttribute("role", "dialog"); fig.setAttribute("aria-modal", "true");
        fig.setAttribute("aria-label", fig.getAttribute("data-title") || "Chart");
        document.body.classList.add("cdc-full-open");
      } else {
        fig.classList.remove("cdc--full"); fig.removeAttribute("role"); fig.removeAttribute("aria-modal"); fig.removeAttribute("aria-label");
        if (hold) { hold.remove(); hold = null; }
        document.body.classList.remove("cdc-full-open");
      }
      full = on;
      btn.setAttribute("aria-expanded", String(on));
      btn.querySelector(".cdc-zoom-t").textContent = on ? "Close" : "Zoom to full"; btn.title = on ? "Close" : "Zoom to full";
      btn.firstElementChild.textContent = on ? "×" : "⤢";
      btn.focus();
    };
    btn.addEventListener("click", function () { set(!full); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && full) set(false); });
  }

  window.CDChart = {mount: mount, renderStatic: renderStatic, csvText: csvText};
  function all() {
    document.querySelectorAll("figure.cdc").forEach(mount);
    document.querySelectorAll("figure.cdc--image").forEach(mountImage);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all); else all();
})();
