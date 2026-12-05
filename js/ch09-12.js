/* Chapters 09–12: Components, Forms, Motion, Accessibility */
(function () {
  'use strict';
  const { chapter, lab, compare, callout, prose, range, seg, toggle, codeOut, icon, icons, radio, num, round, $, $$ } = UI;
  const css = (t) => { const s = document.createElement('style'); s.textContent = t; document.head.appendChild(s); };
  const why = (root, id, html) => { const w = root.querySelector(`#${id} .why-live`); if (w) w.innerHTML = html; };

  css(`
  /* Component kit — forced states use .is-* so they can be previewed statically */
  .kit { --k: #1f2a8a; --k-soft: #e6e9fc; --r: 6px; --h: 44px; --fs: 15px; --ok: #1d6b3f; --err: #b3261e; --mut: #5b5a63; --line: #8b8a93;
         font: var(--fs)/1.45 "Instrument Sans", system-ui, sans-serif; color: #1c1c22; }
  .kit * { box-sizing: border-box; }
  .kit button, .kit input, .kit select { font: inherit; }
  .k-ring:focus-visible, .k-ring.is-focus, .kit .is-focus { outline: 3px solid #c8391a; outline-offset: 2px; }
  .k-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: var(--h); padding: 0 calc(var(--h) * .45); border-radius: var(--r); border: 1.5px solid var(--k); background: var(--k); color: #fff; font-weight: 600; cursor: pointer; transition: background 150ms, transform 100ms, box-shadow 150ms; }
  .k-btn:hover, .k-btn.is-hover { background: color-mix(in srgb, var(--k) 82%, #000); }
  .k-btn:active, .k-btn.is-active { transform: translateY(1px); background: color-mix(in srgb, var(--k) 68%, #000); }
  .k-btn:disabled, .k-btn.is-disabled { background: #e4e2dc; border-color: #e4e2dc; color: #77757d; cursor: not-allowed; transform: none; }
  .k-btn.is-success { background: var(--ok); border-color: var(--ok); } .k-btn.is-error { background: var(--err); border-color: var(--err); }
  .k-btn svg { width: 18px; height: 18px; }
  .k-spin { animation: kspin .9s linear infinite; } @keyframes kspin { to { transform: rotate(360deg); } }
  .k-card { width: 260px; border: 1px solid #ddd8cc; border-radius: calc(var(--r) * 1.5); background: #fff; overflow: hidden; transition: box-shadow 200ms, border-color 200ms, transform 200ms; cursor: pointer; display: block; text-decoration: none; color: inherit; }
  .k-card:hover, .k-card.is-hover { box-shadow: 0 8px 24px rgb(0 0 0 / .1); transform: translateY(-2px); }
  .k-card.is-selected { border-color: var(--k); box-shadow: 0 0 0 2px var(--k); }
  .k-card .im { aspect-ratio: 16/9; background: linear-gradient(135deg, #d6dbfb, #f6dcd2); }
  .k-card .bd { padding: 16px; } .k-card b { display: block; } .k-card small { color: var(--mut); }
  .sk { background: linear-gradient(90deg, #eceae4 25%, #f6f5f1 50%, #eceae4 75%); background-size: 200% 100%; animation: sk 1.2s infinite; border-radius: 4px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .k-nav { display: flex; align-items: center; gap: 4px; background: #fff; border: 1px solid #ddd8cc; border-radius: var(--r); padding: 6px 10px; width: min(100%, 480px); }
  .k-nav b { margin-right: auto; padding-right: 12px; }
  .k-nav a, .k-side a { padding: 8px 12px; border-radius: var(--r); color: #1c1c22; text-decoration: none; display: flex; align-items: center; gap: 8px; min-height: 40px; }
  .k-nav a:hover, .k-nav a.is-hover, .k-side a:hover, .k-side a.is-hover { background: #f1efe9; }
  .k-nav a[aria-current], .k-nav a.is-selected { color: var(--k); font-weight: 700; box-shadow: inset 0 -3px 0 var(--k); border-radius: 0; }
  .k-side { width: 220px; background: #fbfaf7; border: 1px solid #ddd8cc; border-radius: var(--r); padding: 8px; display: flex; flex-direction: column; gap: 2px; }
  .k-side a[aria-current], .k-side a.is-selected { background: var(--k-soft); color: var(--k); font-weight: 700; }
  .k-side svg { width: 18px; height: 18px; }
  .k-field { display: flex; flex-direction: column; gap: 6px; width: 280px; }
  .k-field label, .k-lbl { font-weight: 600; font-size: 14px; }
  .k-field .hint { font-size: 13px; color: var(--mut); }
  .k-in { height: var(--h); border: 1.5px solid var(--line); border-radius: var(--r); padding: 0 12px; background: #fff; color: #1c1c22; width: 100%; transition: border-color 150ms, box-shadow 150ms; }
  .k-in:hover, .k-in.is-hover { border-color: #1c1c22; }
  .k-in:focus, .k-in.is-focus { outline: none; border-color: var(--k); box-shadow: 0 0 0 3px color-mix(in srgb, var(--k) 30%, transparent); }
  .k-in:disabled, .k-in.is-disabled { background: #f1efe9; border-color: #d6d3cb; color: #77757d; }
  .k-in.is-error, .k-in[aria-invalid="true"] { border-color: var(--err); border-width: 2px; }
  .k-in.is-success { border-color: var(--ok); }
  .k-msg { display: flex; gap: 6px; align-items: flex-start; font-size: 13px; } .k-msg svg { width: 16px; height: 16px; flex: none; margin-top: 2px; }
  .k-msg.err { color: var(--err); } .k-msg.ok { color: var(--ok); }
  .k-check { display: flex; gap: 10px; align-items: center; min-height: 32px; cursor: pointer; }
  .k-check input { width: 20px; height: 20px; accent-color: var(--k); margin: 0; }
  .k-check.is-hover input { outline: 6px solid #ececea; }
  .k-sel { appearance: none; -webkit-appearance: none; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%231c1c22' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 12px center; padding-right: 36px; }
  .k-menu { border: 1px solid #ddd8cc; border-radius: var(--r); background: #fff; box-shadow: 0 8px 24px rgb(0 0 0 / .12); padding: 4px; margin-top: 4px; }
  .k-menu div { padding: 8px 10px; border-radius: 4px; } .k-menu div.on { background: var(--k-soft); color: var(--k); font-weight: 600; }
  .k-search { position: relative; } .k-search svg.lead { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 18px; height: 18px; color: var(--mut); }
  .k-search .k-in { padding-left: 40px; }
  .k-tabs { display: flex; border-bottom: 1px solid #ddd8cc; width: min(100%, 420px); }
  .k-tab { background: none; border: 0; padding: 10px 14px; min-height: var(--h); border-bottom: 3px solid transparent; margin-bottom: -1px; color: var(--mut); font-weight: 600; cursor: pointer; }
  .k-tab:hover, .k-tab.is-hover { color: #1c1c22; background: #f6f5f1; }
  .k-tab[aria-selected="true"], .k-tab.is-selected { color: var(--k); border-bottom-color: var(--k); }
  .k-tab:disabled, .k-tab.is-disabled { color: #a3a1a8; cursor: not-allowed; background: none; }
  .k-acc { width: min(100%, 420px); border: 1px solid #ddd8cc; border-radius: var(--r); background: #fff; }
  .k-acc button { width: 100%; display: flex; justify-content: space-between; align-items: center; background: none; border: 0; padding: 14px 16px; min-height: var(--h); font-weight: 600; cursor: pointer; text-align: left; color: #1c1c22; }
  .k-acc button:hover, .k-acc button.is-hover { background: #f6f5f1; }
  .k-acc button svg { transition: transform 200ms; width: 18px; height: 18px; } .k-acc button[aria-expanded="true"] svg { transform: rotate(180deg); }
  .k-acc button:disabled { color: #a3a1a8; cursor: not-allowed; }
  .k-acc .pn { padding: 0 16px 14px; color: #4a4950; font-size: 14px; }
  .k-acc > div + div { border-top: 1px solid #ddd8cc; }
  .k-alert { display: flex; gap: 12px; align-items: flex-start; padding: 14px 16px; border-radius: var(--r); border-left: 4px solid; width: min(100%, 420px); font-size: 14px; }
  .k-alert svg { width: 20px; height: 20px; flex: none; margin-top: 1px; } .k-alert b { display: block; }
  .k-alert.info { background: #e8f0fb; border-color: #1d5bbf; color: #123c80; } .k-alert.ok { background: #e3f2e8; border-color: var(--ok); color: #164d2e; }
  .k-alert.err { background: #fbe6e4; border-color: var(--err); color: #7f1a14; } .k-alert.warn { background: #fdf2d9; border-color: #8a5a00; color: #5c3c00; }
  .k-modal-wrap { position: relative; width: min(100%, 440px); height: 260px; background: #f1efe9; border-radius: 8px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
  .k-modal-wrap::before { content: ""; position: absolute; inset: 0; background: rgb(20 20 26 / .45); }
  .k-modal { position: relative; background: #fff; border-radius: calc(var(--r) * 1.5); padding: 20px; width: 82%; box-shadow: 0 16px 48px rgb(0 0 0 / .25); }
  .k-modal h6 { margin: 0 0 6px; font-size: 17px; } .k-modal p { margin: 0 0 16px; font-size: 14px; color: #4a4950; }
  .k-modal .acts { display: flex; gap: 8px; justify-content: flex-end; }
  .k-modal .x { position: absolute; top: 10px; right: 10px; background: none; border: 0; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 4px; cursor: pointer; }
  .k-tip-wrap { position: relative; display: inline-flex; padding-top: 52px; }
  .k-tip { position: absolute; bottom: calc(100% - 44px); left: 50%; transform: translateX(-50%); background: #1c1c22; color: #fff; font-size: 13px; padding: 6px 10px; border-radius: 4px; white-space: nowrap; opacity: 0; transition: opacity 150ms; pointer-events: none; }
  .k-tip::after { content: ""; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 6px solid transparent; border-top-color: #1c1c22; }
  .k-tip-wrap:hover .k-tip, .k-tip-wrap:focus-within .k-tip, .k-tip.is-shown { opacity: 1; }
  .k-crumbs ol { display: flex; flex-wrap: wrap; gap: 4px; list-style: none; padding: 0; margin: 0; align-items: center; font-size: 14px; }
  .k-crumbs a { color: var(--k); padding: 4px 2px; } .k-crumbs a:hover, .k-crumbs a.is-hover { text-decoration-thickness: 3px; }
  .k-crumbs li + li::before { content: "/"; color: #8b8a93; margin-right: 4px; }
  .k-pages { display: flex; gap: 4px; flex-wrap: wrap; }
  .k-pages a, .k-pages span { min-width: 40px; height: 40px; display: inline-flex; align-items: center; justify-content: center; border-radius: var(--r); color: #1c1c22; text-decoration: none; border: 1px solid #ddd8cc; background: #fff; padding: 0 8px; }
  .k-pages a:hover, .k-pages a.is-hover { border-color: #1c1c22; }
  .k-pages a[aria-current] { background: var(--k); color: #fff; border-color: var(--k); font-weight: 700; }
  .k-pages .is-disabled { color: #a3a1a8; background: #f6f5f1; }
  .k-prog { width: min(100%, 360px); } .k-prog .tr { height: 8px; background: #e7e4dc; border-radius: 4px; overflow: hidden; margin-top: 6px; }
  .k-prog .fl { height: 100%; background: var(--k); border-radius: 4px; transition: width 300ms; }
  .k-prog.ind .fl { width: 35% !important; animation: ind 1.3s ease-in-out infinite; } @keyframes ind { from { transform: translateX(-100%); } to { transform: translateX(300%); } }
  .k-steps { display: flex; gap: 6px; margin-top: 14px; font-size: 12px; } .k-steps span { flex: 1; border-top: 4px solid #e7e4dc; padding-top: 4px; color: var(--mut); } .k-steps span.done { border-color: var(--k); color: #1c1c22; } .k-steps span.cur { border-color: var(--k); font-weight: 700; color: #1c1c22; }
  .k-tbl { border-collapse: collapse; width: min(100%, 460px); font-size: 14px; background: #fff; }
  .k-tbl th, .k-tbl td { padding: 10px 12px; border-bottom: 1px solid #e7e4dc; text-align: left; }
  .k-tbl th { font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--mut); }
  .k-tbl td.n { text-align: right; font-variant-numeric: tabular-nums; }
  .k-tbl tbody tr:hover, .k-tbl tr.is-hover { background: #f6f5f1; } .k-tbl tr.is-selected { background: var(--k-soft); }
  .k-empty { text-align: center; width: min(100%, 360px); padding: 28px; border: 1.5px dashed #c9c3b5; border-radius: 10px; background: #fff; }
  .k-empty svg { width: 40px; height: 40px; color: #8b8a93; } .k-empty b { display: block; font-size: 17px; margin: 10px 0 4px; } .k-empty p { margin: 0 0 16px; color: var(--mut); font-size: 14px; }
  .k-skel { width: min(100%, 320px); display: flex; gap: 12px; padding: 16px; background: #fff; border: 1px solid #ddd8cc; border-radius: 8px; }
  .comp-panels { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }
  .comp-panels .pane { background: #fff; border: 1px solid #ddd8cc; padding: 20px; min-height: 200px; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 12px; color-scheme: light; }
  .comp-notes { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-top: 16px; font-size: 13px; }
  .comp-notes h4 { font-size: 11px; text-transform: uppercase; letter-spacing: .1em; color: var(--ink-3); margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }
  .comp-notes p { margin: 0; color: var(--ink-2); }
  @media (max-width: 900px) { .comp-panels, .comp-notes { grid-template-columns: 1fr; } }
  .state-btns { display: flex; flex-wrap: wrap; gap: 4px; }
  .state-btns button[disabled] { opacity: .35; cursor: not-allowed; }

  /* Forms lab */
  .ff { background: #fff; color: #1c1c22; padding: 24px; border: 1px solid #ddd8cc; font: 15px/1.45 "Instrument Sans", sans-serif; max-width: 520px; margin: 0 auto; }
  .ff h5 { margin: 0 0 16px; font-size: 20px; }
  .ff .row { display: flex; gap: 8px; flex-wrap: wrap; }
  .ff .row > * { flex: 1 1 140px; }
  .ff fieldset { border: 0; padding: 0; margin: 0 0 20px; }
  .ff legend { font-weight: 700; font-size: 16px; padding: 0; margin-bottom: 12px; }
  .ff .fd { margin-bottom: 16px; display: flex; flex-direction: column; gap: 6px; }
  .ff label { font-weight: 600; font-size: 14px; }
  .ff .opt { font-weight: 400; color: #5b5a63; }
  .ff .req { color: #b3261e; }
  .ff input, .ff select, .ff textarea { height: 44px; border: 1.5px solid #8b8a93; border-radius: 6px; padding: 0 12px; font: inherit; background: #fff; color: #1c1c22; width: 100%; }
  .ff textarea { height: 96px; padding: 10px 12px; }
  .ff input::placeholder { color: #8b8a93; }
  .ff .hint { font-size: 13px; color: #5b5a63; }
  .ff .bad-err { color: #e05a50; font-size: 12px; }
  .ff.bad input { border: 1px solid #c9c7c0; border-radius: 2px; height: 30px; margin-bottom: 4px; }
  .ff.bad .fd { margin-bottom: 4px; gap: 0; }
  .ff .sub { margin-top: 8px; }
  .ff input[aria-invalid="true"] { border-color: #b3261e; border-width: 2px; }
  .ff .errm { display: flex; gap: 6px; color: #b3261e; font-size: 13px; font-weight: 600; } .ff .errm svg { width: 16px; height: 16px; flex: none; margin-top: 2px; }
  .ff .summary { border: 2px solid #b3261e; padding: 12px 16px; margin-bottom: 16px; border-radius: 6px; }
  .ff .summary h6 { margin: 0 0 6px; font-size: 15px; color: #b3261e; } .ff .summary ul { margin: 0; padding-left: 18px; } .ff .summary a { color: #b3261e; }
  .ff .okm { display: flex; gap: 6px; color: #1d6b3f; font-size: 13px; } .ff .okm svg { width: 16px; height: 16px; }
  .req-list { list-style: none; padding: 0; margin: 4px 0 0; font-size: 13px; } .req-list li { display: flex; gap: 6px; align-items: center; color: #5b5a63; } .req-list li.met { color: #1d6b3f; } .req-list svg { width: 14px; height: 14px; }

  /* Motion */
  .mo-track { position: relative; height: 56px; background: #fff; border: 1px solid #ddd8cc; margin-bottom: 8px; border-radius: 4px; }
  .mo-ball { position: absolute; top: 12px; left: 12px; width: 32px; height: 32px; border-radius: 50%; background: #1f2a8a; }
  .mo-track.go .mo-ball { left: calc(100% - 44px); }
  .mo-lbl { position: absolute; right: 8px; top: 4px; font: 10px var(--f-mono); color: #5b5a63; }
  .mo-curve { width: 100%; max-width: 220px; height: auto; background: #fff; border: 1px solid #ddd8cc; }
  .mo-gal { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
  .mo-card { background: #fff; color: #1c1c22; border: 1px solid #ddd8cc; padding: 16px; min-height: 160px; display: flex; flex-direction: column; gap: 10px; font: 14px "Instrument Sans", sans-serif; }
  .mo-card > span { font: 10px var(--f-mono); text-transform: uppercase; letter-spacing: .08em; color: #5b5a63; }
  .mo-stage { --d: 250ms; --e: cubic-bezier(.2,.7,.2,1); }
  .mo-stage .mb { transition: transform calc(var(--d) * .4) var(--e), background var(--d) var(--e); }
  .mo-stage .mb:active { transform: scale(.95); }
  .mo-stage .mb.done { background: #1d6b3f; border-color: #1d6b3f; }
  .mo-acc-p { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--d) var(--e); } .mo-acc-p > div { overflow: hidden; } .mo-acc-p.open { grid-template-rows: 1fr; }
  .mo-sw { width: 52px; height: 30px; border-radius: 15px; background: #c9c7c0; position: relative; border: 0; cursor: pointer; transition: background var(--d) var(--e); }
  .mo-sw::after { content: ""; position: absolute; left: 3px; top: 3px; width: 24px; height: 24px; border-radius: 50%; background: #fff; transition: transform var(--d) var(--e); box-shadow: 0 1px 3px rgb(0 0 0 / .3); }
  .mo-sw[aria-checked="true"] { background: #1f2a8a; } .mo-sw[aria-checked="true"]::after { transform: translateX(22px); }
  .mo-load { display: flex; gap: 6px; } .mo-load i { width: 10px; height: 10px; border-radius: 50%; background: #1f2a8a; animation: mopulse calc(var(--d) * 4) var(--e) infinite; } .mo-load i:nth-child(2) { animation-delay: calc(var(--d) * .5); } .mo-load i:nth-child(3) { animation-delay: var(--d); }
  @keyframes mopulse { 0%, 100% { opacity: .25; transform: scale(.8); } 50% { opacity: 1; transform: none; } }
  .mo-in { height: 40px; border: 1.5px solid #8b8a93; border-radius: 6px; padding: 0 10px; width: 100%; font: inherit; }
  .mo-in.shake { animation: shake calc(var(--d) * 1.4) var(--e); border-color: #b3261e; }
  @keyframes shake { 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
  .mo-modal-area { position: relative; height: 110px; background: #f1efe9; border-radius: 6px; overflow: hidden; }
  .mo-modal { position: absolute; left: 12%; right: 12%; top: 18px; background: #fff; border-radius: 8px; padding: 12px; box-shadow: 0 10px 30px rgb(0 0 0 / .2); opacity: 0; transform: translateY(12px) scale(.97); transition: opacity var(--d) var(--e), transform var(--d) var(--e); pointer-events: none; font-size: 13px; }
  .mo-modal.open { opacity: 1; transform: none; }
  .mo-nav { position: relative; display: flex; border-bottom: 1px solid #ddd8cc; }
  .mo-nav button { flex: 1; background: none; border: 0; padding: 8px; min-height: 40px; cursor: pointer; font: inherit; color: #1c1c22; }
  .mo-nav .bar { position: absolute; bottom: -1px; height: 3px; background: #1f2a8a; transition: left var(--d) var(--e), width var(--d) var(--e); }
  .mo-bad { display: flex; gap: 10px; align-items: center; }
  .mo-bad i { width: 18px; height: 18px; background: #c8391a; border-radius: 50%; animation: bounce .5s ease-in-out infinite alternate; }
  .mo-bad.paused i { animation-play-state: paused; }
  @keyframes bounce { to { transform: translateY(-12px) scale(1.2); } }

  /* A11y */
  .kb-demo { background: #fff; color: #1c1c22; border: 1px solid #ddd8cc; padding: 20px; font: 14px "Instrument Sans", sans-serif; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; position: relative; }
  .kb-demo > * { min-height: 44px; border: 1.5px solid #1f2a8a; border-radius: 6px; background: #fff; color: #1f2a8a; font: inherit; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; position: relative; }
  .kb-demo > *:focus-visible { outline: 3px solid #c8391a; outline-offset: 2px; }
  .kb-demo.no-focus > *:focus, .kb-demo.no-focus > *:focus-visible { outline: none; }
  .kb-demo .ord { position: absolute; top: -8px; left: -8px; width: 20px; height: 20px; border-radius: 50%; background: #1c1c22; color: #fff; font: 600 10px/20px var(--f-mono); text-align: center; }
  .kb-log { font: 12px var(--f-mono); }
  .rz-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .rz-card { background: #fff; color: #1c1c22; border: 1px solid #ddd8cc; font-family: "Instrument Sans", sans-serif; padding: 16px; }
  .rz-card.fixed { height: 150px; overflow: hidden; } .rz-card.fixed .rzb { white-space: nowrap; height: 32px; width: 120px; overflow: hidden; }
  .rz-card h6 { margin: 0 0 6px; font-size: 1.15em; } .rz-card p { margin: 0 0 10px; }
  .rz-card .rzb { display: inline-flex; align-items: center; justify-content: center; background: #1f2a8a; color: #fff; border-radius: 6px; padding: .5em 1em; font-weight: 600; }
  @media (max-width: 640px) { .rz-wrap { grid-template-columns: 1fr; } }
  .alt-img { width: 100%; max-width: 360px; aspect-ratio: 16/10; display: block; }
  .a11y-demo { background: #fff; color: #1c1c22; border: 1px solid #ddd8cc; padding: 20px; font: 15px "Instrument Sans", sans-serif; position: relative; }
  .a11y-demo .hd { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
  .a11y-demo input { height: 34px; border: 1px solid #ddd; border-radius: 4px; padding: 0 8px; font: inherit; width: 100%; }
  .a11y-demo .ib { width: 20px; height: 20px; border: 0; background: none; padding: 0; color: #8b8a93; cursor: pointer; display: inline-flex; }
  .a11y-demo .ib svg { width: 16px; height: 16px; }
  .sr-tree { font: 12px/1.7 var(--f-mono); background: var(--paper-2); padding: 12px 14px; white-space: pre-wrap; margin: 0; color: var(--ink); }
  `);

  /* ===================================================================== 09 */
  const ALL_STATES = ['default', 'hover', 'focus', 'active', 'selected', 'disabled', 'loading', 'success', 'error'];
  const cls = (s) => (s === 'default' ? '' : ' is-' + s);
  const COMPS = {
    button: { n: 'Button', st: ['default', 'hover', 'focus', 'active', 'disabled', 'loading', 'success', 'error'],
      r: (s) => `<button type="button" class="k-btn k-ring${cls(s)}" ${s === 'disabled' ? 'disabled' : ''} ${s === 'loading' ? 'aria-busy="true"' : ''}>${s === 'loading' ? icon('loader-circle', 'k-spin') + ' Saving…' : s === 'success' ? icon('check') + ' Saved' : s === 'error' ? icon('rotate-ccw') + ' Retry' : 'Save changes'}</button>`,
      use: 'Use for actions (submit, save, open). Use a link for navigation to another page.', a11y: 'Use a native <code>&lt;button&gt;</code>. Keep the label when loading (announce with aria-busy or a live region). Disabled buttons are skipped by keyboard and often unexplained — consider keeping it enabled and showing why it cannot proceed.', err: 'Several primary buttons in one view; vague labels like “Submit” or “OK”; disabled states with no explanation.' },
    card: { n: 'Card', st: ['default', 'hover', 'focus', 'selected', 'loading'],
      r: (s) => s === 'loading' ? `<div class="k-card" aria-busy="true" aria-label="Loading course"><div class="im sk"></div><div class="bd"><div class="sk" style="height:16px;width:70%;margin-bottom:8px"></div><div class="sk" style="height:12px;width:40%"></div></div></div>` : `<a href="#" onclick="return false" class="k-card k-ring${cls(s)}" ${s === 'selected' ? 'aria-current="true"' : ''}><div class="im"></div><div class="bd"><b>Motion for interfaces</b><small>6 lessons · Beginner</small></div></a>`,
      use: 'Use to group heterogeneous content about one subject that links to more detail. Do not wrap everything in cards — lists and plain sections are often clearer.', a11y: 'If the whole card is clickable, make one link (usually the title) and extend its hit area with CSS, so screen readers do not hear the entire card as a single long link.', err: 'Cards inside cards; cards with several competing links; hover effects that are the only sign of interactivity.' },
    nav: { n: 'Navigation bar', st: ['default', 'hover', 'focus', 'selected'],
      r: (s) => `<nav class="k-nav" aria-label="Main"><b>Atelier</b><a href="#" onclick="return false" class="k-ring${s === 'hover' ? ' is-hover' : ''}${s === 'focus' ? ' is-focus' : ''}">Courses</a><a href="#" onclick="return false" class="k-ring${s === 'selected' ? ' is-selected' : ''}" ${s !== 'selected' ? 'aria-current="page"' : 'aria-current="page"'}>Journal</a><a href="#" onclick="return false" class="k-ring">About</a></nav>`,
      use: 'Top-level destinations, ideally 3–7. Highlight the current section.', a11y: 'Wrap in <code>&lt;nav&gt;</code> with a label; mark the current page with <code>aria-current="page"</code> as well as a visual style that does not rely on colour alone.', err: 'Hover-only dropdowns; current page shown by colour alone; icons without labels.' },
    sidebar: { n: 'Sidebar', st: ['default', 'hover', 'focus', 'selected'],
      r: (s) => `<nav class="k-side" aria-label="Project">${[['layout-dashboard', 'Overview'], ['folder', 'Files'], ['message-square', 'Feedback'], ['settings', 'Settings']].map(([i, l], k) => `<a href="#" onclick="return false" class="k-ring${k === 1 && s === 'hover' ? ' is-hover' : ''}${k === 2 && s === 'focus' ? ' is-focus' : ''}" ${k === 0 ? 'aria-current="page"' : ''}>${icon(i)} ${l}</a>`).join('')}</nav>`,
      use: 'Secondary or app-level navigation with many sections. Collapsible on small screens.', a11y: 'Same as navigation: landmark, label, aria-current. Collapsed icon-only sidebars need accessible names and tooltips.', err: 'Too many items without grouping; deep nesting; collapsing to icons nobody recognises.' },
    input: { n: 'Input field', st: ['default', 'hover', 'focus', 'disabled', 'loading', 'success', 'error'],
      r: (s) => `<div class="k-field"><label for="k-email">Email address</label><span class="hint" id="k-email-h">We will send your receipt here.</span><input id="k-email" class="k-in${cls(s)}" type="email" value="${s === 'error' ? 'sam@ulster' : s === 'success' || s === 'loading' ? 'sam@ulster.ac.uk' : ''}" ${s === 'disabled' ? 'disabled' : ''} ${s === 'error' ? 'aria-invalid="true"' : ''} aria-describedby="k-email-h${s === 'error' || s === 'success' ? ' k-email-m' : ''}">${s === 'error' ? `<span class="k-msg err" id="k-email-m">${icon('circle-alert')} Enter an email address in the format name@example.com</span>` : s === 'success' ? `<span class="k-msg ok" id="k-email-m">${icon('circle-check')} Email address verified</span>` : s === 'loading' ? `<span class="k-msg" style="color:#5b5a63">${icon('loader-circle', 'k-spin')} Checking…</span>` : ''}</div>`,
      use: 'Single-line free text. Match the width to the expected answer and use the correct <code>type</code> and <code>autocomplete</code>.', a11y: 'Visible <code>&lt;label&gt;</code> linked with <code>for</code>/<code>id</code>; hints and errors linked with <code>aria-describedby</code>; <code>aria-invalid</code> on error. Borders need 3:1 contrast.', err: 'Placeholder instead of a label; errors shown only by a red border; tiny fields.' },
    check: { n: 'Checkbox & radio', st: ['default', 'hover', 'focus', 'selected', 'disabled', 'error'],
      r: (s) => `<fieldset style="border:0;padding:0;margin:0"><legend class="k-lbl" style="margin-bottom:8px">Notify me about</legend>${['New feedback', 'Deadlines'].map((l, i) => `<label class="k-check${i === 0 && s === 'hover' ? ' is-hover' : ''}"><input type="checkbox" class="${i === 0 && s === 'focus' ? 'is-focus' : ''}" ${s === 'selected' || i === 1 ? 'checked' : ''} ${s === 'disabled' ? 'disabled' : ''} ${s === 'error' ? 'aria-invalid="true" aria-describedby="k-ce"' : ''}> ${l}</label>`).join('')}${s === 'error' ? `<span class="k-msg err" id="k-ce">${icon('circle-alert')} Select at least one option</span>` : ''}</fieldset>`,
      use: 'Checkboxes for independent on/off choices or multiple selection; radios for exactly one choice from a small set.', a11y: 'Group with <code>&lt;fieldset&gt;</code> and <code>&lt;legend&gt;</code>. The whole label should be clickable. Native inputs come with keyboard support for free.', err: 'Custom checkboxes built from divs; tiny click areas; using a checkbox for an action that happens immediately (use a switch).' },
    select: { n: 'Select menu', st: ['default', 'hover', 'focus', 'active', 'disabled', 'error'],
      r: (s) => `<div class="k-field"><label for="k-sel">Year of study</label><select id="k-sel" class="k-in k-sel${cls(s)}" ${s === 'disabled' ? 'disabled' : ''} ${s === 'error' ? 'aria-invalid="true"' : ''}><option>${s === 'error' ? 'Choose…' : 'Year 2'}</option><option>Year 1</option><option>Year 3</option></select>${s === 'active' ? `<div class="k-menu" aria-hidden="true"><div>Year 1</div><div class="on">Year 2</div><div>Year 3</div><div>Placement</div></div>` : ''}${s === 'error' ? `<span class="k-msg err">${icon('circle-alert')} Select your year of study</span>` : ''}</div>`,
      use: 'Choosing one option from a long list (roughly 7+). For fewer options, radios show all choices at once.', a11y: 'Native <code>&lt;select&gt;</code> is accessible on every platform and uses the device’s own picker on mobile. Custom dropdowns need the full ARIA listbox/combobox pattern.', err: 'Selects for 2–3 options; long unsorted lists; custom menus without keyboard support.' },
    search: { n: 'Search field', st: ['default', 'focus', 'active', 'loading', 'error'],
      r: (s) => `<div class="k-field" role="search"><label for="k-q" class="sr">Search courses</label><div class="k-search">${icon('search', 'lead')}<input id="k-q" type="search" class="k-in${s === 'focus' || s === 'active' ? ' is-focus' : ''}" placeholder="Search courses" value="${s === 'active' || s === 'loading' || s === 'error' ? 'typog' : ''}"></div>${s === 'active' ? `<div class="k-menu"><div class="on"><b>Typog</b>raphy basics</div><div><b>Typog</b>raphic scale</div></div>` : s === 'loading' ? `<span class="k-msg" style="color:#5b5a63">${icon('loader-circle', 'k-spin')} Searching…</span>` : s === 'error' ? `<span class="k-msg err">${icon('circle-alert')} No courses match “typog”. Check the spelling or browse all courses.</span>` : ''}</div>`,
      use: 'Essential for large content sets. Place it where people expect (top of page) and keep it visible when search is the main task.', a11y: 'Give the field a label (visually hidden is acceptable if the icon and placeholder make purpose clear). Announce result counts with a live region.', err: 'Search hidden behind an icon on desktop; clearing results on blur; “no results” with no next step.' },
    tabs: { n: 'Tabs', st: ['default', 'hover', 'focus', 'selected', 'disabled'],
      r: (s) => `<div class="k-tabs" role="tablist" aria-label="Project">${['Brief', 'Research', 'Prototype', 'Archive'].map((l, i) => `<button type="button" role="tab" class="k-tab k-ring${i === 1 && s === 'hover' ? ' is-hover' : ''}${i === 1 && s === 'focus' ? ' is-focus' : ''}${i === 1 && s === 'selected' ? ' is-selected' : ''}" aria-selected="${i === 0 && s !== 'selected'}" ${i === 3 && s === 'disabled' ? 'disabled' : ''}>${l}</button>`).join('')}</div>`,
      use: 'Switching between related views of the same object, at the same level. Not for sequential steps (use a stepper).', a11y: 'Follow the ARIA tabs pattern: <code>tablist</code>/<code>tab</code>/<code>tabpanel</code>, arrow keys move between tabs, Tab moves into the panel.', err: 'Tabs used as main navigation; too many tabs that wrap; selected tab shown only by colour.' },
    accordion: { n: 'Accordion', st: ['default', 'hover', 'focus', 'selected', 'disabled'],
      r: (s) => `<div class="k-acc">${['What will I learn?', 'How is it assessed?', 'Do I need software?'].map((q, i) => `<div><h6 style="margin:0;font-size:inherit"><button type="button" class="k-ring${i === 0 && s === 'hover' ? ' is-hover' : ''}${i === 0 && s === 'focus' ? ' is-focus' : ''}" aria-expanded="${i === 0 && s === 'selected'}" ${i === 2 && s === 'disabled' ? 'disabled' : ''} data-acc>${q}${icon('chevron-down')}</button></h6>${i === 0 && s === 'selected' ? '<div class="pn">Typography, layout, colour and accessibility through weekly studio projects.</div>' : ''}</div>`).join('')}</div>`,
      use: 'Long pages of secondary content people scan for one answer (FAQs). Avoid for content most people need — hiding it adds clicks.', a11y: 'Headings containing buttons with <code>aria-expanded</code>. Content must be reachable when expanded and not hidden from search (consider <code>&lt;details&gt;</code>).', err: 'Accordions for essential content; nested accordions; whole-panel animation that is slow.' },
    alert: { n: 'Alerts & notifications', st: ['default', 'success', 'error', 'loading'],
      r: (s) => ({ default: `<div class="k-alert info" role="status">${icon('info')}<span><b>New brief available</b>The wayfinding brief has been published.</span></div><div class="k-alert warn">${icon('triangle-alert')}<span><b>Deadline tomorrow</b>Submit by 17:00 on Friday.</span></div>`, success: `<div class="k-alert ok" role="status">${icon('circle-check')}<span><b>Submission received</b>We emailed a confirmation receipt.</span></div>`, error: `<div class="k-alert err" role="alert">${icon('circle-x')}<span><b>Upload failed</b>The file is larger than 50MB. Compress it or upload a link instead.</span></div>`, loading: `<div class="k-alert info" role="status">${icon('loader-circle', 'k-spin')}<span><b>Uploading 3 files…</b>You can keep working while this finishes.</span></div>` }[s]),
      use: 'Communicate system status. Match urgency: inline messages for context, banners for page-level state, toasts for brief confirmations.', a11y: 'Use <code>role="status"</code> (polite) or <code>role="alert"</code> (assertive, errors) so screen readers announce changes. Icon + text + colour, never colour alone. Do not auto-dismiss errors.', err: 'Toasts that vanish before they can be read; error messages that blame the user; colour-only status.' },
    modal: { n: 'Modal dialog', st: ['default', 'focus', 'loading', 'error'],
      r: (s) => `<div class="k-modal-wrap"><div class="k-modal" role="dialog" aria-modal="true" aria-labelledby="k-mt"><button type="button" class="x k-ring${s === 'focus' ? ' is-focus' : ''}" aria-label="Close">${icon('x')}</button><h6 id="k-mt">Delete “Grid study”?</h6>${s === 'error' ? `<div class="k-msg err" style="margin-bottom:12px">${icon('circle-alert')} Could not delete — you are offline. Try again when connected.</div>` : '<p>This removes the project and its 14 files. You cannot undo this.</p>'}<div class="acts"><button type="button" class="k-btn" style="background:#fff;color:var(--k)">Cancel</button><button type="button" class="k-btn" style="background:#b3261e;border-color:#b3261e" ${s === 'loading' ? 'aria-busy="true"' : ''}>${s === 'loading' ? icon('loader-circle', 'k-spin') + ' Deleting…' : 'Delete project'}</button></div></div></div>`,
      use: 'Interrupt only for decisions that must be made now (confirm destructive actions, critical input). Prefer inline or non-modal patterns otherwise.', a11y: 'Use native <code>&lt;dialog&gt;</code> with <code>showModal()</code>: focus moves inside, background is inert, Escape closes, focus returns to the trigger.', err: 'Modals on page load; modals opening modals; vague buttons (“Yes”/“No”) — name the action.' },
    tooltip: { n: 'Tooltip', st: ['default', 'hover', 'focus'],
      r: (s) => `<span class="k-tip-wrap"><button type="button" class="k-btn k-ring${s === 'focus' ? ' is-focus' : ''}" aria-describedby="k-tip" style="background:#fff;color:var(--k)">${icon('copy')} Copy link</button><span class="k-tip${s !== 'default' ? ' is-shown' : ''}" role="tooltip" id="k-tip">Copies a shareable URL</span></span>`,
      use: 'Brief supplementary text for a control. Never put essential information only in a tooltip.', a11y: 'Show on hover <em>and</em> keyboard focus; dismissible with Escape; hoverable (1.4.13). Link with <code>aria-describedby</code>.', err: 'Tooltips on non-focusable elements; tooltips as the only label for icons on touch devices.' },
    crumbs: { n: 'Breadcrumbs', st: ['default', 'hover', 'focus'],
      r: (s) => `<nav class="k-crumbs" aria-label="Breadcrumb"><ol><li><a href="#" onclick="return false" class="k-ring${s === 'hover' ? ' is-hover' : ''}">Home</a></li><li><a href="#" onclick="return false" class="k-ring${s === 'focus' ? ' is-focus' : ''}">Courses</a></li><li><a href="#" onclick="return false" class="k-ring">Design</a></li><li><span aria-current="page">Interaction Design BDes</span></li></ol></nav>`,
      use: 'Show location in a hierarchy of three or more levels and allow moving up.', a11y: '<code>nav</code> with <code>aria-label="Breadcrumb"</code>, an ordered list, and <code>aria-current="page"</code> on the last item. Separators should be decorative (CSS).', err: 'Breadcrumbs that show history instead of hierarchy; current page as a link.' },
    pages: { n: 'Pagination', st: ['default', 'hover', 'focus', 'selected', 'disabled'],
      r: (s) => `<nav aria-label="Pagination"><div class="k-pages"><${s === 'disabled' ? 'span class="is-disabled" aria-disabled="true"' : 'a href="#" onclick="return false" class="k-ring"'}>${icon('chevron-left')}<span class="sr">Previous</span></${s === 'disabled' ? 'span' : 'a'}><a href="#" onclick="return false" class="k-ring" ${s !== 'selected' ? 'aria-current="page"' : ''}>1</a><a href="#" onclick="return false" class="k-ring${s === 'hover' ? ' is-hover' : ''}${s === 'focus' ? ' is-focus' : ''}" ${s === 'selected' ? 'aria-current="page"' : ''}>2</a><a href="#" onclick="return false" class="k-ring">3</a><span aria-hidden="true" style="border:0">…</span><a href="#" onclick="return false" class="k-ring">12</a><a href="#" onclick="return false" class="k-ring">${icon('chevron-right')}<span class="sr">Next</span></a></div></nav>`,
      use: 'Large result sets where people need to return to a position. Infinite scroll suits casual browsing but breaks footers and “back”.', a11y: 'Landmark with label, <code>aria-current</code> on the current page, accessible names for previous/next. Targets ≥ 24px (40px here).', err: 'Tiny page numbers; no indication of total; disabled controls that look clickable.' },
    progress: { n: 'Progress indicators', st: ['default', 'loading', 'success', 'error'],
      r: (s) => `<div class="k-prog${s === 'loading' ? ' ind' : ''}"><div style="display:flex;justify-content:space-between;font-size:14px"><b id="k-pl">${s === 'success' ? 'Upload complete' : s === 'error' ? 'Upload paused' : 'Uploading portfolio.pdf'}</b><span>${s === 'loading' ? '' : s === 'success' ? '100%' : '64%'}</span></div><div class="tr" role="progressbar" aria-labelledby="k-pl" ${s === 'loading' ? '' : `aria-valuenow="${s === 'success' ? 100 : 64}" aria-valuemin="0" aria-valuemax="100"`}><div class="fl" style="width:${s === 'success' ? 100 : 64}%;${s === 'success' ? 'background:var(--ok)' : s === 'error' ? 'background:var(--err)' : ''}"></div></div>${s === 'error' ? `<span class="k-msg err" style="margin-top:6px">${icon('wifi-off')} Connection lost. We will resume automatically.</span>` : ''}<div class="k-steps"><span class="done">Details</span><span class="cur">Upload</span><span>Review</span></div></div>`,
      use: 'Determinate bars when progress is measurable; indeterminate spinners for short unknown waits (under ~4s); steppers for multi-step flows.', a11y: '<code>role="progressbar"</code> with value attributes (or native <code>&lt;progress&gt;</code>). Announce completion with a live region. Avoid flashing.', err: 'Spinners for long waits with no explanation; progress bars that jump backwards.' },
    table: { n: 'Table', st: ['default', 'hover', 'selected', 'loading'],
      r: (s) => `<table class="k-tbl"><caption class="sr">Assessment marks</caption><thead><tr><th scope="col">Project</th><th scope="col">Due</th><th scope="col" class="n">Mark</th></tr></thead><tbody>${s === 'loading' ? [1, 2, 3].map(() => '<tr><td><div class="sk" style="height:12px;width:80%"></div></td><td><div class="sk" style="height:12px;width:60%"></div></td><td><div class="sk" style="height:12px;width:40%;margin-left:auto"></div></td></tr>').join('') : [['Type poster', '12 Oct', '68'], ['Grid study', '2 Nov', '74'], ['Colour report', '30 Nov', '71']].map((r, i) => `<tr class="${i === 1 && s === 'hover' ? 'is-hover' : ''}${i === 1 && s === 'selected' ? 'is-selected' : ''}" ${i === 1 && s === 'selected' ? 'aria-selected="true"' : ''}><td>${r[0]}</td><td>${r[1]}</td><td class="n">${r[2]}</td></tr>`).join('')}</tbody></table>`,
      use: 'Comparing structured data across rows and columns. Right-align numbers and use tabular figures.', a11y: 'Real <code>&lt;table&gt;</code> markup with <code>&lt;th scope&gt;</code> and a caption. On small screens, allow horizontal scrolling of the table rather than breaking it into unlabelled blocks.', err: 'Tables built from divs; centred numbers; zebra striping so strong it competes with data.' },
    empty: { n: 'Empty state', st: ['default'],
      r: () => `<div class="k-empty">${icon('folder-open')}<b>No projects yet</b><p>Projects you create or are invited to will appear here.</p><button type="button" class="k-btn k-ring">${icon('plus')} Create a project</button></div>`,
      use: 'Whenever a view can have no content: first use, no results, cleared inbox. Explain what belongs here and offer the next step.', a11y: 'Make the message real text (not just an illustration) and keep the primary action focusable.', err: 'Blank screens; “No data”; illustrations without guidance.' },
    loading: { n: 'Loading state', st: ['loading'],
      r: () => `<div class="k-skel" aria-busy="true" aria-label="Loading messages"><div class="sk" style="width:44px;height:44px;border-radius:50%;flex:none"></div><div style="flex:1;display:flex;flex-direction:column;gap:8px"><div class="sk" style="height:14px;width:60%"></div><div class="sk" style="height:12px;width:90%"></div><div class="sk" style="height:12px;width:75%"></div></div></div>`,
      use: 'Skeleton screens for content with a known layout; spinners for actions; progress bars for long tasks. Show nothing for waits under ~300ms to avoid flicker.', a11y: 'Set <code>aria-busy</code> on the region and announce when loaded. Respect reduced motion for shimmer animations.', err: 'Full-screen spinners blocking everything; skeletons that do not match the final layout (layout shift).' },
  };
  chapter({
    n: '09', title: 'Components and Design Patterns', short: 'Components', minutes: 50, labs: 2,
    summary: 'An interactive component library: 19 components, every state, usage and accessibility notes.',
    intro: 'Components are the vocabulary of interfaces. A good component is not one picture — it is a family of states, each designed, each accessible, each documented. Here you can inspect, customise and stress-test them.',
    objectives: ['Name the states a component needs and why each exists', 'Customise components with tokens and observe system-wide effects', 'Choose the appropriate component for a task', 'Describe accessibility requirements for common components', 'Recognise common component design mistakes'],
    sections: [
      { title: 'Components, patterns and states', html: () => prose(`<p>Brad Frost’s <em>Atomic Design</em> describes a progression from small parts to whole pages: <strong>atoms</strong> (a label, an input) combine into <strong>molecules</strong> (a form field), then <strong>organisms</strong> (a sign-in form), <strong>templates</strong> and <strong>pages</strong>. A <strong>pattern</strong> is a recurring solution to a problem — “progressive disclosure”, “inline validation” — that may use several components.</p><p>Every interactive component needs designed <strong>states</strong>. Missing states are where interfaces feel broken: a button with no focus state is unusable by keyboard; a form with no error state leaves people stuck.</p>`) +
          lab({ id: 'lab-comp', num: '9.1', title: 'Component library', lead: 'Choose a component and a state. The right-hand version is live — hover, focus and click it.',
            controls: `<div class="ctl"><label for="cp-k">Component</label><select id="cp-k">${Object.entries(COMPS).map(([k, c]) => `<option value="${k}">${c.n}</option>`).join('')}</select></div><div class="ctl"><span class="lbl" id="cp-st-l">State</span><div class="state-btns chips" role="group" aria-labelledby="cp-st-l" id="cp-states">${ALL_STATES.map((s) => `<button type="button" class="chip" data-st="${s}">${s}</button>`).join('')}</div></div>` + UI.color({ id: 'cp-c', label: 'Brand colour', value: '#1f2a8a' }) + range({ id: 'cp-r', label: 'Corner radius', min: 0, max: 24, value: 6, unit: 'px' }) + seg({ name: 'cp-sz', label: 'Size', value: 44, options: [[32, 'Small'], [44, 'Medium'], [52, 'Large']] }),
            stage: `<div class="comp-panels kit" id="cp-kit"><div><span class="stage-label" id="cp-forced-l">Forced state</span><div class="pane" id="cp-forced"></div></div><div><span class="stage-label">Interactive (default)</span><div class="pane" id="cp-live"></div></div></div><div class="comp-notes" id="cp-notes"></div>`, why: '' }),
        init(root) {
          let state = 'default';
          const upd = () => {
            const k = $('#cp-k', root).value, c = COMPS[k];
            if (!c.st.includes(state)) state = c.st[0];
            $$('#cp-states .chip', root).forEach((b) => { const ok = c.st.includes(b.dataset.st); b.disabled = !ok; b.setAttribute('aria-pressed', b.dataset.st === state); });
            const kit = $('#cp-kit', root), brand = $('#cp-c', root).value;
            kit.style.setProperty('--k', brand); kit.style.setProperty('--k-soft', UI.col.mix(brand, '#ffffff', 0.88)); kit.style.setProperty('--r', num('cp-r') + 'px');
            const h = +radio(root, 'cp-sz'); kit.style.setProperty('--h', h + 'px'); kit.style.setProperty('--fs', (h <= 32 ? 13 : h >= 52 ? 17 : 15) + 'px');
            $('#cp-forced-l', root).textContent = `Forced state: ${state}`;
            $('#cp-forced', root).innerHTML = c.r(state).replace(/id="([^"]+)"/g, 'id="f-$1"').replace(/(for|aria-describedby|aria-labelledby)="([^"]+)"/g, (m, a, v) => `${a}="${v.split(' ').map((x) => 'f-' + x).join(' ')}"`);
            $('#cp-forced', root).setAttribute('inert', '');
            $('#cp-live', root).innerHTML = c.r(c.st.includes('default') ? 'default' : c.st[0]);
            $$('#cp-live [data-acc]', root).forEach((b) => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', open); const wrap = b.closest('div'); let p = wrap.querySelector('.pn'); if (open && !p) { p = document.createElement('div'); p.className = 'pn'; p.textContent = 'Answer content revealed by the accordion.'; wrap.appendChild(p); } else if (!open && p) p.remove(); }));
            $$('#cp-live [role="tab"]', root).forEach((t, i, all) => { t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1; t.addEventListener('click', () => all.forEach((x) => { x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1; })); t.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { let j = i; do { j = (j + d + all.length) % all.length; } while (all[j].disabled); all[j].focus(); all[j].click(); } }); });
            icons();
            $('#cp-notes', root).innerHTML = `<div><h4>${icon('circle-check')} When to use</h4><p>${c.use}</p></div><div><h4>${icon('accessibility')} Accessibility</h4><p>${c.a11y}</p></div><div><h4>${icon('triangle-alert')} Common mistakes</h4><p>${c.err}</p></div>`; icons();
            const sm = { default: 'The resting state — what people see before interacting. It must already signal that the element is interactive (shape, colour, underline).', hover: 'Hover confirms “this is interactive” for mouse users. It cannot be the only signal: touch screens have no hover.', focus: 'The focus state shows keyboard users where they are. WCAG 2.4.7 requires it to be visible; 2.4.11 (AA, new in 2.2) requires it not to be hidden behind other content. Here a 3px outline with offset is used.', active: 'Active (pressed) gives immediate tactile feedback that the press registered.', selected: 'Selected/current marks a persistent choice. Combine colour with another cue (weight, underline, fill, check) and expose it programmatically (aria-current, aria-selected, aria-expanded).', disabled: 'Disabled tells people an option exists but is unavailable. Disabled controls are exempt from contrast rules, so they can be hard to read — always explain <em>why</em> nearby.', loading: 'Loading reassures people that the system is working and prevents double submission.', success: 'Success closes the loop: the action worked. Keep it brief and specific.', error: 'Error states must explain what went wrong and how to fix it, in text — not by colour alone.' }[state];
            why(root, 'lab-comp', `<p><strong>${state[0].toUpperCase() + state.slice(1)}.</strong> ${sm}</p>`);
          };
          $$('#cp-states .chip', root).forEach((b) => (b.onclick = () => { state = b.dataset.st; upd(); }));
          $('#lab-comp', root).addEventListener('input', (e) => { if (!e.target.closest('#cp-live')) upd(); }); $('#lab-comp', root).addEventListener('change', (e) => { if (!e.target.closest('#cp-live')) upd(); }); upd();
        } },
      { title: 'Choosing the right component', html: () => prose(`<p>Many interface problems are component-choice problems: a dropdown for two options, a modal for a confirmation that could be undone, a toggle for something that needs a save button. Ask: <em>How many options? Does it apply immediately? Is it reversible? Does the user need to see all choices?</em></p>`) +
          lab({ id: 'lab-choose', num: '9.2', title: 'Which component fits?', lead: 'Pick the most appropriate component for each scenario.',
            stage: `<div style="display:grid;gap:16px;max-width:680px">${[
              ['Choose a delivery speed: Standard or Express.', ['Select menu', 'Radio buttons', 'Checkboxes'], 'Radio buttons', 'Two mutually exclusive options are best shown together: radios need no click to reveal choices.'],
              ['Turn on dark mode — it should apply immediately.', ['Checkbox + Save button', 'Toggle switch', 'Modal dialog'], 'Toggle switch', 'Switches represent an immediate on/off state change, like a physical light switch.'],
              ['Confirm permanently deleting an account with 4 years of work.', ['Toast notification', 'Inline undo link', 'Modal dialog'], 'Modal dialog', 'A destructive, irreversible action is one of the few good reasons to interrupt. If deletion could be undone, an undo link would be kinder.'],
              ['Select a country of residence.', ['Radio buttons', 'Select menu or autocomplete', 'Tabs'], 'Select menu or autocomplete', 'Around 200 options: a native select (or autocomplete for typing) keeps the page short.'],
            ].map(([q, o, a, w], i) => `<fieldset class="seg" style="border:1px solid var(--rule);padding:12px 16px;background:var(--surface)"><legend style="padding:0 4px;font-weight:600;font-size:var(--t-sm)">${q}</legend><div class="seg-opts" style="margin-top:8px">${o.map((x) => `<label><input type="radio" name="ch-${i}" value="${x}" data-a="${a}" data-w="${w}"><span>${x}</span></label>`).join('')}</div><div class="quiz-feedback" aria-live="polite"></div></fieldset>`).join('')}</div>` }),
        init(root) { $$('#lab-choose input', root).forEach((r) => r.addEventListener('change', () => { const f = r.closest('fieldset').querySelector('.quiz-feedback'); const ok = r.value === r.dataset.a; f.className = 'quiz-feedback ' + (ok ? 'ok' : 'no'); f.textContent = (ok ? 'Good choice. ' : `Better: ${r.dataset.a}. `) + r.dataset.w; })); } },
    ],
    challenge: { title: 'Specify a complete button component', brief: `<p>Write a specification for your own button component with three variants (primary, secondary, tertiary) and three sizes. For each, define every state from this chapter, the tokens it uses (colour, radius, height, padding, type), and its accessibility requirements. Use the component library to test your token choices.</p>`,
      solution: `<p>A strong spec includes a matrix of variant × state, with exact tokens (e.g. primary/hover = brand-700), focus styles that meet 3:1 against adjacent colours, minimum target sizes per size (32/44/52px), loading behaviour (keeps width, announces status), disabled guidance (prefer explaining over disabling) and content rules (verb-first labels, sentence case, no more than one primary per view).</p>` },
    reflect: ['Which states are missing from components in your current project?', 'When did a component choice make a task harder than it needed to be?', 'How would a design system benefit your next group project?'],
    takeaways: ['A component is a family of states.', 'Focus and error states are not optional.', 'Choose components by task, not by appearance.', 'Native HTML gives you accessibility for free.'],
    reading: [{ t: 'Atomic Design', a: 'Brad Frost', url: 'https://atomicdesign.bradfrost.com/' }, { t: 'ARIA Authoring Practices Guide — Patterns', a: 'W3C WAI', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/' }, { t: 'Inclusive Components', a: 'Heydon Pickering', url: 'https://inclusive-components.design/' }, { t: 'GOV.UK Design System — Components', a: 'Government Digital Service', url: 'https://design-system.service.gov.uk/components/' }, { t: 'The Component Gallery', a: 'Iain Bean — components across 90+ design systems', url: 'https://component.gallery/' }],
  });

  /* ===================================================================== 10 */
  const FORMS = {
    registration: { t: 'Create your account', f: [['First name', 'text', 'given-name', 1, 'Sam'], ['Last name', 'text', 'family-name', 1, 'Rivers'], ['Email address', 'email', 'email', 1, 'name@example.com', 'We will send a verification link'], ['Password', 'password', 'new-password', 1, '••••••••', 'At least 10 characters'], ['Phone number', 'tel', 'tel', 0, '07700 900000']], groups: [['Your name', [0, 1]], ['Account details', [2, 3, 4]]], cta: 'Create account' },
    checkout: { t: 'Delivery address', f: [['Full name', 'text', 'name', 1, ''], ['Address line 1', 'text', 'address-line1', 1, ''], ['Address line 2', 'text', 'address-line2', 0, ''], ['Town or city', 'text', 'address-level2', 1, ''], ['Postcode', 'text', 'postal-code', 1, 'BT15 1ED', 'For example, BT15 1ED'], ['Card number', 'text', 'cc-number', 1, '']], groups: [['Recipient', [0]], ['Address', [1, 2, 3, 4]], ['Payment', [5]]], cta: 'Pay £42.50' },
    contact: { t: 'Contact the course team', f: [['Your name', 'text', 'name', 1, ''], ['Email address', 'email', 'email', 1, ''], ['Student number', 'text', 'off', 0, '', '8 digits, on your student card'], ['Your question', 'textarea', 'off', 1, '']], groups: [['About you', [0, 1, 2]], ['Your enquiry', [3]]], cta: 'Send question' },
  };
  const FIXES = [['labels', 'Visible labels (not placeholders)'], ['group', 'Logical grouping'], ['size', 'Field size matches content'], ['req', 'Mark optional fields'], ['hints', 'Hints and formats'], ['space', 'Consistent spacing & size'], ['cta', 'Specific button label'], ['ac', 'autocomplete attributes']];
  chapter({
    n: '10', title: 'Forms and Interaction States', short: 'Forms', minutes: 45, labs: 2,
    summary: 'Labels, grouping, validation, error messages and keyboard-friendly forms.',
    intro: 'Forms are where interfaces ask for something — and where most of them fail. A well-designed form feels like a short, polite conversation. A poorly designed one feels like an interrogation in a language you do not speak.',
    objectives: ['Label, group and size fields so their purpose is obvious', 'Explain the limitations of placeholder text', 'Choose when to validate and write helpful error messages', 'Build errors that are accessible to screen reader users', 'Improve a poorly designed form step by step'],
    sections: [
      { title: 'Fix a broken form', html: () => prose(`<p>Start with a form that technically “works” and improve it one fix at a time. The automated checker under the form counts issues it can detect — notice how many problems it <em>cannot</em> detect.</p>`) +
          lab({ id: 'lab-ff', num: '10.1', title: 'Form improvement lab', lead: 'Choose a form and switch on each improvement.',
            controls: seg({ name: 'ff-k', label: 'Example form', value: 'registration', options: [['registration', 'Sign up'], ['checkout', 'Checkout'], ['contact', 'Contact']] }) + `<div class="ctl"><span class="lbl">Improvements</span>${FIXES.map(([k, l]) => toggle({ id: 'ff-' + k, label: l })).join('')}</div><div class="btn-row"><button class="btn small ghost" id="ff-all">All on</button><button class="btn small ghost" id="ff-none">All off</button></div>`,
            stage: `<div id="ff-out"></div><div class="readout" id="ff-audit" style="margin-top:12px"></div>`, why: '' }),
        init(root) {
          const render = () => {
            const k = radio(root, 'ff-k'), F = FORMS[k], on = (x) => $('#ff-' + x, root).checked;
            const field = (i) => {
              const [l, type, ac, req, ph, hint] = F.f[i], id = `ff-${k}-${i}`;
              const width = on('size') ? ({ 'postal-code': '10ch', 'cc-number': '22ch', tel: '18ch' }[ac] || (/off/.test(ac) && /Student/.test(l) ? '12ch' : '100%')) : '100%';
              const label = on('labels') ? `<label for="${id}">${l}${on('req') && !req ? ' <span class="opt">(optional)</span>' : ''}${!on('req') && req ? ' <span class="req">*</span>' : ''}</label>` : '';
              const h = on('hints') && hint ? `<span class="hint" id="${id}-h">${hint}</span>` : '';
              const attrs = `id="${id}" ${on('ac') ? `autocomplete="${ac}"` : ''} ${h ? `aria-describedby="${id}-h"` : ''} ${on('labels') ? (ph && on('hints') && /example|BT15|name@/.test(ph) ? '' : '') : `placeholder="${l}${req ? ' *' : ''}"`} ${req ? 'required' : ''} style="max-width:${width}"`;
              return `<div class="fd">${label}${h}${type === 'textarea' ? `<textarea ${attrs}></textarea>` : `<input type="${type === 'password' ? 'password' : type}" ${attrs}>`}</div>`;
            };
            let body = '';
            if (on('group')) body = F.groups.map(([lg, idx]) => `<fieldset><legend>${lg}</legend>${idx.length === 2 && k === 'registration' ? `<div class="row">${idx.map(field).join('')}</div>` : idx.map(field).join('')}</fieldset>`).join('');
            else body = F.f.map((_, i) => field(i)).join('');
            const cta = on('cta') ? F.cta : 'Submit';
            $('#ff-out', root).innerHTML = `<p class="sr">Preview of the practice form for visual comparison. It is not interactive; the issues are described after it.</p><form inert class="ff ${on('space') ? '' : 'bad'}" novalidate onsubmit="return false" aria-label="${F.t} (practice form)"><h5>${F.t}</h5>${!on('req') ? '<p style="font-size:12px;color:#8b8a93;margin:0 0 8px">* required</p>' : ''}${body}<button type="submit" class="dbtn sub" ${on('space') ? '' : 'style="padding:4px 10px;font-size:13px;border-radius:2px"'}>${cta}</button></form>`;
            const issues = UI.audit($('#ff-out', root));
            const fixes = FIXES.filter(([x]) => on(x)).length;
            $('#ff-audit', root).innerHTML = `Automated checker: <b>${issues.length} detectable issue${issues.length === 1 ? '' : 's'}</b> · Improvements applied: <b>${fixes}/${FIXES.length}</b>`;
            const m = [];
            if (!on('labels')) m.push('<strong>Placeholder-only labels</strong> vanish as soon as someone types, so people forget what a field was for — especially when reviewing or correcting. Placeholder text is usually low contrast and is not reliably announced as a label. The automated checker flags these.');
            if (!on('group')) m.push('Without grouping, a long form reads as one undifferentiated list. <code>&lt;fieldset&gt;</code> and <code>&lt;legend&gt;</code> chunk it into meaningful sections — for sighted and screen reader users alike.');
            if (!on('size')) m.push('Every field is full width. Field width is a hint: a short postcode box tells people a short answer is expected.');
            if (!on('req')) m.push('Asterisks need a legend and are easy to miss. If most fields are required, mark the <em>optional</em> ones instead — and question whether optional fields are needed at all.');
            if (!on('hints')) m.push('No format hints: people guess the postcode or password rules and fail validation. Hints before the field prevent errors rather than reporting them.');
            if (!on('space')) m.push('Inconsistent, cramped spacing and 30px fields with faint borders make the form feel fragile and hard to scan (and the borders fail 3:1 non-text contrast — something the checker does not test).');
            if (!on('cta')) m.push('“Submit” describes what the computer does. A specific label (“Create account”, “Pay £42.50”) tells people what will happen.');
            if (!on('ac')) m.push('Without <code>autocomplete</code>, browsers and password managers cannot fill fields — WCAG 1.3.5 (AA) requires it for personal data fields.');
            if (!m.length) m.push(`All eight improvements applied. The automated checker now finds ${issues.length} issue${issues.length === 1 ? '' : 's'} — but look at what it could detect: missing labels, an undersized button and faint text. Field sizing, grouping, button wording, hints and the ambiguity of “Submit” all required human judgement.`);
            why(root, 'lab-ff', m.slice(0, 3).map((x) => `<p>${x}</p>`).join('') + (m.length > 3 ? `<p style="color:var(--ink-3)">+ ${m.length - 3} more issue${m.length - 3 > 1 ? 's' : ''} — keep switching on improvements.</p>` : ''));
          };
          const L = $('#lab-ff', root); L.addEventListener('change', render);
          $('#ff-all', root).onclick = () => { FIXES.forEach(([k]) => ($('#ff-' + k, root).checked = true)); render(); };
          $('#ff-none', root).onclick = () => { FIXES.forEach(([k]) => ($('#ff-' + k, root).checked = false)); render(); };
          render();
        } },
      { title: 'Validation timing and error messages', html: () => prose(`<p>When you validate matters as much as how. Validating on every keystroke shouts “invalid email” before someone has finished typing. Validating only on submit means people discover all their mistakes at once. A widely used compromise: <strong>validate when the person leaves a field</strong>, then re-validate live while they correct it.</p><p>A good error message says <strong>what happened and how to fix it</strong>, in plain language, next to the field, linked programmatically, and summarised at the top on submit.</p>`) +
          lab({ id: 'lab-val', num: '10.2', title: 'Inline validation', lead: 'A real, accessible form. Try it with keyboard and mistakes.',
            controls: seg({ name: 'vt', label: 'Validate', value: 'blur', options: [['input', 'Every keystroke'], ['blur', 'On leaving field'], ['submit', 'On submit']] }) + seg({ name: 'vm', label: 'Error messages', value: 'good', options: [['bad', 'Vague'], ['good', 'Helpful']] }),
            stage: `<form class="ff" id="vf" novalidate><h5>Join the design society</h5><div class="summary" id="vf-sum" tabindex="-1" hidden></div><div class="fd"><label for="vf-email">University email</label><span class="hint" id="vf-email-h">Ends in ulster.ac.uk</span><input id="vf-email" type="email" autocomplete="email" aria-describedby="vf-email-h"><span id="vf-email-e"></span></div><div class="fd"><label for="vf-pw">Password</label><input id="vf-pw" type="password" autocomplete="new-password" aria-describedby="vf-pw-r"><ul class="req-list" id="vf-pw-r"><li data-r="len">${icon('circle')} 10 or more characters</li><li data-r="num">${icon('circle')} At least one number</li></ul><span id="vf-pw-e"></span></div><div class="fd"><label for="vf-year">Year of study</label><select id="vf-year" style="max-width:20ch"><option value="">Choose…</option><option>Year 1</option><option>Year 2</option><option>Year 3</option><option>Year 4</option></select><span id="vf-year-e"></span></div><button class="dbtn" type="submit">Join society</button><p class="okm" id="vf-ok" hidden role="status"></p></form>`, why: '' }),
        init(root) {
          const f = $('#vf', root);
          const rules = {
            'vf-email': (v) => !v ? ['Required', 'Enter your university email address'] : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? ['Invalid input', 'Enter an email address in the format name@ulster.ac.uk'] : !/ulster\.ac\.uk$/i.test(v) ? ['Invalid domain', 'Use your university email, ending in ulster.ac.uk'] : null,
            'vf-pw': (v) => !v ? ['Required', 'Create a password'] : v.length < 10 || !/\d/.test(v) ? ['Invalid password', `Password must have ${v.length < 10 ? `${10 - v.length} more character${10 - v.length > 1 ? 's' : ''}` : ''}${v.length < 10 && !/\d/.test(v) ? ' and ' : ''}${!/\d/.test(v) ? 'a number' : ''}`] : null,
            'vf-year': (v) => !v ? ['Error', 'Select your year of study'] : null,
          };
          const touched = new Set();
          const show = (id, force) => {
            const el = $('#' + id, root), res = rules[id](el.value.trim()), slot = $('#' + id + '-e', root), good = radio(root, 'vm') === 'good';
            if (!force && !touched.has(id)) return res;
            if (res) { el.setAttribute('aria-invalid', 'true'); slot.id = id + '-e'; slot.className = 'errm'; slot.innerHTML = good ? `${icon('circle-alert')}<span>${res[1]}</span>` : `<span style="font-weight:400">${res[0]}</span>`; el.setAttribute('aria-describedby', [id === 'vf-email' ? 'vf-email-h' : id === 'vf-pw' ? 'vf-pw-r' : '', id + '-e'].filter(Boolean).join(' ')); }
            else { el.removeAttribute('aria-invalid'); slot.className = ''; slot.innerHTML = ''; }
            icons(); return res;
          };
          const pwReq = () => { const v = $('#vf-pw', root).value; $$('#vf-pw-r li', root).forEach((li) => { const met = li.dataset.r === 'len' ? v.length >= 10 : /\d/.test(v); li.classList.toggle('met', met); li.querySelector('svg') && li.querySelector('svg').remove(); li.insertAdjacentHTML('afterbegin', icon(met ? 'circle-check' : 'circle')); }); icons(); };
          Object.keys(rules).forEach((id) => {
            const el = $('#' + id, root);
            el.addEventListener('input', () => { if (id === 'vf-pw') pwReq(); const t = radio(root, 'vt'); if (t === 'input') { touched.add(id); show(id); } else if (t === 'blur' && el.hasAttribute('aria-invalid')) show(id); });
            el.addEventListener('change', () => { if (radio(root, 'vt') !== 'submit') { touched.add(id); show(id); } });
            el.addEventListener('blur', () => { if (radio(root, 'vt') === 'blur' && el.value) { touched.add(id); show(id); } });
          });
          f.addEventListener('submit', (e) => {
            e.preventDefault(); const errs = Object.keys(rules).map((id) => [id, show(id, true)]).filter(([, r]) => r); Object.keys(rules).forEach((id) => touched.add(id));
            const sum = $('#vf-sum', root), ok = $('#vf-ok', root);
            if (errs.length) { const good = radio(root, 'vm') === 'good'; sum.hidden = false; sum.innerHTML = `<h6>There ${errs.length > 1 ? 'are ' + errs.length + ' problems' : 'is a problem'}</h6><ul>${errs.map(([id, r]) => `<li><a href="#${id}" data-f="${id}">${good ? r[1] : r[0]}</a></li>`).join('')}</ul>`; $$('[data-f]', sum).forEach((a) => a.addEventListener('click', (ev) => { ev.preventDefault(); $('#' + a.dataset.f, root).focus(); })); sum.focus(); ok.hidden = true; }
            else { sum.hidden = true; ok.hidden = false; ok.innerHTML = `${icon('circle-check')} Welcome to the society — check your inbox.`; icons(); }
          });
          const upd = () => {
            const t = radio(root, 'vt'), g = radio(root, 'vm') === 'good';
            touched.forEach((id) => show(id));
            why(root, 'lab-val', `<p>${{ input: '<strong>Every keystroke:</strong> type an email and watch it complain at “s”, “sa”, “sam@”. Premature errors feel hostile and are announced repeatedly to screen reader users. Live feedback is valuable for <em>requirements checklists</em> (see the password rules), not for errors.', blur: '<strong>On leaving the field:</strong> people finish their thought before being judged. Once a field is in error, it re-validates as they type so the error clears the moment it is fixed.', submit: '<strong>On submit:</strong> nothing interrupts typing, but errors arrive all at once. The error summary at the top (focused automatically, with links to each field) makes this manageable — it is the GOV.UK pattern.' }[t]}</p><p>${g ? 'Helpful messages name the problem and the fix: “Use your university email, ending in ulster.ac.uk”. They are linked to the field with <code>aria-describedby</code>, the field has <code>aria-invalid="true"</code>, and an icon plus text means colour is not the only cue.' : 'Vague messages — “Invalid input”, “Error” — tell people something is wrong but not what to do. They increase abandonment.'}</p>`);
          };
          $('#lab-val .lab-controls', root).addEventListener('change', upd); upd(); pwReq();
        } },
      { title: 'Placeholders, labels and help text', html: () => prose(`<p>Placeholders look clean in a mock-up but cause real problems: they disappear on input, are often too low-contrast to meet 4.5:1, can be mistaken for pre-filled values, and are not consistently announced. Put labels <em>above</em> fields (fastest to scan, works on narrow screens) and hints between the label and the field.</p>`) +
          compare({
            poor: `<div class="ff" style="width:100%;max-width:300px;padding:16px"><input placeholder="Date of birth" style="margin-bottom:8px;color:#1c1c22"><input value="12/05" style="margin-bottom:8px"><span class="bad-err">Invalid</span></div>`,
            good: `<div class="ff" style="width:100%;max-width:300px;padding:16px"><fieldset style="margin:0"><legend style="font-size:14px;margin-bottom:4px">Date of birth</legend><span class="hint" style="display:block;margin-bottom:8px">For example, 27 3 2005</span><div class="row" style="flex-wrap:nowrap">${['Day', 'Month', 'Year'].map((l, i) => `<div class="fd" style="margin:0;flex:${i === 2 ? 2 : 1}"><label style="font-weight:400">${l}</label><input inputmode="numeric" ${i === 2 ? 'aria-invalid="true"' : ''} value="${['12', '5', ''][i]}"></div>`).join('')}</div><span class="errm" style="margin-top:6px">${icon('circle-alert')} Date of birth must include a year</span></fieldset></div>`,
            poorNote: 'Once typed, the field no longer says what it is for. “12/05” is ambiguous (UK or US order?), and “Invalid” in pale red explains nothing.',
            goodNote: 'A legend for the group, labels on each part, an example of the expected format, and a specific error that says what is missing.' }) },
    ],
    challenge: { title: 'Redesign a checkout in the fewest possible fields', brief: `<p>Audit the Checkout example in Lab 10.1. Remove every field you can justify removing (could it be inferred, looked up or asked later?). Then specify the final form: labels, hints, grouping, sizes, autocomplete values, validation timing and every error message.</p>`,
      solution: `<p>Reductions might include: one “Full name” field instead of two; address lookup from postcode with a manual fallback; removing “Address line 2” as a separate required-looking field; card number using <code>autocomplete="cc-number"</code> with automatic spacing; billing address “same as delivery” checked by default. Errors such as “Enter a postcode, like BT15 1ED” and “Card number must be 16 digits” are specific and actionable. Validation on blur, with a summary on submit.</p>` },
    reflect: ['Which forms do you abandon in real life? Why?', 'What is the cost of every optional field you add?', 'How would you test a form with a screen reader user?'],
    takeaways: ['Labels above fields, always visible.', 'Prevent errors with hints before reporting them.', 'Errors say what happened and how to fix it.', 'Native form controls are the most accessible choice.'],
    reading: [{ t: 'Form Design Patterns', a: 'Adam Silver', url: 'https://www.smashingmagazine.com/printed-books/form-design-patterns/' }, { t: 'GOV.UK Design System — Error message', a: 'Government Digital Service', url: 'https://design-system.service.gov.uk/components/error-message/' }, { t: 'Placeholders in Form Fields Are Harmful', a: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/form-design-placeholders/' }, { t: 'Forms tutorial', a: 'W3C WAI', url: 'https://www.w3.org/WAI/tutorials/forms/' }, { t: 'Web Form Design', a: 'Luke Wroblewski', url: 'https://rosenfeldmedia.com/books/web-form-design/' }],
  });

  /* ===================================================================== 11 */
  const EASINGS = [['linear', 'linear'], ['ease', 'ease'], ['ease-in', 'ease-in'], ['ease-out', 'ease-out'], ['ease-in-out', 'ease-in-out'], ['cubic-bezier(.2,.7,.2,1)', 'Expressive out (.2,.7,.2,1)'], ['cubic-bezier(.68,-0.55,.27,1.55)', 'Back / overshoot'], ['custom', 'Custom cubic-bezier…']];
  const BEZ = { linear: [0, 0, 1, 1], ease: [0.25, 0.1, 0.25, 1], 'ease-in': [0.42, 0, 1, 1], 'ease-out': [0, 0, 0.58, 1], 'ease-in-out': [0.42, 0, 0.58, 1] };
  const parseBez = (s) => BEZ[s] || (s.match(/-?[\d.]+/g) || [0, 0, 1, 1]).map(Number);
  chapter({
    n: '11', title: 'Motion and Micro-interactions', short: 'Motion', minutes: 40, labs: 3,
    summary: 'Duration, easing, feedback and purposeful animation — with reduced motion respected.',
    intro: 'Motion explains change. A panel that slides in tells you where it came from; a button that depresses tells you it heard you. Done well, motion is invisible. Done badly, it is slow, distracting or makes people ill.',
    objectives: ['Explain what interface motion is for: feedback, orientation, continuity and focus', 'Choose durations and easing curves for different transitions', 'Recognise motion that is too fast, too slow or distracting', 'Design micro-interactions for common components', 'Respect prefers-reduced-motion and WCAG motion requirements'],
    sections: [
      { title: 'Duration and easing', html: () => prose(`<p>Most interface transitions sit between <strong>100ms and 500ms</strong>: small changes (a button colour) around 100–150ms, medium (a menu, an accordion) 200–300ms, large or full-screen transitions up to ~500ms. Anything under ~100ms feels instant; much over 500ms feels like waiting.</p><p><strong>Easing</strong> makes motion feel physical. Real objects accelerate and decelerate. <em>Ease-out</em> (fast start, gentle stop) suits things entering; <em>ease-in</em> suits things leaving; <em>linear</em> looks mechanical except for continuous motion like spinners.</p>`) +
          lab({ id: 'lab-ease', num: '11.1', title: 'Duration and easing lab', lead: 'Set a duration and easing, then play.',
            controls: range({ id: 'mo-d', label: 'Duration', min: 0, max: 2000, step: 10, value: 300, unit: 'ms' }) + UI.select({ id: 'mo-e', label: 'Easing', options: EASINGS, value: 'cubic-bezier(.2,.7,.2,1)' }) + `<div id="mo-cust" hidden>${range({ id: 'mo-x1', label: 'x1', min: 0, max: 1, step: 0.01, value: 0.3 })}${range({ id: 'mo-y1', label: 'y1', min: -1, max: 2, step: 0.01, value: 0.2 })}${range({ id: 'mo-x2', label: 'x2', min: 0, max: 1, step: 0.01, value: 0.1 })}${range({ id: 'mo-y2', label: 'y2', min: -1, max: 2, step: 0.01, value: 1 })}</div>` + `<button class="btn" id="mo-play">${icon('play')} Play</button><div id="mo-rm"></div>`,
            stage: `<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start"><svg class="mo-curve" id="mo-curve" viewBox="-10 -40 120 180" role="img" aria-label="Easing curve"></svg><div style="flex:1;min-width:240px" id="mo-tracks"><div class="mo-track" id="tr-main"><span class="mo-ball"></span><span class="mo-lbl" id="tr-main-l"></span></div><p class="stage-label" style="margin-top:16px">Compare durations (same easing)</p>${[[80, 'Too fast · 80ms'], [250, 'Responsive · 250ms'], [1200, 'Too slow · 1200ms']].map(([d, l]) => `<div class="mo-track" data-d="${d}"><span class="mo-ball" style="background:${d === 250 ? '#1d6b3f' : '#8b8a93'}"></span><span class="mo-lbl">${l}</span></div>`).join('')}</div></div><code class="readout" id="mo-code" style="display:block;margin-top:12px"></code>`, why: '' }),
        init(root) {
          const ease = () => { const v = $('#mo-e', root).value; if (v === 'custom') return `cubic-bezier(${num('mo-x1')},${num('mo-y1')},${num('mo-x2')},${num('mo-y2')})`; return v; };
          const rm = UI.reduceMotion();
          if (rm) { $('#mo-rm', root).innerHTML = `<p class="ctl-hint">Your system asks for reduced motion, so motion on this site is minimised. These demonstrations only play when you press Play.</p>`; $('#mo-tracks', root).classList.add('motion-optin'); }
          const upd = () => {
            const d = num('mo-d'), e = ease(); $('#mo-cust', root).hidden = $('#mo-e', root).value !== 'custom';
            const [x1, y1, x2, y2] = parseBez(e);
            $('#mo-curve', root).innerHTML = `<rect x="0" y="0" width="100" height="100" fill="none" stroke="#ddd8cc"/><line x1="0" y1="100" x2="${x1 * 100}" y2="${100 - y1 * 100}" stroke="#c8391a" stroke-width="1"/><line x1="100" y1="0" x2="${x2 * 100}" y2="${100 - y2 * 100}" stroke="#c8391a" stroke-width="1"/><path d="M0 100 C ${x1 * 100} ${100 - y1 * 100}, ${x2 * 100} ${100 - y2 * 100}, 100 0" fill="none" stroke="#1c1c22" stroke-width="2.5"/><circle cx="${x1 * 100}" cy="${100 - y1 * 100}" r="3" fill="#c8391a"/><circle cx="${x2 * 100}" cy="${100 - y2 * 100}" r="3" fill="#c8391a"/><text x="0" y="118" font-size="8" fill="#5b5a63">time →</text>`;
            $('#tr-main-l', root).textContent = `${d}ms`;
            $('#mo-code', root).textContent = `transition: transform ${d}ms ${e};`;
            const m = [];
            if (d < 100) m.push(`${d}ms is effectively instant — fine for colour changes, but movement this fast is hard to follow, so it loses its explanatory value.`);
            else if (d <= 350) m.push(`${d}ms sits in the responsive range for interface transitions: quick enough not to feel like waiting, slow enough to see where things go.`);
            else if (d <= 600) m.push(`${d}ms suits large transitions (full-screen, page-level). For small elements it starts to feel sluggish.`);
            else m.push(`${d}ms is slow. Repeated many times a day, slow animation becomes friction — people wait for the interface instead of the interface waiting for them.`);
            const name = $('#mo-e', root).value;
            if (name === 'linear') m.push('Linear motion starts and stops abruptly, which feels mechanical for moving objects.');
            else if (name === 'ease-in') m.push('Ease-in starts slowly — good for elements leaving the screen, but entering elements feel late to respond.');
            else if (/1\.55/.test(e)) m.push('Overshoot adds playfulness and character. Use sparingly: on every element it becomes tiring.');
            else m.push('Decelerating curves feel responsive: movement begins immediately (acknowledging the action) and settles gently.');
            why(root, 'lab-ease', m.map((x) => `<p>${x}</p>`).join(''));
          };
          $('#mo-play', root).onclick = () => {
            const d = num('mo-d'), e = ease();
            $$('#mo-tracks .mo-track', root).forEach((t) => { const b = t.querySelector('.mo-ball'); const dd = t.dataset.d ? +t.dataset.d : d; t.classList.remove('go'); b.style.transition = 'none'; void b.offsetWidth; b.style.transition = `left ${dd}ms ${e}`; t.classList.add('go'); });
            setTimeout(() => $$('#mo-tracks .mo-track', root).forEach((t) => { const b = t.querySelector('.mo-ball'); b.style.transition = `left 200ms ease-in-out`; }), 2200);
            setTimeout(() => $$('#mo-tracks .mo-track', root).forEach((t) => t.classList.remove('go')), 2600);
          };
          $('#lab-ease', root).addEventListener('input', upd); $('#lab-ease', root).addEventListener('change', upd); upd();
        } },
      { title: 'Micro-interactions', html: () => prose(`<p>A micro-interaction is a small, contained moment: toggling a setting, liking a post, submitting a field. Dan Saffer describes four parts — a <strong>trigger</strong>, <strong>rules</strong>, <strong>feedback</strong> and <strong>loops/modes</strong>. Motion is how the feedback part becomes visible.</p>`) +
          lab({ id: 'lab-micro', num: '11.2', title: 'Micro-interaction gallery', lead: 'Every example uses the same duration and easing tokens. Change them and try each one.',
            controls: range({ id: 'mi-d', label: 'Duration token', min: 50, max: 1500, step: 10, value: 250, unit: 'ms' }) + UI.select({ id: 'mi-e', label: 'Easing token', options: EASINGS.filter((x) => x[0] !== 'custom'), value: 'cubic-bezier(.2,.7,.2,1)' }) + (UI.reduceMotion() ? toggle({ id: 'mi-opt', label: 'Show motion in these demos' }) + '<p class="ctl-hint">Reduced motion is on in your system settings, so these demos are static unless you opt in.</p>' : ''),
            stage: `<div class="mo-stage mo-gal" id="mi-stage">
              <div class="mo-card"><span>Button feedback</span><button type="button" class="dbtn mb" id="mi-btn">Save</button><small style="color:#5b5a63">Press: scales down; success: turns green with a tick.</small></div>
              <div class="mo-card"><span>Accordion</span><button type="button" class="dbtn sec" id="mi-acc" aria-expanded="false" aria-controls="mi-acc-p">Show details ${icon('chevron-down')}</button><div class="mo-acc-p" id="mi-acc-p"><div><p style="margin:8px 0 0">Progressive disclosure reveals detail only when it is wanted.</p></div></div></div>
              <div class="mo-card"><span>Toggle switch</span><div style="display:flex;gap:10px;align-items:center"><button type="button" role="switch" aria-checked="false" class="mo-sw" id="mi-sw" aria-labelledby="mi-sw-l"></button><span id="mi-sw-l">Email notifications</span></div></div>
              <div class="mo-card"><span>Loading indicator</span><div class="mo-load" role="img" aria-label="Loading"><i></i><i></i><i></i></div><small style="color:#5b5a63">Cycle speed follows the duration token.</small></div>
              <div class="mo-card"><span>Form validation</span><label for="mi-in" style="font-weight:600">Student number</label><input id="mi-in" class="mo-in" inputmode="numeric" aria-describedby="mi-in-e"><span id="mi-in-e" style="font-size:12px;color:#b3261e" aria-live="polite"></span><button type="button" class="dbtn sec" id="mi-check">Check</button></div>
              <div class="mo-card"><span>Modal transition</span><div class="mo-modal-area"><div class="mo-modal" id="mi-modal">Saved to collection. <b>Undo</b></div></div><button type="button" class="dbtn sec" id="mi-mod">Toggle panel</button></div>
              <div class="mo-card"><span>Navigation indicator</span><div class="mo-nav" id="mi-nav"><button type="button" aria-pressed="true">Work</button><button type="button" aria-pressed="false">About</button><button type="button" aria-pressed="false">Contact</button><span class="bar"></span></div></div>
            </div>`, why: '' }),
        init(root) {
          const st = $('#mi-stage', root);
          const upd = () => { st.style.setProperty('--d', num('mi-d') + 'ms'); st.style.setProperty('--e', $('#mi-e', root).value); const o = $('#mi-opt', root); if (o) st.classList.toggle('motion-optin', o.checked); bar(); const d = num('mi-d'); why(root, 'lab-micro', `<p>${d < 120 ? 'At this speed the accordion and panel snap open — feedback exists but the <em>spatial story</em> (where did it come from?) is lost.' : d > 600 ? 'At this speed every interaction makes you wait. The toggle feels heavy and the accordion delays the content you asked for. Motion should never stand between people and their goal.' : 'Comfortable timing: each change is visible and explained, but nothing blocks the next action. Using one duration token everywhere makes the interface feel coherent.'}</p><p>Notice what each animation communicates: the button confirms the press, the switch shows state moving from off to on, the shake draws attention to an error (paired with a text message for those who cannot see or perceive the movement), and the navigation bar shows where you moved <em>from</em>.</p>`); };
          const b = $('#mi-btn', root); b.onclick = () => { b.classList.add('done'); b.innerHTML = `${icon('check')} Saved`; icons(); setTimeout(() => { b.classList.remove('done'); b.textContent = 'Save'; }, 1600); };
          const a = $('#mi-acc', root); a.onclick = () => { const o = a.getAttribute('aria-expanded') !== 'true'; a.setAttribute('aria-expanded', o); $('#mi-acc-p', root).classList.toggle('open', o); };
          const sw = $('#mi-sw', root); sw.onclick = () => sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') !== 'true');
          $('#mi-check', root).onclick = () => { const i = $('#mi-in', root), ok = /^\d{8}$/.test(i.value); i.classList.remove('shake'); void i.offsetWidth; if (!ok) { i.classList.add('shake'); i.setAttribute('aria-invalid', 'true'); $('#mi-in-e', root).textContent = 'Enter your 8-digit student number'; } else { i.removeAttribute('aria-invalid'); i.style.borderColor = '#1d6b3f'; $('#mi-in-e', root).textContent = ''; } };
          $('#mi-mod', root).onclick = () => $('#mi-modal', root).classList.toggle('open');
          const nav = $('#mi-nav', root), bar = () => { const cur = nav.querySelector('[aria-pressed="true"]'), bb = nav.querySelector('.bar'); bb.style.left = cur.offsetLeft + 'px'; bb.style.width = cur.offsetWidth + 'px'; };
          $$('button', nav).forEach((x) => (x.onclick = () => { $$('button', nav).forEach((y) => y.setAttribute('aria-pressed', y === x)); bar(); }));
          $('#lab-micro', root).addEventListener('input', upd); $('#lab-micro', root).addEventListener('change', upd); icons(); upd();
        } },
      { title: 'Distracting motion and reduced motion', html: () => prose(`<p>Motion can trigger nausea, dizziness and migraines for people with vestibular disorders, and constant movement makes it hard for anyone — especially people with attention difficulties — to concentrate. Operating systems let people request reduced motion; CSS exposes this as <code>prefers-reduced-motion</code>.</p>`) +
          callout('wcag', 'Relevant WCAG 2.2 criteria', `<ul style="margin:0;padding-left:1.2em"><li><strong>2.2.2 Pause, Stop, Hide (A)</strong> — anything that moves automatically for more than 5 seconds alongside other content needs a way to pause, stop or hide it.</li><li><strong>2.3.1 Three Flashes (A)</strong> — nothing flashes more than three times per second.</li><li><strong>2.3.3 Animation from Interactions (AAA)</strong> — motion triggered by interaction can be disabled unless essential.</li></ul>`) +
          lab({ id: 'lab-rm', num: '11.3', title: 'Respecting reduced motion', lead: 'Your current system setting is detected below.',
            stage: `<div class="grid-2"><div class="mo-card" style="min-height:0"><span>Distracting, perpetual motion</span><div class="mo-bad${UI.reduceMotion() ? ' paused' : ''}" id="rm-bad"><i></i><b>Limited offer!</b><i></i></div><button type="button" class="dbtn sec" id="rm-pause" aria-pressed="${UI.reduceMotion()}">${UI.reduceMotion() ? 'Play animation' : 'Pause animation'}</button><small style="color:#5b5a63">Loops forever → must be pausable (2.2.2).</small></div><div class="mo-card" style="min-height:0"><span>Your setting</span><p style="margin:0;font-size:15px"><b>prefers-reduced-motion: ${UI.reduceMotion() ? 'reduce' : 'no-preference'}</b></p><small style="color:#5b5a63">${UI.reduceMotion() ? 'This site is minimising motion for you: transitions are near-instant and reveal effects are off.' : 'You have not requested reduced motion. Turn it on in your OS accessibility settings and reload to see this site adapt.'}</small></div></div>${codeOut('rm-code')}`,
            why: '<p>Reduced motion does not mean <em>no</em> feedback. Replace movement (sliding, zooming, parallax) with gentler alternatives such as quick cross-fades or instant state changes, and keep essential motion such as progress indicators.</p>' }),
        init(root) {
          $('#rm-code', root).textContent = `/* Motion on by default, reduced when requested */\n.panel { transition: transform 250ms cubic-bezier(.2,.7,.2,1), opacity 250ms; }\n\n@media (prefers-reduced-motion: reduce) {\n  .panel { transition: opacity 120ms linear; } /* fade instead of slide */\n  .hero-parallax { transform: none !important; }\n  .spinner { animation-duration: 1.5s; }       /* keep essential feedback */\n}`;
          const b = $('#rm-pause', root); b.onclick = () => { const p = $('#rm-bad', root).classList.toggle('paused'); b.setAttribute('aria-pressed', p); b.textContent = p ? 'Play animation' : 'Pause animation'; $('#rm-bad', root).parentElement.classList.toggle('motion-optin', !p); };
        } },
    ],
    challenge: { title: 'Design the motion for a “like” button', brief: `<p>Specify the micro-interaction for a “Save to collection” button in a design portfolio app: the trigger, the visual feedback, the duration and easing for each part, what happens on undo, and the reduced-motion alternative. Prototype the timing using the gallery’s duration and easing tokens.</p>`,
      solution: `<p>Example: on press, the button scales to 0.95 over 80ms (ease-out) — immediate acknowledgement. The icon fills and a confirmation toast slides up 12px while fading in over 250ms (ease-out), stays for 5s with an Undo link, and leaves with a 200ms ease-in fade. With reduced motion, the scale is removed and the toast simply fades in over 120ms. The state is announced via <code>aria-pressed</code> and a polite live region (“Saved to Portfolio”).</p>` },
    reflect: ['Which app animation do you find satisfying? What does it communicate?', 'Have you ever waited for an animation to finish? How did it feel?', 'How would your design change if motion were completely unavailable?'],
    takeaways: ['Motion explains change; decoration is optional.', 'Most UI transitions: 100–300ms, decelerating.', 'One set of motion tokens creates coherence.', 'Always honour prefers-reduced-motion.'],
    reading: [{ t: 'Designing Interface Animation', a: 'Val Head', url: 'https://rosenfeldmedia.com/books/designing-interface-animation/' }, { t: 'Microinteractions in User Experience', a: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/microinteractions/' }, { t: 'Material Design — Motion', a: 'Google', url: 'https://m3.material.io/styles/motion/overview' }, { t: 'prefers-reduced-motion — MDN Web Docs', a: 'Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion' }, { t: 'Understanding SC 2.2.2 Pause, Stop, Hide', a: 'W3C WAI', url: 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html' }],
  });

  /* ===================================================================== 12 */
  chapter({
    n: '12', title: 'Accessibility and Inclusive Design', short: 'Accessibility', minutes: 60, labs: 5,
    summary: 'Keyboard access, focus, semantics, screen readers, resizing, alt text and an accessibility inspector.',
    intro: 'Accessibility has run through every chapter of this lab. Here it takes centre stage: how disabled people actually use interfaces, what WCAG 2.2 asks of designers, and why automated checks can only ever tell part of the story.',
    objectives: ['Explain why semantic HTML matters to assistive technology', 'Test keyboard navigation, focus order and focus visibility', 'Design layouts that survive 200% text and 320px reflow', 'Write appropriate alternative text for different image purposes', 'Distinguish automated accessibility checks from manual assessment'],
    sections: [
      { title: 'Who are we designing for?', html: () => prose(`<p>Around 1 in 4 adults in the UK reports a disability. Many more experience <strong>situational</strong> or <strong>temporary</strong> impairments: a broken arm, bright sunlight, a crying baby on one arm, a slow connection. Microsoft’s inclusive design toolkit frames this as a spectrum: permanent, temporary, situational. Designing for the edges improves the experience for everyone.</p><p>People use: screen readers (speech or braille output), screen magnification, keyboard only, switch devices, voice control, captions, high-contrast modes and reduced-motion settings. Each depends on decisions you make.</p>`) +
          callout('wcag', 'WCAG 2.2 in one sentence each', `<ul style="margin:0;padding-left:1.2em"><li><strong>Perceivable</strong> — information can be seen, heard or felt (alt text, contrast, captions).</li><li><strong>Operable</strong> — everything works with keyboard and other inputs, with enough time and no seizure risk.</li><li><strong>Understandable</strong> — content and behaviour are predictable; errors are explained.</li><li><strong>Robust</strong> — code works with current and future assistive technologies (valid semantics, names, roles, states).</li></ul>`) },
      { title: 'Semantic HTML and screen readers', html: () => prose(`<p>Screen readers do not see your visual design. They read the <strong>accessibility tree</strong> — roles, names and states derived from your HTML. A <code>&lt;div&gt;</code> styled to look like a button is just “text” to assistive technology; a <code>&lt;button&gt;</code> is announced as a button, is focusable, and works with Enter and Space automatically.</p>`) +
          lab({ id: 'lab-sem', num: '12.1', title: 'What assistive technology receives', lead: 'Two visually identical cards. Compare their accessibility trees.',
            controls: seg({ name: 'sem', label: 'Markup', value: 'div', options: [['div', 'Div soup'], ['sem', 'Semantic']] }),
            stage: `<div class="grid-2"><div class="demo" style="padding:20px"><div style="font-size:12px;color:#5b5a63;text-transform:uppercase;letter-spacing:.08em">Event</div><div style="font-size:20px;font-weight:700;margin:4px 0">Portfolio review day</div><div style="font-size:14px;margin-bottom:14px">Book a 15-minute slot with a tutor.</div><div style="display:flex;gap:8px;align-items:center"><span class="dbtn">Book a slot</span><span style="color:#1f2a8a;padding:6px;display:inline-flex">${icon('share-2')}</span></div></div><pre class="sr-tree" id="sem-tree"></pre></div>${codeOut('sem-code', 'Copy HTML')}`, why: '' }),
        init(root) {
          const T = { div: ['generic', '  text "EVENT"', '  text "Portfolio review day"', '  text "Book a 15-minute slot with a tutor."', '  generic', '    text "Book a slot"      ← not focusable, no role', '    generic               ← icon: no name, no role', '', 'Keyboard: cannot reach either control.', 'Screen reader: hears text, no button, no heading.'], sem: ['article "Portfolio review day"', '  heading level 3 "Portfolio review day"', '  paragraph "Book a 15-minute slot with a tutor."', '  button "Book a slot"', '  button "Share event"', '', 'Keyboard: Tab reaches both buttons; Enter/Space work.', 'Screen reader: can jump by heading, hears roles and names.'] };
          const C = { div: '<div class="card">\n  <div class="eyebrow">Event</div>\n  <div class="title">Portfolio review day</div>\n  <div>Book a 15-minute slot with a tutor.</div>\n  <div class="btn" onclick="book()">Book a slot</div>\n  <div class="icon" onclick="share()"><svg>…</svg></div>\n</div>', sem: '<article class="card" aria-labelledby="ev-1">\n  <p class="eyebrow">Event</p>\n  <h3 id="ev-1">Portfolio review day</h3>\n  <p>Book a 15-minute slot with a tutor.</p>\n  <button type="button">Book a slot</button>\n  <button type="button" aria-label="Share event">\n    <svg aria-hidden="true">…</svg>\n  </button>\n</article>' };
          const upd = () => { const v = radio(root, 'sem'); $('#sem-tree', root).textContent = T[v].join('\n'); $('#sem-code', root).textContent = C[v]; why(root, 'lab-sem', v === 'div' ? '<p>The visual design is identical, but the div version is invisible to the keyboard and silent to screen readers: no heading to navigate to, no buttons to activate. “Clickable divs” are one of the most common accessibility failures — and they are a design-handover problem as much as a coding one.</p>' : '<p>Native elements give you focus, keyboard behaviour, roles and states for free. The share icon receives a name via <code>aria-label</code>, and the decorative SVG is hidden. The first rule of ARIA: if a native HTML element does the job, use it.</p>'); };
          $('#lab-sem', root).addEventListener('change', upd); upd();
        } },
      { title: 'Keyboard navigation and focus', html: () => prose(`<p>Many people navigate with a keyboard or keyboard-like devices (switches, voice control). They need: every interactive element reachable with <kbd>Tab</kbd>; a <strong>visible focus indicator</strong> (2.4.7); a <strong>focus order</strong> that follows the visual reading order (2.4.3); and focus never hidden behind sticky headers or overlays (2.4.11, new in WCAG 2.2).</p>`) +
          lab({ id: 'lab-kb', num: '12.2', title: 'Focus order and visibility', lead: 'Click into the demo, then press Tab and Shift+Tab. The demo is contained: it cannot trap your focus.',
            controls: toggle({ id: 'kb-mis', label: 'Visual order ≠ DOM order' }) + toggle({ id: 'kb-nof', label: 'Remove focus indicator' }) + toggle({ id: 'kb-num', label: 'Show tab order numbers', checked: true }) + `<div class="readout kb-log" id="kb-log" aria-live="polite">Focus the first item to begin.</div>`,
            stage: `<div class="kb-demo" id="kb" role="group" aria-label="Focus order demonstration">${['1. Name', '2. Email', '3. Course', '4. Year', '5. Cancel', '6. Submit'].map((l, i) => `<button type="button" data-i="${i}"><span class="ord" aria-hidden="true">${i + 1}</span>${l.slice(3)}</button>`).join('')}</div>`, why: '' }),
        init(root) {
          const kb = $('#kb', root), order = [5, 0, 3, 1, 4, 2];
          const upd = () => {
            const mis = $('#kb-mis', root).checked; $$('#kb > button', root).forEach((b, i) => (b.style.order = mis ? order[i] : ''));
            kb.classList.toggle('no-focus', $('#kb-nof', root).checked); $$('#kb .ord', root).forEach((o) => (o.hidden = !$('#kb-num', root).checked));
            const m = [];
            if (mis) m.push('<strong>Focus order no longer matches visual order.</strong> Tab still follows the HTML source (1→6) but the items are visually shuffled, so focus jumps around the grid unpredictably. This happens when CSS (<code>order</code>, absolute positioning, grid placement) rearranges content — or when designers hand over layouts that developers build in a different order. Fails 2.4.3 Focus Order.');
            if ($('#kb-nof', root).checked) m.push('<strong>No visible focus.</strong> Tab through now: you cannot tell where you are. Designers sometimes remove focus outlines because they look “ugly” — this makes the interface unusable for keyboard users. Fails 2.4.7. Design a focus style instead: 2–3px, high contrast, offset from the element.');
            if (!m.length) m.push('Logical order and a strong focus indicator: the focus moves left-to-right, top-to-bottom, as the eye would. Try the toggles to break it.');
            why(root, 'lab-kb', m.map((x) => `<p>${x}</p>`).join(''));
          };
          kb.addEventListener('focusin', (e) => { const b = e.target.closest('button'); if (b) $('#kb-log', root).innerHTML = `Focused: <b>${b.textContent.replace(/^\d/, '').trim()}</b> (DOM position ${+b.dataset.i + 1})`; });
          $('#lab-kb', root).addEventListener('change', upd); upd();
        } },
      { title: 'Text resizing and reflow', html: () => prose(`<p>People with low vision enlarge text. WCAG requires text to resize to <strong>200%</strong> without loss of content (1.4.4), and content to <strong>reflow</strong> at a width of 320 CSS pixels without horizontal scrolling (1.4.10) — equivalent to 400% zoom on a 1280px screen. Fixed heights, fixed widths and text in images are the usual culprits.</p>`) +
          lab({ id: 'lab-rz', num: '12.3', title: 'Resize the text', lead: 'Compare a fixed-size card with a flexible one.',
            controls: range({ id: 'rz', label: 'Text size', min: 100, max: 200, step: 10, value: 100, unit: '%' }) + range({ id: 'rz-w', label: 'Available width', min: 160, max: 420, step: 10, value: 320, unit: 'px' }),
            stage: `<div class="rz-wrap"><div><span class="stage-label">Fixed height &amp; widths</span><div class="rz-card fixed" id="rz-a"><h6>Library opening hours</h6><p>Extended hours run throughout the assessment period, including weekends.</p><span class="rzb">Check times</span></div></div><div><span class="stage-label">Flexible</span><div class="rz-card" id="rz-b"><h6>Library opening hours</h6><p>Extended hours run throughout the assessment period, including weekends.</p><span class="rzb">Check times</span></div></div></div>`, why: '' }),
        init(root) {
          const upd = () => { const v = num('rz'), w = num('rz-w'); ['#rz-a', '#rz-b'].forEach((s) => { const c = $(s, root); c.style.fontSize = (15 * v) / 100 + 'px'; c.style.maxWidth = w + 'px'; }); const a = $('#rz-a', root); const clipped = a.scrollHeight > a.clientHeight + 1 || $('#rz-a .rzb', root).scrollWidth > $('#rz-a .rzb', root).clientWidth + 1; why(root, 'lab-rz', `<p>${clipped ? `<strong>Content lost at ${v}%.</strong> The fixed card clips its text and button label — the information is still in the code but people cannot see it. The flexible card grows with its content.` : v >= 200 ? 'Both survive — for now. Narrow the width to see the fixed design fail.' : 'Increase the text size towards 200% and watch the fixed-height card.'}</p><p>Design implication: specify <em>minimum</em> heights and <em>maximum</em> widths, let containers grow, and test layouts with long text and large type — not just the perfect mock-up copy.</p>`); };
          $('#lab-rz', root).addEventListener('input', upd); upd();
        } },
      { title: 'Alternative text', html: () => prose(`<p>Alt text replaces an image for people who cannot see it. What to write depends on the image’s <strong>purpose</strong>, not its content: an <em>informative</em> image needs a concise description of what it conveys; a <em>decorative</em> image needs empty alt (<code>alt=""</code>) so it is skipped; a <em>functional</em> image (a linked logo, an image button) needs the action or destination.</p>`) +
          lab({ id: 'lab-alt', num: '12.4', title: 'Write the alt text', lead: 'Choose the image’s context and write alternative text. Feedback updates as you type.',
            controls: seg({ name: 'alt-c', label: 'Context', value: 'info', options: [['info', 'Informative'], ['deco', 'Decorative'], ['func', 'Functional']] }) + `<div class="ctl"><label for="alt-t">alt=</label><textarea id="alt-t" rows="3" style="width:100%;font:inherit;padding:8px;border:1px solid var(--ink-3);background:var(--surface)" placeholder="Describe the image for this context"></textarea></div>`,
            stage: `<p class="stage-label" id="alt-ctx"></p><svg class="alt-img" viewBox="0 0 320 200" role="img" aria-labelledby="alt-svgt"><title id="alt-svgt">Bar chart: degree show visitors rose from 1,200 in 2023 to 3,400 in 2025</title><rect width="320" height="200" fill="#fff"/><g fill="#2a39c9"><rect x="50" y="130" width="50" height="45"/><rect x="135" y="95" width="50" height="80"/><rect x="220" y="45" width="50" height="130"/></g><g font-family="Instrument Sans" font-size="12" fill="#1c1c22" text-anchor="middle"><text x="75" y="192">2023</text><text x="160" y="192">2024</text><text x="245" y="192">2025</text><text x="75" y="124">1.2k</text><text x="160" y="89">2.1k</text><text x="245" y="39">3.4k</text></g><text x="16" y="20" font-family="Instrument Sans" font-size="13" font-weight="700" fill="#1c1c22">Degree show visitors</text></svg>`, why: '' }),
        init(root) {
          const ctx = { info: 'In a news article: “Our degree show is growing fast.”', deco: 'Behind a page header as a background flourish; the same figures are in the text beside it.', func: 'Wrapped in a link to the full visitor statistics report.' };
          const upd = () => {
            const c = radio(root, 'alt-c'), t = $('#alt-t', root).value.trim(); $('#alt-ctx', root).textContent = 'Context: ' + ctx[c];
            const m = [];
            if (c === 'deco') m.push(t ? 'For a decorative image, alt text adds noise — screen reader users hear a description of something that adds nothing. Use <code>alt=""</code> (empty, but present).' : '<strong>Correct:</strong> empty alt (<code>alt=""</code>) tells assistive technology to skip the image. Note: the alt attribute must still be present — a missing alt makes screen readers read the file name.');
            else if (!t) m.push('An empty alt hides meaningful content from people who cannot see it.');
            else {
              if (/^(image|picture|photo|graphic) of/i.test(t)) m.push('Do not start with “image of” — screen readers already announce it as an image.');
              if (t.length > 150) m.push(`${t.length} characters is long. Put detailed data in the surrounding text or a table and keep alt concise.`);
              if (c === 'info' && !/\d/.test(t)) m.push('The chart’s point is the numbers and the trend. Without them, the alt text does not convey the same information.');
              if (c === 'info' && /\d/.test(t) && t.length <= 150) m.push('<strong>Good:</strong> concise and conveys the trend and key figures — the same information a sighted reader takes away.');
              if (c === 'func' && !/(report|statistic|view|open|read)/i.test(t)) m.push('For a linked image, describe the destination or action (“Read the visitor statistics report”), not the picture.');
              if (c === 'func' && /(report|statistic|view|open|read)/i.test(t)) m.push('<strong>Good:</strong> it tells people where the link goes.');
            }
            why(root, 'lab-alt', m.map((x) => `<p>${x}</p>`).join(''));
          };
          $('#lab-alt', root).addEventListener('input', upd); $('#lab-alt', root).addEventListener('change', upd); upd();
        } },
      { title: 'Accessibility inspector', html: () => prose(`<p>Automated tools are fast and objective, but research by the UK Government Digital Service found they detect only a minority of known issues (in their test, automated tools found between 13% and 40% of deliberately introduced barriers). They can measure contrast and find a missing label; they cannot tell whether a label makes sense, whether focus order is logical, or whether alt text is accurate.</p>`) +
          lab({ id: 'lab-insp', num: '12.5', title: 'Run an accessibility check', lead: 'A deliberately flawed sign-up panel. It is inert (cannot be focused) so it never affects your own navigation.',
            controls: `<button class="btn" id="insp-run">${icon('scan-search')} Run automated checks</button><p class="ctl-hint">The checker runs in your browser against the demo only. It does not establish WCAG conformance.</p>`,
            stage: `<p class="sr">The following example is deliberately inaccessible and is hidden from assistive technology. Results of the check are listed after it.</p><div class="a11y-demo" id="insp-demo" inert aria-hidden="true"><div class="hd"><span style="font-weight:700;font-size:18px">Newsletter</span><button class="ib" type="button">${icon('x')}</button></div><p style="color:#a9a7a2;font-size:14px;margin:0 0 12px">Get design tips every Friday.</p><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='60'%3E%3Crect width='300' height='60' fill='%23d6dbfb'/%3E%3C/svg%3E" style="width:100%;height:60px;display:block;margin-bottom:12px"><input type="email" placeholder="Email" style="margin-bottom:8px"><label style="display:flex;gap:6px;align-items:center;font-size:12px;color:#8b8a93"><input type="checkbox" style="width:14px;height:14px"> I agree</label><h4 style="margin:12px 0 6px;font-size:14px">Frequency</h4><div style="display:flex;gap:8px;margin-bottom:12px"><span style="background:#2e9e4f;color:#fff;padding:2px 8px;border-radius:99px;font-size:12px">Weekly</span><span style="background:#eee;padding:2px 8px;border-radius:99px;font-size:12px">Monthly</span></div><span style="display:inline-block;background:#7d8fff;color:#fff;padding:8px 16px;border-radius:4px;font-size:14px" role="button">Subscribe</span></div><div id="insp-out" style="margin-top:16px"></div>`, why: '<p>Before running the check, list the problems you can see yourself. Then compare your list with what the automated checker finds — and what it misses.</p>' }),
        init(root) {
          $('#insp-run', root).onclick = () => {
            const demo = $('#insp-demo', root), issues = UI.audit(demo);
            UI.pinIssues(demo, issues);
            const manual = ['Is the focus order logical, and is focus visible on every control? (2.4.3, 2.4.7)', 'Does the “Weekly” pill rely on colour alone to show it is selected? (1.4.1)', 'Is the purpose of the image meaningful or decorative? Only a person can decide what alt text should say. (1.1.1)', 'Does “I agree” explain what is being agreed to? (3.3.2)', 'Is the “Subscribe” span operable by keyboard (Enter and Space)? (2.1.1)', 'Do input borders and the checkbox meet 3:1 non-text contrast? (1.4.11)', 'Are error messages provided and announced when submission fails? (3.3.1, 4.1.3)'];
            $('#insp-out', root).innerHTML = `<div class="grid-2"><div><h3 class="sub" style="margin-top:0">Automated: ${issues.length} issues detected</h3><ol class="issue-list">${issues.map((it, i) => `<li class="${it.warn ? 'manual' : ''}"><span class="n" aria-hidden="true">${i + 1}</span><span><b>WCAG ${it.sc}</b> — ${it.msg}${it.warn ? ' <span class="badge warn">verify</span>' : ''}</span></li>`).join('')}</ol></div><div><h3 class="sub" style="margin-top:0">Needs manual assessment</h3><ol class="issue-list">${manual.map((t) => `<li class="manual"><span class="n" aria-hidden="true">?</span><span>${t}</span></li>`).join('')}</ol></div></div>`;
            why(root, 'lab-insp', `<p>The checker found <strong>${issues.length} measurable issues</strong>: low-contrast text, a missing alt attribute, a placeholder-only field, an unnamed icon button and undersized targets. It flagged nothing about the colour-only “Weekly” selection, the meaningless “I agree”, or the fake button made from a span (it has a role but no keyboard support). Automated results are a starting point — <strong>never a claim of compliance</strong>. Follow up with keyboard testing, screen reader testing and, ideally, testing with disabled people.</p>`);
            UI.toast(`${issues.length} automated issues found — plus ${manual.length} manual checks`);
          };
        } },
      { title: 'Accessibility across this lab', html: () => prose(`<p>Accessibility is not a final chapter; it is a property of every decision. Here is where each requirement appears elsewhere in the lab.</p>`) + `<div class="tbl-wrap" style="margin-left:calc(4.5rem + var(--s-4))"><table class="tbl"><thead><tr><th>Topic</th><th>WCAG 2.2</th><th>Explore in</th></tr></thead><tbody>${[['Colour contrast', '1.4.3, 1.4.6, 1.4.11', '06'], ['Use of colour', '1.4.1', '06'], ['Text resizing & spacing', '1.4.4, 1.4.12', '02, 12'], ['Reflow', '1.4.10', '04, 12'], ['Target size', '2.5.8 (AA), 2.5.5 (AAA)', '05, 07'], ['Accessible names', '4.1.2, 2.5.3', '07, 09'], ['Labels & instructions', '3.3.2, 1.3.1', '10'], ['Error identification', '3.3.1, 3.3.3', '10'], ['Identify input purpose', '1.3.5', '10'], ['Focus visible & order', '2.4.7, 2.4.3, 2.4.11', '09, 12'], ['Motion', '2.2.2, 2.3.1, 2.3.3', '11'], ['Status messages', '4.1.3', '09, 10']].map(([a, b, c]) => `<tr><td>${a}</td><td class="mono">${b}</td><td>${c.split(', ').map((n) => `<a href="#/${n}">Chapter ${n}</a>`).join(', ')}</td></tr>`).join('')}</tbody></table></div>` },
    ],
    challenge: { title: 'Conduct a keyboard-only audit', brief: `<p>Unplug your mouse (or don’t touch the trackpad) and complete a real task on a website you use — for example, booking a library room. Record: every point where focus disappeared, jumped unexpectedly, or got stuck; anything you could not operate; and what the focus indicator looked like. Then rerun the task with your screen reader (VoiceOver on Mac: <kbd>Cmd</kbd>+<kbd>F5</kbd>).</p>`,
      solution: `<p>Common findings: skip links missing, cookie banners that trap focus or are unreachable, custom dropdowns that ignore arrow keys, modals that let focus escape behind them, focus hidden under sticky headers (2.4.11), and invisible focus styles. A good audit reports each issue with the WCAG criterion, the impact on a real person, and a suggested fix — and is honest that a keyboard audit alone does not cover everything.</p>` },
    reflect: ['Which accessibility issue in your own work would be easiest to fix today?', 'Why is “passes automated checks” not the same as “accessible”?', 'How could you involve disabled people in testing your next project?'],
    takeaways: ['Semantic HTML is the foundation.', 'Everything must work with a keyboard, visibly.', 'Design for 200% text and 320px reflow.', 'Automated checks find some issues; people find the rest.'],
    reading: [{ t: 'WCAG 2.2', a: 'W3C — the standard', url: 'https://www.w3.org/TR/WCAG22/' }, { t: 'What’s new in WCAG 2.2', a: 'W3C WAI', url: 'https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/' }, { t: 'Inclusive Design Toolkit', a: 'Microsoft', url: 'https://inclusive.microsoft.design/' }, { t: 'What we found when we tested tools on the world’s least-accessible webpage', a: 'GOV.UK Accessibility blog', url: 'https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/' }, { t: 'The A11Y Project checklist', a: 'Community resource', url: 'https://www.a11yproject.com/checklist/' }, { t: 'An alt Decision Tree', a: 'W3C WAI', url: 'https://www.w3.org/WAI/tutorials/images/decision-tree/' }],
  });
})();
