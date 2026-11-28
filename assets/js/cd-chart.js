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
         surface: v("--surface-1", "#ffffff"), petrol: v("--petrol", "#0e5a6a"),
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
    return spec.series.filter(function (s) { return st.on[s.name] !== false; });
  }

  function barsOption(spec, st, wide) {
    var t = tokens(), horiz = spec.orient === "horizontal", cats = spec.x.categories;
    var percent = spec.stack === "percent", stacked = !!spec.stack;
    var inc = {}; (spec.incomplete || []).forEach(function (i) { inc[i] = true; });
    var vis = visibleSeries(spec, st), proj = spec.projection, big = st.scale || 1;
    var totals = cats.map(function (_, i) { return vis.reduce(function (a, s) { return a + (s.values[i] || 0); }, 0); });
    var width = spec.dense ? "82%" : "72%";
    var series = vis.map(function (s, si) {
      var top = si === vis.length - 1;
      var label = {show: false};
      if (spec.labels === "segment") {
        label = {show: true, position: "inside", color: s.label_color || t.ink, fontSize: 11.5 * big, fontFamily: t.sans,
                 formatter: function (p) { return p.value >= 7 ? String(Math.round(p.value)) : ""; }};
      } else if (spec.labels === "custom" && s.labels) {
        label = {show: true, position: horiz ? "right" : "top", color: t.ink, fontSize: 12 * big, fontFamily: t.sans,
                 formatter: function (p) { return s.labels[p.dataIndex]; }};
      } else if (spec.labels === "total" && top && wide) {
        label = {show: true, position: horiz ? "right" : "top", color: t.ink, fontSize: 11.5 * big, fontFamily: t.sans, distance: 4,
                 formatter: function (p) { return fmt(totals[p.dataIndex]); }};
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
      type: "value", max: vmax, show: !(spec.y && spec.y.hidden), axisTick: {show: false},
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
    var grid = horiz ? {left: 8, right: (spec.labels === "custom" ? (wide ? 190 : 120) : 24) * big, top: 8, bottom: 8, containLabel: true}
                     : {left: 8, right: 14, top: (proj ? 34 : 22) * big, bottom: 4, containLabel: true};
    return {grid: grid, tooltip: tip, xAxis: horiz ? valAxis : catAxis, yAxis: horiz ? catAxis : valAxis, series: series};
  }

  function linesOption(spec, st, wide) {
    var t = tokens(), cats = spec.x.categories, vis = visibleSeries(spec, st), big = st.scale || 1;
    var ends = wide && spec.end_labels !== false;
    // room at the right for the longest end label ("Enhanced weathering 1,016")
    var room = vis.reduce(function (m, s) { return Math.max(m, ((s.short || s.name) + " " + fmt(s.values[s.values.length - 1])).length); }, 8) * 6.9 + 16;
    var series = vis.map(function (s) {
      return {
        type: "line", name: s.name, data: s.values, symbol: "circle", showSymbol: false, symbolSize: 6,
        lineStyle: {color: s.color, width: 2.2 * big}, itemStyle: {color: s.color}, emphasis: {focus: "series"},
        endLabel: {show: ends, color: s.color, fontSize: 12 * big, fontFamily: t.sans, distance: 6, padding: [2, 0],
                   formatter: function (p) { return (s.short || s.name) + " " + fmt(p.value); }},
        labelLayout: {moveOverlap: "shiftY"}
      };
    });
    var tip = Object.assign(tooltipBase(), {
      trigger: "axis", axisPointer: {type: "line", lineStyle: {color: t.muted, type: "solid", opacity: 0.5}},
      formatter: function (ps) {
        var i = ps[0].dataIndex;
        var rows = vis.map(function (s) { return {s: s, v: s.values[i]}; }).sort(function (a, b) { return (b.v || 0) - (a.v || 0); });
        return "<b>" + esc((spec.x.tooltip_labels || cats)[i]) + "</b><br>" + rows.map(function (r) {
          return dot(r.s.color) + esc(r.s.name) + ' <b style="float:right;margin-left:14px">' + fmt(r.v) + "</b>";
        }).join("<br>");
      }
    });
    return {
      grid: {left: 8, right: (ends ? room : 18) * big, top: 14 * big, bottom: 4, containLabel: true}, tooltip: tip,
      xAxis: {type: "category", boundaryGap: false, data: cats, axisTick: {show: false}, axisLine: {lineStyle: {color: t.ink}},
              axisLabel: Object.assign(axisLabel(12 * big), {hideOverlap: true})},
      yAxis: {type: "value", max: (spec.y && spec.y.max) || undefined, axisTick: {show: false},
              axisLabel: Object.assign(axisLabel(12 * big), {formatter: function (v) { return fmt(v); }}),
              splitLine: {lineStyle: {color: t.line}}},
      series: series
    };
  }

  function pointsOption(spec, st) {
    var t = tokens(), vis = visibleSeries(spec, st), big = st.scale || 1, x = spec.x || {}, y = spec.y || {};
    var tip = Object.assign(tooltipBase(), {trigger: "item", formatter: function (p) {
      return "<b>" + esc(p.data[2] || p.seriesName) + "</b><br>" + esc(x.name || "x") + " " + fmt(p.data[0]) + " · " + esc(y.name || "y") + " " + fmt(p.data[1]);
    }});
    return {
      grid: {left: 8, right: 18, top: 14 * big, bottom: 4, containLabel: true}, tooltip: tip,
      xAxis: {type: "value", min: x.min, max: x.max, scale: true, axisTick: {show: false}, axisLine: {lineStyle: {color: t.ink}},
              splitLine: {show: false}, axisLabel: Object.assign(axisLabel(12 * big), {formatter: function (v) { return x.integer ? String(v) : fmt(v); }})},
      yAxis: {type: y.log ? "log" : "value", min: y.min, max: y.max, axisTick: {show: false}, axisLine: {show: false},
              splitLine: {lineStyle: {color: t.line}}, axisLabel: Object.assign(axisLabel(12 * big), {formatter: function (v) { return fmt(v); }})},
      series: vis.map(function (s) {
        return {type: "scatter", name: s.name, symbolSize: 7.5 * big, data: s.points,
                itemStyle: {color: s.color, opacity: 0.55, borderColor: t.surface, borderWidth: 0.6},
                emphasis: {scale: 1.6, itemStyle: {opacity: 1, borderColor: t.ink, borderWidth: 1.5}}};
      })
    };
  }

  function option(spec, st, width) {
    var wide = width >= WIDE * (st.scale || 1) * 0.999;
    var o = spec.kind === "lines" ? linesOption(spec, st, wide) : spec.kind === "points" ? pointsOption(spec, st) : barsOption(spec, st, wide);
    o.animation = !(reduce || st.fixed);
    o.animationDuration = 350;
    o.textStyle = {fontFamily: tokens().sans};
    o.aria = {enabled: true, label: {description: spec.alt || spec.title}};
    return o;
  }

  /* ── frame ────────────────────────────────────────────────────────────── */

  function keysHtml(spec, st) {
    var toggles = spec.series.length > 1 && !st.fixed;
    var out = spec.series.length > 1 || spec.show_key ? spec.series.map(function (s) {
      var sw = '<span class="cdc-sw" style="background-color:' + s.color + '"></span>';
      return toggles
        ? '<button type="button" class="cdc-key" data-k="' + esc(s.name) + '" aria-pressed="' + (st.on[s.name] !== false) + '">' + sw + esc(s.name) + "</button>"
        : '<span class="cdc-key">' + sw + esc(s.name) + "</span>";
    }) : [];
    if ((spec.incomplete || []).length && spec.incomplete_label) {
      out.push('<span class="cdc-key"><span class="cdc-sw cdc-sw--stripe" style="background-color:' + (spec.incomplete_color || spec.series[0].color) + '"></span>' + esc(spec.incomplete_label) + "</span>");
    }
    if (spec.projection && spec.projection.key) {
      out.push('<span class="cdc-key"><span class="cdc-sw cdc-sw--dash"></span>' + esc(spec.projection.key) + "</span>");
    }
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
      '<button type="button" class="cdc-btn cdc-zoom" aria-expanded="false"><span aria-hidden="true">⤢</span> <span class="cdc-zoom-t">Zoom to full</span></button></div>';
    var actions = st.fixed ? "" :
      '<div class="cdc-actions"><a class="cdc-act" href="' + esc(spec.png) + '" download>Download PNG</a>' +
      '<button type="button" class="cdc-act cdc-csv">Download CSV</button>' +
      '<button type="button" class="cdc-act cdc-link" aria-expanded="false">Link and citation</button></div>';
    var keys = keysHtml(spec, st);
    fig.innerHTML =
      '<div class="cdc-head"><h3 class="cdc-title">' + esc(spec.title) + "</h3>" + (spec.subtitle ? '<p class="cdc-sub">' + esc(spec.subtitle) + "</p>" : "") + "</div>" +
      '<div class="cdc-bar"><div class="cdc-keys">' + keys + "</div>" + tools + "</div>" +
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
      var k = b.getAttribute("data-k"), onCount = spec.series.filter(function (s) { return st.on[s.name] !== false; }).length;
      if (st.on[k] !== false) { if (onCount > 1) st.on[k] = false; } else st.on[k] = true;
      st.keysEl.innerHTML = keysHtml(spec, st);
      var again = st.keysEl.querySelector('[data-k="' + (window.CSS && CSS.escape ? CSS.escape(k) : k) + '"]'); if (again) again.focus();
      draw(spec, st);
    });
    fig.querySelector(".cdc-seg").addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      st.view = b.getAttribute("data-v");
      fig.querySelectorAll(".cdc-seg button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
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
    btn.querySelector(".cdc-zoom-t").textContent = on ? "Close" : "Zoom to full";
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
    if (!st.chart) {
      st.chart = echarts.init(st.plot, null, {renderer: "canvas"});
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
    st.chart.setOption(option(spec, st, w), true);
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
    var start = function () { st.near = true; loadEcharts().then(function () { draw(spec, st); }, function () { failed(st); }); };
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
        st.chart = echarts.init(st.plot, null, {renderer: "canvas"});
        st.chart.on("finished", function () { resolve(measure(st)); });
        st.chart.setOption(option(spec, st, st.plot.clientWidth), true);
      });
    });
  }

  window.CDChart = {mount: mount, renderStatic: renderStatic, csvText: csvText};
  function all() { document.querySelectorAll("figure.cdc").forEach(mount); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all); else all();
})();
