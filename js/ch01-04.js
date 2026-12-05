/* Chapters 01–04: Foundations, Typography, Spacing, Layout */
(function () {
  'use strict';
  const { chapter, lab, compare, callout, prose, range, select, seg, toggle, codeOut, icon, icons, radio, num, inspect, store, round, $, $$ } = UI;
  const css = (t) => { const s = document.createElement('style'); s.textContent = t; document.head.appendChild(s); };
  const why = (root, id, html) => { const w = root.querySelector(`#${id} .why-live`); if (w) w.innerHTML = html; };

  css(`
  /* ch01 evolving card */
  .evo { max-width: 420px; width: 100%; margin: 0 auto; transition: all 360ms var(--ease-out); }
  .evo * { transition: all 360ms var(--ease-out); }
  .evo.s0 { font-family: "Times New Roman", serif; border: 1px solid #999; padding: 3px; background: #fff; color: #000; }
  .evo.s0 h4 { font-size: 16px; margin: 0; font-weight: 400; } .evo.s0 p { margin: 0; font-size: 16px; }
  .evo.s0 .evo-meta, .evo.s0 .evo-tags span { font-size: 16px; }
  .evo.s0 .evo-actions button { font: 13px Arial; border: 1px solid #777; background: #eee; padding: 1px 6px; margin: 2px; border-radius: 0; color: #000; }
  .evo.s0 .evo-img { height: 120px; background: #ccc; }
  .evo .evo-tags span { margin-right: 6px; }
  .evo.s1 { font-family: "Instrument Sans", system-ui, sans-serif; }
  .evo.s2 h4 { font-size: 25px; font-weight: 600; line-height: 1.15; letter-spacing: -0.01em; }
  .evo.s2 .evo-meta { font-size: 13px; }
  .evo.s2 p { font-size: 15px; line-height: 1.55; }
  .evo.s2 .evo-tags span { font-size: 12px; }
  .evo.s3 { padding: 0; border-color: #ddd; }
  .evo.s3 .evo-body { padding: 24px; }
  .evo.s3 .evo-meta { margin-bottom: 8px; } .evo.s3 h4 { margin-bottom: 12px; } .evo.s3 p { margin-bottom: 16px; }
  .evo.s3 .evo-tags { margin-bottom: 24px; } .evo.s3 .evo-actions { display: flex; gap: 12px; }
  .evo.s3 .evo-actions button { padding: 12px 20px; margin: 0; font-size: 15px; }
  .evo.s3 .evo-img { height: 180px; }
  .evo.s4 .evo-tags { display: flex; gap: 8px; } .evo.s4 .evo-tags span { margin: 0; }
  .evo.s4 .evo-actions { justify-content: flex-start; }
  .evo.s5 { border-radius: 10px; overflow: hidden; border-color: #e6e1d6; box-shadow: 0 1px 2px rgb(0 0 0 / .05), 0 8px 24px rgb(0 0 0 / .06); }
  .evo.s5 .evo-img { background: linear-gradient(135deg, #1f2a8a, #3d4fd8 60%, #c8391a); }
  .evo.s5 .evo-meta { color: #5b5a63; text-transform: uppercase; letter-spacing: .08em; font-weight: 600; font-size: 12px; }
  .evo.s5 .evo-tags span { background: #eef0fd; color: #1f2a8a; padding: 4px 10px; border-radius: 99px; font-weight: 600; }
  .evo.s5 .evo-actions button { font-family: inherit; font-weight: 600; border-radius: 6px; border: 1.5px solid #1f2a8a; }
  .evo.s5 .evo-actions button:first-child { background: #1f2a8a; color: #fff; }
  .evo.s5 .evo-actions button:last-child { background: #fff; color: #1f2a8a; }
  .evo.s5 p { color: #3d3c45; }
  .evo.s6 .evo-actions button { min-height: 44px; cursor: pointer; }
  .evo.s6 .evo-actions button:hover { filter: brightness(1.12); }
  .evo.s6 .evo-actions button:focus-visible { outline: 3px solid #c8391a; outline-offset: 2px; }
  .squint-on { filter: url(#blur-squint); }

  /* ch02 */
  .ts-table td.sample { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 1px; width: 60%; line-height: 1.1; color: var(--ink); }
  .ts-page { padding: 0; }
  .ts-page nav { display: flex; gap: 20px; align-items: center; padding: 14px 24px; border-bottom: 1px solid #e5e1d8; }
  .ts-page nav b { margin-right: auto; }
  .ts-page nav a { color: #1c1c22; text-decoration: none; }
  .ts-page .in { padding: 28px 24px; max-width: 64ch; }
  .ts-page h1, .ts-page h2, .ts-page h3 { margin: 0 0 .4em; }
  .ts-page p { margin: 0 0 1em; }
  .ts-page .cap { color: #5b5a63; }
  .ts-page .btns { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 8px; }
  .read-box { margin: 0 auto; background: #fff; color: #1c1c22; padding: 24px; border: 1px solid #ddd8cc; transition: max-width 200ms; }
  .read-box p { margin: 0; }
  .read-box.wcag-spacing * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
  .read-box.wcag-spacing p + p { margin-top: 2em !important; }
  .clamp-graph { width: 100%; height: auto; display: block; }
  .clamp-graph text { font: 11px var(--f-mono); fill: var(--ink-3); }
  .pair-spec { background: #fff; color: #1c1c22; padding: 28px; border: 1px solid #ddd8cc; }
  .pair-spec .ph { font-size: 38px; line-height: 1.05; margin: 0 0 12px; }
  .pair-spec .pk { font-size: 12px; letter-spacing: .12em; text-transform: uppercase; margin: 0 0 8px; color: #6b6a72; }
  .pair-spec .pb { font-size: 17px; line-height: 1.6; margin: 0; max-width: 58ch; }
  .xh-row { display: flex; gap: 24px; align-items: flex-end; flex-wrap: wrap; margin-top: 20px; padding-top: 16px; border-top: 1px solid #eee; }
  .xh-row div { text-align: center; } .xh-row span { display: block; font-size: 56px; line-height: 1; color: #1c1c22; position: relative; }
  .xh-row small { font: 10px var(--f-mono); color: #6b6a72; }

  /* ch03 */
  .bm-wrap { display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .bm-diagram { font: 11px var(--f-mono); text-align: center; color: #1c1c22; }
  .bm-l { position: relative; padding: 18px 26px; }
  .bm-l > .bm-lbl { position: absolute; top: 3px; left: 6px; font-size: 10px; text-transform: uppercase; letter-spacing: .06em; }
  .bm-l > .bm-v { position: absolute; font-size: 11px; }
  .bm-mar { background: #fbe0c2; border: 1px dashed #b97a2a; }
  .bm-bor { background: #ffd37a; border: 1px solid #8a5a00; }
  .bm-pad { background: #c5e8cf; border: 1px dashed #1d6b3f; }
  .bm-con { background: #c9cff8; border: 1px solid #2a39c9; padding: 10px 18px; min-width: 120px; }
  .bm-live { background: repeating-linear-gradient(45deg, #fbe0c2 0 6px, #fdf0e2 6px 12px); display: inline-block; }
  .bm-live .bx { background: #fff; border-style: solid; border-color: #1c1c22; }
  .bm-live .bx-in { background: #c9cff8; padding: 6px; font-size: 13px; }
  .bm-live .bx-padvis { background: #c5e8cf; }
  .scale-bars { display: grid; gap: 6px; }
  .scale-bar { display: grid; grid-template-columns: 88px 52px minmax(0,1fr) auto; gap: 12px; align-items: center; font: 12px var(--f-mono); color: var(--ink-2); }
  .scale-bar i { display: block; height: 14px; background: var(--ink); min-width: 1px; }
  .scale-bar.off i { background: var(--bad); }
  .prox-form { background: #fff; color: #1c1c22; padding: 24px; border: 1px solid #ddd8cc; width: 100%; max-width: 340px; }
  .prox-form label { display: block; font-size: 14px; font-weight: 600; }
  .prox-form .f { border: 1.5px solid #8b8a93; border-radius: 6px; height: 40px; background: #fff; }
  .prox-form h5 { margin: 0 0 16px; font-size: 18px; }

  .sx { --u: 8px; --s1: calc(var(--u) * 1); --s2: calc(var(--u) * 2); --s3: calc(var(--u) * 3); --s4: calc(var(--u) * 4); --s6: calc(var(--u) * 6); font-family: "Instrument Sans", system-ui, sans-serif; color: #1c1c22; position: relative; }
  .sx .card { background: #fff; border: 1px solid #e3dfd5; border-radius: 8px; overflow: hidden; max-width: 340px; }
  .sx .card .img { aspect-ratio: 16/9; background: linear-gradient(135deg,#d6dbfb,#f6dcd2); }
  .sx .card .bd { padding: var(--s3); display: flex; flex-direction: column; gap: var(--s1); }
  .sx .card .acts { display: flex; gap: var(--s1); margin-top: var(--s2); }
  .sx h5 { margin: 0; font-size: 18px; line-height: 1.25; } .sx p { margin: 0; font-size: 14px; line-height: 1.5; color: #4a4950; } .sx small { font-size: 12px; color: #5f5e66; }
  .sx .b { display: inline-flex; align-items: center; gap: var(--s1); padding: var(--s1) var(--s2); background: #1f2a8a; color: #fff; border: 0; border-radius: 6px; font: 600 14px/1.2 inherit; font-family: inherit; }
  .sx .b.o { background: #fff; color: #1f2a8a; box-shadow: inset 0 0 0 1.5px #1f2a8a; }
  .sx .b svg { width: 16px; height: 16px; }
  .sx .row { display: flex; gap: var(--s2); flex-wrap: wrap; align-items: center; }
  .sx nav { display: flex; align-items: center; gap: var(--s3); padding: var(--s2) var(--s3); background: #fff; border: 1px solid #e3dfd5; border-radius: 8px; font-size: 14px; }
  .sx nav .logo { font-weight: 700; margin-right: auto; }
  .sx nav ul { display: flex; gap: var(--s3); list-style: none; margin: 0; padding: 0; }
  .sx form { background: #fff; border: 1px solid #e3dfd5; border-radius: 8px; padding: var(--s3); display: flex; flex-direction: column; gap: var(--s3); max-width: 340px; }
  .sx .fld { display: flex; flex-direction: column; gap: var(--s1); }
  .sx .fld label { font-size: 14px; font-weight: 600; }
  .sx .fld .in { height: 40px; border: 1.5px solid #8b8a93; border-radius: 6px; padding: 0 var(--s2); display: flex; align-items: center; color: #6b6a72; font-size: 14px; }
  .sx .lst { background: #fff; border: 1px solid #e3dfd5; border-radius: 8px; list-style: none; margin: 0; padding: 0; max-width: 380px; }
  .sx .lst li { display: flex; align-items: center; gap: var(--s2); padding: var(--s2) var(--s3); border-bottom: 1px solid #eee; }
  .sx .lst li:last-child { border-bottom: 0; }
  .sx .lst .tx { flex: 1; display: flex; flex-direction: column; gap: 2px; }
  .sx .lst svg { width: 20px; height: 20px; color: #4a4950; }
  .sx article { background: #fff; border: 1px solid #e3dfd5; padding: var(--s4); max-width: 520px; }
  .sx article h5 { font-size: 26px; margin-bottom: var(--s1); }
  .sx article .meta { margin-bottom: var(--s3); display: block; }
  .sx article p { font-size: 15px; line-height: 1.6; margin-bottom: var(--s2); }
  .sx article blockquote { margin: var(--s3) 0; padding-left: var(--s2); border-left: 3px solid #c8391a; font-size: 17px; }
  .sx .prods { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: var(--s2); max-width: 560px; }
  .sx .prod { background: #fff; border: 1px solid #e3dfd5; border-radius: 8px; padding: var(--s2); display: flex; flex-direction: column; gap: var(--s1); }
  .sx .prod .ph { aspect-ratio: 1; border-radius: 4px; background: #efeae0; }
  .sx .prod .pr { font-weight: 700; font-size: 15px; }
  .sx .phone { width: 300px; background: #fff; border: 8px solid #1c1c22; border-radius: 28px; overflow: hidden; display: flex; flex-direction: column; }
  .sx .phone .bar { padding: var(--s2) var(--s2); font-weight: 700; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; }
  .sx .phone .ct { padding: var(--s2); display: flex; flex-direction: column; gap: var(--s2); }
  .sx .phone .it { display: flex; gap: var(--s2); align-items: center; }
  .sx .phone .av { width: 40px; height: 40px; border-radius: 50%; background: #d6dbfb; flex: none; }
  .sx .phone .tabs { display: flex; justify-content: space-around; padding: var(--s1) 0; border-top: 1px solid #eee; }
  .sx .phone .tabs span { display: flex; flex-direction: column; align-items: center; font-size: 10px; gap: 2px; padding: var(--s1); }
  .sx .phone .tabs svg { width: 20px; height: 20px; }
  .sx.wonky .card .bd { padding: 9px 21px 30px 13px; gap: 3px; } .sx.wonky .card .acts { margin-top: 5px; gap: 17px; }
  .sx.wonky .b { padding: 5px 11px 9px; } .sx.wonky nav { padding: 6px 31px; gap: 9px; } .sx.wonky nav ul { gap: 27px; }
  .sx.wonky form { padding: 13px 22px; gap: 7px; } .sx.wonky .fld { gap: 11px; }
  .sx.wonky .lst li { padding: 5px 19px; gap: 21px; } .sx.wonky .lst li:nth-child(2) { padding: 14px 9px; }
  .sx.wonky article { padding: 11px 29px; } .sx.wonky article p { margin-bottom: 23px; } .sx.wonky article blockquote { margin: 5px 0 31px; }
  .sx.wonky .prods { gap: 5px 23px; } .sx.wonky .prod { padding: 7px 13px; gap: 1px; } .sx.wonky .phone .ct { padding: 5px 19px; gap: 13px; }
  .opt-btn { display: inline-flex; align-items: center; gap: 8px; background: #1f2a8a; color: #fff; font: 600 15px/20px "Instrument Sans", sans-serif; border-radius: 6px; padding: 12px 20px; }
  .opt-btn svg { width: 18px; height: 18px; }
  .opt-btn.fix { padding: 12px 22px 12px 16px; }
  .opt-pill { display: inline-block; background: #1c1c22; color: #fff; font: 700 12px/1 "Archivo", sans-serif; letter-spacing: .1em; text-transform: uppercase; border-radius: 99px; padding: 8px 14px; }
  .opt-pill.fix { padding: 9px 14px 7px; }
  .dens { background: #fff; color: #1c1c22; border: 1px solid #ddd8cc; max-width: 560px; margin: 0 auto; }
  .dens header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; }
  .dens h5 { margin: 0; } .dens p { margin: 0; color: #4a4950; }
  .dens .items { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); }
  .dens .itm { border: 1px solid #ece8de; border-radius: 6px; }
  .dens .itm b { display: block; }

  /* ch04 grid lab */
  .gl-outer { width: 100%; overflow: hidden; }
  .gl-frame { background: #fff; color: #1c1c22; transform-origin: top left; border: 1px solid #c9c3b5; position: relative; font-family: "Instrument Sans", system-ui, sans-serif; }
  .gl-con { margin: 0 auto; position: relative; }
  .gl-grid { display: grid; position: relative; z-index: 1; padding: 24px 0 32px; align-items: start; }
  .gl-grid > * { min-width: 0; }
  .gl-ov { position: absolute; inset: 0; display: grid; z-index: 2; pointer-events: none; }
  .gl-ov i { background: rgb(200 57 26 / .14); border-left: 1px solid rgb(200 57 26 / .45); border-right: 1px solid rgb(200 57 26 / .45); }
  .gl-nav { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid #eee; font-size: 14px; }
  .gl-nav b { font-size: 16px; } .gl-nav span { display: flex; gap: 18px; }
  .gl-hero h4 { font-size: 34px; line-height: 1.05; margin: 0 0 12px; letter-spacing: -0.02em; }
  .gl-hero p { margin: 0 0 16px; color: #4a4950; font-size: 15px; }
  .gl-img { background: linear-gradient(135deg,#d6dbfb,#f6dcd2); min-height: 180px; border-radius: 6px; }
  .gl-card { background: #f6f4ef; padding: 16px; border-radius: 6px; font-size: 14px; }
  .gl-card b { display: block; margin-bottom: 4px; }
  .gl-frame.broken .gl-hero { margin-left: 13px; } .gl-frame.broken .gl-card:nth-of-type(2) { margin-top: 9px; padding: 22px 11px; } .gl-frame.broken .gl-card:nth-of-type(3) { margin-left: -7px; } .gl-frame.broken .gl-img { margin-right: 18px; }
  .fx-stage { overflow-x: auto; display: flex; gap: 12px; padding: 12px; background: #fff; border: 1px dashed #8b8a93; min-height: 220px; }
  .fx-stage > div { background: #1f2a8a; color: #fff; font: 600 13px/1 "Instrument Sans", sans-serif; padding: 14px; border-radius: 4px; display: flex; align-items: center; justify-content: center; }
  .fx-stage > div:nth-child(2) { padding: 28px 14px; } .fx-stage > div:nth-child(4) { padding: 14px 40px; } .fx-stage > div:nth-child(5) { background: #c8391a; }
  .cq-row { display: flex; gap: 16px; align-items: flex-start; overflow-x: auto; padding-bottom: 8px; }
  .cq-frame { container-type: inline-size; background: #fff; color: #1c1c22; border: 1px solid #c9c3b5; flex: none; font-family: "Instrument Sans", system-ui, sans-serif; }
  .cq-in { padding: 12px; display: grid; gap: 10px; grid-template-columns: 1fr; }
  .cq-in h5 { margin: 0; font-size: 18px; line-height: 1.1; }
  .cq-in .cq-img { background: linear-gradient(135deg,#d6dbfb,#f6dcd2); aspect-ratio: 16/9; border-radius: 4px; }
  .cq-in .cq-cards { display: grid; gap: 8px; grid-template-columns: 1fr; }
  .cq-in .cq-cards div { background: #f6f4ef; padding: 8px; font-size: 11px; border-radius: 4px; }
  .cq-in p { margin: 0; font-size: 12px; color: #4a4950; }
  @container (min-width: 400px) { .cq-in { grid-template-columns: 1fr 1fr; padding: 16px; gap: 14px; } .cq-in .cq-cards { grid-column: 1 / -1; grid-template-columns: 1fr 1fr; } .cq-in h5 { font-size: 22px; } }
  @container (min-width: 640px) { .cq-in { grid-template-columns: 5fr 7fr; padding: 24px; } .cq-in .cq-cards { grid-template-columns: repeat(3, 1fr); } .cq-in h5 { font-size: 30px; } }
  .align-demo { background: #fff; color: #1c1c22; padding: 20px; width: 100%; max-width: 320px; position: relative; font-family: "Instrument Sans", sans-serif; }
  .align-demo h5 { margin: 0 0 8px; font-size: 20px; } .align-demo p { margin: 0 0 12px; font-size: 13px; color: #4a4950; }
  .align-demo .chip { display: inline-block; font-size: 11px; background: #eef0fd; padding: 3px 8px; border-radius: 99px; margin-bottom: 10px; }
  .align-demo .b2 { display: inline-block; background: #1f2a8a; color: #fff; font-size: 13px; padding: 8px 14px; border-radius: 4px; }
  .align-demo.bad h5 { margin-left: 6px; } .align-demo.bad p { padding-left: 14px; } .align-demo.bad .b2 { margin-left: 22px; } .align-demo.bad .chip { margin-left: 3px; }
  .align-guide { position: absolute; top: 0; bottom: 0; left: 20px; border-left: 1px dashed #c8391a; }
  `);

  /* ===================================================================== 01 */
  const evoSteps = [
    ['Raw content', 'Unstyled content: every element has the same weight, so nothing guides the eye. The content is all there — but the reader has to do all the work.'],
    ['Typeface', 'A deliberate sans-serif designed for screens improves legibility and sets a tone. Yet every line is still the same size, so there is no entry point.'],
    ['Type scale', 'A type scale creates hierarchy: the title is now clearly first, metadata recedes, and body text is set for comfortable reading.'],
    ['Spacing', 'Padding gives the content room; consistent spacing between items groups related information (proximity) and separates groups.'],
    ['Alignment', 'Elements now share edges. A strong left edge lets the eye scan downwards without hunting, and tags align on a shared baseline.'],
    ['Colour & hierarchy', 'Colour is now used with intent: one primary action, a secondary action that is clearly subordinate, and muted metadata that does not compete.'],
    ['States & access', 'Finally the interface responds: hover and focus states, 44px touch targets and visible keyboard focus. It now works for more people, in more situations.'],
  ];
  chapter({
    n: '01', title: 'Foundations of Interface Design', short: 'Foundations', minutes: 25, labs: 3,
    summary: 'What interfaces are for, how perception shapes design, and how to justify a decision.',
    intro: 'Good interfaces are not decorated — they are decided. This chapter shows how a handful of deliberate decisions transforms raw content into something people can use, and how to explain why.',
    objectives: ['Describe an interface as a set of decisions that each serve a user need', 'Recognise the core principles: clarity, hierarchy, consistency, feedback and access', 'Use the squint test to evaluate visual emphasis', 'Justify a design decision with a principle and evidence, not taste alone'],
    sections: [
      { title: 'An interface is a set of decisions', html: () => prose(`<p>Every interface you have ever used is the sum of hundreds of small decisions: which typeface, how large, how much space, which colour, what happens when you press. None of them is arbitrary in good work. Each <strong>solves a problem for a person trying to do something</strong>.</p>
          <p>This lab reverses the process. Start with raw content and add one layer of decisions at a time. Notice that nothing is added that does not do a job.</p>`) +
          lab({ id: 'lab-evo', num: '1.1', title: 'One decision at a time', lead: 'Step through seven layers of design decisions applied to the same content.',
            controls: seg({ name: 'evo', label: 'Layer of decisions', value: 0, options: evoSteps.map((s, i) => [i, i]) }) + `<div class="readout" id="evo-name"></div>` + `<div class="btn-row"><button class="btn small ghost" id="evo-prev">${icon('arrow-left')} Back</button><button class="btn small" id="evo-next">Next ${icon('arrow-right')}</button></div>`,
            stage: `<div class="stage-center"><div class="evo s0" id="evo"><div class="evo-img" role="img" aria-label="Abstract event artwork"></div><div class="evo-body"><div class="evo-meta">Workshop · 14 March · Belfast</div><h4>Designing with Type</h4><p>A hands-on session exploring scale, rhythm and hierarchy in digital typography.</p><div class="evo-tags"><span>Typography</span><span>Beginner</span><span>3 hours</span></div><div class="evo-actions"><button type="button">Book a place</button><button type="button">Save</button></div></div></div></div>`,
            why: `<p>${evoSteps[0][1]}</p>` }),
        init(root) {
          const card = $('#evo', root);
          const set = (i) => {
            i = Math.max(0, Math.min(6, i));
            card.className = 'evo ' + Array.from({ length: i + 1 }, (_, k) => 's' + k).join(' ');
            $(`input[name="evo"][value="${i}"]`, root).checked = true;
            $('#evo-name', root).innerHTML = `<b>Layer ${i}:</b> ${evoSteps[i][0]}`;
            why(root, 'lab-evo', `<p><strong>${evoSteps[i][0]}.</strong> ${evoSteps[i][1]}</p>`);
          };
          $$('input[name="evo"]', root).forEach((r) => r.addEventListener('change', () => set(+r.value)));
          $('#evo-prev', root).onclick = () => set(+radio(root, 'evo') - 1);
          $('#evo-next', root).onclick = () => set(+radio(root, 'evo') + 1);
          set(0);
        } },
      { title: 'Principles, not rules', html: () => prose(`<p>Across decades of practice a few principles keep recurring. They are useful because they connect directly to how people perceive and act:</p>
          <ul><li><strong>Clarity</strong> — people should understand what something is and what it does without effort.</li>
          <li><strong>Hierarchy</strong> — the most important thing should be noticed first.</li>
          <li><strong>Consistency</strong> — the same thing should look and behave the same way everywhere, so learning transfers.</li>
          <li><strong>Feedback</strong> — every action deserves a visible, timely response.</li>
          <li><strong>Forgiveness</strong> — mistakes should be easy to prevent, notice and undo.</li>
          <li><strong>Access</strong> — the design should work for people with different abilities, devices and contexts.</li></ul>`) +
          callout('rule', 'Conventions are tools', `<p>You will meet many “rules” in this lab: an 8px grid, 45–75 characters per line, 4.5:1 contrast. Treat them as <strong>well-tested starting points with reasons</strong>. Some (like WCAG contrast) are formal requirements; others are craft conventions. Know which is which, know the reason behind each, and you will know when breaking one is justified.</p>`) +
          callout('exception', 'When exceptions are appropriate', `<p>A poster-style landing page might use a single 160px word; a data-dense trading tool might use 4px spacing throughout. Both break “typical” conventions for a reason tied to their users and context. The test is always: <em>can you explain who benefits and how?</em></p>`) },
      { title: 'Seeing like a user: the squint test', html: () => prose(`<p>Before reading, people <em>see</em>. In the first fraction of a second the visual system groups shapes, notices contrast and finds the heaviest element. Designers simulate this by squinting — blurring detail so only visual weight remains.</p>`) +
          lab({ id: 'lab-squint', num: '1.2', title: 'The squint test', lead: 'Blur two versions of the same screen. Which one still tells you where to look?',
            controls: toggle({ id: 'squint', label: 'Blur (squint)' }) + `<p class="ctl-hint">With the blur on, you can no longer read words — only shapes, size and contrast remain. That is roughly what peripheral vision and a first glance give you.</p>`,
            stage: `<div class="grid-2" id="squint-stage">
              <div><span class="stage-label">Version A</span><div class="demo" style="padding:20px"><div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:14px"><b style="font-size:15px">Account</b><span style="font-size:15px;color:#1f2a8a">Help</span></div><p style="font-size:15px;margin:0 0 8px">Your plan</p><p style="font-size:15px;margin:0 0 8px">Pro — £12/month</p><p style="font-size:15px;margin:0 0 14px;color:#1f2a8a">Upgrade to Team</p><p style="font-size:15px;color:#1f2a8a;margin:0 0 8px">Cancel plan</p><p style="font-size:15px;color:#1f2a8a;margin:0">Download invoices</p></div></div>
              <div><span class="stage-label">Version B</span><div class="demo" style="padding:20px"><div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:20px;font-size:13px;color:#5b5a63"><span>Account</span><span>Help</span></div><p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#5b5a63;margin:0 0 4px">Your plan</p><p style="font-size:26px;font-weight:700;margin:0 0 16px;line-height:1.1">Pro <span style="font-size:15px;font-weight:400;color:#5b5a63">£12/month</span></p><span class="dbtn" style="margin-bottom:16px">Upgrade to Team</span><div style="display:flex;gap:16px;font-size:13px"><span style="color:#1f2a8a;text-decoration:underline">Download invoices</span><span style="color:#5b5a63;text-decoration:underline">Cancel plan</span></div></div></div></div>`,
            why: `<p>Turn the blur on. In version A every line has the same weight, so nothing survives the blur — the primary action is invisible. In version B the plan name and the upgrade button remain distinct blobs: hierarchy has been designed, not left to chance.</p>` }),
        init(root) { $('#squint', root).addEventListener('change', (e) => $('#squint-stage', root).classList.toggle('squint-on', e.target.checked)); } },
      { title: 'Justifying a decision', html: () => prose(`<p>“It looks better” is a starting point, not a justification. A strong design rationale names <strong>the user need, the principle, and the evidence</strong>. Evidence might be a guideline (WCAG), research (eye-tracking studies, usability tests), a measurement (contrast ratio, characters per line) or an observation from testing with real people.</p>`) +
          lab({ id: 'lab-just', num: '1.3', title: 'Which justification is strongest?', lead: 'A designer increased the size of the “Pay now” button and moved it to the bottom of a checkout screen.',
            stage: `<div class="quiz" id="quiz-just" style="max-width:640px"><fieldset class="seg" style="border:0;padding:0"><legend class="lbl" style="font-weight:600;margin-bottom:8px">Choose the strongest rationale</legend><div class="quiz-opts">
              ${[['a', '“Bigger buttons look more modern.”'], ['b', '“The client asked for it to be bigger.”'], ['c', '“It is the primary action; at the bottom it sits where the eye finishes scanning the order, and at 48px tall it is easy to hit on mobile. In testing, 3 of 5 participants hesitated finding the old button.”'], ['d', '“Every app does it this way.”']]
                .map(([v, t]) => `<label class="switch" style="justify-content:flex-start;font-weight:400;border:1px solid var(--rule);padding:8px 12px;background:var(--surface)"><input type="radio" name="just" value="${v}" style="appearance:auto;width:20px;height:20px;border:0;background:none"><span>${t}</span></label>`).join('')}
              </div></fieldset><div class="quiz-feedback" id="just-fb" aria-live="polite"></div></div>` }),
        init(root) {
          const fb = { a: ['no', 'Taste and trend are not reasons users benefit from. What problem does size solve?'], b: ['no', 'Stakeholder requests matter, but they need translating into user value — otherwise the next request reverses it.'], c: ['ok', 'Strong: it names the role of the element (primary action), a perceptual principle (scan path), a measurable property (48px target) and evidence from testing.'], d: ['no', 'Convention is useful evidence (people transfer expectations between apps), but on its own it does not explain why the convention works here.'] };
          $$('input[name="just"]', root).forEach((r) => r.addEventListener('change', () => { const [k, t] = fb[r.value]; const el = $('#just-fb', root); el.className = 'quiz-feedback ' + k; el.textContent = t; }));
        } },
    ],
    challenge: { title: 'Annotate an interface you use every day', brief: `<p>Take a screenshot of an app you use daily (banking, music, travel). Annotate <strong>five design decisions</strong>. For each, write one sentence naming the user need, the principle it serves, and how you would test whether it works. Then propose <strong>one change</strong> and justify it the same way.</p>`,
      solution: `<p>An example annotation for a music app’s player screen: “The play button is the largest control (hierarchy) because it is the action people take most; it sits in the thumb zone (ergonomics); I would test by timing how quickly first-time users start playback.” Good annotations are specific, connect a visual property to a behaviour, and suggest how to measure success.</p>` },
    reflect: ['Think of an interface that frustrated you recently. Which principle did it break?', 'When did you last make a design decision you could not justify? How would you find evidence for it now?', 'Which “rule” have you followed without knowing why?'],
    takeaways: ['Design is a sequence of decisions, each solving a problem.', 'Hierarchy is designed — it never emerges by accident.', 'Conventions are tools with reasons; learn the reasons.', 'Justify with need, principle and evidence.'],
    reading: [{ t: 'Building Beautiful UIs', a: 'Christopher Murphy — a course in a book', url: 'https://bbuis.org/' }, { t: 'Laws of UX', a: 'Jon Yablonski — psychology principles for designers', url: 'https://lawsofux.com/' }, { t: 'Refactoring UI', a: 'Adam Wathan & Steve Schoger', url: 'https://www.refactoringui.com/' }, { t: 'The Design of Everyday Things', a: 'Don Norman — affordances, signifiers and feedback', url: 'https://jnd.org/the-design-of-everyday-things-revised-and-expanded-edition/' }],
  });

  /* ===================================================================== 02 */
  const RATIOS = [['1.067', 'Minor Second — 1.067'], ['1.125', 'Major Second — 1.125'], ['1.2', 'Minor Third — 1.200'], ['1.25', 'Major Third — 1.250'], ['1.333', 'Perfect Fourth — 1.333'], ['1.414', 'Augmented Fourth — 1.414'], ['1.5', 'Perfect Fifth — 1.500'], ['1.618', 'Golden Ratio — 1.618'], ['custom', 'Custom ratio…']];
  const FONTS = [['"Instrument Sans", sans-serif', 'Instrument Sans (grotesque)'], ['"Source Serif 4", serif', 'Source Serif 4 (text serif)'], ['"Instrument Serif", serif', 'Instrument Serif (display serif)'], ['"Archivo", sans-serif', 'Archivo (neo-grotesque)'], ['"JetBrains Mono", monospace', 'JetBrains Mono (monospace)'], ['Georgia, serif', 'Georgia (system serif)'], ['system-ui, sans-serif', 'System UI']];
  const STEPS = [[6, 'Display'], [5, 'H1'], [4, 'H2'], [3, 'H3'], [2, 'H4'], [1, 'Lead'], [0, 'Body'], [-1, 'Small'], [-2, 'Caption']];
  chapter({
    n: '02', title: 'Typography and Type Scales', short: 'Typography', minutes: 45, labs: 4,
    summary: 'Typeface choice, pairing, scales, measure, leading and responsive type with rem and clamp().',
    intro: 'Most interfaces are 80–95% text. Typography is not a finishing touch — it is the interface. Here you will build a modular type scale, tune readability and make type respond to the screen.',
    objectives: ['Choose and pair typefaces for a stated purpose', 'Generate a modular type scale and apply it to a real page', 'Set line length, line height and spacing for comfortable reading', 'Explain rem units and write a fluid clamp() declaration', 'Export a type system as CSS custom properties'],
    sections: [
      { title: 'Choosing and pairing typefaces', html: () => prose(`<p>A typeface carries tone before a word is read. For interfaces, prioritise <strong>legibility</strong> (can each letter be distinguished?) and <strong>readability</strong> (is a block of text comfortable?). Generous x-height, open apertures and distinct letterforms (Il1, 0O) help on screens.</p><p>When pairing, aim for <strong>contrast with harmony</strong>: different enough to signal roles (heading vs body), similar enough in proportion or mood to belong together. One family with several weights is often enough.</p>`) +
          lab({ id: 'lab-pair', num: '2.1', title: 'Typeface pairing bench', lead: 'Pair a heading face with a body face and compare x-heights.',
            controls: UI.select({ id: 'pair-h', label: 'Heading typeface', options: FONTS, value: FONTS[2][0] }) + UI.select({ id: 'pair-b', label: 'Body typeface', options: FONTS, value: FONTS[0][0] }) + range({ id: 'pair-w', label: 'Heading weight', min: 300, max: 800, step: 100, value: 400 }),
            stage: `<div class="pair-spec" id="pair-spec"><p class="pk">Chapter one</p><p class="ph">Shape follows the reader</p><p class="pb">Interfaces are read in fragments: a label here, a heading there, a paragraph when something matters. Body type must stay comfortable for long stretches; headings must be found at a glance.</p><div class="xh-row" id="xh-row"></div></div>`,
            why: '' }),
        init(root) {
          const upd = () => {
            const h = $('#pair-h', root).value, b = $('#pair-b', root).value, w = num('pair-w');
            const s = $('#pair-spec', root); s.querySelector('.ph').style.fontFamily = h; s.querySelector('.ph').style.fontWeight = w;
            s.querySelector('.pb').style.fontFamily = b; s.querySelector('.pk').style.fontFamily = b;
            $('#xh-row', root).innerHTML = FONTS.slice(0, 6).map(([f, l]) => `<div><span style="font-family:${f}">xHg</span><small>${l.split(' (')[0]}</small></div>`).join('');
            const name = (v) => FONTS.find((f) => f[0] === v)[1];
            let m = '';
            if (h === b) m = 'One family for both roles: very harmonious. You will need size, weight and spacing — not typeface — to create contrast.';
            else if (/Mono/.test(b)) m = 'A monospace body face spaces every glyph equally, which slows reading in long passages. Monospace suits code, data and tabular figures, not paragraphs.';
            else if (/Instrument Serif/.test(b)) m = 'A display serif is drawn for large sizes: hairline strokes and tight spacing break down at body sizes and on low-resolution screens.';
            else if ((/serif/.test(h) && !/sans/.test(h)) === (/serif/.test(b) && !/sans/.test(b))) m = 'Two typefaces from the same category can look like a mistake rather than a choice — the contrast is too small to signal different roles.';
            else m = `Good contrast of roles: ${name(h).split(' (')[0]} for headings and ${name(b).split(' (')[0]} for reading. Check the x-height row — similar x-heights make a pairing feel consistent at the same size.`;
            if (w >= 700 && /Instrument Serif/.test(h)) m += ' (Instrument Serif has a single weight; the browser fakes bold, which distorts the letterforms — another reason to check what weights a family really includes.)';
            why(root, 'lab-pair', `<p>${m}</p>`);
          };
          $('#lab-pair', root).addEventListener('input', upd); upd();
        } },
      { title: 'Modular type scales', html: () => prose(`<p>A <strong>modular scale</strong> multiplies a base size by a fixed ratio: <code>size = base × ratio<sup>step</sup></code>. It gives you a limited, related set of sizes instead of arbitrary numbers. Smaller ratios (1.067–1.2) suit dense apps; larger ratios (1.333–1.618) suit editorial pages with room for drama.</p>`) +
          lab({ id: 'lab-scale', num: '2.2', title: 'Type scale generator', lead: 'Generate a scale, apply it to a realistic page and export it as CSS.',
            controls: range({ id: 'ts-base', label: 'Base size', min: 12, max: 24, step: 1, value: store.get('type', {}).base || 16, unit: 'px' }) +
              UI.select({ id: 'ts-ratio', label: 'Scale ratio', options: RATIOS, value: String(store.get('type', {}).ratio || '1.25') }) +
              `<div class="ctl" id="ts-custom-wrap" hidden><label for="ts-custom">Custom ratio</label><input type="text" id="ts-custom" value="1.3" inputmode="decimal"></div>` +
              UI.select({ id: 'ts-font', label: 'Typeface', options: FONTS, value: FONTS[0][0] }) +
              toggle({ id: 'ts-fluid', label: 'Export as fluid clamp()' }) +
              seg({ name: 'ts-view', label: 'Preview', value: 'page', options: [['page', 'Page'], ['scale', 'Scale']] }),
            stage: `<div id="ts-page-wrap"><div class="demo ts-page" id="ts-page"><nav><b data-step="0">Atelier</b><a href="#" data-step="0" onclick="return false">Courses</a><a href="#" data-step="0" onclick="return false">Journal</a><a href="#" data-step="0" onclick="return false">About</a></nav><div class="in"><p class="cap" data-step="-1" style="text-transform:uppercase;letter-spacing:.08em;font-weight:600">Journal · 6 min read</p><h1 data-step="5">How type builds trust</h1><p data-step="1" style="color:#3d3c45">Readers decide within seconds whether a page is worth their time. Typography makes that first impression.</p><h2 data-step="3">Scale creates order</h2><p data-step="0">A consistent scale tells readers how pieces of content relate. When every heading level is distinct, people can skim the structure before committing to read.</p><h3 data-step="2">Fewer sizes, more meaning</h3><p data-step="0">Most interfaces need only five or six sizes. Each extra size dilutes the meaning of the others.</p><p class="cap" data-step="-1">Figure 1 — A modular scale from a single ratio.</p><div class="btns"><span class="dbtn" data-step="0">Subscribe</span><span class="dbtn sec" data-step="0">Read later</span></div></div></div></div>
              <div id="ts-scale-wrap" hidden><div class="tbl-wrap"><table class="tbl ts-table"><thead><tr><th>Step</th><th>Role</th><th class="num">px</th><th class="num">rem</th><th>Sample</th></tr></thead><tbody id="ts-rows"></tbody></table></div></div>
              ${codeOut('ts-css')}<div class="btn-row" style="margin-top:8px"><button class="btn small ghost" id="ts-dl">${icon('download')} Download typography.css</button></div>`,
            why: '' }),
        init(root) {
          const L = $('#lab-scale', root);
          const ratio = () => { const v = $('#ts-ratio', root).value; if (v === 'custom') { const c = parseFloat($('#ts-custom', root).value); return c > 1 && c < 3 ? c : 1.3; } return parseFloat(v); };
          const upd = () => {
            const base = num('ts-base'), r = ratio(), font = $('#ts-font', root).value, fluid = $('#ts-fluid', root).checked;
            $('#ts-custom-wrap', root).hidden = $('#ts-ratio', root).value !== 'custom';
            const size = (s) => base * Math.pow(r, s);
            const lh = (px) => (px >= 40 ? 1.1 : px >= 28 ? 1.2 : px >= 20 ? 1.3 : 1.55);
            const page = $('#ts-page', root); page.style.setProperty('--demo-font', font); page.style.fontFamily = font;
            $$('[data-step]', page).forEach((el) => { const px = size(+el.dataset.step); el.style.fontSize = px + 'px'; el.style.lineHeight = lh(px); if (/H[123]/.test(el.tagName)) el.style.fontWeight = 650; });
            $('#ts-rows', root).innerHTML = STEPS.map(([s, n]) => { const px = size(s); return `<tr><td class="mono">${s > 0 ? '+' + s : s}</td><td>${n}</td><td class="num">${round(px, 1)}</td><td class="num">${round(px / 16, 3)}</td><td class="sample" style="font-family:${font};font-size:${px}px">Interface type</td></tr>`; }).join('');
            const view = radio(root, 'ts-view'); $('#ts-page-wrap', root).hidden = view !== 'page'; $('#ts-scale-wrap', root).hidden = view !== 'scale';
            // CSS export
            const vMin = 360, vMax = 1240, rMin = 1 + (r - 1) * 0.75, bMin = base * 0.9375;
            let out = `/* Type scale — base ${base}px, ratio ${r} (generated in UI Lab) */\n:root {\n  --font-body: ${font};\n  --ratio: ${r};\n`;
            STEPS.slice().reverse().forEach(([s, n]) => {
              const max = size(s);
              if (fluid) { const min = bMin * Math.pow(rMin, s), slope = (max - min) / (vMax - vMin), inter = min - slope * vMin;
                out += `  --step-${s < 0 ? 'n' + -s : s}: clamp(${round(min / 16, 4)}rem, ${round(inter / 16, 4)}rem + ${round(slope * 100, 4)}vw, ${round(max / 16, 4)}rem); /* ${n} */\n`; }
              else out += `  --step-${s < 0 ? 'n' + -s : s}: ${round(max / 16, 4)}rem; /* ${n} · ${round(max, 2)}px */\n`;
            });
            out += `}\n\nbody { font-family: var(--font-body); font-size: var(--step-0); line-height: 1.55; }\nh1 { font-size: var(--step-5); line-height: 1.1; }\nh2 { font-size: var(--step-4); line-height: 1.2; }\nh3 { font-size: var(--step-3); line-height: 1.25; }\nh4 { font-size: var(--step-2); line-height: 1.3; }\nsmall, .caption { font-size: var(--step-n1); }\n`;
            $('#ts-css', root).textContent = out;
            store.set('type', { base, ratio: r, font, name: (RATIOS.find((x) => parseFloat(x[0]) === r) || [0, 'Custom ' + r])[1] });
            // Feedback
            const smallest = size(-2), h1 = size(5), msgs = [];
            if (r < 1.15) msgs.push(`At ${r} the steps are only ${Math.round((r - 1) * 100)}% apart — adjacent heading levels look almost identical, so <strong>hierarchy collapses</strong>. Small ratios need weight, colour or spacing to separate levels.`);
            else if (r > 1.45) msgs.push(`A ${r} ratio produces dramatic jumps: H1 is ${round(h1)}px. Wonderful for editorial pages, but on small screens big headings wrap into tall blocks — this is where fluid sizes help.`);
            else msgs.push(`A ${r} ratio gives clearly distinct levels without extreme jumps — a dependable choice for most product interfaces.`);
            if (smallest < 12) msgs.push(`Caption size is ${round(smallest, 1)}px — below ~12px text becomes hard to read for many people. Consider not using that step, or raising the base.`);
            if (base < 15) msgs.push(`A ${base}px base is small for body text on screens; 16px (the browser default) or larger is usually more comfortable.`);
            why(root, 'lab-scale', msgs.map((m) => `<p>${m}</p>`).join(''));
          };
          L.addEventListener('input', upd); L.addEventListener('change', upd); upd();
          $('#ts-dl', root).onclick = () => UI.download('typography.css', $('#ts-css', root).textContent);
        } },
      { title: 'Reading comfort: measure, leading and tracking', html: () => prose(`<p><strong>Measure</strong> (line length) controls how far the eye travels before jumping back. Long lines make it easy to lose your place; very short lines break the reading rhythm. 45–75 characters is a widely cited comfortable range for continuous text.</p><p><strong>Leading</strong> (line height) gives the eye a clear path back to the next line. Longer lines need more leading. <strong>Tracking</strong> (letter spacing) should rarely be changed for body text — but small uppercase labels benefit from a little extra.</p>`) +
          lab({ id: 'lab-read', num: '2.3', title: 'Readability workbench', lead: 'Tune a paragraph and watch the measurements.',
            controls: range({ id: 'rd-w', label: 'Line length', min: 20, max: 130, value: 66, unit: 'ch' }) + range({ id: 'rd-fs', label: 'Font size', min: 12, max: 24, value: 17, unit: 'px' }) + range({ id: 'rd-lh', label: 'Line height', min: 1, max: 2.4, step: 0.05, value: 1.6 }) + range({ id: 'rd-ls', label: 'Letter spacing', min: -0.06, max: 0.2, step: 0.01, value: 0, unit: 'em' }) + range({ id: 'rd-ps', label: 'Paragraph spacing', min: 0, max: 2.5, step: 0.25, value: 1, unit: 'em' }) + toggle({ id: 'rd-wcag', label: 'Simulate WCAG 1.4.12 text-spacing override' }) + `<div class="readout" id="rd-out"></div>`,
            stage: `<div class="read-box" id="rd-box"><p>Typography exists to honour content. When a paragraph is set well, the reader forgets it was set at all; their attention goes to the ideas. When it is set badly, every line becomes a small obstacle — the eye loses its place, words crowd together, and reading turns into work.</p><p>Line length, line height and spacing are not independent. A longer measure needs more generous leading so the eye can find the start of the next line; a larger font size changes how many characters fit. Adjust one and you often need to adjust another.</p></div>`, why: '' }),
        init(root) {
          const box = $('#rd-box', root); const cv = document.createElement('canvas').getContext('2d');
          const upd = () => {
            const w = num('rd-w'), fs = num('rd-fs'), lh = num('rd-lh'), ls = num('rd-ls'), ps = num('rd-ps');
            box.style.maxWidth = `calc(${w}ch + 48px)`; box.style.fontSize = fs + 'px'; box.style.lineHeight = lh; box.style.letterSpacing = ls + 'em';
            box.classList.toggle('wcag-spacing', $('#rd-wcag', root).checked);
            $$('p + p', box).forEach((p) => (p.style.marginTop = ps + 'em'));
            const p = box.querySelector('p'); const cs = getComputedStyle(p);
            cv.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; const text = p.textContent;
            const avg = cv.measureText(text).width / text.length + ls * fs;
            const cpl = Math.round(p.clientWidth / avg);
            const out = []; let m = [];
            if (cpl < 40) m.push(`About <strong>${cpl} characters per line</strong> — short lines force frequent returns and break phrases awkwardly.`);
            else if (cpl <= 80) m.push(`About <strong>${cpl} characters per line</strong> — within a comfortable range for continuous reading.`);
            else m.push(`About <strong>${cpl} characters per line</strong> — the return sweep is long and readers lose their place. Narrow the column or increase line height.`);
            if (lh < 1.3) m.push('Line height under 1.3 makes lines of body text collide; ascenders and descenders crowd each other.');
            else if (lh > 2) m.push('Very loose leading disconnects lines — the paragraph reads as a list of separate strips.');
            else if (cpl > 80 && lh < 1.6) m.push('Long lines need extra leading to guide the eye back.');
            if (ls < -0.02) m.push('Negative tracking on body text squeezes letters together — fine for large display headings, harmful at reading sizes.');
            if (ls > 0.06) m.push('Wide tracking on lowercase body text breaks up word shapes, which readers rely on to recognise words quickly.');
            if (ps === 0) m.push('With no paragraph spacing (and no indent), paragraphs merge into one block.');
            if ($('#rd-wcag', root).checked) m.push('This is what users with custom stylesheets may impose (WCAG 2.2 SC 1.4.12). Good layouts let text reflow without clipping or overlap.');
            $('#rd-out', root).innerHTML = `<b>${cpl}</b> chars / line · <b>${round(fs * lh, 1)}px</b> leading`;
            why(root, 'lab-read', m.map((x) => `<p>${x}</p>`).join(''));
          };
          $('#lab-read', root).addEventListener('input', upd); $('#lab-read', root).addEventListener('change', upd); upd();
        } },
      { title: 'Hierarchy, weights and too many sizes', html: () => prose(`<p>Hierarchy comes from <em>contrast between levels</em>, and it can be built from size, weight, colour, case, spacing and position. You rarely need all of them at once — and adding more sizes or weights usually <strong>weakens</strong> hierarchy because no difference stands out.</p>`) +
          compare({
            poor: `<div class="demo" style="padding:18px;width:100%;max-width:320px"><p style="font-size:21px;font-weight:300;margin:0">Order summary</p><p style="font-size:17px;font-weight:700;margin:2px 0">3 items</p><p style="font-size:15px;font-weight:500;margin:2px 0">Subtotal £84.00</p><p style="font-size:13px;font-weight:800;margin:2px 0">Delivery £4.50</p><p style="font-size:19px;font-weight:400;margin:2px 0">Total £88.50</p><p style="font-size:11px;font-weight:600;margin:2px 0">Includes VAT</p></div>`,
            good: `<div class="demo" style="padding:18px;width:100%;max-width:320px"><p style="font-size:20px;font-weight:650;margin:0 0 12px">Order summary</p><div style="display:flex;justify-content:space-between;font-size:15px;color:#4a4950"><span>Subtotal (3 items)</span><span>£84.00</span></div><div style="display:flex;justify-content:space-between;font-size:15px;color:#4a4950;margin:4px 0 12px"><span>Delivery</span><span>£4.50</span></div><div style="display:flex;justify-content:space-between;font-size:20px;font-weight:650;border-top:1px solid #ddd;padding-top:10px"><span>Total</span><span>£88.50</span></div><p style="font-size:13px;color:#5b5a63;margin:4px 0 0">Includes VAT</p></div>`,
            poorNote: 'Six sizes and five weights. Every line shouts differently, so nothing is clearly most important — the total is lost.',
            goodNote: 'Three sizes, two weights. Repeated styles signal “same kind of thing”; the total gets the emphasis because nothing else competes.' }) },
      { title: 'Responsive type: rem and clamp()', html: () => prose(`<p><code>rem</code> units are relative to the root font size, which respects the user’s browser setting. Someone who sets their default to 20px gets proportionally larger text everywhere; text set in <code>px</code> ignores that preference (although browser zoom still works).</p><p><code>clamp(min, preferred, max)</code> lets a size grow with the viewport between two limits — no breakpoints needed. Always include a <code>rem</code> component in the preferred value so text still responds to zoom (WCAG 1.4.4).</p>`) +
          lab({ id: 'lab-clamp', num: '2.4', title: 'Fluid type calculator', lead: 'Define how a heading scales between two viewport widths.',
            controls: range({ id: 'cl-min', label: 'Minimum size', min: 14, max: 48, value: 28, unit: 'px' }) + range({ id: 'cl-max', label: 'Maximum size', min: 20, max: 120, value: 56, unit: 'px' }) + range({ id: 'cl-vmin', label: 'Min viewport', min: 320, max: 800, step: 10, value: 360, unit: 'px' }) + range({ id: 'cl-vmax', label: 'Max viewport', min: 800, max: 1920, step: 10, value: 1280, unit: 'px' }) + range({ id: 'cl-vw', label: 'Simulated viewport', min: 300, max: 1920, step: 10, value: 768, unit: 'px' }) + seg({ name: 'cl-root', label: 'Browser default font size', value: 16, options: [[16, '16px'], [20, '20px'], [24, '24px']] }),
            stage: `<div class="readout" id="cl-code" style="margin-bottom:16px;font-size:13px"></div><svg class="clamp-graph" id="cl-graph" viewBox="0 0 600 200" role="img" aria-label="Graph of font size against viewport width"></svg><div class="demo" style="padding:16px;margin-top:16px;overflow:hidden"><p id="cl-sample" style="margin:0;font-weight:650;line-height:1.1">Fluid heading</p><p class="mono" style="font-size:12px;margin:8px 0 0;color:#5b5a63" id="cl-px"></p></div><div class="grid-2" style="margin-top:16px"><div class="demo" style="padding:12px"><span class="stage-label" style="color:#5b5a63">Body set in px</span><p style="margin:0;font-size:16px" id="cl-px16">16px text ignores the preference.</p></div><div class="demo" style="padding:12px"><span class="stage-label" style="color:#5b5a63">Body set in rem</span><p style="margin:0" id="cl-rem">1rem text follows the user’s setting.</p></div></div>`, why: '' }),
        init(root) {
          const upd = () => {
            let mn = num('cl-min'), mx = num('cl-max'); const v0 = num('cl-vmin'), v1 = num('cl-vmax'), vw = num('cl-vw'), rootPx = +radio(root, 'cl-root');
            if (mx < mn) mx = mn;
            const slope = (mx - mn) / (v1 - v0), inter = mn - slope * v0;
            const code = `font-size: clamp(${round(mn / 16, 3)}rem, ${round(inter / 16, 3)}rem + ${round(slope * 100, 3)}vw, ${round(mx / 16, 3)}rem);`;
            $('#cl-code', root).textContent = code;
            const scale = rootPx / 16; // rem parts scale with user preference
            const at = (w) => Math.min(mx * scale, Math.max(mn * scale, inter * scale + slope * w));
            const cur = at(vw);
            $('#cl-sample', root).style.fontSize = cur + 'px';
            $('#cl-px', root).textContent = `At ${vw}px wide → ${round(cur, 1)}px`;
            $('#cl-rem', root).style.fontSize = rootPx + 'px';
            // graph
            const W = 600, H = 200, X = (w) => 40 + ((w - 300) / (1920 - 300)) * (W - 60), Y = (s) => H - 24 - (s / (120 * 1.5)) * (H - 40);
            let d = ''; for (let w = 300; w <= 1920; w += 20) d += (d ? 'L' : 'M') + X(w).toFixed(1) + ' ' + Y(at(w)).toFixed(1);
            $('#cl-graph', root).innerHTML = `<line x1="40" y1="${H - 24}" x2="${W - 20}" y2="${H - 24}" stroke="currentColor" opacity=".3"/><line x1="${X(v0)}" y1="10" x2="${X(v0)}" y2="${H - 24}" stroke="currentColor" stroke-dasharray="3 3" opacity=".35"/><line x1="${X(v1)}" y1="10" x2="${X(v1)}" y2="${H - 24}" stroke="currentColor" stroke-dasharray="3 3" opacity=".35"/><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.5"/><circle cx="${X(vw)}" cy="${Y(cur)}" r="5" fill="var(--ink)"/><text x="${X(v0) + 4}" y="20">${v0}px</text><text x="${X(v1) + 4}" y="20">${v1}px</text><text x="44" y="${H - 8}">300</text><text x="${W - 50}" y="${H - 8}">1920</text>`;
            const msgs = [`Below ${v0}px the heading stays at ${mn}px; above ${v1}px it caps at ${mx}px. In between it grows smoothly — no jumps at breakpoints.`];
            if (mx / mn > 2.5) msgs.push(`The maximum is ${round(mx / mn, 1)}× the minimum. WCAG 1.4.4 requires text to reach 200% when zoomed; when the vw part dominates, zoom has less effect. Keep max ≤ 2.5 × min, or test zoom carefully.`);
            if (rootPx !== 16) msgs.push(`With a ${rootPx}px browser default, every rem-based value scales by ${round(scale, 2)}×. The px paragraph on the left did not change — users who need larger text are ignored.`);
            why(root, 'lab-clamp', msgs.map((m) => `<p>${m}</p>`).join(''));
          };
          $('#lab-clamp', root).addEventListener('input', upd); $('#lab-clamp', root).addEventListener('change', upd); upd();
        } },
    ],
    challenge: { title: 'Typeset a recipe page for two contexts', brief: `<p>Using the type scale generator, create a type system for a recipe page read on a phone propped up in a kitchen (arm’s length, messy hands) <em>and</em> on a desktop while planning a meal. Decide the base size, ratio, measure and leading. Export the CSS and write three sentences justifying your choices.</p>`,
      solution: `<p>A strong answer might use an 18–20px base (reading at a distance), a moderate ratio such as 1.2 on mobile rising to 1.25 on desktop via clamp(), a 60–70ch measure for the method, and generous 1.6 leading. Ingredient quantities could use tabular figures and a heavier weight so they can be found at a glance. The justification links each choice to the context: distance, interruptions, scanning.</p>` },
    reflect: ['How many font sizes does your current project use? Could you remove two?', 'When would a small ratio such as 1.125 be the better choice?', 'Why does rem matter for people who change their browser settings?'],
    takeaways: ['A type scale limits choices so every size means something.', 'Measure and leading work together.', 'Fewer sizes and weights create stronger hierarchy.', 'Use rem and clamp() so type respects both screens and people.'],
    reading: [{ t: 'Practical Typography', a: 'Matthew Butterick', url: 'https://practicaltypography.com/' }, { t: 'Utopia — fluid type scales', a: 'James Gilyead & Trys Mudford', url: 'https://utopia.fyi/' }, { t: 'clamp() — MDN Web Docs', a: 'Reference and examples', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/clamp' }, { t: 'Understanding SC 1.4.12 Text Spacing', a: 'W3C WAI', url: 'https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html' }, { t: 'Thinking with Type', a: 'Ellen Lupton — 3rd edition, Princeton Architectural Press', url: 'https://papress.com/products/thinking-with-type-3-edition' }, { t: 'The Elements of Typographic Style', a: 'Robert Bringhurst', url: 'https://en.wikipedia.org/wiki/The_Elements_of_Typographic_Style' }],
  });

  /* ===================================================================== 03 */
  const SCALE_DEFAULT = '0, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128';
  const COMPONENTS = {
    button: { name: 'Buttons', html: `<div class="row" data-spec="gap"><button type="button" class="b" data-spec="pad">${icon('plus')} New project</button><button type="button" class="b o" data-spec="pad">Cancel</button><button type="button" class="b o" data-spec="pad" aria-label="Settings">${icon('settings')}</button></div>`, why: 'Buttons usually have more horizontal than vertical padding — text is wider than tall, so equal padding looks cramped at the sides. The gap between buttons must be large enough to separate targets but small enough that they read as a group.' },
    card: { name: 'Card', html: `<div class="card"><div class="img"></div><div class="bd" data-spec="pad,gap"><small>Workshop · 2 hours</small><h5>Colour for interfaces</h5><p>Build an accessible palette from a single brand colour.</p><div class="acts" data-spec="gap"><span class="b">Enrol</span><span class="b o">Details</span></div></div></div>`, why: 'Inside a card, the padding should be larger than the gaps between items — so the content reads as one group held inside the container. Actions get extra space above them to separate “information” from “what you can do”.' },
    nav: { name: 'Navigation', html: `<nav data-spec="pad,gap"><span class="logo">Studio</span><ul data-spec="gap"><li>Work</li><li>Process</li><li>Contact</li></ul><span class="b">Hire us</span></nav>`, why: 'Navigation items need consistent gaps so they read as one set of equal options. The space before the call-to-action can be larger to show it is different in kind.' },
    form: { name: 'Form', html: `<form data-spec="pad,gap" onsubmit="return false"><div class="fld" data-spec="gap"><label>Email address</label><div class="in">name@example.com</div></div><div class="fld" data-spec="gap"><label>Password</label><div class="in">••••••••</div></div><span class="b" style="align-self:flex-start">Sign in</span></form>`, why: 'A label must sit closer to its own field than to the field above. When internal (label→field) spacing is smaller than external (field→field) spacing, each pair groups automatically.' },
    list: { name: 'List', html: `<ul class="lst"><li data-spec="pad,gap">${icon('bell')}<span class="tx"><b>Notifications</b><small>Email and push</small></span>${icon('chevron-right')}</li><li data-spec="pad,gap">${icon('lock')}<span class="tx"><b>Privacy</b><small>Who can see your work</small></span>${icon('chevron-right')}</li><li data-spec="pad,gap">${icon('palette')}<span class="tx"><b>Appearance</b><small>Theme and text size</small></span>${icon('chevron-right')}</li></ul>`, why: 'List rows rely on identical padding: any variation makes one row look selected or broken. The icon-to-text gap is a fixed relationship repeated on every row, creating rhythm.' },
    article: { name: 'Article', html: `<article data-spec="pad"><h5 data-spec="mar">The quiet power of whitespace</h5><small class="meta" data-spec="mar">8 min read · Design</small><p data-spec="mar">Whitespace is not empty. It is the material that separates ideas, frames content and lets the reader breathe.</p><blockquote data-spec="mar">Space is the most underrated design tool.</blockquote><p data-spec="mar">Use it to group what belongs together and divide what does not.</p></article>`, why: 'Long-form layouts use vertical rhythm: paragraph spacing relates to the line height, and larger spaces above headings and quotations mark the start of a new idea.' },
    products: { name: 'Product listing', html: `<div class="prods" data-spec="gap">${['Linen tote', 'Desk lamp', 'Notebook'].map((n, i) => `<div class="prod" data-spec="pad,gap"><div class="ph"></div><small>${['Bags', 'Lighting', 'Paper'][i]}</small><b style="font-size:14px">${n}</b><span class="pr">£${[24, 89, 12][i]}</span></div>`).join('')}</div>`, why: 'In a grid, the gutter between products should be clearly larger than the spacing inside each product, otherwise prices and names start pairing with the neighbouring item.' },
    mobile: { name: 'Mobile screen', html: `<div class="phone"><div class="bar" data-spec="pad">Messages ${icon('search')}</div><div class="ct" data-spec="pad,gap">${['Aoife', 'Ciarán', 'Nadia'].map((n) => `<div class="it" data-spec="gap"><span class="av"></span><span class="tx" style="display:flex;flex-direction:column"><b style="font-size:14px">${n}</b><small>See you at the crit tomorrow</small></span></div>`).join('')}</div><div class="tabs">${[['home', 'Home'], ['message-circle', 'Chats'], ['user', 'Profile']].map(([i, l]) => `<span data-spec="pad">${icon(i)}${l}</span>`).join('')}</div></div>`, why: 'On small screens space is scarce, so it must be systematic. Screen-edge padding (often 16px) should be consistent everywhere, and tab bar items need generous padding to form 44px+ touch targets.' },
  };
  chapter({
    n: '03', title: 'Spacing, Padding and Proximity', short: 'Spacing', minutes: 55, labs: 6,
    summary: 'Box model, 4px/8px systems, proximity, rhythm and optical spacing — with a Figma-style inspector.',
    intro: 'Space is the most used and least understood material in interface design. It groups, separates, emphasises and calms. In this chapter you will measure it, systematise it and learn to see it.',
    objectives: ['Distinguish padding, margin, gap and whitespace using the CSS box model', 'Build and customise a spacing scale on a 4px or 8px base', 'Apply proximity to group related information', 'Inspect and correct spacing in real components', 'Explain when optical adjustment should override mathematical spacing'],
    sections: [
      { title: 'The box model: content, padding, border, margin', html: () => prose(`<p>Every element on the web is a rectangle with four layers. <strong>Padding</strong> is space <em>inside</em> the element, between its content and its border; it shares the element’s background. <strong>Margin</strong> is space <em>outside</em>, pushing other elements away. <strong>Gap</strong> is space between children of a flex or grid container — often clearer than margins because it belongs to the parent, not the children.</p>`) +
          lab({ id: 'lab-box', num: '3.1', title: 'Box model visualiser', lead: 'Adjust each layer and watch the rendered size change.',
            controls: range({ id: 'bm-w', label: 'Width', min: 80, max: 320, value: 180, unit: 'px' }) + range({ id: 'bm-pv', label: 'Padding — vertical', min: 0, max: 64, value: 16, unit: 'px' }) + range({ id: 'bm-ph', label: 'Padding — horizontal', min: 0, max: 64, value: 24, unit: 'px' }) + range({ id: 'bm-b', label: 'Border', min: 0, max: 16, value: 2, unit: 'px' }) + range({ id: 'bm-m', label: 'Margin', min: 0, max: 64, value: 24, unit: 'px' }) + seg({ name: 'bm-sizing', label: 'box-sizing', value: 'border-box', options: [['content-box', 'content-box'], ['border-box', 'border-box']] }),
            stage: `<div class="bm-wrap"><div class="bm-diagram" aria-hidden="true"><div class="bm-l bm-mar"><span class="bm-lbl">margin</span><span class="bm-v" id="bmv-m" style="top:3px;right:8px"></span><div class="bm-l bm-bor"><span class="bm-lbl">border</span><span class="bm-v" id="bmv-b" style="top:3px;right:8px"></span><div class="bm-l bm-pad"><span class="bm-lbl">padding</span><span class="bm-v" id="bmv-p" style="top:3px;right:8px"></span><div class="bm-con" id="bmv-c"></div></div></div></div></div>
              <div><span class="stage-label">Rendered element (margin shown hatched)</span><div class="bm-live" id="bm-live"><div class="bx" id="bm-bx"><div class="bx-in" style="font-family:Instrument Sans,sans-serif;color:#1c1c22">Content</div></div></div></div><div class="readout" id="bm-read" style="width:100%"></div>${codeOut('bm-css')}</div>`, why: '' }),
        init(root) {
          const upd = () => {
            const w = num('bm-w'), pv = num('bm-pv'), ph = num('bm-ph'), b = num('bm-b'), m = num('bm-m'), sz = radio(root, 'bm-sizing');
            const bx = $('#bm-bx', root); Object.assign(bx.style, { width: w + 'px', padding: `${pv}px ${ph}px`, borderWidth: b + 'px', margin: m + 'px', boxSizing: sz, background: '#c5e8cf' });
            const contentW = sz === 'border-box' ? Math.max(0, w - 2 * ph - 2 * b) : w, total = sz === 'border-box' ? w + 2 * m : w + 2 * ph + 2 * b + 2 * m;
            $('#bmv-m', root).textContent = m; $('#bmv-b', root).textContent = b; $('#bmv-p', root).textContent = `${pv} / ${ph}`; $('#bmv-c', root).textContent = `${contentW} × auto`;
            $('#bm-read', root).innerHTML = `content <b>${contentW}px</b> + padding <b>${2 * ph}px</b> + border <b>${2 * b}px</b> = element <b>${sz === 'border-box' ? w : w + 2 * ph + 2 * b}px</b> · with margin <b>${total}px</b>`;
            $('#bm-css', root).textContent = `.box {\n  box-sizing: ${sz};\n  width: ${w}px;\n  padding: ${pv}px ${ph}px; /* block | inline */\n  border: ${b}px solid;\n  margin: ${m}px;\n}`;
            const msgs = [];
            msgs.push(sz === 'border-box' ? `With <code>border-box</code>, the ${w}px width <em>includes</em> padding and border — the content shrinks to ${contentW}px. Most design systems set this globally because it matches how designers measure in Figma.` : `With <code>content-box</code> (the CSS default), padding and border are <em>added</em> to the width, so the element is really ${w + 2 * ph + 2 * b}px wide. This surprises many people and breaks layouts.`);
            if (ph < pv) msgs.push('Horizontal padding is smaller than vertical. For text-based elements this usually looks cramped, because lines of text are wider than they are tall.');
            if (contentW < 40 && sz === 'border-box') msgs.push('Padding and border have consumed almost all the width — content will overflow or wrap one word per line.');
            why(root, 'lab-box', msgs.map((x) => `<p>${x}</p>`).join(''));
          };
          $('#lab-box', root).addEventListener('input', upd); $('#lab-box', root).addEventListener('change', upd); upd();
        } },
      { title: 'Spacing systems: 4px and 8px', html: () => prose(`<p>A spacing scale is a short list of permitted values. Instead of choosing between 13px and 14px every time, you choose between <em>steps</em>. That makes decisions faster, layouts more consistent and hand-off to developers trivial.</p><p>Many teams use multiples of <strong>8px</strong> (8, 16, 24, 32…) because they divide evenly into common screen sizes and scale cleanly at 1.5× and 2× pixel densities. A <strong>4px</strong> half-step adds finer control for small components such as icons, tags and dense tables.</p>`) +
          callout('exception', 'It is a convention, not physics', `<p>An 8px grid has no perceptual magic. Its value is <em>consistency</em> and shared vocabulary. A 5px or 6px system can work equally well if it is applied consistently. Type-driven systems sometimes base spacing on the body line height instead.</p>`) +
          lab({ id: 'lab-scale-sp', num: '3.2', title: 'Spacing scale builder', lead: 'Customise the scale. Values off the base grid are flagged.',
            controls: seg({ name: 'sp-base', label: 'Base unit', value: (store.get('space', {}).base || 4), options: [[4, '4px'], [8, '8px']] }) + `<div class="ctl"><label for="sp-vals">Scale values (px, comma-separated)</label><input type="text" id="sp-vals" value="${(store.get('space', {}).values || SCALE_DEFAULT.split(', ').map(Number)).join(', ')}" spellcheck="false"><p class="ctl-hint">Try adding 10 or 20 and see what happens.</p></div><div class="ctl"><span class="lbl">Presets</span><div class="btn-row"><button class="btn small ghost" data-preset="${SCALE_DEFAULT}">Default</button><button class="btn small ghost" data-preset="0, 8, 16, 24, 32, 48, 64, 96, 128">Strict 8</button><button class="btn small ghost" data-preset="0, 4, 8, 12, 20, 32, 52, 84, 136">Fibonacci-ish</button><button class="btn small ghost" data-preset="0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64">Dense UI</button></div></div>`,
            stage: `<div class="scale-bars" id="sp-bars"></div>${codeOut('sp-css')}`, why: '' }),
        init(root) {
          const upd = () => {
            const base = +radio(root, 'sp-base');
            const vals = $('#sp-vals', root).value.split(/[,\s]+/).map(Number).filter((v) => !isNaN(v) && v >= 0 && v <= 400).sort((a, b) => a - b);
            const off = vals.filter((v) => v % base !== 0);
            $('#sp-bars', root).innerHTML = vals.map((v, i) => `<div class="scale-bar${v % base ? ' off' : ''}"><span>--space-${i}</span><span>${v}px</span><i style="width:min(${v * 2.2}px, 100%)"></i>${v % base ? '<span class="badge fail">off-grid</span>' : `<span class="badge info">${v / base}×</span>`}</div>`).join('');
            $('#sp-css', root).textContent = `/* Spacing scale — base ${base}px */\n:root {\n${vals.map((v, i) => `  --space-${i}: ${v / 16}rem; /* ${v}px */`).join('\n')}\n}`;
            store.set('space', { base, values: vals });
            const msgs = [];
            if (off.length) msgs.push(`${off.join(', ')}px ${off.length > 1 ? 'are' : 'is'} not a multiple of ${base}. One-off values are where inconsistency creeps in: someone uses 10, someone else 12, and the layout loses its rhythm.`);
            else msgs.push(`Every value is a multiple of ${base}px. Designers and developers now share one vocabulary: “space-4”, not “about 16-ish”.`);
            const ratios = vals.slice(2).map((v, i) => v / vals[i + 1]);
            if (vals.length > 16) msgs.push(`${vals.length} values is a lot. Too many options recreates the problem a scale is meant to solve.`);
            if (ratios.some((r) => r > 2.1)) msgs.push('Some neighbouring steps jump by more than 2×, leaving no option between them — you may end up inventing values.');
            msgs.push('Notice how the steps get further apart as they grow: small differences matter at small sizes (4 vs 8px is huge), but at large sizes 96 vs 100px is invisible.');
            why(root, 'lab-scale-sp', msgs.map((x) => `<p>${x}</p>`).join(''));
          };
          const L = $('#lab-scale-sp', root); L.addEventListener('input', upd); L.addEventListener('change', upd);
          $$('[data-preset]', L).forEach((b) => (b.onclick = () => { $('#sp-vals', root).value = b.dataset.preset; upd(); }));
          upd();
        } },
      { title: 'Proximity: space as grouping', html: () => prose(`<p>The Gestalt principle of <strong>proximity</strong> says that elements close together are perceived as related. In interfaces, that means spacing is not decoration — it is <em>information</em>. The rule of thumb: <strong>internal spacing should be smaller than external spacing</strong>.</p>`) +
          lab({ id: 'lab-prox', num: '3.3', title: 'Label and field proximity', lead: 'Change the space within and between groups.',
            controls: range({ id: 'px-in', label: 'Label → field', min: 0, max: 40, value: 4, unit: 'px' }) + range({ id: 'px-out', label: 'Field → next label', min: 0, max: 64, value: 24, unit: 'px' }) + `<div class="readout" id="px-ratio"></div>`,
            stage: `<div class="stage-center"><div class="prox-form demo" id="px-form"><h5>Delivery details</h5>${['Full name', 'Street address', 'Postcode'].map((l) => `<div class="pf"><label>${l}</label><div class="f" aria-hidden="true"></div></div>`).join('')}</div></div>`, why: '' }),
        init(root) {
          const upd = () => {
            const a = num('px-in'), b = num('px-out');
            $$('#px-form .pf', root).forEach((g, i) => { g.querySelector('label').style.marginBottom = a + 'px'; g.style.marginTop = i ? b + 'px' : '0'; });
            const r = b / Math.max(a, 1);
            $('#px-ratio', root).innerHTML = `external ÷ internal = <b>${a === 0 ? '∞' : round(r, 1)}×</b>`;
            let m;
            if (b <= a) m = '<strong>Ambiguous grouping.</strong> The label is now as close (or closer) to the field <em>above</em> as to its own field. People will misread which label belongs to which input — a real cause of form errors.';
            else if (r < 2) m = 'The groups are only weakly separated. It works, but scanning the form takes more effort than it should.';
            else if (a === 0) m = 'Label touching the field looks cramped and the label’s descenders may collide with the border. A small internal gap (4–8px) keeps the pair together while letting it breathe.';
            else m = `Clear grouping: each label is ${round(r, 1)}× closer to its own field than to the previous one. The structure is visible before any word is read.`;
            why(root, 'lab-prox', `<p>${m}</p>`);
          };
          $('#lab-prox', root).addEventListener('input', upd); upd();
        } },
      { title: 'Spacing inside components', html: () => prose(`<p>Every component has internal spacing (padding, gaps between its parts) and external spacing (its relationship to neighbours). Use the inspector to reveal both — just like the measurement overlays in Figma or browser DevTools. <span style="white-space:nowrap"><span class="badge pass" style="background:rgb(93 175 120 / .28)">green</span> = padding,</span> <span class="badge fail">red</span> = gaps, <span class="badge warn">amber</span> = margins.</p>`) +
          lab({ id: 'lab-comp-sp', num: '3.4', title: 'Component spacing inspector', lead: 'Pick a component, change the system, and inspect the result.',
            controls: `<div class="ctl"><span class="lbl" id="cs-lbl">Component</span><div class="chips" role="group" aria-labelledby="cs-lbl">${Object.entries(COMPONENTS).map(([k, c], i) => `<button type="button" class="chip" data-comp="${k}" aria-pressed="${i === 1}">${c.name}</button>`).join('')}</div></div>` +
              seg({ name: 'cs-base', label: 'Base unit', value: 8, options: [[4, '4px'], [8, '8px']] }) + seg({ name: 'cs-dens', label: 'Density', value: 1, options: [[0.5, 'Compact'], [1, 'Comfortable'], [1.5, 'Spacious']] }) + toggle({ id: 'cs-wonky', label: 'Inconsistent (ad-hoc) values' }) + toggle({ id: 'cs-ins', label: 'Inspect spacing', checked: true }),
            stage: `<div class="stage-center"><div class="sx" id="cs-stage"></div></div>`, why: '' }),
        init(root) {
          let comp = 'card';
          const stage = $('#cs-stage', root);
          const upd = () => {
            const base = +radio(root, 'cs-base'), d = +radio(root, 'cs-dens');
            const u = Math.max(2, Math.round((base * d) / 2) * 2);
            stage.style.setProperty('--u', u + 'px');
            stage.classList.toggle('wonky', $('#cs-wonky', root).checked);
            const ins = $('#cs-ins', root).checked;
            requestAnimationFrame(() => { if (document.body.contains(stage)) inspect(stage.parentElement, ins); });
            const c = COMPONENTS[comp];
            let m = `<p>${c.why}</p>`;
            if ($('#cs-wonky', root).checked) m += '<p><strong>Ad-hoc values on:</strong> each measurement was chosen “by eye” — 9, 13, 21, 5… Look at the inspector labels. Nothing relates to anything, so edges do not line up and similar parts look subtly different. Users can’t name it, but they feel it as “unpolished”.</p>';
            else m += `<p>Every value is a multiple of ${u}px (${base}px base × ${d} density). Spacing relationships stay proportional as density changes — the component keeps its structure.</p>`;
            why(root, 'lab-comp-sp', m);
          };
          const render = () => { stage.innerHTML = COMPONENTS[comp].html; icons(); upd(); };
          $$('[data-comp]', root).forEach((b) => (b.onclick = () => { $$('[data-comp]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); comp = b.dataset.comp; render(); }));
          $('#lab-comp-sp', root).addEventListener('change', upd);
          window.addEventListener('resize', () => { if (document.body.contains(stage)) upd(); });
          render();
        } },
      { title: 'Rhythm and consistency', html: () => prose(`<p>Repeated spacing creates <strong>rhythm</strong> — a predictable beat the eye learns. When the same relationships repeat (the same gap between every card, the same padding in every panel), people stop noticing the structure and focus on content. Break the rhythm only when you want to signal a change.</p>`) +
          compare({
            poor: `<div style="width:100%;max-width:300px;font-family:Instrument Sans,sans-serif;color:#1c1c22">${[[6, 19], [17, 7], [11, 26]].map(([p, m], i) => `<div style="background:#fff;border:1px solid #ddd;padding:${p}px ${p + 5}px;margin-bottom:${m}px"><b style="font-size:14px;display:block;margin-bottom:${[2, 9, 0][i]}px">Module ${i + 1}</b><span style="font-size:13px;color:#4a4950">Introduction to grids</span></div>`).join('')}</div>`,
            good: `<div style="width:100%;max-width:300px;font-family:Instrument Sans,sans-serif;color:#1c1c22;display:flex;flex-direction:column;gap:16px">${[1, 2, 3].map((i) => `<div style="background:#fff;border:1px solid #ddd;padding:16px 16px"><b style="font-size:14px;display:block;margin-bottom:4px">Module ${i}</b><span style="font-size:13px;color:#4a4950">Introduction to grids</span></div>`).join('')}</div>`,
            poorNote: 'Padding of 6, 17 and 11px; gaps of 19, 7 and 26px. Each card looks slightly different, so the list reads as three unrelated things.',
            goodNote: 'One padding (16px), one gap (16px), one title spacing (4px). Identical structure says “these are the same kind of item”.' }) },
      { title: 'Optical spacing', html: () => prose(`<p>Mathematically equal is not always visually equal. Icons have built-in whitespace, uppercase text has no descenders, and round shapes look smaller than square ones. Experienced designers adjust spacing <em>optically</em> — trusting the eye over the measurement, then documenting the exception.</p>`) +
          lab({ id: 'lab-optical', num: '3.5', title: 'Optical adjustment', lead: 'Toggle the correction and compare.',
            controls: toggle({ id: 'op-fix', label: 'Apply optical correction' }) + `<p class="ctl-hint">Turn inspection on to see the actual padding values change.</p>` + toggle({ id: 'op-ins', label: 'Inspect padding' }),
            stage: `<div class="stage-center" id="op-stage" style="flex-direction:column;gap:32px"><span class="opt-btn" data-spec="pad">${icon('plus')} Add to basket</span><span class="opt-pill" data-spec="pad">New season</span></div>`, why: '' }),
        init(root) {
          const upd = () => {
            const on = $('#op-fix', root).checked;
            $$('#op-stage .opt-btn, #op-stage .opt-pill', root).forEach((e) => e.classList.toggle('fix', on));
            requestAnimationFrame(() => { const t = $('#op-ins', root); if (t) inspect($('#op-stage', root), t.checked); });
            why(root, 'lab-optical', on ? '<p><strong>Corrected.</strong> The button’s icon side is reduced to 16px and the text side increased to 22px, because the icon’s drawing has empty space around it. The pill shifts 1px down: uppercase letters sit on the baseline with nothing below, so equal padding makes them look high.</p>' : '<p><strong>Mathematically equal:</strong> 20px either side of the button and equal top/bottom on the pill. Look closely — the icon side looks heavier and the pill text looks like it is floating slightly high.</p>');
          };
          $('#lab-optical', root).addEventListener('change', upd); upd();
        } },
      { title: 'Density and perceived quality', html: () => prose(`<p>The same content can feel cheap and frantic or calm and premium based purely on spacing. Generous space signals confidence and makes scanning easier; but too much space separates related content and forces scrolling. The right density depends on the task: a trading dashboard and a fashion lookbook have very different users.</p>`) +
          lab({ id: 'lab-dens', num: '3.6', title: 'Density dial', lead: 'One slider controls every spacing value in the layout, proportionally.',
            controls: range({ id: 'dn', label: 'Density', min: 0, max: 100, value: 50, hint: '0 = cramped, 100 = very airy' }) + toggle({ id: 'dn-ins', label: 'Inspect spacing' }),
            stage: `<div class="dens" id="dn-box" data-spec="pad"><header data-spec="pad"><h5>Studio notes</h5><span class="dbtn sec" style="padding:6px 12px;font-size:13px">Filter</span></header><div class="dn-body" data-spec="pad"><p class="dn-lead">Four briefs this week, two critiques and a portfolio review.</p><div class="items" data-spec="gap">${['Brief: wayfinding', 'Crit: Year 2', 'Review: portfolios', 'Brief: type poster'].map((t, i) => `<div class="itm" data-spec="pad"><b>${t}</b><p>${['Due Friday', 'Room BA-02', 'Book a slot', 'Due Monday'][i]}</p></div>`).join('')}</div></div></div>`, why: '' }),
        init(root) {
          const upd = () => {
            const v = num('dn'), u = 2 + (v / 100) * 14; const box = $('#dn-box', root);
            const s = (k) => Math.round((u * k) / 2) * 2 + 'px';
            box.querySelector('header').style.padding = `${s(1)} ${s(1.5)}`; box.querySelector('.dn-body').style.padding = s(1.5);
            box.querySelector('.dn-lead').style.marginBottom = s(1.25); box.querySelector('.items').style.gap = s(0.75);
            $$('.itm', box).forEach((i) => (i.style.padding = s(0.75))); $$('.itm p', box).forEach((p) => (p.style.fontSize = '13px'));
            box.querySelector('.dn-lead').style.lineHeight = 1.2 + v / 250;
            requestAnimationFrame(() => { const t = $('#dn-ins', root); if (t) inspect($('#lab-dens .lab-stage', root), t.checked); });
            why(root, 'lab-dens', `<p>${v < 20 ? 'Cramped: items touch, borders double up and the eye cannot find group boundaries. It feels busy and low-quality, even though the content is identical.' : v < 45 ? 'Compact: efficient for expert tools where seeing more at once matters — data tables, IDEs, dashboards. Keep targets ≥ 24px.' : v < 75 ? 'Comfortable: clear groups, easy scanning, still efficient. A safe default for most product interfaces.' : 'Airy: calm and premium, ideal for marketing and editorial — but related items drift apart and more scrolling is needed. Check that groups still read as groups.'}</p>`);
          };
          $('#lab-dens', root).addEventListener('input', upd); $('#lab-dens', root).addEventListener('change', upd); upd();
        } },
    ],
    challenge: { title: 'Re-space a settings screen on an 8px system', brief: `<p>Open the component inspector, choose <em>Mobile screen</em>, and turn on <strong>Inconsistent (ad-hoc) values</strong>. List every spacing value you can see. Then design a replacement using only your spacing scale from Lab 3.2. Write down which token you would use for: screen-edge padding, gap between list rows, icon-to-text gap and tab bar padding.</p>`,
      solution: `<p>One defensible answer on an 8px base: screen edge 16px (space-4), row padding 12px vertical / 16px horizontal, icon-to-text gap 12px, gap between sections 24px, tab bar items 8px padding with a 48px minimum height. The key quality is not the exact numbers but that <em>every</em> value comes from the scale and relationships are consistent: internal < external, same component → same spacing.</p>` },
    reflect: ['Where in your current work are you using “by eye” values? What would a scale give you?', 'Find an example where breaking the spacing rhythm deliberately signals something important.', 'When would a compact density be the more usable choice?'],
    takeaways: ['Padding is inside, margin is outside, gap belongs to the parent.', 'A spacing scale turns endless choices into a small vocabulary.', 'Internal spacing smaller than external spacing creates groups.', 'Trust the eye for optical corrections — then document them.'],
    reading: [{ t: 'The box model — MDN Web Docs', a: 'CSS fundamentals', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model' }, { t: 'Material Design — Layout & spacing', a: 'Google’s 4dp/8dp grid guidance', url: 'https://m3.material.io/foundations/layout/understanding-layout/spacing' }, { t: 'Space in Design Systems', a: 'Nathan Curtis, EightShapes', url: 'https://medium.com/eightshapes-llc/space-in-design-systems-188bcbae0d62' }, { t: 'Every Layout', a: 'Heydon Pickering & Andy Bell — layout primitives', url: 'https://every-layout.dev/' }],
  });

  /* ===================================================================== 04 */
  const VIEWPORTS = { mobile: 375, tablet: 768, desktop: 1280 };
  chapter({
    n: '04', title: 'Layout, Grids and Alignment', short: 'Layout & grids', minutes: 45, labs: 4,
    summary: 'Columns, gutters, margins, alignment, Flexbox and Grid, and responsive composition.',
    intro: 'A grid is an agreement: a shared set of lines that every element respects. It makes layouts faster to design, easier to read and calmer to look at — and it gives you something deliberate to break.',
    objectives: ['Describe columns, gutters, margins and container widths', 'Build 4-, 8- and 12-column grids and choose between them', 'Identify and correct misalignment', 'Choose between CSS Flexbox and Grid for a layout problem', 'Adapt the same content across mobile, tablet and desktop'],
    sections: [
      { title: 'Anatomy of a column grid', html: () => prose(`<p>A column grid has four parts: <strong>columns</strong> (where content sits), <strong>gutters</strong> (the gaps between columns), <strong>outer margins</strong> (space at the screen edges) and a <strong>container</strong> (a maximum width so lines do not become unreadably long on large screens). Common practice is 4 columns on phones, 8 on tablets and 12 on desktops — 12 because it divides into halves, thirds, quarters and sixths.</p>`) +
          lab({ id: 'lab-grid', num: '4.1', title: 'Grid laboratory', lead: 'Configure a grid and watch the same content respond.',
            controls: seg({ name: 'gl-vp', label: 'Viewport', value: 'desktop', options: [['mobile', 'Mobile'], ['tablet', 'Tablet'], ['desktop', 'Desktop']] }) + seg({ name: 'gl-cols', label: 'Columns', value: 12, options: [[4, '4'], [8, '8'], [12, '12']] }) + range({ id: 'gl-gut', label: 'Gutter', min: 0, max: 48, step: 4, value: 24, unit: 'px' }) + range({ id: 'gl-mar', label: 'Outer margin', min: 0, max: 96, step: 4, value: 48, unit: 'px' }) + range({ id: 'gl-max', label: 'Max container width', min: 600, max: 1600, step: 20, value: 1200, unit: 'px' }) + toggle({ id: 'gl-ov', label: 'Show grid overlay', checked: true }) + toggle({ id: 'gl-auto', label: 'Match columns to viewport', checked: true }) + toggle({ id: 'gl-break', label: 'Break alignment' }),
            stage: `<div class="gl-outer" id="gl-outer"><div class="gl-frame" id="gl-frame"><div class="gl-con" id="gl-con"><div class="gl-ov" id="gl-ovl" aria-hidden="true"></div><div class="gl-grid" id="gl-grid"></div></div></div></div><div class="readout" id="gl-read" style="margin-top:12px"></div>`, why: '' }),
        init(root) {
          const outer = $('#gl-outer', root), frame = $('#gl-frame', root), con = $('#gl-con', root), grid = $('#gl-grid', root), ov = $('#gl-ovl', root);
          const upd = (e) => {
            const vp = radio(root, 'gl-vp'), W = VIEWPORTS[vp];
            if ($('#gl-auto', root).checked && e && e.target && e.target.name === 'gl-vp') {
              const c = { mobile: 4, tablet: 8, desktop: 12 }[vp]; $(`input[name="gl-cols"][value="${c}"]`, root).checked = true;
              const mg = { mobile: 16, tablet: 32, desktop: 48 }[vp], gt = { mobile: 16, tablet: 24, desktop: 24 }[vp];
              $('#gl-mar', root).value = $('#gl-mar-n', root).value = mg; $('#gl-gut', root).value = $('#gl-gut-n', root).value = gt;
            }
            const cols = +radio(root, 'gl-cols'), gut = num('gl-gut'), mar = num('gl-mar'), max = num('gl-max');
            frame.style.width = W + 'px'; frame.classList.toggle('broken', $('#gl-break', root).checked);
            con.style.maxWidth = max + 'px'; con.style.padding = `0 ${mar}px`;
            const tpl = `repeat(${cols}, minmax(0, 1fr))`;
            grid.style.gridTemplateColumns = tpl; grid.style.columnGap = gut + 'px'; grid.style.rowGap = gut + 'px';
            ov.style.gridTemplateColumns = tpl; ov.style.columnGap = gut + 'px'; ov.style.left = ov.style.right = mar + 'px'; ov.style.display = $('#gl-ov', root).checked ? 'grid' : 'none';
            ov.innerHTML = '<i></i>'.repeat(cols);
            const span = (frac) => Math.max(1, Math.round(cols * frac));
            const narrow = W < 600, mid = W < 1000;
            const heroText = narrow ? cols : mid ? span(1 / 2) : span(5 / 12);
            const heroImg = narrow ? cols : cols - heroText;
            const card = narrow ? cols : mid ? span(1 / 2) : span(1 / 3);
            grid.innerHTML = `<div class="gl-nav" style="grid-column:1/-1"><b>Lumen</b><span>${narrow ? icon('menu') : '<span>Work</span><span>Studio</span><span>Contact</span>'}</span></div>
              <div class="gl-hero" style="grid-column:span ${heroText}"><h4>Light, shaped by structure</h4><p>An architecture practice designing calm, daylit spaces for learning and work.</p><span class="dbtn">View projects</span></div>
              <div class="gl-img" style="grid-column:span ${heroImg}"></div>
              ${['Education', 'Workplace', 'Public'].map((t) => `<div class="gl-card" style="grid-column:span ${card}"><b>${t}</b>Selected projects and case studies.</div>`).join('')}`;
            icons();
            const scale = Math.min(1, outer.clientWidth / W); frame.style.transform = `scale(${scale})`; outer.style.height = frame.offsetHeight * scale + 'px';
            const inner = Math.min(max, W) - 2 * mar, colW = (inner - gut * (cols - 1)) / cols;
            $('#gl-read', root).innerHTML = `viewport <b>${W}px</b> · content <b>${Math.round(inner)}px</b> · column <b>${round(colW, 1)}px</b> · gutter <b>${gut}px</b> · shown at ${Math.round(scale * 100)}%`;
            const m = [];
            if (colW < 20) m.push(`<strong>Columns are only ${round(colW, 1)}px wide.</strong> With ${cols} columns at ${W}px, the grid is too fine to be useful — content will span many columns and you gain nothing. Fewer columns suit smaller screens.`);
            if (W > 1000 && max > 1400) m.push('Very wide containers stretch text and separate related elements. Most content benefits from a maximum width.');
            if (mar < 16) m.push('Outer margins under 16px make content touch the screen edge — hard to read and easy to clip on curved displays.');
            if (gut === 0) m.push('With no gutter, adjacent content collides. Gutters give columns breathing room and separate groups.');
            if ($('#gl-break', root).checked) m.push('<strong>Alignment broken:</strong> the hero text, image and two cards are nudged off the grid by a few pixels. Look at the overlay — edges no longer line up. Small offsets read as mistakes, not decisions.');
            if (!m.length) m.push(`A ${cols}-column grid at ${W}px gives ${round(colW)}px columns. ${narrow ? 'Content stacks into a single column — the grid still sets the margins.' : mid ? 'Cards span half the grid, so they pair neatly.' : 'The hero splits 5:7 and the cards each span four columns — thirds of a 12-column grid.'}`);
            why(root, 'lab-grid', m.map((x) => `<p>${x}</p>`).join(''));
          };
          const L = $('#lab-grid', root); L.addEventListener('input', upd); L.addEventListener('change', upd);
          window.addEventListener('resize', () => { if (document.body.contains(L)) upd(); });
          requestAnimationFrame(() => { if (document.body.contains(L)) upd(); });
        } },
      { title: 'Alignment', html: () => prose(`<p>Alignment connects elements that are not next to each other. A shared left edge creates an invisible line the eye follows. Every element should align to <em>something</em> — a column, a margin, another element’s edge or a baseline. Centred alignment is useful for short, symmetrical content, but long centred text has a ragged left edge that makes each line start in a new place.</p>`) +
          lab({ id: 'lab-align', num: '4.2', title: 'Spot the misalignment', lead: 'Two versions of a card. Reveal the alignment guide.',
            controls: toggle({ id: 'al-guide', label: 'Show left-edge guide' }),
            stage: `<div class="grid-2"><div><span class="stage-label">Version A</span><div class="align-demo bad demo"><span class="align-guide" hidden></span><span class="chip">Exhibition</span><h5>Degree Show 2026</h5><p>Final-year work from Interaction Design, Graphic Design and Illustration.</p><span class="b2">Plan your visit</span></div></div><div><span class="stage-label">Version B</span><div class="align-demo demo"><span class="align-guide" hidden></span><span class="chip">Exhibition</span><h5>Degree Show 2026</h5><p>Final-year work from Interaction Design, Graphic Design and Illustration.</p><span class="b2">Plan your visit</span></div></div></div>`,
            why: '<p>Can you see the difference before turning on the guide? Most people feel that version A is “off” without being able to say why. The guide shows four different left edges (3, 6, 14 and 22px offsets). Version B shares one edge, so the card reads as one calm column.</p>' }),
        init(root) { $('#al-guide', root).addEventListener('change', (e) => $$('#lab-align .align-guide', root).forEach((g) => (g.hidden = !e.target.checked))); } },
      { title: 'Flexbox and CSS Grid', html: () => prose(`<p><strong>Flexbox</strong> lays items out in one direction and lets their content decide their size — perfect for toolbars, button groups and navigation. <strong>Grid</strong> lays items out in two dimensions against tracks you define — perfect for page layouts, galleries and anything that must align in rows <em>and</em> columns. You will often nest them: a grid page containing flex components.</p>`) +
          lab({ id: 'lab-fx', num: '4.3', title: 'Layout model playground', lead: 'Same five items, two layout models.',
            controls: seg({ name: 'fx-mode', label: 'Display', value: 'flex', options: [['flex', 'flex'], ['grid', 'grid']] }) +
              `<div id="fx-flex">${UI.select({ id: 'fx-jc', label: 'justify-content', options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'], value: 'flex-start' })}${UI.select({ id: 'fx-ai', label: 'align-items', options: ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'], value: 'stretch' })}${toggle({ id: 'fx-wrap', label: 'flex-wrap: wrap' })}</div>` +
              `<div id="fx-grid" hidden>${range({ id: 'fx-cols', label: 'Columns', min: 1, max: 6, value: 3 })}${toggle({ id: 'fx-fit', label: 'Responsive auto-fit (minmax)' })}</div>` + range({ id: 'fx-gap', label: 'gap', min: 0, max: 48, step: 4, value: 12, unit: 'px' }),
            stage: `<div class="fx-stage" id="fx-stage"><div>One</div><div>Two</div><div>Three</div><div>Four</div><div>Five</div></div>${codeOut('fx-css')}`, why: '' }),
        init(root) {
          const st = $('#fx-stage', root);
          const upd = () => {
            const mode = radio(root, 'fx-mode'), gap = num('fx-gap'); $('#fx-flex', root).hidden = mode !== 'flex'; $('#fx-grid', root).hidden = mode !== 'grid';
            st.removeAttribute('style'); st.style.gap = gap + 'px'; let code, m;
            if (mode === 'flex') {
              const jc = $('#fx-jc', root).value, ai = $('#fx-ai', root).value, wr = $('#fx-wrap', root).checked;
              Object.assign(st.style, { display: 'flex', justifyContent: jc, alignItems: ai, flexWrap: wr ? 'wrap' : 'nowrap' });
              code = `.container {\n  display: flex;\n  justify-content: ${jc};\n  align-items: ${ai};\n  flex-wrap: ${wr ? 'wrap' : 'nowrap'};\n  gap: ${gap}px;\n}`;
              m = `Flex items size to their content — notice Two is taller and Four wider, and the others ${ai === 'stretch' ? 'stretch to match the tallest' : 'keep their own height'}. ${jc.startsWith('space') ? '<code>' + jc + '</code> distributes leftover space; great for toolbars, risky for content because gaps change with screen width.' : 'Good for one-dimensional rows like toolbars and button groups.'}`;
            } else {
              const fit = $('#fx-fit', root).checked, cols = num('fx-cols');
              const tpl = fit ? 'repeat(auto-fit, minmax(120px, 1fr))' : `repeat(${cols}, minmax(0, 1fr))`;
              Object.assign(st.style, { display: 'grid', gridTemplateColumns: tpl, alignItems: 'start' });
              code = `.container {\n  display: grid;\n  grid-template-columns: ${tpl};\n  gap: ${gap}px;\n}`;
              m = fit ? '<code>auto-fit</code> with <code>minmax()</code> creates as many 120px+ columns as fit — a responsive grid with no media queries.' : `Grid defines tracks first and places items into them, so every column has the same width regardless of content — items align in both rows and columns.`;
            }
            $('#fx-css', root).textContent = code; why(root, 'lab-fx', `<p>${m}</p>`);
          };
          $('#lab-fx', root).addEventListener('input', upd); $('#lab-fx', root).addEventListener('change', upd); upd();
        } },
      { title: 'Balance, density and negative space', html: () => prose(`<p><strong>Balance</strong> is the distribution of visual weight. Symmetry feels stable and formal; asymmetry feels dynamic and modern but needs a counterweight — a large image balanced by a dense block of text, for example. <strong>Negative space</strong> is not wasted: it frames the important things and gives the eye somewhere to rest.</p>`) +
          compare({
            poor: `<div class="demo" style="width:100%;max-width:320px;padding:8px;font-size:12px"><div style="display:flex;gap:4px;flex-wrap:wrap">${'Sale New Trending Picks Gifts Brands Outlet'.split(' ').map((w) => `<span style="background:#1f2a8a;color:#fff;padding:2px 5px">${w}</span>`).join('')}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin:6px 0">${'<div style="background:#efeae0;aspect-ratio:1"></div>'.repeat(8)}</div><b>Big Summer Sale! Up to 70% off everything!</b><p style="margin:2px 0">Free delivery · Returns · Newsletter · App · Stores</p><span style="background:#c8391a;color:#fff;padding:2px 6px">SHOP NOW</span> <span style="background:#1f2a8a;color:#fff;padding:2px 6px">JOIN</span></div>`,
            good: `<div class="demo" style="width:100%;max-width:320px;padding:24px;font-size:14px"><p style="font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:#5b5a63;margin:0 0 8px">Summer edit</p><b style="font-size:24px;line-height:1.1;display:block;margin-bottom:12px">Up to 70% off linen &amp; light layers</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px"><div style="background:#efeae0;aspect-ratio:1"></div><div style="background:#efeae0;aspect-ratio:1"></div></div><span class="dbtn">Shop the sale</span></div>`,
            poorNote: 'Every pixel is used, eight things compete, and two primary buttons fight. Density without hierarchy reads as noise.',
            goodNote: 'Fewer elements, one action, and space that frames the offer. The layout makes the decision for the eye.' }) },
      { title: 'One layout, three screens', html: () => prose(`<p>Responsive design is not shrinking a desktop design. It is <strong>re-composing</strong> the same content for each context: what is side-by-side on desktop stacks on a phone; three columns become two, then one. Below, each frame uses <em>container queries</em>, so the component adapts to the space it is given — not the size of the whole screen.</p>`) +
          lab({ id: 'lab-cq', num: '4.4', title: 'Same content, three widths', lead: 'Each frame is the same HTML. Only the available width changes.',
            stage: `<div class="cq-row">${[[300, 'Mobile · 300px'], [480, 'Tablet · 480px'], [700, 'Desktop · 700px']].map(([w, l]) => `<div><span class="stage-label">${l}</span><div class="cq-frame" style="width:${w}px"><div class="cq-in"><div><h5>Field notes from the coast</h5><p>A photo essay on light, salt and time.</p></div><div class="cq-img"></div><div class="cq-cards"><div>Chapter 1 · Tide</div><div>Chapter 2 · Wind</div><div>Chapter 3 · Stone</div></div></div></div></div>`).join('')}</div><p class="ctl-hint" style="margin-top:8px">Scroll horizontally if the frames do not all fit.</p>`,
            why: '<p>At 300px everything stacks; at 480px the heading and image sit side by side and chapters form two columns; at 700px the composition becomes 5:7 with three chapter cards. The hierarchy and content are identical — only the arrangement changes. That is what “content-first” responsive design means.</p>' }) },
    ],
    challenge: { title: 'Design a course page on three grids', brief: `<p>Sketch a course information page (title, summary, image, key facts, modules list, apply button) on a <strong>4-column mobile</strong>, <strong>8-column tablet</strong> and <strong>12-column desktop</strong> grid. Specify how many columns each element spans at each size, plus your gutter, margin and max width. Use the grid lab to test your numbers.</p>`,
      solution: `<p>One solution: mobile — everything spans 4 columns, 16px margins and gutters, key facts in a 2×2 grid of 2-column spans. Tablet — title and summary span 8, image spans 8, key facts 4 columns each (two per row), modules span 8. Desktop — 1200px container, title/summary span 7, image spans 5, key facts sidebar spans 4 next to modules spanning 8. The apply button remains visible near the facts at every size because it is the primary action.</p>` },
    reflect: ['Which grid does your current project use? Could you describe it in numbers?', 'When might you deliberately break the grid?', 'How does a maximum container width affect readability?'],
    takeaways: ['Columns, gutters, margins and a container width define a grid.', 'Every element should align to something.', 'Flexbox for one dimension, Grid for two.', 'Responsive design re-composes content; it does not shrink it.'],
    reading: [{ t: 'Josef Müller-Brockmann', a: 'Author of Grid Systems in Graphic Design, the classic text', url: 'https://en.wikipedia.org/wiki/Josef_M%C3%BCller-Brockmann' }, { t: 'CSS grid layout — MDN Web Docs', a: 'Complete reference', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout' }, { t: 'Container queries — MDN Web Docs', a: 'Component-level responsiveness', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries' }, { t: 'Every Layout', a: 'Heydon Pickering & Andy Bell', url: 'https://every-layout.dev/' }],
  });
})();
