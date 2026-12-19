/* Invasional Meltdown Explorer.
   Renders the page from window.IM_DATA, set by data/studies.js (same content as data/studies.json).
   Works on GitHub Pages and when index.html is opened as a local file. No dependencies. */
(function () {
  "use strict";
  const D = window.IM_DATA;
  const S = D.studies;
  const byId = Object.fromEntries(S.map(s => [s.id, s]));
  const ROWS = ["H", "O", "C", "E"];
  const ROW_NAMES = { H: "Hypothesis", O: "Operationalization", C: "Context", E: "Evidence" };
  const state = { focus: null, rows: new Set(ROWS), kind: "meaning", species: null };

  const $ = (sel, el = document) => el.querySelector(sel);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  };
  const svg = (tag, attrs = {}) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  };
  const italicize = t => t.replace(/\b(Dreissena(?: rostriformis bugensis| polymorpha| spp\.)?|D\. haemobaphes|Dikerogammarus haemobaphes|Echinogammarus ischnus|E\. ischnus|Gammarus fasciatus|G\. fasciatus|Neogobius melanostomus)\b/g, "<i>$1</i>");

  function shortSec(sec) {
    let t = sec.replace(/Materials and [Mm]ethods/, "Methods").replace(/paragraph/, "para.");
    const parts = t.split(":").map(x => x.trim());
    t = parts.length > 1 ? parts[0] + ": " + parts.slice(1).join(":") : parts[0];
    return t.length > 38 ? t.slice(0, 36).trim() + "…" : t;
  }
  function locLabel(loc) {
    if (loc.figure) return { ic: "Fig", text: loc.figure.replace(/^Fig\.?\s*/, "") + (loc.page ? " · " + loc.page : "") };
    if (loc.table) return { ic: "Tab", text: loc.table.replace(/^Table\s*/, "") + (loc.page ? " · " + loc.page : "") };
    const sec = shortSec(loc.section);
    if (loc.page) return { ic: "p.", text: loc.page.replace(/^pp?\.\s*/, "") + " · " + sec };
    return { ic: "§", text: sec };
  }

  /* ---------- Hypothesis ---------- */
  $("#hik-def").textContent = "“" + D.hypothesis.hik_definition + "”";
  $("#origin").append(D.hypothesis.origin + " ", h("a", { href: D.hypothesis.origin_doi }, "DOI"));
  ROWS.forEach(r => {
    const [name, q] = D.framework[r].split(": ");
    $("#framework").append(h("div", { class: "card fw" }, h("b", {}, r), h("div", {}, h("strong", {}, name)), h("span", {}, q)));
  });

  /* ---------- Study cards ---------- */
  const cards = $("#study-cards");
  S.forEach(s => {
    cards.append(h("button", { class: `card study-card s-${s.id}`, "aria-pressed": "false", "data-study": s.id, onclick: () => setFocus(state.focus === s.id ? null : s.id) },
      h("div", { style: "display:flex;align-items:center;justify-content:space-between;gap:.5rem" },
        h("strong", {}, h("span", { class: "study-dot" }), s.short),
        h("span", { class: "pill" }, s.interaction)),
      h("div", { class: "paper-title", html: italicize(s.title) }),
      h("div", { class: "small", style: "margin-top:.3rem" }, s.one_line),
      h("div", { class: "small muted", style: "margin-top:.3rem" }, "IM here means: " + s.im_definition),
      h("div", { class: "meta" },
        h("span", { class: `pill verdict-${s.E.verdict}` }, h("span", { class: `vmark ${s.E.verdict}` }), s.E.verdict + " IM"),
        h("span", { class: "pill" }, s.hik.level + " level"),
        h("span", { class: "pill" }, s.hik.design + " · " + (s.id === "kestrup2009" ? "Lab + field" : s.hik.setting)),
        h("span", { class: "pill" }, s.access.startsWith("Open") ? "Open access" : "Author copy"))));
  });

  /* ---------- Species network ---------- */
  const NODES = [
    { id: "zebra", label: ["Zebra mussel"], sci: "Dreissena polymorpha", x: 280, y: 215, pos: "right", native: false, studies: ["kobak2013", "kestrup2009", "burlakova2014"] },
    { id: "quagga", label: ["Quagga mussel"], sci: "D. rostriformis bugensis", x: 470, y: 95, pos: "above", native: false, studies: ["kestrup2009", "burlakova2014"] },
    { id: "unionid", label: ["Unionid mussels"], sci: "26 native species", x: 470, y: 360, pos: "below", native: true, studies: ["burlakova2014"] },
    { id: "dhaem", label: ["Invasive amphipod"], sci: "Dikerogammarus haemobaphes", x: 110, y: 95, pos: "above", native: false, studies: ["kobak2013"] },
    { id: "eisch", label: ["Invasive amphipod"], sci: "Echinogammarus ischnus", x: 190, y: 320, pos: "left", native: false, studies: ["kestrup2009"] },
    { id: "gfasc", label: ["Native amphipod"], sci: "Gammarus fasciatus", x: 190, y: 440, pos: "left", native: true, studies: ["kestrup2009"] },
    { id: "goby", label: ["Round goby"], sci: "Neogobius melanostomus", x: 330, y: 440, pos: "right", native: false, studies: ["kestrup2009"] },
  ];
  const N = Object.fromEntries(NODES.map(n => [n.id, n]));
  const EDGES = [
    { s: "kobak2013", a: "zebra", b: "dhaem", label: "shell cues attract", dir: 1 },
    { s: "kestrup2009", a: "zebra", b: "eisch", label: "shell refuge", dir: 1, dash: true },
    { s: "kestrup2009", a: "goby", b: "gfasc", label: "predation?", dir: 1, off: 14 },
    { s: "kestrup2009", a: "goby", b: "eisch", label: "", dir: 1 },
    { s: "kestrup2009", a: "eisch", b: "gfasc", label: "replacement", dir: 2, off: -40 },
    { s: "burlakova2014", a: "zebra", b: "quagga", label: "competitive replacement", dir: 2 },
    { s: "burlakova2014", a: "zebra", b: "unionid", label: "fouling", dir: 1 },
    { s: "burlakova2014", a: "quagga", b: "unionid", label: "fouling", dir: 1, off: -14 },
  ];
  const net = $("#network");
  const defs = svg("defs");
  S.forEach(s => {
    const m = svg("marker", { id: "arrow-" + s.id, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
    m.append(svg("path", { d: "M0,0 L10,5 L0,10 z", class: "s-" + s.id, style: "fill: var(--sc)" }));
    defs.append(m);
  });
  net.append(defs);
  const R = 24;
  const edgeG = svg("g"), nodeG = svg("g");
  EDGES.forEach((e, i) => {
    const A = N[e.a], B = N[e.b];
    const dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const off = (e.a === "zebra" && e.b === "eisch") ? 0 : 0;
    const x1 = A.x + ux * (R + 3) + off, y1 = A.y + uy * (R + 3), x2 = B.x - ux * (R + 5), y2 = B.y - uy * (R + 5);
    const g = svg("g", { class: "edge s-" + e.s, "data-study": e.s });
    const line = svg("line", { x1, y1, x2, y2, style: "stroke: var(--sc)", "stroke-width": 2.5, "stroke-linecap": "round",
      "marker-end": `url(#arrow-${e.s})`, ...(e.dir === 2 ? { "marker-start": `url(#arrow-${e.s})` } : {}), ...(e.dash ? { "stroke-dasharray": "5 4" } : {}) });
    g.append(line);
    if (e.label) {
      const nx = -uy, ny = ux, o = e.off ?? 12;
      const mx = (x1 + x2) / 2 + nx * o, my = (y1 + y2) / 2 + ny * o + 4;
      const t = svg("text", { x: mx, y: my, "text-anchor": "middle", "font-size": 12, style: "fill: var(--ink-2); paint-order: stroke; stroke: var(--surface); stroke-width: 4px" });
      t.textContent = e.label;
      g.append(t);
    }
    edgeG.append(g);
  });
  NODES.forEach(n => {
    const g = svg("g", { class: "node", tabindex: 0, role: "button", "aria-label": `${n.label[0]} (${n.sci}); in ${n.studies.length} stud${n.studies.length > 1 ? "ies" : "y"}`, style: "cursor:pointer" });
    g.append(svg("circle", { cx: n.x, cy: n.y, r: R, style: n.native ? "fill: var(--surface-2); stroke: var(--ink-3)" : "fill: var(--surface); stroke: var(--ink)", "stroke-width": n.native ? 1.5 : 2 }));
    // little study dots inside node
    n.studies.forEach((sid, k) => {
      const c = svg("circle", { cx: n.x - (n.studies.length - 1) * 5 + k * 10, cy: n.y, r: 3.6, class: "s-" + sid, style: "fill: var(--sc)" });
      g.append(c);
    });
    const P = { above: [n.x, n.y - R - 22, "middle"], below: [n.x, n.y + R + 14, "middle"], left: [n.x - R - 8, n.y - 2, "end"], right: [n.x + R + 8, n.y - 2, "start"] }[n.pos];
    const t1 = svg("text", { x: P[0], y: P[1], "text-anchor": P[2], "font-size": 13.5, "font-weight": 600, style: "fill: var(--ink)" });
    t1.textContent = n.label[0];
    const t2 = svg("text", { x: P[0], y: P[1] + 15, "text-anchor": P[2], "font-size": 12, "font-style": n.sci.match(/native species/) ? "normal" : "italic", style: "fill: var(--ink-3)" });
    t2.textContent = n.sci;
    g.append(t1, t2);
    const act = () => setSpecies(state.species === n.id ? null : n.id);
    g.addEventListener("click", act);
    g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); act(); } });
    g.dataset.node = n.id;
    nodeG.append(g);
  });
  net.append(edgeG, nodeG);

  function setSpecies(id) {
    state.species = id;
    const studies = id ? N[id].studies : null;
    document.querySelectorAll(".study-card").forEach(c => {
      c.style.opacity = studies && !studies.includes(c.dataset.study) ? .35 : 1;
    });
    nodeG.querySelectorAll(".node").forEach(g => g.style.opacity = id && g.dataset.node !== id ? .45 : 1);
    edgeG.querySelectorAll(".edge").forEach(g => {
      const show = !id || studies.includes(g.dataset.study);
      g.style.opacity = show ? 1 : .15;
    });
    if (!id) applyFocus();
  }

  /* ---------- Matrix ---------- */
  const matrix = $("#matrix");
  function renderMatrix() {
    matrix.innerHTML = "";
    matrix.append(h("div", { class: "mhead corner" }, h("span", { class: "small muted" }, "Framework")));
    S.forEach(s => matrix.append(h("div", { class: `mhead studycol s-${s.id}`, "data-study": s.id },
      h("span", { class: "study-dot" }), s.short, h("div", { class: "small muted", style: "font-weight:400" }, s.interaction + " · " + s.hik.level))));
    ROWS.forEach(r => {
      matrix.append(h("div", { class: `rowlabel r-${r}` }, h("b", {}, r), h("span", {}, ROW_NAMES[r])));
      S.forEach(s => {
        const block = s[r];
        const cell = h("div", { class: `cell r-${r} s-${s.id}`, "data-study": s.id });
        cell.append(h("div", { class: "small muted mobile-only", style: "display:none" }, s.short));
        if (r === "E") cell.append(h("div", { style: "margin-bottom:.4rem" }, h("span", { class: `pill verdict-${block.verdict}` }, h("span", { class: `vmark ${block.verdict}` }), block.verdict + " IM")));
        cell.append(h("p", { html: italicize(block.summary) }));
        if (block.variables) cell.append(h("div", { class: "vars" }, block.variables.map(v => h("span", { class: "pill" }, v))));
        if (block.tags) cell.append(h("div", { class: "vars" }, block.tags.map(v => h("span", { class: "pill" }, v))));
        const chips = h("div", { class: "chips" });
        block.items.forEach((it, i) => {
          const L = locLabel(it.loc);
          chips.append(h("button", { class: "chip", title: it.text, onclick: () => openDrawer(s.id, r, i) },
            h("span", { class: "ic" }, L.ic), L.text, it.quote ? h("span", { class: "ic", title: "has quote" }, "❝") : null));
        });
        cell.append(chips);
        matrix.append(cell);
      });
    });
    applyRows();
    applyFocus();
  }
  function applyRows() {
    ROWS.forEach(r => matrix.classList.toggle("hide-" + r, !state.rows.has(r)));
  }

  const rowToggle = $("#row-toggle");
  ROWS.forEach(r => rowToggle.append(h("button", { "aria-pressed": "true", "data-row": r, title: ROW_NAMES[r], onclick: ev => {
    if (state.rows.has(r) && state.rows.size === 1) return;
    state.rows.has(r) ? state.rows.delete(r) : state.rows.add(r);
    ev.currentTarget.setAttribute("aria-pressed", state.rows.has(r));
    applyRows();
  } }, r + " · " + ROW_NAMES[r])));

  const focusToggle = $("#focus-toggle");
  focusToggle.append(h("button", { "aria-pressed": "true", "data-f": "", onclick: () => setFocus(null) }, "All"));
  S.forEach(s => focusToggle.append(h("button", { "aria-pressed": "false", "data-f": s.id, class: "s-" + s.id, onclick: () => setFocus(s.id) },
    h("span", { class: "study-dot" }), s.short)));

  function setFocus(id) {
    state.focus = id;
    if (state.species) setSpecies(null);
    applyFocus();
  }
  function applyFocus() {
    const id = state.focus;
    matrix.classList.toggle("dim", !!id);
    matrix.querySelectorAll("[data-study]").forEach(el => el.classList.toggle("focus", el.dataset.study === id));
    focusToggle.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.f || null) === id));
    document.querySelectorAll(".study-card").forEach(c => { c.setAttribute("aria-pressed", c.dataset.study === id); c.style.opacity = id && c.dataset.study !== id ? .5 : 1; });
    edgeG.querySelectorAll(".edge").forEach(g => g.style.opacity = id && g.dataset.study !== id ? .12 : 1);
    nodeG.querySelectorAll(".node").forEach(g => g.style.opacity = id && !N[g.dataset.node].studies.includes(id) ? .3 : 1);
    document.querySelectorAll(".pair").forEach(el => el.classList.toggle("dim", !!id && el.dataset.a !== id && el.dataset.b !== id));
    document.querySelectorAll("#diff-table [data-study]").forEach(el => el.style.opacity = id && el.dataset.study !== id ? .4 : 1);
  }

  /* ---------- Drawer ---------- */
  const drawer = $("#drawer");
  function openDrawer(sid, r, i) {
    const s = byId[sid], it = s[r].items[i];
    drawer.className = "drawer s-" + sid;
    drawer.setAttribute("aria-hidden", "false");
    $("#drawer-kicker").textContent = `${s.short} · ${r} — ${ROW_NAMES[r]}`;
    $("#drawer-title").innerHTML = italicize(it.text);
    const body = $("#drawer-body");
    body.innerHTML = "";
    const dl = h("dl");
    const add = (k, v) => v && dl.append(h("dt", {}, k), h("dd", {}, v));
    add("Section", it.loc.section); add("Page", it.loc.page); add("Figure", it.loc.figure); add("Table", it.loc.table);
    add("Paper", h("span", { html: italicize(s.citation) }));
    add("Access", s.access);
    body.append(dl);
    if (it.quote) body.append(h("blockquote", {}, "“" + it.quote + "”"), h("p", { class: "small muted" }, "Short verbatim excerpt, shown for locating the passage. Read it in context in the paper."));
    body.append(h("a", { class: "open-link", href: it.url, target: "_blank", rel: "noopener" }, "Open this location in the paper ↗"));
    body.append(h("div", { class: "small muted", style: "margin-top:.3rem" }, "DOI: ", h("a", { href: s.doi, target: "_blank", rel: "noopener" }, s.doi.replace("https://doi.org/", ""))));
    const sib = h("div", { class: "siblings" }, h("h4", {}, `Other ${ROW_NAMES[r]} sources in this study`));
    s[r].items.forEach((o, j) => { if (j !== i) { const L = locLabel(o.loc); sib.append(h("button", { class: "chip", onclick: () => openDrawer(sid, r, j) }, h("span", { class: "ic" }, L.ic), L.text)); } });
    const other = h("div", { class: "siblings" }, h("h4", {}, `${ROW_NAMES[r]} in the other studies`));
    S.filter(o => o.id !== sid).forEach(o => other.append(h("button", { class: `chip s-${o.id}`, onclick: () => openDrawer(o.id, r, 0) }, h("span", { class: "study-dot" }), o.short)));
    body.append(sib, other);
    document.body.classList.add("drawer-open");
    $("#drawer-close").focus();
  }
  function closeDrawer() { document.body.classList.remove("drawer-open"); drawer.setAttribute("aria-hidden", "true"); }
  $("#drawer-close").addEventListener("click", closeDrawer);
  $("#backdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });

  /* ---------- Differences ---------- */
  const KINDS = [["meaning", "Meaning"], ["measurement", "Measurement"], ["context", "Context"]];
  const kf = $("#kind-filter");
  KINDS.forEach(([k, label]) => kf.append(h("button", { "aria-pressed": String(k === state.kind), "data-k": k, onclick: () => {
    state.kind = k;
    kf.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
    renderDiffs();
  } }, label + ` (${D.differences.filter(d => d.kind === k).length})`)));
  function renderDiffs() {
    const t = $("#diff-table");
    t.innerHTML = "";
    t.append(h("thead", {}, h("tr", {}, h("th", {}, "Kind"), h("th", {}, "Dimension"),
      S.map(s => h("th", { class: `studycol s-${s.id}`, "data-study": s.id }, h("span", { class: "study-dot" }), s.short)))));
    const tb = h("tbody");
    D.differences.filter(d => d.kind === state.kind).forEach(d => {
      const tr = h("tr", {},
        h("td", {}, h("span", { class: "kind " + d.kind }, d.kind)),
        h("td", { class: "dimcell" }, h("strong", {}, d.dimension), h("div", { class: "why" }, d.why)),
        S.map(s => h("td", { "data-study": s.id, html: italicize(d.values[s.id]) })));
      tb.append(tr);
    });
    t.append(tb);
    applyFocus();
  }
  const TAKE = [
    ["Same label, different claims", "meaning", "Kobak and Kestrup ask whether one invader helps another succeed; Burlakova asks whether invaders together harm natives more. Hi Knowledge's definition covers both, so all three are filed under IM, but they are not tests of the same statement."],
    ["Mechanism is not outcome", "measurement", "Kobak et al. show a behavioural preference measured on individuals over 20 h. That is consistent with facilitation but does not show higher establishment or spread. Level and design limit what 'support' means here."],
  ];
  TAKE.forEach(([t, k, txt]) => $("#takeaways").append(h("div", { class: "takeaway" }, h("span", { class: "kind " + k }, k), h("p", { class: "small", style: "margin:.55rem 0 0" }, txt))));

  /* ---------- Chart: freshwater IM studies by interaction type ---------- */
  // Chart: horizontal stacked bars, counts. Diverging order: Supported | Undecided | Questioned.
  const CATS = [["Supported", "var(--sup)"], ["Undecided", "var(--und)"], ["Questioned", "var(--que)"]];
  CATS.forEach(([c, col]) => $("#chart-legend").append(h("span", {}, h("span", { class: "vmark", style: `background:${col}` }), c)));
  const chart = $("#chart"), tip = $("#tooltip");
  const rows = D.hik_freshwater.rows;
  const max = Math.max(...rows.map(r => r.Supported + r.Undecided + r.Questioned));
  const X0 = 130, W = 360, BH = 34, GAP = 26, Y0 = 18;
  const sx = n => (n / max) * W;
  // gridlines
  for (let t = 0; t <= max; t += 5) {
    chart.append(svg("line", { x1: X0 + sx(t), x2: X0 + sx(t), y1: 8, y2: Y0 + rows.length * (BH + GAP) - GAP + 6, style: "stroke: var(--line)", "stroke-width": 1 }));
    const tx = svg("text", { x: X0 + sx(t), y: Y0 + rows.length * (BH + GAP) - GAP + 22, "text-anchor": "middle", "font-size": 11, style: "fill: var(--ink-3)" });
    tx.textContent = t; chart.append(tx);
  }
  const axl = svg("text", { x: X0 + W / 2, y: Y0 + rows.length * (BH + GAP) - GAP + 40, "text-anchor": "middle", "font-size": 11, style: "fill: var(--ink-3)" });
  axl.textContent = "number of studies"; chart.append(axl);
  rows.forEach((r, i) => {
    const y = Y0 + i * (BH + GAP);
    const total = r.Supported + r.Undecided + r.Questioned;
    const lab = svg("text", { x: X0 - 10, y: y + BH / 2 + 4, "text-anchor": "end", "font-size": 12.5, style: "fill: var(--ink)" });
    lab.textContent = r.type; chart.append(lab);
    let x = X0;
    CATS.forEach(([c, col], k) => {
      const n = r[c]; if (!n) return;
      const w = sx(n) - 2;
      const last = CATS.slice(k + 1).every(([cc]) => !r[cc]);
      const rect = svg("path", { d: barPath(x, y, Math.max(w, 1), BH, last ? 4 : 0), style: `fill:${col}` });
      const hit = svg("rect", { x, y: y - 4, width: Math.max(w, 6), height: BH + 8, fill: "transparent", tabindex: 0, "aria-label": `${r.type}: ${n} ${c.toLowerCase()} of ${total}` });
      const show = ev => { tip.innerHTML = `<b>${r.type}</b><br>${c}: ${n} of ${total} (${Math.round(100 * n / total)}%)`; tip.classList.add("show"); placeTip(ev); rect.style.opacity = .85; };
      const hide = () => { tip.classList.remove("show"); rect.style.opacity = 1; };
      hit.addEventListener("mousemove", show); hit.addEventListener("mouseleave", hide);
      hit.addEventListener("focus", ev => { const b = hit.getBoundingClientRect(); show({ clientX: b.x + b.width / 2, clientY: b.y }); }); hit.addEventListener("blur", hide);
      chart.append(rect);
      if (w > 18) {
        const t = svg("text", { x: x + w / 2, y: y + BH / 2 + 4, "text-anchor": "middle", "font-size": 12, "font-weight": 600, style: `fill: ${c === "Undecided" ? "var(--ink)" : c === "Supported" ? "#173d1b" : "#fff"}`, "pointer-events": "none" });
        t.textContent = n; chart.append(t);
      }
      chart.append(hit);
      x += w + 2;
    });
    const tt = svg("text", { x: x + 6, y: y + BH / 2 + 4, "font-size": 11.5, style: "fill: var(--ink-2)" });
    tt.textContent = `n = ${total}`; chart.append(tt);
  });
  function barPath(x, y, w, hgt, r) {
    if (!r) return `M${x},${y}h${w}v${hgt}h${-w}z`;
    r = Math.min(r, w);
    return `M${x},${y}h${w - r}a${r},${r} 0 0 1 ${r},${r}v${hgt - 2 * r}a${r},${r} 0 0 1 ${-r},${r}h${-(w - r)}z`;
  }
  function placeTip(ev) { tip.style.left = Math.min(ev.clientX + 12, innerWidth - 250) + "px"; tip.style.top = (ev.clientY - 40) + "px"; }
  const tbl = h("table", { class: "data-table" }, h("thead", {}, h("tr", {}, h("th", {}, "Interaction type"), CATS.map(([c]) => h("th", {}, c)), h("th", {}, "Total"))),
    h("tbody", {}, rows.map(r => h("tr", {}, h("td", {}, r.type), CATS.map(([c]) => h("td", {}, r[c])), h("td", {}, r.Supported + r.Undecided + r.Questioned)))));
  $("#chart-table").append(tbl);
  $("#table-toggle").addEventListener("click", ev => {
    const t = $("#chart-table"); t.hidden = !t.hidden;
    ev.currentTarget.setAttribute("aria-expanded", !t.hidden);
    ev.currentTarget.textContent = t.hidden ? "Show as table" : "Hide table";
  });
  $("#chart-source").textContent = "Source: " + D.hik_freshwater.source + ". Counts by the annotators' 'Type of interaction' and verdict columns.";

  /* ---------- References ---------- */
  S.forEach(s => $("#refs").append(h("li", { class: `s-${s.id}` }, h("span", { class: "study-dot" }), h("span", { html: italicize(s.citation) + " " }),
    h("a", { href: s.doi, target: "_blank", rel: "noopener" }, s.doi.replace("https://", "")), h("span", { class: "small muted" }, " · " + s.access))));

  /* ---------- Nav highlight ---------- */
  const links = [...document.querySelectorAll(".topnav nav a")];
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach(s => obs.observe(s));

  renderMatrix();
  renderDiffs();
})();
