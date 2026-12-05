/* Chapters 13–16: Style Guide, Design System Playground, Fix the Interface, Design Health Check */
(function () {
  'use strict';
  const { chapter, lab, callout, prose, range, seg, toggle, codeOut, icon, icons, radio, num, store, round, col, esc, $, $$ } = UI;
  const css = (t) => { const s = document.createElement('style'); s.textContent = t; document.head.appendChild(s); };
  const why = (root, id, html) => { const w = root.querySelector(`#${id} .why-live`); if (w) w.innerHTML = html; };
  const badge = (state, txt) => `<span class="badge ${state}">${icon(state === 'pass' ? 'check' : state === 'warn' ? 'triangle-alert' : 'x')} ${txt}</span>`;

  /* ---------- Shared design-token model ---------- */
  const FONT_OPTS = [['"Instrument Sans", sans-serif', 'Instrument Sans'], ['"Instrument Serif", serif', 'Instrument Serif'], ['"Source Serif 4", serif', 'Source Serif 4'], ['"Archivo", sans-serif', 'Archivo'], ['"JetBrains Mono", monospace', 'JetBrains Mono'], ['system-ui, sans-serif', 'System UI']];
  function defaults() {
    const ty = store.get('type', {}), sp = store.get('space', {}), pa = store.get('palette', {});
    return { name: 'My design system', brand: pa.base || '#2a49c9', harmony: pa.harmony || 'complementary', base: ty.base || 16, ratio: ty.ratio || 1.25, body: ty.font || FONT_OPTS[0][0], head: ty.font || FONT_OPTS[0][0], unit: sp.base === 4 ? 4 : 8, density: 1, radius: 6, border: 1, shadow: 1, theme: 'light', control: 44, spaceValues: sp.values || [0, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128] };
  }
  function getDS() { return Object.assign(defaults(), store.get('ds', {})); }
  function tokens(ds) {
    const P = UI.palette.buildPalette(ds.brand, ds.harmony);
    const R = UI.palette.roles(P, ds.theme);
    const type = {}; [-2, -1, 0, 1, 2, 3, 4, 5].forEach((s) => (type[s] = round(ds.base * Math.pow(ds.ratio, s), 2)));
    const u = ds.unit * ds.density;
    const space = [1, 2, 3, 4, 6, 8, 12].map((k) => Math.max(2, Math.round((u * k) / 2) * 2));
    return { P, R, type, space, u };
  }
  function tokensCSS(ds) {
    const t = tokens(ds), L = UI.palette.roles(t.P, 'light'), D = UI.palette.roles(t.P, 'dark');
    const roleVars = (o) => Object.entries(o).map(([k, c]) => `    --color-${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}: ${c};`).join('\n');
    return `/* ${ds.name} — design tokens (generated in UI Lab) */\n:root {\n  /* Typography */\n  --font-heading: ${ds.head};\n  --font-body: ${ds.body};\n${Object.entries(t.type).sort((a, b) => a[0] - b[0]).map(([s, px]) => `  --step-${s < 0 ? 'n' + -s : s}: ${round(px / 16, 4)}rem; /* ${px}px */`).join('\n')}\n\n  /* Space — ${ds.unit}px base × ${ds.density} */\n${t.space.map((v, i) => `  --space-${i + 1}: ${v / 16}rem; /* ${v}px */`).join('\n')}\n\n  /* Shape */\n  --radius: ${ds.radius}px;\n  --border-width: ${ds.border}px;\n  --control-height: ${ds.control}px;\n\n  /* Colour — light */\n${roleVars(L).replace(/^ {2}/gm, '')}\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n${roleVars(D)}\n  }\n}\n`;
  }
  function tokensJSON(ds) {
    const t = tokens(ds), L = UI.palette.roles(t.P, 'light');
    const j = { $description: `${ds.name} — generated in UI Lab`, color: {}, font: { heading: { $type: 'fontFamily', $value: ds.head }, body: { $type: 'fontFamily', $value: ds.body } }, size: {}, space: {}, radius: { $type: 'dimension', $value: ds.radius + 'px' } };
    Object.entries(L).forEach(([k, v]) => (j.color[k] = { $type: 'color', $value: v }));
    Object.entries(t.type).forEach(([k, v]) => (j.size['step' + k] = { $type: 'dimension', $value: v + 'px' }));
    t.space.forEach((v, i) => (j.space[i + 1] = { $type: 'dimension', $value: v + 'px' }));
    return JSON.stringify(j, null, 2);
  }
  UI.ds = { getDS, tokens, tokensCSS, tokensJSON, defaults };

  css(`
  /* Style guide document */
  .sg { background: var(--surface); border: 1px solid var(--rule-strong); }
  .sg-head { padding: var(--s-6); border-bottom: 1px solid var(--rule); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: var(--s-4); }
  .sg-head input { font-family: var(--f-display); font-size: var(--t-3xl); border: 0; border-bottom: 1px dashed var(--rule); background: transparent; color: var(--ink); width: min(100%, 18ch); padding: 0; }
  .sg-sec { padding: var(--s-6); border-bottom: 1px solid var(--rule); display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: var(--s-5); }
  .sg-sec > h3 { font-size: var(--t-xs); text-transform: uppercase; letter-spacing: .14em; color: var(--ink-3); }
  .sg-sec > h3 small { display: block; text-transform: none; letter-spacing: 0; font-size: var(--t-xs); margin-top: 6px; font-weight: 400; }
  @media (max-width: 800px) { .sg-sec { grid-template-columns: minmax(0, 1fr); padding: var(--s-4); } .sg-head { padding: var(--s-4); } }
  .sg-pairs { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 8px; margin-top: 12px; }
  .sg-pair { padding: 12px; font-size: 13px; border: 1px solid var(--rule); }
  .sg-pair b { display: block; font-size: 15px; }
  .sg-type-row { display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 12px; align-items: baseline; padding: 6px 0; border-bottom: 1px solid var(--rule); }
  .sg-type-row span { font: 11px var(--f-mono); color: var(--ink-3); }
  .sg-type-row p { margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.15; color: var(--ink); }
  .sg-comp { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; padding: 20px; background: #fff; border: 1px solid var(--rule); color-scheme: light; }
  .sg-principles textarea { width: 100%; font: inherit; border: 1px solid var(--rule); background: var(--paper); padding: 8px 10px; min-height: 64px; color: var(--ink); }
  .sg-principles label { font-weight: 600; font-size: var(--t-sm); display: block; margin: 12px 0 4px; }
  .sg-status { display: flex; gap: 8px; flex-wrap: wrap; }

  /* Design system playground app preview */
  .dsp { --ds-u: 8px; font-family: var(--ds-body); font-size: var(--ds-s0); line-height: 1.5; background: var(--ds-bg); color: var(--ds-text); border: 1px solid var(--rule); overflow: hidden; }
  .dsp * { box-sizing: border-box; }
  .dsp h1, .dsp h2, .dsp h3 { font-family: var(--ds-head); margin: 0; line-height: 1.15; font-weight: 650; }
  .dsp-nav { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--ds-u) * 3); padding: calc(var(--ds-u) * 1.5) calc(var(--ds-u) * 3); background: var(--ds-surface); border-bottom: var(--ds-bw) solid var(--ds-border); }
  .dsp-nav b { font-family: var(--ds-head); font-size: var(--ds-s2); margin-right: auto; }
  .dsp-nav a { color: var(--ds-muted); text-decoration: none; font-size: var(--ds-sn1); } .dsp-nav a.on { color: var(--ds-text); font-weight: 700; }
  .dsp-main { padding: calc(var(--ds-u) * 4) calc(var(--ds-u) * 3); display: grid; gap: calc(var(--ds-u) * 3); }
  .dsp-title h1 { font-size: var(--ds-s4); } .dsp-title p { margin: calc(var(--ds-u)) 0 0; color: var(--ds-muted); max-width: 60ch; }
  .dsp-bar { display: flex; flex-wrap: wrap; gap: calc(var(--ds-u) * 1.5); align-items: flex-end; }
  .dsp-fld { display: flex; flex-direction: column; gap: calc(var(--ds-u) * .5); flex: 1 1 180px; }
  .dsp-fld label { font-size: var(--ds-sn1); font-weight: 600; }
  .dsp-in { height: var(--ds-h); border: max(1px, var(--ds-bw)) solid var(--ds-line); border-radius: var(--ds-r); background: var(--ds-surface); color: var(--ds-text); padding: 0 calc(var(--ds-u) * 1.5); font: inherit; width: 100%; }
  .dsp-btn { height: var(--ds-h); padding: 0 calc(var(--ds-u) * 2.5); border-radius: var(--ds-r); border: var(--ds-bw) solid var(--ds-primary); background: var(--ds-primary); color: var(--ds-on-primary); font: 600 var(--ds-s0) var(--ds-body); cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
  .dsp-btn.sec { background: transparent; color: var(--ds-link); border-color: var(--ds-primary); }
  .dsp-btn:focus-visible, .dsp-in:focus-visible { outline: 3px solid var(--ds-accent); outline-offset: 2px; }
  .dsp-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: calc(var(--ds-u) * 2); }
  .dsp-card { background: var(--ds-surface); border: var(--ds-bw) solid var(--ds-border); border-radius: calc(var(--ds-r) * 1.5); overflow: hidden; box-shadow: var(--ds-shadow); }
  .dsp-card .im { aspect-ratio: 16/9; background: linear-gradient(135deg, var(--ds-p100), var(--ds-a100)); }
  .dsp-card .bd { padding: calc(var(--ds-u) * 2); display: grid; gap: calc(var(--ds-u)); }
  .dsp-card h3 { font-size: var(--ds-s2); } .dsp-card p { margin: 0; color: var(--ds-muted); font-size: var(--ds-sn1); }
  .dsp-tag { justify-self: start; font-size: var(--ds-sn2); font-weight: 700; padding: 2px calc(var(--ds-u)); border-radius: 99px; background: var(--ds-tag-bg); color: var(--ds-tag); }
  .dsp-alert { padding: calc(var(--ds-u) * 1.5) calc(var(--ds-u) * 2); border-radius: var(--ds-r); border-left: 4px solid var(--ds-success); background: var(--ds-success-bg); color: var(--ds-success); display: flex; gap: 8px; align-items: center; font-size: var(--ds-sn1); }
  .dsp-alert svg { width: 18px; height: 18px; }
  .dsp-split { display: grid; grid-template-columns: 3fr 2fr; gap: calc(var(--ds-u) * 3); }
  @media (max-width: 760px) { .dsp-split { grid-template-columns: 1fr; } }
  .dsp-tbl { width: 100%; border-collapse: collapse; font-size: var(--ds-sn1); background: var(--ds-surface); border: var(--ds-bw) solid var(--ds-border); border-radius: var(--ds-r); }
  .dsp-tbl th, .dsp-tbl td { padding: calc(var(--ds-u)) calc(var(--ds-u) * 1.5); text-align: left; border-bottom: 1px solid var(--ds-border); }
  .dsp-tbl th { color: var(--ds-muted); font-size: var(--ds-sn2); text-transform: uppercase; letter-spacing: .06em; }
  .dsp-panel { background: var(--ds-surface); border: var(--ds-bw) solid var(--ds-border); border-radius: calc(var(--ds-r) * 1.5); padding: calc(var(--ds-u) * 2.5); display: grid; gap: calc(var(--ds-u) * 2); box-shadow: var(--ds-shadow); }
  .dsp-panel h2 { font-size: var(--ds-s2); }
  .dsp a.lnk { color: var(--ds-link); }
  .ds-health { display: flex; flex-direction: column; gap: 6px; font-size: 12px; }
  .ds-health div { display: flex; justify-content: space-between; gap: 8px; align-items: center; }

  /* Fix the interface */
  .fx-wrap { position: relative; }
  .fx-ui { background: #fff; color: #1c1c22; font-family: Arial, Helvetica, sans-serif; border: 1px solid #ddd8cc; }
  .fx-ui * { box-sizing: border-box; }
  .fx-ui .r { position: relative; }
  .fx-hd { display: flex; justify-content: space-between; align-items: center; padding: 10px 18px; border-bottom: 1px solid #eee; }
  .fx-hd b { font-size: 18px; } .fx-hd nav { display: flex; gap: 18px; font-size: 14px; }
  .fx-hero { padding: 16px 18px 6px 25px; }
  .fx-hero .meta { color: #b9b6af; font-size: 13px; margin: 0; }
  .fx-hero h4 { font-size: 26px; margin: 2px 0 8px; font-weight: 400; }
  .fx-desc { padding: 0 18px; }
  .fx-desc p { margin: 0 0 6px; font-size: 13px; line-height: 1.25; }
  .fx-desc .b1 { font-size: 15px; font-weight: 700; } .fx-desc .b2 { font-size: 12px; font-style: italic; font-weight: 300; } .fx-desc .b3 { font-size: 17px; font-weight: 600; color: #444; }
  .fx-cards { display: flex; gap: 7px; padding: 12px 18px 12px 11px; }
  .fx-card { flex: 1; border: 1px solid #ddd; padding: 6px 13px 17px; }
  .fx-card:nth-child(2) { padding: 15px 5px 6px; } .fx-card:nth-child(3) { margin-top: 9px; }
  .fx-card b { display: block; font-size: 14px; } .fx-card span { font-size: 12px; color: #555; }
  .fx-status { display: flex; gap: 6px; align-items: center; font-size: 13px; padding: 4px 18px; }
  .fx-status i { width: 10px; height: 10px; border-radius: 50%; background: #e23a2e; display: inline-block; }
  .fx-status .lbl-fix { display: none; }
  .fx-actions { display: flex; gap: 10px; align-items: center; padding: 12px 18px; flex-wrap: wrap; }
  .fx-actions .p1 { background: #ff5a1f; color: #fff; padding: 12px 22px; font-weight: 700; border-radius: 4px; border: 0; font-size: 15px; font-family: inherit; }
  .fx-actions .p2 { background: #1a73e8; color: #fff; padding: 12px 22px; font-weight: 700; border-radius: 4px; border: 0; font-size: 15px; font-family: inherit; }
  .fx-actions .heart { width: 16px; height: 16px; border: 0; background: none; padding: 0; color: #888; display: inline-flex; }
  .fx-actions .heart svg { width: 16px; height: 16px; }
  .fx-news { padding: 12px 18px 18px; border-top: 1px solid #eee; display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .fx-news input { height: 32px; border: 1px solid #e2e2e2; padding: 0 8px; font: inherit; flex: 1 1 160px; }
  .fx-news .go { background: #ddd; border: 0; padding: 8px 12px; font: inherit; color: #333; }
  .fx-news .lbl { display: none; font-size: 14px; font-weight: 600; width: 100%; }
  /* Fixes */
  .fx-ui.f-contrast .fx-hero .meta { color: #5b5a63; }
  .fx-ui.f-hier .fx-actions .p2 { background: #fff; color: #1f2a8a; border: 1.5px solid #1f2a8a; }
  .fx-ui.f-hier .fx-actions .p1 { background: #1f2a8a; }
  .fx-ui.f-space .fx-cards { gap: 16px; padding: 16px 24px; } .fx-ui.f-space .fx-card, .fx-ui.f-space .fx-card:nth-child(2) { padding: 16px; margin-top: 0; } .fx-ui.f-space .fx-card:nth-child(3) { margin-top: 0; }
  .fx-ui.f-align .fx-hero { padding-left: 24px; padding-right: 24px; } .fx-ui.f-align .fx-hd, .fx-ui.f-align .fx-desc, .fx-ui.f-align .fx-status, .fx-ui.f-align .fx-actions, .fx-ui.f-align .fx-news { padding-left: 24px; padding-right: 24px; } .fx-ui.f-align .fx-cards { padding-left: 24px; }
  .fx-ui.f-type .fx-desc p, .fx-ui.f-type .fx-desc .b1, .fx-ui.f-type .fx-desc .b2, .fx-ui.f-type .fx-desc .b3 { font-size: 15px; font-weight: 400; font-style: normal; color: #2b2a30; line-height: 1.6; }
  .fx-ui.f-type .fx-hero h4 { font-weight: 700; }
  .fx-ui.f-measure .fx-desc { max-width: 64ch; }
  .fx-ui.f-label .fx-news .lbl { display: block; } .fx-ui.f-label .fx-news input { border: 1.5px solid #8b8a93; height: 44px; }
  .fx-ui.f-icon .fx-actions .heart { width: auto; height: 44px; padding: 0 12px; border: 1.5px solid #1f2a8a; border-radius: 4px; color: #1f2a8a; gap: 6px; align-items: center; font-weight: 700; font-size: 14px; }
  .fx-ui.f-icon .fx-actions .heart .hl { display: inline; }
  .fx-actions .heart .hl { display: none; }
  .fx-ui.f-colour .fx-status .lbl-fix { display: inline-flex; gap: 4px; align-items: center; font-weight: 700; color: #a3241b; }
  .fx-ui.f-colour .fx-status .lbl-fix svg { width: 16px; height: 16px; }
  .fx-ui.f-colour .fx-status i { display: none; }
  .fx-news .go .t-fix, .fx-ui.f-cta .fx-news .go .t-bad { display: none; } .fx-ui.f-cta .fx-news .go .t-fix { display: inline; }
  .fx-ui.f-cta .fx-news .go { background: #1f2a8a; color: #fff; height: 44px; padding: 0 16px; font-weight: 700; }
  .fx-hot { position: absolute; background: transparent; border: 2px dashed transparent; cursor: crosshair; padding: 0; z-index: 4; }
  .fx-hot:hover, .fx-hot:focus-visible { border-color: #2a39c9; background: rgb(42 57 201 / .06); outline: none; }
  .fx-hot.found { border: 2px solid #1d6b3f; background: rgb(29 107 63 / .08); }
  .fx-hot.miss { border-color: #8b8a93; }
  .fx-score { font-family: var(--f-display); font-size: var(--t-3xl); line-height: 1; }
  .fx-list li .tg { margin-top: 6px; }

  /* Health check — one area at a time; title, statements and answers share one 20px inset */
  .hc-top { display: flex; flex-wrap: wrap; gap: 16px 32px; align-items: flex-end; margin-bottom: 20px; }
  .hc-name { flex: 1 1 260px; max-width: 420px; margin: 0; }
  .hc-prog { flex: 1 1 220px; display: grid; gap: 8px; padding-bottom: 6px; }
  .hc-prog .stage-label { margin: 0; }
  .hc-prog-tr { height: 6px; background: var(--paper-3); position: relative; }
  .hc-prog-tr i { position: absolute; inset: 0 auto 0 0; width: 0; background: var(--accent-fill); transition: width 300ms var(--ease-out); }
  .hc-steps { list-style: none; margin: 0 0 12px; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
  .hc-step { width: 100%; min-height: 40px; display: flex; align-items: center; gap: 8px; padding: 0 12px; border: 1px solid var(--rule); background: var(--surface); color: var(--ink-2); font: 500 var(--t-xs)/1.2 var(--f-sans); text-align: left; cursor: pointer; }
  .hc-step b { font-family: var(--f-mono); font-weight: 500; color: var(--ink-3); }
  .hc-step:hover { border-color: var(--ink-3); color: var(--ink); }
  .hc-step[aria-current="step"] { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); color: var(--ink); font-weight: 700; }
  .hc-tick { margin-left: auto; width: 10px; height: 10px; flex: none; border: 1.5px solid var(--ink-3); border-radius: 50%; }
  .hc-step.is-part .hc-tick { background: linear-gradient(90deg, var(--accent-fill) 50%, transparent 50%); border-color: var(--accent-fill); }
  .hc-step.is-done .hc-tick { background: var(--accent-fill); border-color: var(--accent-fill); }
  .hc-area { display: none; border: 1px solid var(--rule); background: var(--surface); }
  .hc-area.is-on { display: block; }
  .hc-area > header { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; padding: 18px 20px 14px; border-bottom: 1px solid var(--rule); }
  .hc-area h3 { margin: 0; font: 800 var(--t-xl)/1.1 var(--f-display); letter-spacing: -.01em; outline: none; }
  .hc-area h3 span { display: block; margin-bottom: 4px; font: 500 var(--t-xs)/1.2 var(--f-mono); letter-spacing: .04em; text-transform: uppercase; color: var(--ink-3); }
  .hc-area > header a { display: inline-block; padding: 4px 0; font-size: var(--t-xs); font-weight: 500; white-space: nowrap; }
  fieldset.hc-q { display: grid; grid-template-columns: minmax(0, 1fr) 270px; gap: 8px 24px; align-items: center; margin: 0; padding: 14px 20px; border: 0; border-bottom: 1px solid var(--rule); min-width: 0; }
  fieldset.hc-q:last-child { border-bottom: 0; }
  .hc-qt { font-size: var(--t-base); font-weight: 500; line-height: 1.35; }
  .hc-qt small { display: block; margin-top: 2px; font-size: var(--t-xs); font-weight: 400; color: var(--ink-3); }
  .hc-q .seg-opts label { flex: 1 1 0; }
  .hc-q .seg-opts span { min-height: 44px; font-size: var(--t-sm); }
  .hc-nav { display: flex; justify-content: space-between; gap: 12px; margin-top: 12px; }
  .hc-nav .btn[disabled] { visibility: hidden; }
  .hc-report { margin-top: 32px; padding: 24px; border: 1px solid var(--rule-strong); background: var(--surface); scroll-margin-top: 80px; }
  .hc-report-head { display: flex; gap: 24px; flex-wrap: wrap; align-items: flex-end; margin-bottom: 20px; }
  .hc-report-head p { flex: 1; min-width: 220px; margin: 0; color: var(--ink-2); }
  .hc-overall:focus { outline: none; }
  .hc-overall.is-empty { color: var(--paper-3); }
  .hc-steps { scroll-margin-top: 80px; }
  @media (max-width: 640px) {
    fieldset.hc-q { grid-template-columns: 1fr; padding: 14px 16px; }
    .hc-area > header { padding: 16px 16px 12px; }
    .hc-steps { grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 4px; }
    .hc-step { position: relative; justify-content: center; padding: 0; min-height: 44px; }
    .hc-step b { color: inherit; }
    .hc-sn { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    .hc-tick { position: absolute; top: 4px; right: 4px; width: 7px; height: 7px; border-width: 1px; margin: 0; }
  }
  @media print { .hc-area { display: block; break-inside: avoid; margin-bottom: 12px; } .hc-steps, .hc-nav, .hc-top .hc-prog { display: none; } }
  .hc-bars { display: grid; gap: 8px; }
  .hc-bar { display: grid; grid-template-columns: 150px minmax(0, 1fr) 48px; gap: 12px; align-items: center; font-size: var(--t-sm); }
  .hc-bar .tr { height: 10px; background: var(--paper-3); position: relative; }
  .hc-bar .tr i { position: absolute; inset: 0 auto 0 0; background: var(--ink); transition: width 300ms var(--ease-out); }
  .hc-bar.low .tr i { background: var(--bad); } .hc-bar.mid .tr i { background: var(--warn); } .hc-bar.high .tr i { background: var(--ok); }
  .hc-bar .v { font-family: var(--f-mono); font-size: var(--t-xs); text-align: right; }
  @media (max-width: 560px) { .hc-bar { grid-template-columns: 100px minmax(0,1fr) 40px; } }
  .hc-overall { font-family: var(--f-display); font-size: clamp(4rem, 10vw, 7rem); line-height: .9; }
  `);

  /* ===================================================================== 13 */
  chapter({
    n: '13', title: 'Interactive Style Guide', short: 'Style guide', minutes: 30, labs: 1,
    summary: 'Your type scale, spacing scale and palette from earlier labs, assembled into a living style guide.',
    intro: 'A style guide is where scattered decisions become a shared language. This one is assembled from the choices you made in Chapters 02, 03 and 06 — change them there, and this page changes too.',
    objectives: ['Explain the purpose and audience of a style guide', 'Document colour, type and spacing tokens with usage guidance', 'Write design principles that guide decisions', 'Export tokens as CSS and JSON for developers'],
    sections: [
      { title: 'What a style guide is for', html: () => prose(`<p>A style guide records <strong>decisions</strong> and the <strong>reasons</strong> for them, so that a team (or you, six months later) can make consistent choices without re-arguing them. A good guide shows tokens (the values), usage (when to use which), and principles (how to decide when the guide does not cover a case). It is documentation for people <em>and</em> data for code.</p>`) +
          callout('note', 'Built from your work', `<p>The guide below reads the type scale you saved in <a href="#/02">Chapter 02</a>, the spacing scale from <a href="#/03">Chapter 03</a> and the palette from <a href="#/06">Chapter 06</a>. Anything you have not customised uses this lab’s defaults. Your choices are stored only in this browser.</p>`) },
      { title: 'Your living style guide', html: () => `<div id="sg-root"></div>`,
        init(root) {
          const render = () => {
            const ty = store.get('type', null), sp = store.get('space', null), pa = store.get('palette', null);
            const ds = Object.assign(UI.ds.defaults(), { name: store.get('sg-name', 'My design system') });
            const t = tokens(ds), L = UI.palette.roles(t.P, 'light'), D = UI.palette.roles(t.P, 'dark');
            const spaceVals = sp ? sp.values : ds.spaceValues;
            const pr = store.get('sg-principles', ['Clarity over cleverness — every element must earn its place.', 'Consistent by default — use the tokens; justify every exception.', 'Accessible from the start — AA contrast, 44px targets, visible focus.']);
            const status = (v, ch, l) => v ? badge('pass', `${l} customised`) : `<a class="badge info" href="#/${ch}">${icon('arrow-right')} ${l}: using defaults</a>`;
            const pairs = [['Text on surface', L.text, L.surface], ['Muted on surface', L.muted, L.surface], ['Label on primary', L.onPrimary, L.primary], ['Link on surface', L.link, L.surface], ['Text on surface (dark)', D.text, D.surface], ['Label on primary (dark)', D.onPrimary, D.primary]];
            $('#sg-root', root).innerHTML = `<div class="sg">
              <div class="sg-head"><div><p class="eyebrow">Style guide · v1.0</p><label for="sg-name" class="sr">Design system name</label><input id="sg-name" value="${esc(ds.name)}"></div><div class="sg-status">${status(ty, '02', 'Type')}${status(sp, '03', 'Spacing')}${status(pa, '06', 'Colour')}</div></div>
              <section class="sg-sec sg-principles"><h3>Principles<small>Editable — how should people decide?</small></h3><div>${pr.map((p, i) => `<label for="sg-p${i}">Principle ${i + 1}</label><textarea id="sg-p${i}" data-p="${i}">${esc(p)}</textarea>`).join('')}</div></section>
              <section class="sg-sec"><h3>Colour<small>Base ${pa ? pa.base : ds.brand} · ${ds.harmony}</small></h3><div><div id="sg-ramps">${Object.entries(t.P).map(([k, r]) => `<div class="ramp"><span>${k}</span>${r.map((c, i) => `<span class="sw" style="background:${c};color:${col.onColor(c)}" title="${k}-${UI.palette.STEPS[i]} ${c}">${UI.palette.STEPS[i]}</span>`).join('')}</div>`).join('')}</div><div class="sg-pairs">${pairs.map(([n, f, b]) => { const r = col.contrast(f, b); return `<div class="sg-pair" style="background:${b};color:${f}"><b>${n}</b>${round(r, 2)}:1 · ${r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large only' : 'Fails'}</div>`; }).join('')}</div><p class="ctl-hint" style="margin-top:8px">Usage: neutrals for text and surfaces; primary only for interactive elements; semantic colours only for status — always with an icon or text.</p></div></section>
              <section class="sg-sec"><h3>Typography<small>${ds.base}px base · ratio ${ds.ratio}${ty && ty.name ? ' · ' + ty.name.split(' — ')[0] : ''}</small></h3><div>${[[5, 'Heading 1'], [4, 'Heading 2'], [3, 'Heading 3'], [2, 'Heading 4'], [1, 'Lead'], [0, 'Body'], [-1, 'Small']].map(([s, n]) => `<div class="sg-type-row"><span>${n}<br>${t.type[s]}px · ${round(t.type[s] / 16, 3)}rem</span><p style="font-family:${ds.body.replace(/"/g, "'")};font-size:${t.type[s]}px;font-weight:${s >= 2 ? 650 : 400}">The quick brown fox jumps over</p></div>`).join('')}<p class="ctl-hint" style="margin-top:8px">Usage: one H1 per page; never skip heading levels; body text never below the Body step on mobile.</p></div></section>
              <section class="sg-sec"><h3>Spacing<small>${sp ? sp.base : ds.unit}px base</small></h3><div class="scale-bars">${spaceVals.map((v, i) => `<div class="scale-bar"><span>--space-${i}</span><span>${v}px</span><i style="width:min(${v * 2.2}px, 100%)"></i><span></span></div>`).join('')}<p class="ctl-hint" style="margin-top:8px">Usage: internal spacing smaller than external; 16px minimum screen-edge padding on mobile.</p></div></section>
              <section class="sg-sec"><h3>Components<small>Built only from the tokens above</small></h3><div class="sg-comp" style="font-family:${ds.body.replace(/"/g, "'")};font-size:${t.type[0]}px;color:${L.text}"><button type="button" style="height:44px;padding:0 ${spaceVals[5] || 24}px;border-radius:6px;border:0;background:${L.primary};color:${L.onPrimary};font:600 ${t.type[0]}px ${ds.body.replace(/"/g, "'")}">Primary action</button><button type="button" style="height:44px;padding:0 ${spaceVals[5] || 24}px;border-radius:6px;border:1.5px solid ${L.primary};background:#fff;color:${L.primary};font:600 ${t.type[0]}px ${ds.body.replace(/"/g, "'")}">Secondary</button><div style="display:flex;flex-direction:column;gap:${spaceVals[1] || 4}px;min-width:220px"><label style="font-weight:600;font-size:${t.type[-1]}px" for="sg-in">Email address</label><input id="sg-in" style="height:44px;border:1.5px solid ${L.muted};border-radius:6px;padding:0 12px;font:inherit"></div><div style="padding:${spaceVals[4] || 16}px;border-left:4px solid ${L.success};background:${L.successBg};color:${L.success};border-radius:6px;font-size:${t.type[-1]}px">Saved successfully</div></div></div></section>
              <section class="sg-sec"><h3>Export<small>Hand-off for developers</small></h3><div><div class="btn-row"><button class="btn small" id="sg-css-dl">${icon('download')} tokens.css</button><button class="btn small ghost" id="sg-json-dl">${icon('download')} tokens.json</button><button class="btn small ghost" onclick="window.print()">${icon('printer')} Print / save as PDF</button></div>${codeOut('sg-css')}</div></section>
            </div>`;
            $('#sg-css', root).textContent = UI.ds.tokensCSS(ds);
            $('#sg-name', root).addEventListener('change', (e) => { store.set('sg-name', e.target.value); });
            $$('[data-p]', root).forEach((ta) => ta.addEventListener('input', () => { const arr = $$('[data-p]', root).map((x) => x.value); store.set('sg-principles', arr); }));
            $('#sg-css-dl', root).onclick = () => UI.download('tokens.css', UI.ds.tokensCSS(Object.assign(ds, { name: $('#sg-name', root).value })));
            $('#sg-json-dl', root).onclick = () => UI.download('tokens.json', UI.ds.tokensJSON(Object.assign(ds, { name: $('#sg-name', root).value })), 'application/json');
            icons();
          };
          render();
        } },
      { title: 'Writing usage guidance', html: () => prose(`<p>Values without guidance get misused. For every token or component, document: <strong>what it is for</strong>, <strong>when not to use it</strong>, and <strong>an example</strong>. Good guidance is short, specific and testable — “Use Heading 2 for page sections; never for card titles” beats “Use headings appropriately”.</p>`) +
          callout('rule', 'Design tokens', `<p>Tokens are named design decisions stored as data (<code>--space-4: 1rem</code>, <code>color.primary.600</code>). Naming by <em>role</em> (<code>--color-text-muted</code>) rather than <em>value</em> (<code>--grey-500</code>) lets you change the value — for dark mode, a rebrand — without hunting through every file. The W3C Design Tokens Community Group format (the JSON export above follows its shape) lets tools like Figma and code share the same source.</p>`) },
    ],
    challenge: { title: 'Publish a one-page style guide for a group project', brief: `<p>Use your exported tokens to create a one-page style guide for a group project. Include three design principles, colour with contrast pairs, a type scale with usage rules, the spacing scale, and three components in all their states. Share it with your group and ask each person to build one screen <em>only</em> from the guide.</p>`,
      solution: `<p>The test of a style guide is whether two people produce consistent work from it independently. Gaps appear quickly: “What spacing between a heading and a card?” “Which button for cancel?” Each gap becomes a new rule or principle. Version the guide (v1.1, v1.2) and record why each change was made.</p>` },
    reflect: ['What decisions do you remake on every project that a style guide could settle?', 'Who is the audience for your style guide — designers, developers, or both?', 'Which of your principles would actually change a decision?'],
    takeaways: ['A style guide records decisions and their reasons.', 'Name tokens by role, not value.', 'Principles help where rules run out.', 'Hand off tokens as data, not screenshots.'],
    reading: [{ t: 'Design Tokens Community Group', a: 'W3C — the token format specification', url: 'https://www.designtokens.org/' }, { t: 'Style Guide Guide', a: 'Brad Frost', url: 'https://bradfrost.github.io/style-guide-guide/' }, { t: 'Design Systems', a: 'Alla Kholmatova', url: 'https://www.smashingmagazine.com/design-systems-book/' }, { t: 'Design principles collection', a: 'Principles.design', url: 'https://principles.design/' }],
  });

  /* ===================================================================== 14 */
  const PRESETS = {
    editorial: { brand: '#9b2c1f', harmony: 'analogous', base: 18, ratio: 1.333, head: '"Instrument Serif", serif', body: '"Source Serif 4", serif', unit: 8, density: 1.5, radius: 0, border: 1, shadow: 0, control: 48 },
    product: { brand: '#2a49c9', harmony: 'complementary', base: 16, ratio: 1.25, head: '"Instrument Sans", sans-serif', body: '"Instrument Sans", sans-serif', unit: 8, density: 1, radius: 8, border: 1, shadow: 1, control: 44 },
    enterprise: { brand: '#0f6e63', harmony: 'mono', base: 14, ratio: 1.125, head: 'system-ui, sans-serif', body: 'system-ui, sans-serif', unit: 4, density: 1, radius: 4, border: 1, shadow: 0, control: 32 },
    playful: { brand: '#7a2fd0', harmony: 'triadic', base: 17, ratio: 1.414, head: '"Archivo", sans-serif', body: '"Instrument Sans", sans-serif', unit: 8, density: 1.5, radius: 18, border: 2, shadow: 2, control: 52 },
    brutalist: { brand: '#111111', harmony: 'complementary', base: 16, ratio: 1.5, head: '"JetBrains Mono", monospace', body: '"Archivo", sans-serif', unit: 8, density: 1, radius: 0, border: 3, shadow: 0, control: 48 },
  };
  chapter({
    n: '14', title: 'Design System Playground', short: 'DS playground', minutes: 40, labs: 1,
    summary: 'Tune every token of a design system and watch a complete interface respond.',
    intro: 'A design system is a set of connected decisions. Change one token and a whole product changes. In this playground every control is a token — explore how far a single system can stretch, and where it breaks.',
    objectives: ['Understand how tokens propagate through components and layouts', 'Compare system-level presets and the trade-offs behind them', 'Keep a design system accessible while expressing a brand', 'Export a complete token set'],
    sections: [
      { title: 'One system, many expressions', html: () => prose(`<p>Try the presets first: the same screen expressed as an editorial publication, a SaaS product, an enterprise tool, a playful consumer app and a brutalist portfolio. Then tune individual tokens. Watch the <strong>system health</strong> panel — expressiveness is easy; expressiveness that stays usable and accessible is the skill.</p>`) +
          lab({ id: 'lab-dsp', num: '14.1', title: 'Design system playground', lead: 'Every control below is a design token.',
            controls: `<div class="ctl"><span class="lbl">Presets</span><div class="chips">${Object.keys(PRESETS).map((k) => `<button type="button" class="chip" data-preset="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div></div>` +
              UI.color({ id: 'ds-brand', label: 'Brand colour', value: getDS().brand }) + UI.select({ id: 'ds-harm', label: 'Accent harmony', options: [['complementary', 'Complementary'], ['analogous', 'Analogous'], ['triadic', 'Triadic'], ['split', 'Split-complementary'], ['mono', 'Monochromatic']], value: getDS().harmony }) +
              UI.select({ id: 'ds-head', label: 'Heading typeface', options: FONT_OPTS, value: getDS().head }) + UI.select({ id: 'ds-body', label: 'Body typeface', options: FONT_OPTS, value: getDS().body }) +
              range({ id: 'ds-base', label: 'Base font size', min: 12, max: 22, value: getDS().base, unit: 'px' }) + UI.select({ id: 'ds-ratio', label: 'Type ratio', options: [[1.125, '1.125 Major Second'], [1.2, '1.2 Minor Third'], [1.25, '1.25 Major Third'], [1.333, '1.333 Perfect Fourth'], [1.414, '1.414 Augmented Fourth'], [1.5, '1.5 Perfect Fifth'], [1.618, '1.618 Golden']], value: getDS().ratio }) +
              seg({ name: 'ds-unit', label: 'Space unit', value: getDS().unit, options: [[4, '4px'], [8, '8px']] }) + seg({ name: 'ds-dens', label: 'Density', value: getDS().density, options: [[0.75, 'Compact'], [1, 'Default'], [1.5, 'Airy']] }) +
              range({ id: 'ds-rad', label: 'Corner radius', min: 0, max: 24, value: getDS().radius, unit: 'px' }) + range({ id: 'ds-bw', label: 'Border weight', min: 1, max: 4, value: getDS().border, unit: 'px' }) + seg({ name: 'ds-sh', label: 'Elevation', value: getDS().shadow, options: [[0, 'Flat'], [1, 'Subtle'], [2, 'Raised']] }) + range({ id: 'ds-ctl', label: 'Control height', min: 28, max: 56, step: 2, value: getDS().control, unit: 'px' }) + seg({ name: 'ds-theme', label: 'Theme', value: 'light', options: [['light', 'Light'], ['dark', 'Dark']] }) +
              `<div class="ds-health" id="ds-health"></div>`,
            stage: `<div class="dsp" id="dsp"><div class="dsp-nav"><b>Studio Spaces</b><a href="#" onclick="return false" class="on">Book</a><a href="#" onclick="return false">My bookings</a><a href="#" onclick="return false">Help</a></div>
              <div class="dsp-main"><div class="dsp-title"><h1>Book a studio space</h1><p>Reserve project rooms, workshops and crit spaces across the Belfast campus. Bookings open two weeks ahead.</p></div>
              <form class="dsp-bar" onsubmit="return false" aria-label="Filter spaces (preview)"><div class="dsp-fld"><label for="dsp-q">Search spaces</label><input id="dsp-q" class="dsp-in" placeholder="e.g. print room"></div><div class="dsp-fld" style="flex:0 1 160px"><label for="dsp-d">Date</label><select id="dsp-d" class="dsp-in"><option>Mon 9 Dec</option><option>Tue 10 Dec</option></select></div><button type="button" class="dsp-btn">${icon('search')} Find spaces</button></form>
              <div class="dsp-alert" role="status">${icon('circle-check')} Your booking for Crit Room 2 is confirmed.</div>
              <div class="dsp-split"><div class="dsp-cards">${[['Print studio', 'Risograph and screen printing · 8 people'], ['Crit room 2', 'Pin-up walls, projector · 20 people'], ['Making lab', 'Laser cutter, 3D printers · 6 people']].map(([t, d], i) => `<article class="dsp-card"><div class="im"></div><div class="bd"><span class="dsp-tag">${['Popular', 'Available', 'Induction needed'][i]}</span><h3>${t}</h3><p>${d}</p><button type="button" class="dsp-btn sec" style="justify-self:start">View times</button></div></article>`).join('')}</div>
              <aside class="dsp-panel"><h2>Upcoming</h2><table class="dsp-tbl"><thead><tr><th>Space</th><th>When</th></tr></thead><tbody><tr><td>Crit room 2</td><td>Mon 10:00</td></tr><tr><td>Print studio</td><td>Wed 14:00</td></tr></tbody></table><p style="margin:0;font-size:var(--ds-sn1);color:var(--ds-muted)">Need help? <a href="#" onclick="return false" class="lnk">Contact the technicians</a>.</p></aside></div></div></div>
              <div class="btn-row" style="margin-top:12px"><button class="btn small" id="ds-css-dl">${icon('download')} tokens.css</button><button class="btn small ghost" id="ds-json-dl">${icon('download')} tokens.json</button>${UI.chapters.some((c) => c.n === '16') ? `<a class="btn small ghost" href="#/16">${icon('stethoscope')} Run a health check</a>` : ''}</div>`, why: '' }),
        init(root) {
          const read = () => ({ name: store.get('sg-name', 'My design system'), brand: $('#ds-brand', root).value, harmony: $('#ds-harm', root).value, head: $('#ds-head', root).value, body: $('#ds-body', root).value, base: num('ds-base'), ratio: parseFloat($('#ds-ratio', root).value), unit: +radio(root, 'ds-unit'), density: +radio(root, 'ds-dens'), radius: num('ds-rad'), border: num('ds-bw'), shadow: +radio(root, 'ds-sh'), control: num('ds-ctl'), theme: radio(root, 'ds-theme') });
          const apply = () => {
            const ds = read(); store.set('ds', ds);
            const t = tokens(ds), R = t.R, el = $('#dsp', root), set = (k, v) => el.style.setProperty(k, v);
            set('--ds-u', t.u + 'px'); set('--ds-r', ds.radius + 'px'); set('--ds-bw', ds.border + 'px'); set('--ds-h', ds.control + 'px');
            set('--ds-head', ds.head); set('--ds-body', ds.body);
            [[-2, 'sn2'], [-1, 'sn1'], [0, 's0'], [1, 's1'], [2, 's2'], [3, 's3'], [4, 's4']].forEach(([s, k]) => set('--ds-' + k, t.type[s] + 'px'));
            Object.entries({ bg: R.bg, surface: R.surface, text: R.text, muted: R.muted, border: R.border, primary: R.primary, 'on-primary': R.onPrimary, link: R.link, accent: R.accent, success: R.success, 'success-bg': R.successBg, line: ds.theme === 'light' ? t.P.neutral[5] : t.P.neutral[4] }).forEach(([k, v]) => set('--ds-' + k, v));
            set('--ds-p100', ds.theme === 'light' ? t.P.primary[1] : t.P.primary[8]); set('--ds-a100', ds.theme === 'light' ? t.P.accent[2] : t.P.accent[7]);
            set('--ds-tag-bg', ds.theme === 'light' ? t.P.accent[0] : t.P.accent[8]); set('--ds-tag', R.accent);
            set('--ds-shadow', ['none', '0 1px 2px rgb(0 0 0 / .06), 0 4px 12px rgb(0 0 0 / .06)', '0 2px 4px rgb(0 0 0 / .08), 0 12px 32px rgb(0 0 0 / .14)'][ds.shadow]);
            const checks = [['Body text', col.contrast(R.text, R.surface), 4.5], ['Muted text', col.contrast(R.muted, R.surface), 4.5], ['Button label', col.contrast(R.onPrimary, R.primary), 4.5], ['Link', col.contrast(R.link, R.surface), 4.5], ['Input border', col.contrast(ds.theme === 'light' ? t.P.neutral[5] : t.P.neutral[4], R.surface), 3]];
            const small = t.type[-2];
            $('#ds-health', root).innerHTML = '<span class="lbl" style="font-size:var(--t-sm);font-weight:600">System health</span>' + checks.map(([n, r, need]) => `<div><span>${n}</span>${badge(r >= need ? 'pass' : 'fail', round(r, 1) + ':1')}</div>`).join('') + `<div><span>Smallest text</span>${badge(small >= 12 ? 'pass' : 'warn', round(small, 1) + 'px')}</div><div><span>Control height</span>${badge(ds.control >= 44 ? 'pass' : ds.control >= 24 ? 'warn' : 'fail', ds.control + 'px')}</div>`;
            icons();
            const fails = checks.filter(([, r, n]) => r < n).map((c) => c[0]);
            const m = [];
            if (fails.length) m.push(`<strong>${fails.join(', ')}</strong> ${fails.length > 1 ? 'fail' : 'fails'} contrast in ${ds.theme} mode. A brand can be expressive and still accessible — try a darker brand shade, or switch theme to see which mode is the problem.`);
            if (ds.control < 44) m.push(`${ds.control}px controls suit dense desktop tools with a mouse. On touch devices, this system would need a larger size variant.`);
            if (ds.ratio >= 1.414 && ds.base >= 17) m.push('A large ratio with a large base creates dramatic headings — great for expressive brands, but check how the H1 wraps on mobile.');
            if (ds.radius >= 16 && ds.border >= 2) m.push('Large radii and heavy borders feel friendly and toy-like. Coherent if intentional — notice how every component inherits the same character.');
            if (/Mono/.test(ds.body)) m.push('A monospace body face hurts reading speed for longer text; consider limiting it to headings, labels or data.');
            if (!m.length) m.push('A coherent, accessible system. Notice that you never touched a component — only tokens — and the whole interface stayed internally consistent. That is the point of a design system.');
            why(root, 'lab-dsp', m.map((x) => `<p>${x}</p>`).join(''));
          };
          const setCtl = (id, v) => { const e = $('#' + id, root); if (e) e.value = v; const n = $('#' + id + '-n', root) || $('#' + id + '-t', root); if (n) n.value = v; };
          $$('[data-preset]', root).forEach((b) => (b.onclick = () => {
            const p = PRESETS[b.dataset.preset];
            setCtl('ds-brand', p.brand); setCtl('ds-harm', p.harmony); setCtl('ds-head', p.head); setCtl('ds-body', p.body); setCtl('ds-base', p.base); setCtl('ds-ratio', p.ratio); setCtl('ds-rad', p.radius); setCtl('ds-bw', p.border); setCtl('ds-ctl', p.control);
            [['ds-unit', p.unit], ['ds-dens', p.density], ['ds-sh', p.shadow]].forEach(([n, v]) => { const r = $(`input[name="${n}"][value="${v}"]`, root); if (r) r.checked = true; });
            $$('[data-preset]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); apply(); UI.toast(`Preset: ${b.textContent}`);
          }));
          $('#ds-css-dl', root).onclick = () => UI.download('tokens.css', UI.ds.tokensCSS(read()));
          $('#ds-json-dl', root).onclick = () => UI.download('tokens.json', UI.ds.tokensJSON(read()), 'application/json');
          const L = $('#lab-dsp .lab-controls', root); L.addEventListener('input', apply); L.addEventListener('change', apply); apply();
        } },
      { title: 'Systems thinking', html: () => prose(`<p>Notice what you did <em>not</em> do in the playground: you never styled a button, a card or a table individually. You changed a small number of <strong>primitive tokens</strong> (a colour, a ratio, a unit), which feed <strong>semantic tokens</strong> (text, surface, primary), which feed <strong>components</strong>. This layering is what lets large teams rebrand, add dark mode or increase density without redesigning every screen.</p><p>The trade-off: a system constrains. When a design genuinely needs something the system cannot express, that is a signal to <em>evolve the system</em> — not to quietly add a one-off.</p>`) },
    ],
    challenge: { title: 'Design two brands from one system', brief: `<p>Using only the playground’s tokens, create two distinct brands for the same booking product — one for a conservatoire of music, one for a skate park. Both must pass every check in the system health panel in light <em>and</em> dark mode. Export both token files and write a short rationale for each token choice.</p>`,
      solution: `<p>The conservatoire might use a deep burgundy, a serif heading face, a 1.333 ratio, airy density and small radii; the skate park a vivid violet or orange (darkened to pass contrast), Archivo headings, a 1.414 ratio, large radii and heavy borders. Both share components and layouts — only tokens differ. The common failure is a bright brand colour on buttons; the fix is to use a darker step of the ramp for interactive elements and keep the bright tint for decoration.</p>` },
    reflect: ['Which single token had the biggest effect on the overall feel?', 'Where did expressiveness conflict with accessibility?', 'What would you add to this system to cover your own project?'],
    takeaways: ['Change tokens, not components.', 'Primitive → semantic → component.', 'Every expressive system still needs to pass its health checks.', 'Evolve the system rather than adding one-offs.'],
    reading: [{ t: 'Material Design 3 — Design tokens', a: 'Google', url: 'https://m3.material.io/foundations/design-tokens/overview' }, { t: 'Naming Tokens in Design Systems', a: 'Nathan Curtis, EightShapes', url: 'https://medium.com/eightshapes-llc/naming-tokens-in-design-systems-9e86c7444676' }, { t: 'Design Systems 101', a: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/design-systems-101/' }, { t: 'Open Props', a: 'Adam Argyle — a public token set to study', url: 'https://open-props.style/' }],
  });

  /* ===================================================================== 15 */
  const ISSUES = [
    { id: 'contrast', region: 'hero', t: 'Low-contrast metadata', d: 'The date and venue are #b9b6af on white — about 2:1. Fails WCAG 1.4.3 (needs 4.5:1). Essential information is the hardest thing to read.', fix: 'Darken to #5b5a63 (6.6:1).', ch: '06' },
    { id: 'type', region: 'desc', t: 'Too many type styles', d: 'Five sizes, weights and an italic in three short paragraphs. No style means anything, so there is no hierarchy — and the 13px body is cramped at 1.25 line height.', fix: 'One body style: 15px regular, 1.6 line height. Bold the title only.', ch: '02' },
    { id: 'measure', region: 'desc', t: 'Lines too long', d: 'The description runs the full width — well over 100 characters per line in wide layouts — making it hard to track from one line to the next.', fix: 'Limit the description to ~64ch.', ch: '02' },
    { id: 'align', region: 'hero', t: 'Misaligned left edges', d: 'The header, title block (25px) and cards (11px) all start at different x positions. The page has no shared edge to scan down.', fix: 'All sections share 24px side padding.', ch: '04' },
    { id: 'space', region: 'cards', t: 'Inconsistent spacing', d: 'The three cards have different padding (6/13/17px, 15/5/6px) and one is offset 9px. The gap (7px) is smaller than the padding inside the cards, so cards do not read as separate groups.', fix: 'One padding (16px), one gap (16px), shared top edge.', ch: '03' },
    { id: 'colour', region: 'status', t: 'Colour-only status', d: 'A red dot is the only indication that places are limited. People with colour vision deficiencies — and screen reader users — get no message. Fails 1.4.1 Use of Color.', fix: 'Add an icon and the text “Only 4 places left”.', ch: '06' },
    { id: 'hier', region: 'actions', t: 'Competing primary actions', d: '“Book now” and “Share” are both loud filled buttons in different colours. Two primaries means no primary — people hesitate.', fix: 'One filled primary (Book now); Share becomes an outlined secondary.', ch: '08' },
    { id: 'icon', region: 'actions', t: 'Unlabelled, tiny icon button', d: 'The heart is a 16×16px icon-only button with no accessible name. Fails 2.5.8 target size (AA) and 4.1.2 Name, Role, Value; its meaning (save? like?) is ambiguous.', fix: 'Visible label “Save” and a 44px target.', ch: '07' },
    { id: 'label', region: 'news', t: 'Placeholder used as label', d: 'The email field’s only label is placeholder text that disappears on input, with a faint 1px border that fails 3:1 non-text contrast.', fix: 'A visible label above the field; 1.5px border at 3:1+.', ch: '10' },
    { id: 'cta', region: 'news', t: 'Vague, low-emphasis button', d: '“Click here” says nothing about the outcome, and its grey styling looks disabled.', fix: '“Get event updates”, styled as a clear button.', ch: '10' },
  ];
  const REGIONS = [['header', 'Header and navigation'], ['hero', 'Event title and details'], ['desc', 'Event description'], ['cards', 'Session cards'], ['status', 'Availability status'], ['actions', 'Booking actions'], ['news', 'Newsletter sign-up']];
  chapter({
    n: '15', title: 'Fix the Interface', short: 'Fix the interface', minutes: 35, labs: 1,
    summary: 'Find ten deliberate design problems, then repair them one at a time.',
    intro: 'Everything you have learned, tested on one page. This event listing has ten problems spanning typography, spacing, alignment, colour, hierarchy, icons and forms. Find them, then fix them — and watch how small corrections compound.',
    objectives: ['Critique an interface systematically across all the principles in this lab', 'Name each problem precisely with the principle or WCAG criterion it breaks', 'Prioritise fixes by impact', 'Observe how individual fixes combine into overall quality'],
    sections: [
      { title: 'Spot, then fix', html: () => prose(`<p><strong>Step 1 — Spot:</strong> click (or Tab to and press Enter on) any area of the page you think has a problem. Each area may contain more than one issue; click it again to find the next. <strong>Step 2 — Fix:</strong> apply each correction and read why it matters. The broken page is decorative and inert; the inspection buttons over it are fully accessible.</p>`) +
          lab({ id: 'lab-fix', num: '15.1', title: 'Event page critique', lead: 'Ten issues are hidden in this page.',
            controls: `<div><span class="stage-label">Issues found</span><div class="fx-score" id="fx-score">0/10</div></div><div class="btn-row"><button class="btn small ghost" id="fx-reveal">${icon('eye')} Reveal all</button><button class="btn small ghost" id="fx-reset">${icon('rotate-ccw')} Reset</button></div><div class="btn-row"><button class="btn small" id="fx-allfix">Apply all fixes</button><button class="btn small ghost" id="fx-nofix">Remove fixes</button></div><ol class="issue-list fx-list" id="fx-list"></ol>`,
            stage: `<div class="fx-wrap" id="fx-wrap"><div class="fx-ui" id="fx-ui" inert aria-hidden="true">
              <div class="fx-hd r" data-region="header"><b>Belfast Design Week</b><nav><span>Events</span><span>Venues</span><span>About</span></nav></div>
              <div class="fx-hero r" data-region="hero"><p class="meta">Thu 14 May · 18:30 · The Black Box, Hill Street</p><h4>Type in the City: a walking crit</h4></div>
              <div class="fx-desc r" data-region="desc"><p class="b1">Join us for an evening exploring Belfast’s lettering heritage.</p><p class="b2">From hand-painted shopfronts in the Cathedral Quarter to the neon of Botanic Avenue, we will walk, sketch and critique the type that shapes the city — then return to the Black Box for a group discussion, drinks and a pop-up exhibition of student lettering work from across the region.</p><p class="b3">Suitable for all levels. Bring a sketchbook.</p></div>
              <div class="fx-cards r" data-region="cards"><div class="fx-card"><b>Walk</b><span>18:30–19:45</span></div><div class="fx-card"><b>Crit</b><span>20:00–20:45</span></div><div class="fx-card"><b>Exhibition</b><span>21:00 onwards</span></div></div>
              <div class="fx-status r" data-region="status"><i></i><span class="lbl-fix">${icon('triangle-alert')} Only 4 places left</span><span>Tickets £5</span></div>
              <div class="fx-actions r" data-region="actions"><button class="p1" type="button">Book now</button><button class="p2" type="button">Share</button><button class="heart" type="button">${icon('heart')}<span class="hl">Save</span></button></div>
              <div class="fx-news r" data-region="news"><span class="lbl">Email address</span><input placeholder="Email"><button class="go" type="button"><span class="t-bad">Click here</span><span class="t-fix">Get event updates</span></button></div>
            </div></div>`, why: '<p>Start anywhere. Professional critique is systematic: work top to bottom, or principle by principle (type, then spacing, then colour…), so nothing gets missed.</p>' }),
        init(root) {
          const found = new Set(store.get('fix-found', [])), fixed = new Set();
          const wrap = $('#fx-wrap', root), ui = $('#fx-ui', root);
          const place = () => {
            $$('.fx-hot', wrap).forEach((h) => h.remove());
            const base = wrap.getBoundingClientRect();
            REGIONS.forEach(([rid, name]) => {
              const el = ui.querySelector(`[data-region="${rid}"]`), r = el.getBoundingClientRect(); const b = document.createElement('button');
              b.type = 'button'; b.className = 'fx-hot'; b.dataset.r = rid; b.setAttribute('aria-label', `Inspect region: ${name}`);
              Object.assign(b.style, { left: r.left - base.left + 'px', top: r.top - base.top + 'px', width: r.width + 'px', height: r.height + 'px' });
              const all = ISSUES.filter((i) => i.region === rid);
              if (all.length && all.every((i) => found.has(i.id))) b.classList.add('found');
              b.onclick = () => {
                const next = ISSUES.find((i) => i.region === rid && !found.has(i.id));
                if (next) { found.add(next.id); store.set('fix-found', [...found]); UI.toast(`Found: ${next.t}`); render(); place(); const nb = $(`.fx-hot[data-r="${rid}"]`, wrap); if (nb) nb.focus(); }
                else { b.classList.add('miss'); UI.toast(all.length ? 'You have found every issue in this area' : 'Nothing measurable here — keep looking'); setTimeout(() => b.classList.remove('miss'), 900); }
              };
              wrap.appendChild(b);
            });
          };
          const render = () => {
            ui.className = 'fx-ui ' + [...fixed].map((f) => 'f-' + f).join(' ');
            $('#fx-score', root).textContent = `${found.size}/10`;
            $('#fx-list', root).innerHTML = ISSUES.filter((i) => found.has(i.id)).map((i, k) => `<li class="${fixed.has(i.id) ? 'ok' : ''}"><span class="n" aria-hidden="true">${k + 1}</span><span><b>${i.t}</b><br>${i.d} <a href="#/${i.ch}">Ch. ${i.ch}</a><div class="tg">${toggle({ id: 'fx-' + i.id, label: 'Fix: ' + i.fix, checked: fixed.has(i.id) })}</div></span></li>`).join('') || '<li style="display:block;color:var(--ink-3)">Nothing found yet — click areas of the page.</li>';
            $$('#fx-list input', root).forEach((c) => c.addEventListener('change', () => { const id = c.id.slice(3); if (c.checked) fixed.add(id); else fixed.delete(id); render(); requestAnimationFrame(place); }));
            icons();
            const n = fixed.size;
            why(root, 'lab-fix', found.size === 0 ? '<p>Start anywhere. Professional critique is systematic: work top to bottom, or principle by principle, so nothing gets missed.</p>' : n === 0 ? `<p>You have found ${found.size} issue${found.size > 1 ? 's' : ''}. Now switch on fixes one at a time and compare — some fixes (alignment, spacing) are invisible individually but transform the page together.</p>` : n < 10 ? `<p>${n} fix${n > 1 ? 'es' : ''} applied. Notice how each fix makes the remaining problems <em>more</em> visible: once spacing is consistent, the competing buttons stand out even more.</p>` : '<p><strong>All ten fixed.</strong> Nothing was redesigned from scratch: the content, layout and brand are unchanged. Ten small, justified decisions turned a page that “feels off” into one that is clear, consistent and accessible. Run the Chapter 12 inspector mentally over it — what would you still test manually?</p>');
          };
          $('#fx-reveal', root).onclick = () => { ISSUES.forEach((i) => found.add(i.id)); store.set('fix-found', [...found]); render(); place(); };
          $('#fx-reset', root).onclick = () => { found.clear(); fixed.clear(); store.set('fix-found', []); render(); place(); };
          $('#fx-allfix', root).onclick = () => { ISSUES.forEach((i) => { found.add(i.id); fixed.add(i.id); }); render(); requestAnimationFrame(place); };
          $('#fx-nofix', root).onclick = () => { fixed.clear(); render(); requestAnimationFrame(place); };
          render(); requestAnimationFrame(place);
          window.addEventListener('resize', () => { if (document.body.contains(wrap)) place(); });
        } },
      { title: 'Prioritising fixes', html: () => prose(`<p>In real projects you rarely fix everything at once. Prioritise by <strong>impact × reach ÷ effort</strong>. Accessibility failures that block people (unlabelled controls, illegible text) come first; then issues that cause errors (ambiguous actions, poor labels); then polish (alignment, rhythm). But do not dismiss polish: users consistently rate polished interfaces as more trustworthy and easier to use — the aesthetic-usability effect.</p>`) +
          `<div class="tbl-wrap" style="margin-left:calc(4.5rem + var(--s-4))"><table class="tbl"><thead><tr><th>Priority</th><th>Issue type</th><th>Examples from this page</th></tr></thead><tbody><tr><td><span class="badge fail">1 · Blocking</span></td><td>Prevents some people completing the task</td><td>Unlabelled icon button, placeholder-only label, colour-only status, low-contrast details</td></tr><tr><td><span class="badge warn">2 · Error-prone</span></td><td>Causes hesitation or mistakes</td><td>Competing primary actions, vague “Click here”</td></tr><tr><td><span class="badge info">3 · Quality</span></td><td>Reduces clarity, trust and speed</td><td>Type chaos, line length, misalignment, inconsistent spacing</td></tr></tbody></table></div>` },
    ],
    challenge: { title: 'Run a crit on a real interface', brief: `<p>Pick a real website (your university’s course page, a local venue, a café menu). Find ten issues using the categories from this chapter. For each: name it, cite the principle or WCAG criterion, rate its priority, and propose a specific fix. Present your top three as before/after sketches.</p>`,
      solution: `<p>Strong crits are specific (“the 13px grey date fails 4.5:1 at 2.1:1”), evidence-based (cite a measurement or criterion), balanced (note what works well too), and constructive (every problem has a proposed fix). Avoid taste-only comments (“I don’t like the font”) unless you can link them to a user outcome.</p>` },
    reflect: ['Which issues did you spot first? Which did you miss?', 'Which single fix made the biggest difference?', 'How would you present these findings to a client who likes the current design?'],
    takeaways: ['Critique systematically, principle by principle.', 'Name the problem, cite the evidence, propose the fix.', 'Prioritise blockers first — but polish compounds.', 'Small corrections add up to quality.'],
    reading: [{ t: 'Heuristic Evaluation', a: 'Nielsen Norman Group — 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' }, { t: 'Design Critiques: Encourage a Positive Culture', a: 'Nielsen Norman Group — giving useful critique', url: 'https://www.nngroup.com/articles/design-critiques/' }, { t: 'Aesthetic-Usability Effect', a: 'Laws of UX', url: 'https://lawsofux.com/aesthetic-usability-effect/' }, { t: 'Easy Checks — A First Review of Web Accessibility', a: 'W3C WAI', url: 'https://www.w3.org/WAI/test-evaluate/easy-checks/' }],
  });

  /* ===================================================================== 16 */
  // [area, chapter, [[statement, how to check], ...]] — three per area, plain language
  const HC = [
    ['Typography', '02', [['I use a small set of text sizes (six or fewer)', 'List every size in your file'], ['Body text is 16px or larger with comfortable line spacing', 'Line height around 1.5'], ['Lines of reading text are not too long', 'Roughly 45–75 characters']]],
    ['Spacing', '03', [['My spacing values come from a scale (4, 8, 16, 24…)', 'Check padding and gaps'], ['Related items sit closer together than unrelated ones', 'Inner space smaller than outer space'], ['Similar components use the same padding', 'Compare every card and button']]],
    ['Layout', '04', [['Content sits on a grid with consistent margins', 'Turn on a layout grid'], ['It works on a 320px-wide phone without sideways scrolling', 'Resize your frame or browser'], ['Every element lines up with something else', 'Look for near-misses']]],
    ['Colour & contrast', '06', [['Text meets 4.5:1 contrast against its background', 'Use a contrast checker'], ['Borders, icons and focus rings meet 3:1', 'Check the faintest ones'], ['Colour is never the only signal', 'Errors also use text or an icon']]],
    ['Icons & sizing', '05', [['Tap targets are at least 24px (44px for main actions)', 'Measure your smallest button'], ['All icons come from one family', 'Same stroke, corners and size'], ['Icon-only buttons have a text name for screen readers', 'For example an aria-label']]],
    ['Hierarchy', '08', [['Each screen has one clear main action', 'Can you point to it in a second?'], ['When I squint, the most important thing stands out', 'Blur a screenshot'], ['The hierarchy still works in greyscale', 'Desaturate a screenshot']]],
    ['Components & forms', '09', [['Interactive parts have hover, focus, pressed and disabled states', 'Check your component sheet'], ['Every form field has a visible label', 'Not just placeholder text'], ['Error messages say how to fix the problem', 'Not just “Invalid”']]],
    ['Motion', '11', [['Animations are quick (mostly 100–300ms) and eased', 'Time them in your prototype'], ['Motion is reduced when the user asks for less', 'prefers-reduced-motion'], ['Anything moving for over 5 seconds can be paused', 'Carousels, video, loops']]],
    ['Accessibility', '12', [['Everything works with a keyboard alone', 'Put the mouse away and press Tab'], ['I have tried it with a screen reader', 'VoiceOver: Cmd + F5 on a Mac'], ['Images have useful alt text (or empty alt if decorative)', 'Read the page with images off']]],
  ];
  chapter({
    // Hidden for now: delete the next line to bring chapter 16 back.
    hidden: true,
    n: '16', title: 'Design Health Check', short: 'Health check', minutes: 25, labs: 2,
    summary: 'Audit your own design system automatically and your own project by reflection, then export a report.',
    intro: 'The final chapter turns the lab on your own work. An automated audit checks the design system you built in Chapter 14; a structured self-assessment covers what automation cannot. The result is a report you can bring to a tutorial or a crit.',
    objectives: ['Audit a design system against measurable criteria', 'Assess your own project across every principle in this lab', 'Identify your weakest areas and plan improvements', 'Communicate design quality with evidence'],
    sections: [
      { title: 'Automated audit of your design system', html: () => prose(`<p>This audit reads the tokens from your <a href="#/14">Design System Playground</a> (or the defaults, if you have not visited it). It checks what can be measured: contrast in both themes, text sizes, scale ratio, spacing consistency and control size.</p>`) +
          lab({ id: 'lab-hc-auto', num: '16.1', title: 'System audit', lead: 'Measured against WCAG 2.2 AA and the conventions in this lab.',
            stage: `<div id="hc-auto"></div>`, why: '' }),
        init(root) {
          const ds = getDS(), out = [];
          ['light', 'dark'].forEach((mode) => {
            const t = tokens(Object.assign({}, ds, { theme: mode })), R = t.R;
            [['Body text', R.text, R.surface, 4.5], ['Muted text', R.muted, R.surface, 4.5], ['Button label', R.onPrimary, R.primary, 4.5], ['Link', R.link, R.surface, 4.5], ['Error text', R.error, R.errorBg, 4.5]].forEach(([n, a, b, need]) => { const r = col.contrast(a, b); out.push([`${n} (${mode})`, r >= need ? 'pass' : 'fail', `${round(r, 2)}:1 (needs ${need}:1)`, '06']); });
          });
          const t = tokens(ds);
          out.push(['Base text size', ds.base >= 16 ? 'pass' : ds.base >= 14 ? 'warn' : 'fail', `${ds.base}px${ds.base < 16 ? ' — below the 16px browser default' : ''}`, '02']);
          out.push(['Smallest text step', t.type[-2] >= 12 ? 'pass' : 'warn', `${round(t.type[-2], 1)}px`, '02']);
          out.push(['Type scale ratio', ds.ratio >= 1.125 && ds.ratio <= 1.5 ? 'pass' : 'warn', `${ds.ratio}${ds.ratio > 1.5 ? ' — dramatic; check mobile headings' : ds.ratio < 1.125 ? ' — weak hierarchy' : ''}`, '02']);
          const sv = store.get('space', null); const off = sv ? sv.values.filter((v) => v % sv.base) : [];
          out.push(['Spacing on grid', off.length ? 'warn' : 'pass', off.length ? `Off-grid: ${off.join(', ')}px` : `All values on ${sv ? sv.base : ds.unit}px grid`, '03']);
          out.push(['Control / target height', ds.control >= 44 ? 'pass' : ds.control >= 24 ? 'warn' : 'fail', `${ds.control}px${ds.control < 44 ? ' — meets 24px AA minimum; small for touch' : ''}`, '05']);
          out.push(['Body typeface', /Mono/.test(ds.body) ? 'warn' : 'pass', /Mono/.test(ds.body) ? 'Monospace body text reduces reading speed' : ds.body.split(',')[0].replace(/"/g, ''), '02']);
          const pass = out.filter((o) => o[1] === 'pass').length;
          store.set('hc-auto', { pass, total: out.length });
          $('#hc-auto', root).innerHTML = `<p class="readout" style="margin-bottom:12px">System: <b>${esc(ds.name)}</b> · brand ${ds.brand} · ${ds.base}px / ${ds.ratio} · ${ds.unit}px space · <b>${pass}/${out.length} checks pass</b></p><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Check</th><th>Result</th><th>Detail</th><th>Learn</th></tr></thead><tbody>${out.map(([n, s, d, ch]) => `<tr><td>${n}</td><td>${badge(s, s === 'pass' ? 'Pass' : s === 'warn' ? 'Review' : 'Fail')}</td><td>${d}</td><td><a href="#/${ch}">Ch. ${ch}</a></td></tr>`).join('')}</tbody></table></div>`;
          icons();
          why(root, 'lab-hc-auto', `<p>${pass === out.length ? 'Every measurable check passes. That is necessary, not sufficient: a system can pass every number and still be confusing. The self-assessment below covers the rest.' : `${out.length - pass} check${out.length - pass > 1 ? 's need' : ' needs'} attention. Follow the chapter links, adjust your tokens in the playground, and this audit will update when you return.`} These checks are automated and objective — they do <strong>not</strong> establish WCAG conformance of any product built with these tokens.</p>`);
        } },
      { title: 'Self-assessment of your project', html: () => prose(`<p>About five minutes: ${HC.length} areas, three statements each, one area at a time. Pick the answer that is true <em>today</em>; “Not yet” is a useful answer, because it shows you where to focus. Your answers save in this browser as you go.</p>`) +
          lab({ id: 'lab-hc', num: '16.2', title: 'Project health check', lead: 'Answer three quick statements per area. Your report builds below as you go.',
            stage: `<div class="hc-top"><div class="ctl hc-name"><label for="hc-proj">Project name</label><input type="text" id="hc-proj" value="${esc(store.get('hc-proj', ''))}" placeholder="e.g. Year 2 wayfinding app"></div><div class="hc-prog"><span class="stage-label" id="hc-count">0 of ${HC.length * 3} answered</span><span class="hc-prog-tr" aria-hidden="true"><i id="hc-prog-i"></i></span></div></div>
              <ol class="hc-steps" id="hc-steps" aria-label="Areas">${HC.map(([area], a) => `<li><button type="button" class="hc-step" data-a="${a}"><b>${String(a + 1).padStart(2, '0')}</b> <span class="hc-sn">${area}</span><span class="hc-tick" aria-hidden="true"></span><span class="sr hc-st"></span></button></li>`).join('')}</ol>
              <div class="hc-areas" id="hc-areas">${HC.map(([area, ch, qs], a) => `<section class="hc-area" data-a="${a}" aria-labelledby="hc-a${a}"><header><h3 id="hc-a${a}" tabindex="-1"><span>Area ${a + 1} of ${HC.length}</span>${area}</h3><a href="#/${ch}">Chapter ${ch}</a></header>${qs.map(([q, hint], i) => `<fieldset class="hc-q"><legend class="sr">${q}</legend><div class="hc-qt" aria-hidden="true">${q}<small>${hint}</small></div><div class="seg-opts">${[[0, 'Not yet'], [1, 'Partly'], [2, 'Yes']].map(([v, l]) => `<label><input type="radio" name="hc-${a}-${i}" value="${v}"><span>${l}</span></label>`).join('')}</div></fieldset>`).join('')}</section>`).join('')}</div>
              <div class="hc-nav"><button type="button" class="btn small ghost" id="hc-back">${icon('arrow-left')} Back</button><button type="button" class="btn small" id="hc-next">Next area ${icon('arrow-right')}</button></div>
              <div class="hc-report" id="hc-report"><div class="hc-report-head"><div><span class="stage-label">Overall health</span><div class="hc-overall" id="hc-score" tabindex="-1">—</div></div><p id="hc-sum"></p></div><div class="hc-bars" id="hc-bars"></div><div id="hc-recs" style="margin-top:20px"></div><div class="btn-row" style="margin-top:16px"><button class="btn small" id="hc-md">${icon('download')} Download report (.md)</button><button class="btn small ghost" id="hc-copy">${icon('copy')} Copy report</button><button class="btn small ghost" onclick="window.print()">${icon('printer')} Print</button><button class="btn small ghost" id="hc-clear">${icon('rotate-ccw')} Start again</button></div></div>`, why: '' }),
        init(root) {
          // 'hc2': the statements were rewritten (three per area), so answers from the old set are not reused.
          let ans = store.get('hc2', {});
          const total = HC.length * 3;
          Object.entries(ans).forEach(([k, v]) => { const r = $(`input[name="${k}"][value="${v}"]`, root); if (r) r.checked = true; });
          const done = (a) => HC[a][2].filter((_, i) => ans[`hc-${a}-${i}`] !== undefined).length;
          let cur = Math.max(0, HC.findIndex((_, a) => done(a) < 3));
          const show = (a, focus) => {
            cur = a;
            $$('.hc-area', root).forEach((s) => s.classList.toggle('is-on', +s.dataset.a === a));
            $$('.hc-step', root).forEach((b) => { if (+b.dataset.a === a) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
            $('#hc-back', root).disabled = a === 0;
            $('#hc-next', root).innerHTML = a === HC.length - 1 ? `See my report ${icon('arrow-down')}` : `Next area ${icon('arrow-right')}`;
            icons();
            if (focus) { const h = $(`#hc-a${a}`, root); h.focus({ preventScroll: true }); const top = $('#hc-steps', root).getBoundingClientRect().top; if (top < 70 || top > innerHeight * 0.6) $('#hc-steps', root).scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
          };
          const report = () => {
            const rows = HC.map(([area, ch, qs], a) => { const vals = qs.map((_, i) => ans[`hc-${a}-${i}`]).filter((v) => v !== undefined); return { area, ch, n: qs.length, answered: vals.length, pct: vals.length ? Math.round((vals.reduce((x, y) => x + +y, 0) / (vals.length * 2)) * 100) : null }; });
            const answered = rows.reduce((x, r) => x + r.answered, 0);
            const scored = rows.filter((r) => r.pct !== null);
            const overall = scored.length ? Math.round(scored.reduce((x, r) => x + r.pct, 0) / scored.length) : null;
            $('#hc-count', root).textContent = `${answered} of ${total} answered`;
            $('#hc-prog-i', root).style.width = (answered / total) * 100 + '%';
            $$('.hc-step', root).forEach((b) => { const n = done(+b.dataset.a); b.classList.toggle('is-done', n === 3); b.classList.toggle('is-part', n > 0 && n < 3); $('.hc-st', b).textContent = n === 3 ? ', complete' : n ? `, ${n} of 3 answered` : ''; });
            $('#hc-next', root).classList.toggle('ghost', done(cur) < 3);
            $('#hc-score', root).textContent = overall === null ? '—' : overall + '%';
            $('#hc-score', root).classList.toggle('is-empty', overall === null);
            $('#hc-sum', root).textContent = answered === 0 ? 'Your report builds here as you answer.' : answered < total ? `${answered} of ${total} statements answered. Areas you have not started are left out of the score.` : 'All areas answered. Download or copy the report for your tutorial.';
            $('#hc-bars', root).innerHTML = rows.map((r) => `<div class="hc-bar ${r.pct === null ? '' : r.pct < 40 ? 'low' : r.pct < 75 ? 'mid' : 'high'}"><span>${r.area}</span><span class="tr" role="img" aria-label="${r.area}: ${r.pct === null ? 'not assessed' : r.pct + '%'}"><i style="width:${r.pct || 0}%"></i></span><span class="v">${r.pct === null ? '—' : r.pct + '%'}</span></div>`).join('');
            const weak = scored.slice().sort((a, b) => a.pct - b.pct).slice(0, 3).filter((r) => r.pct < 75);
            $('#hc-recs', root).innerHTML = weak.length ? `<h3 class="sub" style="margin-top:0">Focus next</h3><ol style="padding-left:1.2em;margin:0">${weak.map((r) => `<li style="margin-bottom:6px"><b>${r.area}</b> (${r.pct}%) — revisit <a href="#/${r.ch}">Chapter ${r.ch}</a>; pick one “Not yet” statement and make it true this week.</li>`).join('')}</ol>` : scored.length ? '<p>No area is below 75%. Test with real users — including disabled people — to find what a self-assessment cannot.</p>' : '';
            const auto = store.get('hc-auto', null);
            report.md = `# Design Health Check — ${$('#hc-proj', root).value || 'Untitled project'}\n\nGenerated in UI Lab on ${new Date().toLocaleDateString('en-GB')}.\n\n**Overall (self-assessed): ${overall === null ? 'n/a' : overall + '%'}**${auto ? `  \n**Design system audit: ${auto.pass}/${auto.total} automated checks pass**` : ''}\n\n| Area | Score |\n|---|---|\n${rows.map((r) => `| ${r.area} | ${r.pct === null ? '—' : r.pct + '%'} |`).join('\n')}\n\n## Statements\n${HC.map(([area, , qs], a) => `\n### ${area}\n${qs.map(([q], i) => `- [${ans[`hc-${a}-${i}`] === '2' ? 'x' : ' '}] ${q} — ${['Not yet', 'Partly', 'Yes'][ans[`hc-${a}-${i}`]] || 'Not answered'}`).join('\n')}`).join('\n')}\n\n## Focus next\n${weak.map((r) => `- ${r.area} (${r.pct}%)`).join('\n') || '- —'}\n\n> Automated checks and self-assessment do not establish WCAG conformance. Manual testing with assistive technologies and with disabled people is required.\n`;
            why(root, 'lab-hc', `<p>${overall === null ? 'Your report builds as you answer.' : overall >= 80 ? 'A healthy project. The next level is evidence: can you show a contrast measurement, a keyboard test or a usability session for each “Yes”?' : overall >= 50 ? 'Solid foundations with clear gaps. Improving your two weakest areas will raise the perceived quality of everything else.' : 'Plenty of opportunity. Work through the chapters linked under “Focus next”, one at a time, applying each lab directly to your project.'}</p>`);
          };
          $('#hc-areas', root).addEventListener('change', (e) => { if (e.target.name) { ans[e.target.name] = e.target.value; store.set('hc2', ans); report(); } });
          $('#hc-steps', root).addEventListener('click', (e) => { const b = e.target.closest('.hc-step'); if (b) show(+b.dataset.a, true); });
          $('#hc-back', root).onclick = () => { if (cur > 0) show(cur - 1, true); };
          $('#hc-next', root).onclick = () => { if (cur < HC.length - 1) show(cur + 1, true); else { const r = $('#hc-report', root); r.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); $('#hc-score', root).focus({ preventScroll: true }); } };
          $('#hc-proj', root).addEventListener('input', (e) => { store.set('hc-proj', e.target.value); report(); });
          $('#hc-md', root).onclick = () => UI.download('design-health-check.md', report.md, 'text/markdown');
          $('#hc-copy', root).onclick = () => UI.copy(report.md);
          $('#hc-clear', root).onclick = () => { ans = {}; store.set('hc2', {}); $$('#hc-areas input', root).forEach((r) => (r.checked = false)); report(); show(0, true); };
          show(cur, false);
          report();
        } },
    ],
    challenge: { title: 'Present your health check in a tutorial', brief: `<p>Complete the health check for your current project. Bring the exported report to your next tutorial with <strong>evidence</strong> for three “Yes” answers (a screenshot of a contrast check, a keyboard walkthrough, a type scale) and a plan for your two weakest areas. Repeat the check at the end of the project and compare.</p>`,
      solution: `<p>The most valuable outcome is the comparison between the first and second check, and the evidence behind each change. Tutors look for honest self-assessment (a few “Not yet” answers are a sign of rigour), specific plans (“move all spacing to an 8px scale and document it”) and measurable results.</p>` },
    reflect: ['Which area surprised you most?', 'What evidence could you collect for your “Yes” answers?', 'What will you do differently on your next project from day one?'],
    takeaways: ['Measure what can be measured; assess what cannot.', 'A low score in one area drags perceived quality everywhere.', 'Evidence beats opinion in critique.', 'Health checks are a habit, not an event.'],
    reading: [{ t: 'WCAG-EM — Website Accessibility Conformance Evaluation Methodology', a: 'W3C WAI', url: 'https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/' }, { t: 'Usability Heuristics', a: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' }, { t: 'Design Critiques at Figma', a: 'Figma blog', url: 'https://www.figma.com/blog/design-critiques-at-figma/' }],
  });
})();
