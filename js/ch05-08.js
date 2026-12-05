/* Chapters 05–08: Sizing, Colour, Iconography, Hierarchy & Gestalt */
(function () {
  'use strict';
  const { chapter, lab, compare, callout, prose, range, seg, toggle, codeOut, icon, icons, radio, num, store, round, col, $, $$ } = UI;
  const css = (t) => { const s = document.createElement('style'); s.textContent = t; document.head.appendChild(s); };
  const why = (root, id, html) => { const w = root.querySelector(`#${id} .why-live`); if (w) w.innerHTML = html; };
  const badge = (ok, txt, warn) => `<span class="badge ${ok ? 'pass' : warn ? 'warn' : 'fail'}">${icon(ok ? 'check' : warn ? 'triangle-alert' : 'x')} ${txt}</span>`;

  css(`
  .tt-stage { position: relative; min-height: 240px; display: flex; align-items: center; justify-content: center; gap: var(--gap, 8px); cursor: none; }
  .tt-btn { position: relative; display: flex; align-items: center; justify-content: center; background: transparent; border: 0; padding: 0; color: #1c1c22; cursor: none; }
  .tt-btn .vis { display: flex; align-items: center; justify-content: center; background: #1f2a8a; color: #fff; border-radius: 6px; }
  .tt-btn .vis svg { width: 60%; height: 60%; }
  .tt-btn .hit { position: absolute; inset: 0; outline: 2px dashed #c8391a; background: rgb(200 57 26 / .1); }
  .tt-btn .ring24 { position: absolute; left: 50%; top: 50%; width: 24px; height: 24px; border-radius: 50%; border: 1.5px solid #2a39c9; transform: translate(-50%,-50%); }
  .finger { position: absolute; width: 46px; height: 46px; border-radius: 50%; background: rgb(28 28 34 / .18); border: 1.5px solid rgb(28 28 34 / .5); pointer-events: none; transform: translate(-50%,-50%); display: none; }
  .tt-stage:hover .finger { display: block; }
  .sz-row { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
  .sz-in { border: 1.5px solid #8b8a93; border-radius: 6px; background: #fff; color: #6b6a72; display: flex; align-items: center; font-family: "Instrument Sans", sans-serif; }
  .ar-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .ar-card { background: #fff; border: 1px solid #e3dfd5; border-radius: 8px; overflow: hidden; font-family: "Instrument Sans", sans-serif; color: #1c1c22; }
  .ar-card .im { width: 100%; display: block; background: #efeae0; }
  .ar-card .im svg { width: 100%; height: 100%; display: block; }
  .ar-card p { margin: 0; padding: 10px 12px; font-size: 13px; font-weight: 600; }
  @media (max-width: 640px) { .ar-grid { grid-template-columns: 1fr 1fr; } }
  .ob-row { display: flex; gap: 40px; align-items: center; justify-content: center; flex-wrap: wrap; }
  .ob-row figure { margin: 0; text-align: center; }
  .ob-row figcaption { font: 11px var(--f-mono); color: var(--ink-3); margin-top: 8px; }
  .ob-line { position: relative; display: flex; gap: 16px; align-items: center; padding: 12px; }
  .ob-line::before, .ob-line::after { content: ""; position: absolute; left: 0; right: 0; border-top: 1px dashed #c8391a; }
  .ob-line::before { top: 12px; } .ob-line::after { bottom: 12px; }
  .ob-play { width: 88px; height: 88px; border-radius: 50%; background: #1c1c22; display: flex; align-items: center; justify-content: center; position: relative; }
  .ob-play svg { width: 36px; height: 36px; fill: #fff; stroke: none; transition: transform 300ms var(--ease-out); }
  .ob-play .cross { position: absolute; inset: 0; pointer-events: none; }
  .ob-play .cross::before, .ob-play .cross::after { content: ""; position: absolute; background: rgb(255 128 96 / .8); }
  .ob-play .cross::before { left: 50%; top: 0; bottom: 0; width: 1px; } .ob-play .cross::after { top: 50%; left: 0; right: 0; height: 1px; }

  .wheel-wrap { display: flex; gap: 24px; flex-wrap: wrap; align-items: center; }
  .wheel { width: 220px; height: 220px; border-radius: 50%; cursor: crosshair; touch-action: none; position: relative; flex: none; }
  .wheel canvas { width: 100%; height: 100%; border-radius: 50%; display: block; }
  .wheel .knob { position: absolute; width: 18px; height: 18px; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 0 0 1px #000, 0 2px 6px rgb(0 0 0 / .3); transform: translate(-50%, -50%); pointer-events: none; }
  .swatch-big { width: 160px; height: 120px; border: 1px solid var(--rule); }
  .ramp { display: grid; grid-template-columns: 90px repeat(10, minmax(0, 1fr)); gap: 2px; align-items: stretch; margin-bottom: 4px; }
  .ramp > span:first-child { font: 11px var(--f-mono); color: var(--ink-2); align-self: center; }
  .ramp .sw { height: 44px; display: flex; align-items: flex-end; padding: 3px; font: 9px var(--f-mono); }
  @media (max-width: 640px) { .ramp { grid-template-columns: 60px repeat(10, minmax(0, 1fr)); } .ramp .sw { font-size: 0; } }
  .pal-ui { font-family: "Instrument Sans", sans-serif; border: 1px solid var(--rule); overflow: hidden; margin-top: 16px; }
  .pal-ui .ph { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; font-weight: 700; }
  .pal-ui .ph nav { display: flex; gap: 16px; font-weight: 500; font-size: 14px; }
  .pal-ui .pb { padding: 20px; display: grid; grid-template-columns: 3fr 2fr; gap: 16px; }
  .pal-ui .pc { border-radius: 8px; padding: 18px; }
  .pal-ui h5 { margin: 0 0 6px; font-size: 20px; } .pal-ui p { margin: 0 0 12px; font-size: 14px; }
  .pal-ui .pbtn { display: inline-block; padding: 10px 16px; border-radius: 6px; font-weight: 600; font-size: 14px; margin-right: 8px; }
  .pal-ui .al { padding: 10px 12px; border-radius: 6px; font-size: 13px; display: flex; gap: 8px; align-items: center; margin-bottom: 8px; border-left: 4px solid; }
  .pal-ui .tag { display: inline-block; font-size: 12px; font-weight: 600; padding: 3px 8px; border-radius: 99px; margin: 0 4px 4px 0; }
  @media (max-width: 640px) { .pal-ui .pb { grid-template-columns: 1fr; } }
  .ct-big { font-family: var(--f-display); font-size: 72px; line-height: 1; }
  .ct-prev { padding: 24px; border: 1px solid var(--rule); font-family: "Instrument Sans", sans-serif; }
  .ct-prev p { margin: 0 0 10px; }
  .cvd-ui { background: #fff; color: #1c1c22; font-family: "Instrument Sans", sans-serif; padding: 20px; border: 1px solid #ddd8cc; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .cvd-ui h5 { margin: 0 0 10px; font-size: 15px; }
  .cvd-ui .bars { display: flex; gap: 8px; align-items: flex-end; height: 120px; }
  .cvd-ui .bars div { flex: 1; position: relative; }
  .cvd-ui .legend { display: flex; flex-wrap: wrap; gap: 10px; font-size: 12px; margin-top: 8px; }
  .cvd-ui .legend span { display: flex; gap: 4px; align-items: center; }
  .cvd-ui .legend i { width: 12px; height: 12px; display: inline-block; }
  .cvd-ui .st { display: flex; align-items: center; gap: 8px; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #eee; }
  .cvd-ui .dot { width: 12px; height: 12px; border-radius: 50%; flex: none; }
  .cvd-ui .fld { margin-top: 12px; } .cvd-ui .fld label { font-size: 13px; font-weight: 600; display: block; margin-bottom: 4px; }
  .cvd-ui .fld .in { height: 36px; border: 2px solid #d93025; border-radius: 6px; }
  .cvd-ui .err { font-size: 12px; color: #d93025; margin-top: 4px; display: none; align-items: center; gap: 4px; }
  .cvd-ui.cues .err { display: flex; }
  @media (max-width: 640px) { .cvd-ui { grid-template-columns: 1fr; } }

  .ico-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 12px; }
  .ico-cell { display: flex; flex-direction: column; align-items: center; gap: 6px; font: 10px var(--f-mono); color: var(--ink-3); }
  .ico-cell .tgt { display: flex; align-items: center; justify-content: center; background: #fff; color: #1c1c22; outline: 1px dashed transparent; position: relative; border-radius: 4px; }
  .ico-grid.show-tgt .tgt { outline-color: #c8391a; background: rgb(200 57 26 / .06); }
  .ico-grid svg.lucide { width: var(--isz); height: var(--isz); stroke-width: var(--sw); }
  .icon-name-demo { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }
  .icon-name-demo button { display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 6px; border: 1.5px solid #1f2a8a; background: #fff; color: #1f2a8a; font: 600 14px "Instrument Sans", sans-serif; min-height: 44px; min-width: 44px; justify-content: center; }
  .quiz-icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
  .quiz-icon { border: 1px solid var(--rule); background: var(--surface); padding: 12px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
  .quiz-icon svg.lucide { width: 32px; height: 32px; }
  .quiz-icon select { width: 100%; min-height: 36px; font-size: 13px; }
  .quiz-icon .res { font-size: 12px; min-height: 1.5em; text-align: center; }

  .hm-card { background: #fff; color: #1c1c22; border: 1px solid #ddd8cc; border-radius: 8px; padding: 24px; font-family: "Instrument Sans", sans-serif; max-width: 460px; width: 100%; }
  .hm-card h5 { margin: 0 0 6px; font-size: 20px; } .hm-card p { margin: 0 0 20px; font-size: 14px; color: #4a4950; }
  .hm-acts { display: flex; gap: 12px; flex-wrap: wrap; }
  .hb { font: 600 14px "Instrument Sans", sans-serif; border-radius: 6px; padding: 10px 16px; border: 1.5px solid transparent; }
  .hb.filled { background: var(--c); color: #fff; border-color: var(--c); }
  .hb.outline { background: #fff; color: var(--c); border-color: var(--c); }
  .hb.text { background: transparent; color: var(--c); text-decoration: underline; padding-left: 4px; padding-right: 4px; }
  .hb.lg { font-size: 16px; padding: 14px 22px; }
  .pq { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
  .pq-screen { background: #fff; color: #1c1c22; border: 1px solid #ddd8cc; padding: 16px; font-family: "Instrument Sans", sans-serif; position: relative; }
  .pq-screen button { font-family: inherit; cursor: pointer; }
  .pq-screen button.picked { outline: 3px solid #c8391a; outline-offset: 2px; }
  .gs-svg { width: 100%; max-width: 520px; height: auto; display: block; margin: 0 auto; }
  .gs-ex { margin-top: 16px; }
  `);

  /* ===================================================================== 05 */
  chapter({
    n: '05', title: 'Sizing and Proportion', short: 'Sizing', minutes: 35, labs: 4,
    summary: 'Touch targets, component sizing, aspect ratios, visual weight and optical balance.',
    intro: 'Size communicates importance and determines whether something can be used at all. This chapter separates how big something looks from how big it behaves — and shows why the eye does not measure like a ruler.',
    objectives: ['Distinguish visible size from interactive target size', 'Apply WCAG 2.2 target size requirements and platform guidance', 'Size buttons and inputs as a coherent system', 'Choose aspect ratios and image fitting deliberately', 'Correct shapes for optical balance'],
    sections: [
      { title: 'Visible size versus target size', html: () => prose(`<p>A 16px icon can have a 44px target: the clickable area is padding you do not see. Fingers are imprecise — an adult fingertip contact area is roughly 10mm across — and many people use devices with tremors, on the move, or one-handed. Target size is about <strong>who can use your interface at all</strong>.</p>`) +
          callout('wcag', 'WCAG 2.2 — 2.5.8 Target Size (Minimum), Level AA', `<p>Pointer targets must be at least <strong>24 × 24 CSS pixels</strong>, unless an exception applies: the target is spaced so a 24px circle centred on it does not overlap another target or its circle (<em>spacing</em>); an equivalent control meets the size elsewhere on the page; it is inline in a sentence; its size is set by the browser and not modified; or a particular presentation is essential. Level AAA (2.5.5) asks for 44 × 44px. Apple’s guidelines recommend 44pt and Material Design 48dp — useful targets for primary touch controls.</p>`) +
          lab({ id: 'lab-target', num: '5.1', title: 'Target size tester', lead: 'Move your pointer over the stage — the grey circle approximates a fingertip.',
            controls: range({ id: 'tt-vis', label: 'Visible icon button', min: 12, max: 48, value: 20, unit: 'px' }) + range({ id: 'tt-hit', label: 'Interactive target', min: 12, max: 64, value: 24, unit: 'px' }) + range({ id: 'tt-gap', label: 'Space between targets', min: 0, max: 32, value: 4, unit: 'px' }) + toggle({ id: 'tt-show', label: 'Show target areas', checked: true }) + toggle({ id: 'tt-ring', label: 'Show 24px spacing circles' }) + `<div id="tt-badges" style="display:flex;flex-direction:column;gap:6px"></div>`,
            stage: `<div class="tt-stage" id="tt-stage">${['heart', 'message-circle', 'share-2', 'bookmark'].map((n, i) => `<button type="button" class="tt-btn" aria-label="${['Like', 'Comment', 'Share', 'Save'][i]}"><span class="vis">${icon(n)}</span><span class="hit" aria-hidden="true"></span><span class="ring24" aria-hidden="true" hidden></span></button>`).join('')}<span class="finger" id="tt-finger" aria-hidden="true"></span></div>`, why: '' }),
        init(root) {
          const st = $('#tt-stage', root), f = $('#tt-finger', root);
          st.addEventListener('pointermove', (e) => { const r = st.getBoundingClientRect(); f.style.left = e.clientX - r.left + 'px'; f.style.top = e.clientY - r.top + 'px'; });
          const upd = () => {
            const v = num('tt-vis'); let h = num('tt-hit'); const g = num('tt-gap'); if (h < v) h = v;
            st.style.setProperty('--gap', g + 'px');
            $$('.tt-btn', st).forEach((b) => { b.style.width = b.style.height = h + 'px'; const vis = b.querySelector('.vis'); vis.style.width = vis.style.height = v + 'px'; b.querySelector('.hit').style.display = $('#tt-show', root).checked ? '' : 'none'; b.querySelector('.ring24').hidden = !$('#tt-ring', root).checked; });
            const pitch = h + g; // centre-to-centre distance
            const aa = h >= 24 || pitch >= 24, aaa = h >= 44;
            $('#tt-badges', root).innerHTML = badge(aa, `2.5.8 AA ${h >= 24 ? '— size' : pitch >= 24 ? '— spacing exception' : ''}`) + badge(aaa, '2.5.5 AAA (44px)', !aaa && aa) + badge(h >= 44, 'Apple HIG 44pt', true) + badge(h >= 48, 'Material 48dp', true);
            const m = [];
            if (h < 24 && pitch < 24) m.push(`<strong>Fails 2.5.8.</strong> Targets are ${h}px and only ${pitch}px apart centre-to-centre. A 24px circle on each would overlap its neighbour, so mis-taps are likely — hover the fingertip over them.`);
            else if (h < 24) m.push(`Targets are only ${h}px, but they are ${pitch}px apart, so the <strong>spacing exception</strong> applies: 24px circles centred on each do not overlap. Legal at AA, still fiddly on touch screens.`);
            else if (h < 44) m.push(`${h}px meets AA. For primary touch controls, aim higher — 44px is far easier for people with motor impairments, or anyone using a phone while walking.`);
            else m.push(`${h}px targets are comfortable for touch. Notice the visible icon is still ${v}px — <strong>targets can be bigger than the graphics</strong>, so you do not have to make the interface look clumsy.`);
            if (v < 16) m.push('Below ~16px, icons themselves become hard to recognise, regardless of the target size.');
            why(root, 'lab-target', m.map((x) => `<p>${x}</p>`).join(''));
          };
          $('#lab-target', root).addEventListener('input', upd); $('#lab-target', root).addEventListener('change', upd); upd();
        } },
      { title: 'Sizing buttons and inputs as a system', html: () => prose(`<p>Buttons and fields that sit side by side should share heights, so their edges and text baselines align. Most systems define three sizes — small, medium, large — and derive padding and type from the spacing and type scales. The default (medium) should be comfortable for touch.</p>`) +
          lab({ id: 'lab-sizes', num: '5.2', title: 'Control sizing', lead: 'One height token drives a button and a field.',
            controls: seg({ name: 'sz', label: 'Size', value: 'md', options: [['xs', 'Too small'], ['sm', 'Small'], ['md', 'Medium'], ['lg', 'Large'], ['xl', 'Too large']] }) + toggle({ id: 'sz-mis', label: 'Mismatch heights' }) + `<div class="readout" id="sz-read"></div>`,
            stage: `<div class="stage-center"><div class="demo" style="padding:24px;width:100%;max-width:480px"><label style="font-size:14px;font-weight:600;display:block;margin-bottom:6px" for="sz-demo-in">Search courses</label><div class="sz-row"><span class="sz-in" id="sz-in" style="flex:1"><span>e.g. typography</span></span><span class="dbtn" id="sz-btn">Search</span></div></div></div>`, why: '' }),
        init(root) {
          const S = { xs: [22, 11, 6], sm: [32, 13, 12], md: [44, 15, 16], lg: [52, 17, 20], xl: [72, 22, 32] };
          const upd = () => {
            const k = radio(root, 'sz'), [h, fs, p] = S[k], mis = $('#sz-mis', root).checked;
            const inn = $('#sz-in', root), b = $('#sz-btn', root);
            Object.assign(inn.style, { height: h + 'px', fontSize: fs + 'px', padding: `0 ${p * 0.75}px` });
            Object.assign(b.style, { height: (mis ? h - 8 : h) + 'px', fontSize: fs + 'px', padding: `0 ${p}px` });
            $('#sz-read', root).innerHTML = `height <b>${h}px</b> · font <b>${fs}px</b> · inline padding <b>${p}px</b>`;
            const m = { xs: 'At 22px the controls fail the 24px target minimum and the 11px text strains reading. Tiny controls make an interface feel fragile.', sm: 'Small controls suit dense desktop tools (toolbars, tables) where a mouse is likely. Avoid them as the default on touch devices.', md: '44px is a dependable default: meets touch guidance, fits comfortable 15–16px text, and aligns cleanly on an 8px or 4px grid.', lg: 'Large controls work for prominent calls to action, kiosks and low-precision contexts.', xl: 'Oversized controls dominate the layout and reduce the space for content. Scale should reflect importance, not just visibility.' }[k];
            why(root, 'lab-sizes', `<p>${m}</p>${mis ? '<p><strong>Mismatched heights:</strong> the button is 8px shorter than the field. The tops and bottoms no longer align, and the pair stops reading as one unit. Sharing a height token prevents this.</p>' : ''}`);
          };
          $('#lab-sizes', root).addEventListener('change', upd); upd();
        } },
      { title: 'Aspect ratios and images', html: () => prose(`<p>Consistent aspect ratios make grids of images feel ordered and let pages reserve space before images load (preventing layout shift). <code>object-fit: cover</code> crops to fill; <code>contain</code> letterboxes; <code>fill</code> stretches and <strong>distorts</strong> — almost never what you want.</p>`) +
          lab({ id: 'lab-ar', num: '5.3', title: 'Aspect ratio and fit', lead: 'One source image, different containers.',
            controls: seg({ name: 'ar', label: 'Aspect ratio', value: '4/3', options: [['1/1', '1:1'], ['4/3', '4:3'], ['3/2', '3:2'], ['16/9', '16:9'], ['9/16', '9:16']] }) + seg({ name: 'fit', label: 'object-fit', value: 'cover', options: [['cover', 'cover'], ['contain', 'contain'], ['fill', 'fill']] }) + toggle({ id: 'ar-mixed', label: 'Mixed ratios (no system)' }),
            stage: `<div class="ar-grid" id="ar-grid">${['Coastline', 'Studio', 'Market'].map((t, i) => `<div class="ar-card"><div class="im"><svg viewBox="0 0 300 200" preserveAspectRatio="none" role="img" aria-label="Illustration: ${t}"><rect width="300" height="200" fill="${['#d6dbfb', '#f6dcd2', '#d8ecdf'][i]}"/><circle cx="150" cy="100" r="60" fill="${['#2a39c9', '#c8391a', '#1d6b3f'][i]}"/><rect x="40" y="150" width="220" height="16" fill="#1c1c22" opacity=".5"/></svg></div><p>${t}</p></div>`).join('')}</div>`, why: '' }),
        init(root) {
          const upd = () => {
            const ar = radio(root, 'ar'), fit = radio(root, 'fit'), mixed = $('#ar-mixed', root).checked;
            $$('#ar-grid .im', root).forEach((im, i) => { im.style.aspectRatio = mixed ? ['1/1', '16/9', '3/4'][i] : ar; const s = im.querySelector('svg'); s.setAttribute('preserveAspectRatio', fit === 'fill' ? 'none' : fit === 'contain' ? 'xMidYMid meet' : 'xMidYMid slice'); });
            const m = [];
            if (fit === 'fill') m.push('<strong>Distorted:</strong> circles become ovals. Stretching images is the quickest way to make an interface look careless, and it misrepresents photographs.');
            else if (fit === 'contain') m.push('<code>contain</code> shows the whole image but leaves empty bands when ratios differ — acceptable for logos and product shots on a neutral background.');
            else m.push('<code>cover</code> fills the frame and crops the overflow — the usual choice for photography. Check that important content stays in the centre.');
            if (mixed) m.push('Mixed ratios make the row ragged: titles no longer align and the eye has to re-find the pattern on every card.');
            if (ar === '9/16') m.push('Portrait 9:16 suits stories and mobile video, but in a desktop grid it makes cards very tall.');
            why(root, 'lab-ar', m.map((x) => `<p>${x}</p>`).join(''));
          };
          $('#lab-ar', root).addEventListener('change', upd); upd();
        } },
      { title: 'Optical balance', html: () => prose(`<p>Our eyes judge area and mass, not bounding boxes. A circle the same height as a square <em>looks</em> smaller because it covers less area; a triangle centred mathematically in a circle <em>looks</em> off-centre because its visual mass sits towards its wide side. Type designers make round letters like “O” slightly taller than “H” for the same reason (overshoot).</p>`) +
          lab({ id: 'lab-ob', num: '5.4', title: 'Mathematically equal, visually unequal', lead: 'Toggle optical correction.',
            controls: toggle({ id: 'ob-fix', label: 'Apply optical correction' }) + toggle({ id: 'ob-cross', label: 'Show geometric centre' }),
            stage: `<div class="ob-row"><figure><div class="ob-line"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#1c1c22"/></svg><svg width="64" height="64" viewBox="0 0 64 64" style="overflow:visible" aria-hidden="true"><circle id="ob-c" cx="32" cy="32" r="32" fill="#1c1c22" style="transition:r 300ms"/></svg><svg width="64" height="64" viewBox="0 0 64 64" style="overflow:visible" aria-hidden="true"><polygon id="ob-t" points="32,0 64,64 0,64" fill="#1c1c22"/></svg></div><figcaption>Square, circle and triangle — same height</figcaption></figure><figure><div class="ob-play" aria-hidden="true"><svg viewBox="0 0 24 24" id="ob-p"><polygon points="6,3 20,12 6,21"/></svg><span class="cross" id="ob-x" hidden></span></div><figcaption>Play icon in a circle</figcaption></figure></div>`, why: '' }),
        init(root) {
          const upd = () => {
            const on = $('#ob-fix', root).checked;
            $('#ob-c', root).setAttribute('r', on ? 35 : 32);
            $('#ob-t', root).setAttribute('points', on ? '32,-6 68,66 -4,66' : '32,0 64,64 0,64');
            $('#ob-p', root).style.transform = on ? 'translateX(8%)' : 'none';
            $('#ob-x', root).hidden = !$('#ob-cross', root).checked;
            why(root, 'lab-ob', on ? '<p><strong>Corrected:</strong> the circle overshoots the guide lines by ~10% and the triangle by more, so all three now appear the same size. The play triangle is nudged right so its <em>visual centre</em> (centroid) sits in the middle of the circle. Icon libraries such as Lucide build these corrections into their drawings.</p>' : '<p><strong>Mathematically aligned:</strong> each shape is exactly 64px tall and the play triangle is centred on its bounding box. Yet the circle and triangle look smaller, and the triangle looks too far left. Turn on the geometric centre to see why.</p>');
          };
          $('#lab-ob', root).addEventListener('change', upd); upd();
        } },
      { title: 'Relative scale and visual weight', html: () => prose(`<p>Size is the strongest signal of importance — but it is relative. A 32px heading is huge next to 14px text and modest next to a 96px hero number. Visual weight also comes from colour, density and contrast: a small, saturated red badge can outweigh a large pale grey panel.</p>`) +
          compare({
            poor: `<div class="demo" style="padding:20px;width:100%;max-width:300px"><div style="display:flex;align-items:center;gap:12px"><div style="width:96px;height:96px;border-radius:50%;background:#d6dbfb;flex:none"></div><div><b style="font-size:15px">Dr Aisling Byrne</b><p style="font-size:15px;margin:2px 0">Lecturer</p></div></div><span class="dbtn" style="margin-top:16px;width:100%;padding:22px;font-size:20px">Message</span></div>`,
            good: `<div class="demo" style="padding:20px;width:100%;max-width:300px"><div style="display:flex;align-items:center;gap:12px"><div style="width:56px;height:56px;border-radius:50%;background:#d6dbfb;flex:none"></div><div><b style="font-size:18px">Dr Aisling Byrne</b><p style="font-size:14px;color:#5b5a63;margin:2px 0">Lecturer in Interaction Design</p></div></div><span class="dbtn" style="margin-top:16px">Message</span></div>`,
            poorNote: 'The avatar and button are so large that the person’s name — the actual content — is the least prominent element.',
            goodNote: 'The name is the largest text, the avatar supports it, and the button is sized for use, not for shouting.' }) },
    ],
    challenge: { title: 'Audit the targets on a mobile app', brief: `<p>Take a screenshot of any mobile app’s busiest screen. Overlay a 24px and a 44px square grid (or use the target tester). Identify the three smallest targets and check whether each meets 2.5.8 by size or by spacing. Propose fixes that enlarge targets <em>without</em> enlarging the visible graphics.</p>`,
      solution: `<p>Typical findings: close (×) buttons on banners, inline “edit” icons and pagination dots are often 16–20px. Fixes include adding padding (the icon stays the same size), increasing spacing between adjacent targets, or providing an equivalent larger control. Document each with the visible size, target size and the WCAG exception relied upon.</p>` },
    reflect: ['Which controls in your current work are smaller than 24px?', 'When is a large control the wrong choice?', 'Can you find an icon set that is not optically balanced?'],
    takeaways: ['Targets can be larger than what you see.', '24px is the AA minimum; 44px is better for touch.', 'Size related controls as a system.', 'Trust the eye: optical balance beats geometric equality.'],
    reading: [{ t: 'Understanding SC 2.5.8 Target Size (Minimum)', a: 'W3C WAI', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' }, { t: 'Apple Human Interface Guidelines — Accessibility', a: 'Apple', url: 'https://developer.apple.com/design/human-interface-guidelines/accessibility' }, { t: 'aspect-ratio — MDN Web Docs', a: 'Reference', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio' }, { t: 'Fitts’s Law', a: 'Laws of UX', url: 'https://lawsofux.com/fittss-law/' }],
  });

  /* ===================================================================== 06 */
  const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  const L_STEPS = [97, 93, 85, 74, 62, 52, 43, 35, 26, 18];
  function ramp(h, s) { return STEPS.map((k, i) => col.hsl(h, Math.max(0, Math.min(100, s * (i < 2 ? 0.9 : i > 7 ? 0.85 : 1))), L_STEPS[i])); }
  function buildPalette(base, harmony) {
    const [h, s] = col.hexToHsl(base);
    const acc = { complementary: h + 180, analogous: h + 30, triadic: h + 120, split: h + 150, mono: h }[harmony];
    const P = { primary: ramp(h, Math.max(s, 35)), accent: ramp(acc, harmony === 'mono' ? Math.max(15, s * 0.45) : Math.max(s * 0.9, 35)), neutral: ramp(h, Math.min(10, s * 0.15)) };
    P.success = ramp(145, 55); P.warning = ramp(38, 85); P.error = ramp(4, 70); P.info = ramp(210, 70);
    return P;
  }
  function roles(P, mode) {
    const i = (k) => STEPS.indexOf(k);
    return mode === 'light'
      ? { bg: P.neutral[i(50)], surface: '#ffffff', text: P.neutral[i(900)], muted: P.neutral[i(600)], border: P.neutral[i(200)], primary: P.primary[i(600)], onPrimary: col.onColor(P.primary[i(600)]), accent: P.accent[i(600)], success: P.success[i(700)], successBg: P.success[i(50)], error: P.error[i(700)], errorBg: P.error[i(50)], warning: P.warning[i(800)], warningBg: P.warning[i(50)], link: P.primary[i(700)] }
      : { bg: P.neutral[i(900)], surface: P.neutral[i(800)], text: P.neutral[i(50)], muted: P.neutral[i(300)], border: P.neutral[i(700)], primary: P.primary[i(300)], onPrimary: col.onColor(P.primary[i(300)]), accent: P.accent[i(300)], success: P.success[i(200)], successBg: P.success[i(900)], error: P.error[i(200)], errorBg: P.error[i(900)], warning: P.warning[i(200)], warningBg: P.warning[i(900)], link: P.primary[i(200)] };
  }
  UI.palette = { buildPalette, roles, STEPS };

  chapter({
    n: '06', title: 'Colour Theory and Contrast', short: 'Colour', minutes: 55, labs: 4,
    summary: 'HSL, harmonies, palettes, WCAG contrast maths, colour vision deficiency and dark mode.',
    intro: 'Colour is powerful precisely because it is noticed before almost anything else. Used with restraint it guides, groups and signals state; used carelessly it excludes people and drowns hierarchy.',
    objectives: ['Describe colour using hue, saturation and lightness', 'Generate a harmonious palette with tonal ramps and semantic colours', 'Calculate contrast ratios using the WCAG relative luminance formula', 'Apply WCAG contrast requirements, including large text and non-text', 'Design so colour is never the only way information is conveyed'],
    sections: [
      { title: 'Hue, saturation and lightness', html: () => prose(`<p>HSL describes colour the way designers think: <strong>hue</strong> is the position on the colour wheel (0–360°), <strong>saturation</strong> is intensity (grey → vivid), and <strong>lightness</strong> runs from black to white. Warm hues (reds, oranges, yellows) tend to advance; cool hues (blues, greens) recede. Note that HSL lightness is not <em>perceived</em> lightness: yellow at 50% looks far lighter than blue at 50% — which is why contrast must be measured, not guessed.</p>`) +
          lab({ id: 'lab-hsl', num: '6.1', title: 'Colour wheel explorer', lead: 'Drag on the wheel or use the sliders (keyboard accessible).',
            controls: range({ id: 'hs-h', label: 'Hue', min: 0, max: 360, value: 230, unit: '°' }) + range({ id: 'hs-s', label: 'Saturation', min: 0, max: 100, value: 70, unit: '%' }) + range({ id: 'hs-l', label: 'Lightness', min: 0, max: 100, value: 45, unit: '%' }) + `<div class="readout" id="hs-read"></div>`,
            stage: `<div class="wheel-wrap"><div class="wheel" id="hs-wheel" aria-hidden="true"><canvas width="440" height="440"></canvas><span class="knob" id="hs-knob"></span></div><div><div class="swatch-big" id="hs-sw"></div><div style="display:flex;gap:4px;margin-top:8px" id="hs-related"></div><p class="ctl-hint" style="margin-top:8px">Complement · analogous · triadic</p></div></div>`, why: '' }),
        init(root) {
          const wheel = $('#hs-wheel', root), cv = wheel.querySelector('canvas'), ctx = cv.getContext('2d');
          let lastL = -1;
          const draw = (l) => {
            if (l === lastL) return; lastL = l;
            const img = ctx.createImageData(440, 440), R = 220;
            for (let y = 0; y < 440; y++) for (let x = 0; x < 440; x++) {
              const dx = x - R, dy = y - R, d = Math.sqrt(dx * dx + dy * dy); const o = (y * 440 + x) * 4;
              if (d > R) { img.data[o + 3] = 0; continue; }
              const h = (Math.atan2(dy, dx) * 180) / Math.PI + 90, [r, g, b] = col.hslToRgb(h, (d / R) * 100, l);
              img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = 255;
            }
            ctx.putImageData(img, 0, 0);
          };
          const upd = () => {
            const h = num('hs-h'), s = num('hs-s'), l = num('hs-l'); draw(l);
            const hex = col.hsl(h, s, l), rgb = col.hexToRgb(hex);
            $('#hs-sw', root).style.background = hex;
            const a = ((h - 90) * Math.PI) / 180, rr = (s / 100) * 110; const k = $('#hs-knob', root); k.style.left = 110 + Math.cos(a) * rr + 'px'; k.style.top = 110 + Math.sin(a) * rr + 'px'; k.style.background = hex;
            $('#hs-related', root).innerHTML = [h + 180, h - 30, h + 30, h + 120, h + 240].map((x) => `<span style="width:30px;height:30px;background:${col.hsl(x, s, l)}"></span>`).join('');
            const lum = col.lum(rgb);
            $('#hs-read', root).innerHTML = `hex <b>${hex}</b><br>rgb <b>${rgb.join(', ')}</b><br>relative luminance <b>${round(lum, 3)}</b>`;
            const warm = (h % 360 < 70 || h % 360 > 330);
            const m = [`Hue ${h}° is ${warm ? '<strong>warm</strong>: it advances, feels energetic and draws attention — common for alerts and calls to action.' : h > 150 && h < 270 ? '<strong>cool</strong>: it recedes and feels calm and trustworthy — common for links, finance and healthcare brands.' : 'between warm and cool; its temperature depends on its neighbours.'}`];
            if (s < 12) m.push('With very low saturation this is effectively a neutral grey tinted with the hue — useful for text and surfaces that should not compete.');
            if (s > 85 && l > 40 && l < 60) m.push('Fully saturated mid-lightness colours vibrate against each other and tire the eye in large areas. Reserve them for small accents.');
            m.push(`Relative luminance is ${round(lum, 3)} (0 = black, 1 = white). Try hue 60° (yellow) and 240° (blue) at the same lightness: luminance differs hugely.`);
            why(root, 'lab-hsl', m.map((x) => `<p>${x}</p>`).join(''));
          };
          const pick = (e) => { const r = wheel.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; const d = Math.min(1, Math.sqrt(x * x + y * y) / (r.width / 2)); let h = Math.round((Math.atan2(y, x) * 180) / Math.PI + 90); h = (h + 360) % 360; ['hs-h', 'hs-h-n'].forEach((i) => ($('#' + i, root).value = h)); ['hs-s', 'hs-s-n'].forEach((i) => ($('#' + i, root).value = Math.round(d * 100))); upd(); };
          wheel.addEventListener('pointerdown', (e) => { wheel.setPointerCapture(e.pointerId); pick(e); wheel.onpointermove = pick; });
          wheel.addEventListener('pointerup', () => (wheel.onpointermove = null));
          $('#lab-hsl', root).addEventListener('input', upd); upd();
        } },
      { title: 'Palettes: harmony, ramps and semantic colour', html: () => prose(`<p>Interface palettes are not five swatches; they are <strong>tonal ramps</strong>. Each hue needs light tints for backgrounds, mid tones for borders and dark shades for text. Most of an interface is neutral; the primary hue marks interaction; semantic colours (success, warning, error, info) carry meaning and must stay consistent everywhere.</p>`) +
          lab({ id: 'lab-pal', num: '6.2', title: 'Palette generator', lead: 'Generate ramps from one brand colour, apply them, and export CSS variables.',
            controls: UI.color({ id: 'pg-base', label: 'Brand colour', value: (store.get('palette', {}).base || '#2a49c9') }) + seg({ name: 'pg-h', label: 'Harmony for accent', value: store.get('palette', {}).harmony || 'complementary', options: [['complementary', 'Compl.'], ['analogous', 'Analog.'], ['triadic', 'Triadic'], ['split', 'Split'], ['mono', 'Mono']] }) + seg({ name: 'pg-mode', label: 'Preview mode', value: 'light', options: [['light', 'Light'], ['dark', 'Dark']] }) + `<div id="pg-checks" style="display:flex;flex-direction:column;gap:6px"></div>`,
            stage: `<div id="pg-ramps"></div><div class="pal-ui" id="pg-ui"></div><div class="btn-row" style="margin-top:12px"><button class="btn small ghost" id="pg-dl">${icon('download')} Download palette.css</button></div>${codeOut('pg-css')}`, why: '' }),
        init(root) {
          const upd = () => {
            let base = $('#pg-base', root).value; const harmony = radio(root, 'pg-h'), mode = radio(root, 'pg-mode');
            const P = buildPalette(base, harmony), R = roles(P, mode);
            store.set('palette', { base, harmony });
            $('#pg-ramps', root).innerHTML = Object.entries(P).map(([k, r]) => `<div class="ramp"><span>${k}</span>${r.map((c, i) => `<span class="sw" style="background:${c};color:${col.onColor(c)}" title="${k}-${STEPS[i]} ${c}">${STEPS[i]}</span>`).join('')}</div>`).join('');
            $('#pg-ui', root).innerHTML = `<div class="ph" style="background:${R.surface};color:${R.text};border-bottom:1px solid ${R.border}">Field Studio<nav><span style="color:${R.link}">Projects</span><span style="color:${R.muted}">Team</span></nav></div>
              <div class="pb" style="background:${R.bg};color:${R.text}"><div class="pc" style="background:${R.surface};border:1px solid ${R.border}"><span class="tag" style="background:${mode === 'light' ? P.accent[1] : P.accent[8]};color:${R.accent}">New brief</span><h5>Wayfinding for the new campus</h5><p style="color:${R.muted}">Signage concepts are due on Friday. Upload sketches and leave feedback for your group.</p><span class="pbtn" style="background:${R.primary};color:${R.onPrimary}">Upload work</span><span class="pbtn" style="border:1.5px solid ${R.primary};color:${R.primary}">View brief</span></div>
              <div><div class="al" style="background:${R.successBg};color:${R.success};border-color:${R.success}">${icon('circle-check')} Feedback published</div><div class="al" style="background:${R.warningBg};color:${R.warning};border-color:${R.warning}">${icon('triangle-alert')} Deadline in 2 days</div><div class="al" style="background:${R.errorBg};color:${R.error};border-color:${R.error}">${icon('circle-x')} Upload failed — file over 50MB</div></div></div>`;
            icons();
            const pairs = [['Body text', R.text, R.surface, 4.5], ['Muted text', R.muted, R.surface, 4.5], ['Button label', R.onPrimary, R.primary, 4.5], ['Link', R.link, R.surface, 4.5], ['Error text', R.error, R.errorBg, 4.5], ['Border (non-text)', R.border, R.surface, 3], ['Primary outline (non-text)', R.primary, R.surface, 3]];
            $('#pg-checks', root).innerHTML = '<span class="lbl" style="font-size:var(--t-sm);font-weight:600">Contrast checks</span>' + pairs.map(([n, a, b, t]) => { const c = col.contrast(a, b); return `<div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;align-items:center"><span>${n}</span>${badge(c >= t, round(c, 2) + ':1', t === 3 && c >= 1.5)}</div>`; }).join('');
            const v = (o, p) => Object.entries(o).map(([k, c]) => `  --${p}${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}: ${c};`).join('\n');
            const Rl = roles(P, 'light'), Rd = roles(P, 'dark');
            const out = `/* Palette from ${base} · ${harmony} (generated in UI Lab) */\n:root {\n${Object.entries(P).map(([k, r]) => r.map((c, i) => `  --${k}-${STEPS[i]}: ${c};`).join('\n')).join('\n')}\n\n  /* Role tokens — light */\n${v(Rl, 'color-')}\n}\n\n@media (prefers-color-scheme: dark) {\n  :root {\n${v(Rd, 'color-').replace(/^/gm, '  ')}\n  }\n}\n`;
            $('#pg-css', root).textContent = out;
            const fails = pairs.filter(([, a, b, t]) => col.contrast(a, b) < t);
            const m = [`The interface uses mostly <strong>neutrals</strong> (tinted with your brand hue for warmth), one <strong>primary</strong> for interactive elements, and an <strong>accent</strong> for a tag. Colour is concentrated where it means something.`];
            if (border && fails.length) m.push(`${fails.length} pairing${fails.length > 1 ? 's' : ''} fall${fails.length > 1 ? '' : 's'} below the threshold: ${fails.map((f) => f[0]).join(', ')}. Decorative borders are exempt from 1.4.11, but borders that identify a control (like an input) must reach 3:1.`);
            m.push(mode === 'dark' ? 'In dark mode the ramps are inverted: lighter tints become text and accents, dark shades become surfaces. Saturated colours are softened because they glow against dark backgrounds.' : 'Switch to dark mode — a palette is not finished until both modes are checked.');
            why(root, 'lab-pal', m.map((x) => `<p>${x}</p>`).join(''));
          };
          const border = true;
          $('#lab-pal', root).addEventListener('input', upd); $('#lab-pal', root).addEventListener('change', upd); upd();
          $('#pg-dl', root).onclick = () => UI.download('palette.css', $('#pg-css', root).textContent);
        } },
      { title: 'Contrast: the maths and the requirements', html: () => prose(`<p>WCAG measures contrast as a ratio between the <strong>relative luminance</strong> of two colours, from 1:1 (identical) to 21:1 (black on white). Each sRGB channel is linearised, then weighted by how sensitive the eye is to it — green most, blue least:</p><p><code>L = 0.2126 R + 0.7152 G + 0.0722 B</code> &nbsp; and &nbsp; <code>ratio = (L<sub>lighter</sub> + 0.05) / (L<sub>darker</sub> + 0.05)</code></p>`) +
          callout('wcag', 'WCAG 2.2 contrast requirements', `<ul style="margin:0;padding-left:1.2em"><li><strong>1.4.3 Contrast (Minimum), AA</strong> — 4.5:1 for normal text; <strong>3:1 for large text</strong>.</li><li><strong>Large text</strong> means at least 18pt (24 CSS px) regular, or 14pt (≈18.66 CSS px) bold.</li><li><strong>1.4.11 Non-text Contrast, AA</strong> — 3:1 for visual information needed to identify UI components and states (input borders, focus indicators, icons, chart segments) against adjacent colours.</li><li><strong>1.4.6 Contrast (Enhanced), AAA</strong> — 7:1 for normal text, 4.5:1 for large text.</li><li><strong>Exceptions</strong> — text in logos, incidental text (pure decoration, not visible, or in an inactive/disabled component) has no contrast requirement.</li></ul>`) +
          lab({ id: 'lab-ct', num: '6.3', title: 'Contrast calculator', lead: 'Pick foreground and background colours.',
            controls: UI.color({ id: 'ct-fg', label: 'Text / foreground', value: '#767676' }) + UI.color({ id: 'ct-bg', label: 'Background', value: '#ffffff' }) + `<button class="btn small ghost" id="ct-swap">${icon('arrow-left-right')} Swap</button><button class="btn small" id="ct-fix">${icon('wand-sparkles')} Nearest AA pass</button>`,
            stage: `<div style="display:flex;gap:24px;flex-wrap:wrap;align-items:flex-end;margin-bottom:16px"><div><span class="stage-label">Contrast ratio</span><div class="ct-big" id="ct-ratio">—</div></div><div class="tbl-wrap" style="flex:1;min-width:260px"><table class="tbl" id="ct-table"></table></div></div><div class="ct-prev" id="ct-prev"><p style="font-size:14px">Small text · 14px — captions, metadata, helper text.</p><p style="font-size:17px">Body text · 17px — the bulk of any interface.</p><p style="font-size:19px;font-weight:700">Bold text · 19px bold — counts as large.</p><p style="font-size:26px">Large text · 26px</p><div style="display:flex;gap:12px;align-items:center"><span id="ct-ico">${icon('bell')}</span><span id="ct-in" style="display:inline-block;width:160px;height:36px;border:2px solid;border-radius:6px"></span><span style="font-size:13px">Icon and input border (non-text)</span></div></div>`, why: '' }),
        init(root) {
          const set = (id, v) => { $('#' + id, root).value = v; $('#' + id + '-t', root).value = v; };
          const upd = () => {
            const fg = $('#ct-fg', root).value, bg = $('#ct-bg', root).value, r = col.contrast(fg, bg);
            $('#ct-ratio', root).textContent = round(r, 2) + ':1';
            const p = $('#ct-prev', root); p.style.color = fg; p.style.background = bg; $('#ct-in', root).style.borderColor = fg;
            const rows = [['Normal text', 'AA', 4.5], ['Large text', 'AA', 3], ['UI components & graphics', 'AA', 3], ['Normal text', 'AAA', 7], ['Large text', 'AAA', 4.5]];
            $('#ct-table', root).innerHTML = `<thead><tr><th>Use</th><th>Level</th><th class="num">Needs</th><th>Result</th></tr></thead><tbody>${rows.map(([u, l, t]) => `<tr><td>${u}</td><td>${l}</td><td class="num">${t}:1</td><td>${badge(r >= t, r >= t ? 'Pass' : 'Fail')}</td></tr>`).join('')}</tbody>`;
            icons();
            const m = [];
            if (r < 3) m.push(`At ${round(r, 2)}:1 nothing passes — not even large text or icons. Many people with low vision, older users, and anyone using a phone in sunlight will struggle to see this.`);
            else if (r < 4.5) m.push(`${round(r, 2)}:1 is enough for large text (24px+, or 18.66px+ bold) and for UI components, but <strong>not for body text</strong>. Often seen in grey placeholder text and “subtle” metadata.`);
            else if (r < 7) m.push(`${round(r, 2)}:1 meets AA for all text sizes. AAA (7:1) would further help people with moderately low vision.`);
            else m.push(`${round(r, 2)}:1 meets AAA. Note that extremely high contrast (pure black on pure white) can cause halation for some readers, e.g. people with dyslexia or astigmatism; a very dark grey on off-white often reads more comfortably while still passing easily.`);
            if (fg.toLowerCase() === '#767676' && bg.toLowerCase() === '#ffffff') m.push('#767676 on white is famous: it is the lightest grey that passes 4.5:1 (4.54:1).');
            why(root, 'lab-ct', m.map((x) => `<p>${x}</p>`).join(''));
          };
          $('#ct-swap', root).onclick = () => { const a = $('#ct-fg', root).value, b = $('#ct-bg', root).value; set('ct-fg', b); set('ct-bg', a); upd(); };
          $('#ct-fix', root).onclick = () => {
            const fg = $('#ct-fg', root).value, bg = $('#ct-bg', root).value; if (col.contrast(fg, bg) >= 4.5) { UI.toast('Already passes AA for normal text'); return; }
            const [h, s, l] = col.hexToHsl(fg); let best = null;
            for (let d = 1; d <= 100 && !best; d++) for (const dir of [-1, 1]) { const nl = l + dir * d; if (nl < 0 || nl > 100) continue; const c = col.hsl(h, s, nl); if (col.contrast(c, bg) >= 4.5) { best = c; break; } }
            if (best) { set('ct-fg', best); upd(); UI.toast('Adjusted lightness only — hue kept'); }
          };
          $('#lab-ct', root).addEventListener('input', upd); upd();
        } },
      { title: 'Colour vision deficiency and redundant cues', html: () => prose(`<p>Around 1 in 12 men and 1 in 200 women have some form of colour vision deficiency, most commonly difficulty distinguishing red from green. WCAG <strong>1.4.1 Use of Color</strong> requires that colour is not the <em>only</em> visual means of conveying information. Add a second cue: text, icons, patterns, position or shape.</p>`) +
          lab({ id: 'lab-cvd', num: '6.4', title: 'Colour vision simulator', lead: 'Simulations approximate how the interface may appear — they are a design aid, not a diagnosis.',
            controls: seg({ name: 'cvd', label: 'Simulate', value: 'none', options: [['none', 'Typical'], ['protanopia', 'Protan.'], ['deuteranopia', 'Deutan.'], ['tritanopia', 'Tritan.'], ['achromatopsia', 'Mono']] }) + toggle({ id: 'cvd-cues', label: 'Add redundant cues' }),
            stage: `<div class="cvd-ui" id="cvd-ui"><div><h5>Submissions by week</h5><div class="bars">${[[60, 40], [80, 55], [45, 70], [90, 30]].map(([a, b]) => `<div style="height:${a}%;background:#2e9e4f"><span class="cue" hidden style="position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent 0 4px,rgb(255 255 255 / .5) 4px 6px)"></span></div><div style="height:${b}%;background:#d93025"></div>`).join('')}</div><div class="legend"><span><i style="background:#2e9e4f"></i><b class="cue" hidden>On time</b><span class="nocue">On time</span></span><span><i style="background:#d93025"></i>Late</span></div></div>
              <div><h5>Project status</h5>${[['#2e9e4f', 'Typography poster', 'Approved', 'circle-check'], ['#e8a200', 'Grid study', 'Needs changes', 'triangle-alert'], ['#d93025', 'Colour report', 'Missing', 'circle-x']].map(([c, t, s, ic]) => `<div class="st"><span class="dot" style="background:${c}"></span><span style="flex:1">${t}</span><span class="cue" hidden style="display:inline-flex;gap:4px;align-items:center;font-size:12px;color:#3d3c45">${icon(ic)} ${s}</span></div>`).join('')}<div class="fld"><label>Student number</label><div class="in"></div><div class="err">${icon('circle-alert')} Enter an 8-digit student number</div></div></div></div>`, why: '' }),
        init(root) {
          const upd = () => {
            const v = radio(root, 'cvd'), cues = $('#cvd-cues', root).checked, ui = $('#cvd-ui', root);
            ui.style.filter = v === 'none' ? '' : `url(#cvd-${v})`; ui.classList.toggle('cues', cues);
            $$('.cue', ui).forEach((c) => (c.hidden = !cues)); $$('.nocue', ui).forEach((c) => (c.hidden = cues));
            const m = { none: 'Typical colour vision. The chart uses green and red, the statuses use traffic-light dots, and the field error is shown only by a red border.', protanopia: 'Protanopia (reduced red sensitivity): red and green bars become similar olive tones; the “Late” data is hard to separate, and the red error border looks dark brown — easily mistaken for a normal border.', deuteranopia: 'Deuteranopia (reduced green sensitivity, the most common type): green and red collapse into similar yellows. Status dots become nearly identical.', tritanopia: 'Tritanopia (rare, blue–yellow): the amber “Needs changes” dot shifts towards pink. Red and green remain fairly distinct.', achromatopsia: 'Monochromacy: only lightness remains. Any information carried by hue alone disappears.' }[v];
            why(root, 'lab-cvd', `<p>${m}</p>${cues ? '<p><strong>With redundant cues</strong> — a pattern on one series, text labels and icons on statuses, and a written error message — the information survives every simulation. These cues help everyone, including people in bright sunlight or on poor screens.</p>' : '<p>Now turn on redundant cues.</p>'}`);
          };
          $('#lab-cvd', root).addEventListener('change', upd); upd();
        } },
      { title: 'Light and dark modes', html: () => prose(`<p>Dark mode is not inverted light mode. Pure black (#000) with pure white text creates harsh contrast and smearing on OLED screens; use very dark greys. Saturated colours appear to glow on dark backgrounds, so shift to lighter, less saturated tints. Elevation is shown with lighter surfaces rather than shadows. Re-check every contrast pair — a palette that passes in light mode frequently fails in dark.</p>`) +
          compare({
            poor: `<div style="background:#000;color:#fff;padding:20px;width:100%;max-width:300px;font-family:Instrument Sans,sans-serif"><b style="font-size:18px">Inverted</b><p style="font-size:14px;margin:6px 0 14px">Pure white on pure black, with the light-mode brand blue.</p><span style="background:#1f2a8a;color:#c8c8d0;padding:10px 14px;border-radius:6px;font-weight:600;font-size:14px;display:inline-block">Continue</span></div>`,
            good: `<div style="background:#16161c;color:#e9e7e1;padding:20px;width:100%;max-width:300px;font-family:Instrument Sans,sans-serif"><b style="font-size:18px">Designed for dark</b><p style="font-size:14px;margin:6px 0 14px;color:#bdbab3">Off-white text on a dark grey, with a lighter tint of the brand blue.</p><span style="background:#a9b4ff;color:#141530;padding:10px 14px;border-radius:6px;font-weight:600;font-size:14px;display:inline-block">Continue</span></div>`,
            poorNote: 'Extreme contrast in the text, yet the button fails: the dark blue disappears into black (1.6:1 against the page).',
            goodNote: 'Softer text contrast that still exceeds 12:1, and a tint of the brand colour that stands out from the surface.' }) },
    ],
    challenge: { title: 'Build an accessible palette for a student union app', brief: `<p>Choose a brand colour that represents a student union. Use the palette generator to produce ramps, then verify in <strong>both</strong> light and dark mode that body text, muted text, button labels, links and input borders pass. Run the colour-vision simulator on your status colours and add a non-colour cue to each. Export your CSS variables.</p>`,
      solution: `<p>A robust result typically uses the brand colour at the 600 step for buttons in light mode (often 4.5:1+ with white text) and the 300 step in dark mode with dark text. Muted text is the most common failure — the neutral 600 step usually passes on white but 500 does not. Status colours are paired with icons and labels; error messages are written, not just red borders. If your brand colour is very light (yellow, lime), use it as an accent and pick a darker shade for text.</p>` },
    reflect: ['Where does your current work rely on colour alone?', 'Why might a designer choose a contrast higher than AA?', 'How would you explain the luminance formula to a classmate?'],
    takeaways: ['Think in ramps and roles, not swatches.', 'Normal text 4.5:1, large text and UI components 3:1 (AA).', 'Never use colour as the only signal.', 'Dark mode needs its own decisions.'],
    reading: [{ t: 'Understanding SC 1.4.3 Contrast (Minimum)', a: 'W3C WAI', url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' }, { t: 'Understanding SC 1.4.11 Non-text Contrast', a: 'W3C WAI', url: 'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html' }, { t: 'Understanding SC 1.4.1 Use of Color', a: 'W3C WAI', url: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html' }, { t: 'Interaction of Color', a: 'Josef Albers — Yale University Press', url: 'https://yalebooks.yale.edu/book/9780300179354/interaction-of-color/' }, { t: 'WebAIM Contrast Checker', a: 'WebAIM', url: 'https://webaim.org/resources/contrastchecker/' }, { t: 'Coblis — colour blindness simulator', a: 'Colblindor: test your own images', url: 'https://www.color-blindness.com/coblis-color-blindness-simulator/' }],
  });

  /* ===================================================================== 07 */
  const ICONS = ['house', 'search', 'bell', 'user', 'settings', 'heart', 'share-2', 'download', 'trash-2', 'calendar', 'mail', 'shopping-bag'];
  chapter({
    n: '07', title: 'Iconography', short: 'Iconography', minutes: 30, labs: 3,
    summary: 'Icon families, sizes, stroke weight, meaning, labelling and target size.',
    intro: 'Icons are tiny pictures doing heavy work: saving space, aiding recognition and crossing languages. They succeed only when they are consistent, legible, understood — and labelled.',
    objectives: ['Size icons on a consistent scale (16–48px) and keep stroke weight coherent', 'Recognise a consistent icon family and avoid mixing styles', 'Decide when an icon needs a visible text label', 'Give icon-only controls an accessible name', 'Meet WCAG 2.2 target size requirements for icon buttons'],
    sections: [
      { title: 'Size, stroke and padding', html: () => prose(`<p>Icon sets are drawn on a grid — Lucide, used throughout this lab, is drawn at 24×24 with a 2px stroke. When you scale an icon, its stroke scales too: at 48px a 2px stroke renders 4px thick. Many systems keep the <em>visual</em> stroke constant across sizes, and use common sizes of <strong>16, 20, 24, 32 and 48px</strong>.</p>`) +
          lab({ id: 'lab-ico', num: '7.1', title: 'Icon playground', lead: 'Adjust size, stroke, padding and see the resulting target.',
            controls: seg({ name: 'ic-sz', label: 'Icon size', value: 24, options: [[16, '16'], [20, '20'], [24, '24'], [32, '32'], [48, '48']] }) + range({ id: 'ic-sw', label: 'Stroke width', min: 0.5, max: 3, step: 0.25, value: 2 }) + toggle({ id: 'ic-abs', label: 'Constant visual stroke' }) + range({ id: 'ic-pad', label: 'Padding around icon', min: 0, max: 24, value: 10, unit: 'px' }) + toggle({ id: 'ic-tgt', label: 'Show target area', checked: true }) + `<div id="ic-badges" style="display:flex;flex-direction:column;gap:6px"></div>`,
            stage: `<div class="ico-grid show-tgt" id="ic-grid">${ICONS.map((n) => `<div class="ico-cell"><span class="tgt">${icon(n)}</span><span>${n}</span></div>`).join('')}</div>`, why: '' }),
        init(root) {
          const upd = () => {
            const sz = +radio(root, 'ic-sz'), sw = num('ic-sw'), pad = num('ic-pad'), abs = $('#ic-abs', root).checked, g = $('#ic-grid', root);
            const eff = abs ? (sw * 24) / sz : sw; g.style.setProperty('--isz', sz + 'px'); g.style.setProperty('--sw', eff);
            g.classList.toggle('show-tgt', $('#ic-tgt', root).checked);
            const t = sz + pad * 2; $$('.tgt', g).forEach((x) => { x.style.padding = pad + 'px'; });
            const rendered = round((eff * sz) / 24, 2);
            $('#ic-badges', root).innerHTML = `<div class="readout">target <b>${t}×${t}px</b><br>rendered stroke <b>${rendered}px</b></div>` + badge(t >= 24, '2.5.8 AA — 24px') + badge(t >= 44, '44px comfortable touch', true);
            const m = [];
            if (rendered < 1.25) m.push(`The rendered stroke is ${rendered}px — thinner than a device pixel on many screens, so lines blur or break up. Thin strokes suit large, decorative icons only.`);
            if (rendered > 3.5) m.push(`A ${rendered}px stroke makes icons heavy and blobby; details like the bell clapper close up.`);
            if (sz === 16) m.push('16px is the smallest practical size — fine inline with small text, but detail is lost. Choose simple glyphs at this size.');
            if (t < 24) m.push(`The target is only ${t}px. Add padding so the clickable area reaches at least 24px — the icon can stay small.`);
            if (!abs && sz !== 24) m.push(`Turn on “Constant visual stroke” to see how systems compensate: the stroke-width value becomes ${round((sw * 24) / sz, 2)} so lines look the same weight as at 24px.`);
            if (!m.length) m.push('A coherent setting: legible strokes, a comfortable target and consistent weight across the set.');
            why(root, 'lab-ico', m.map((x) => `<p>${x}</p>`).join(''));
          };
          $('#lab-ico', root).addEventListener('input', upd); $('#lab-ico', root).addEventListener('change', upd); upd();
        } },
      { title: 'Consistency and icon families', html: () => prose(`<p>An icon family shares a grid, stroke weight, corner radius, perspective and level of detail. Mixing families — or filled and outlined icons without a reason — makes an interface look assembled from parts. A common, meaningful exception: <strong>outlined for inactive, filled for active/selected</strong> in navigation bars.</p>`) +
          compare({
            poor: `<div class="demo" style="padding:16px;width:100%;max-width:300px;display:flex;justify-content:space-around;align-items:center"><span style="display:flex;flex-direction:column;align-items:center;font-size:11px;gap:4px"><svg width="26" height="26" viewBox="0 0 24 24" fill="#1c1c22"><path d="M3 10 12 3l9 7v11h-6v-6H9v6H3z"/></svg>Home</span><span style="display:flex;flex-direction:column;align-items:center;font-size:11px;gap:4px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1c1c22" stroke-width="1"><circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/></svg>Search</span><span style="display:flex;flex-direction:column;align-items:center;font-size:11px;gap:4px"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1c1c22" stroke-width="3" stroke-linejoin="miter"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/></svg>Alerts</span><span style="display:flex;flex-direction:column;align-items:center;font-size:11px;gap:4px"><svg width="22" height="22" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="10" fill="#c8391a"/><circle cx="12" cy="9" r="3" fill="#fff"/><path d="M6 18c2-4 10-4 12 0" stroke="#fff" stroke-width="2" fill="none"/></svg>Profile</span></div>`,
            good: `<div class="demo" style="padding:16px;width:100%;max-width:300px;display:flex;justify-content:space-around;align-items:center;color:#1c1c22">${[['house', 'Home', 1], ['search', 'Search'], ['bell', 'Alerts'], ['user', 'Profile']].map(([n, l, a]) => `<span style="display:flex;flex-direction:column;align-items:center;font-size:11px;gap:4px;${a ? 'color:#1f2a8a;font-weight:700' : ''}">${icon(n)}${l}</span>`).join('')}</div>`,
            poorNote: 'Four sizes, three stroke weights, mixed filled and outlined, one coloured. The eye reads differences as meaning — but here they mean nothing.',
            goodNote: 'One family, one size, one stroke. The active tab is distinguished by colour <em>and</em> weight of its label — a deliberate, meaningful difference.' }) },
      { title: 'Meaning and labels', html: () => prose(`<p>Only a handful of icons are near-universal: search, home, close, print, play. Most are ambiguous — a star might mean favourite, rate or featured; a heart might mean like, save or health. Research consistently shows <strong>icon + text label</strong> is understood faster and more reliably than an icon alone. Icon-only controls are best reserved for tight spaces and for icons whose meaning is well established.</p>`) +
          lab({ id: 'lab-guess', num: '7.2', title: 'What does this icon do?', lead: 'Guess each meaning before revealing what the designer intended.',
            stage: `<div class="quiz-icons" id="gi">${[['sparkles', 'AI assist', ['Clean up', 'AI assist', 'Favourites', 'New features']], ['layers', 'Arrange layers', ['Arrange layers', 'Stack of documents', 'Sign out', 'Maps']], ['archive', 'Archive', ['Delete', 'Archive', 'Shop', 'Print']], ['zap', 'Quick actions', ['Power', 'Weather', 'Quick actions', 'Error']], ['filter', 'Filter results', ['Download', 'Filter results', 'Sort', 'Clear']], ['bookmark', 'Save for later', ['Save for later', 'Tag', 'Report', 'Flag']]].map(([n, a, opts], i) => `<div class="quiz-icon">${icon(n)}<label class="sr" for="gi-${i}">Meaning of icon ${i + 1}</label><select id="gi-${i}" data-ans="${a}"><option value="">Choose…</option>${opts.map((o) => `<option>${o}</option>`).join('')}</select><div class="res" aria-live="polite"></div></div>`).join('')}</div><div class="readout" id="gi-score" style="margin-top:12px">Answer all six to see your score.</div>`, why: '<p>Even designers rarely score full marks — and they know the conventions. Your users have less context. If people must guess, the icon is not doing its job; add a visible label, or a tooltip as a minimum for desktop.</p>' }),
        init(root) {
          const sels = $$('#gi select', root);
          sels.forEach((s) => s.addEventListener('change', () => {
            const r = s.parentElement.querySelector('.res'); const ok = s.value === s.dataset.ans;
            r.innerHTML = s.value ? (ok ? `<span style="color:var(--ok)">Correct</span>` : `<span style="color:var(--bad)">Intended: ${s.dataset.ans}</span>`) : '';
            const ans = sels.filter((x) => x.value); if (ans.length === sels.length) $('#gi-score', root).innerHTML = `You matched <b>${sels.filter((x) => x.value === x.dataset.ans).length} of ${sels.length}</b> icons to their intended meaning.`;
          }));
        } },
      { title: 'Accessible names for icon buttons', html: () => prose(`<p>An icon-only button announced by a screen reader as just “button” is useless. Give every icon-only control an <strong>accessible name</strong> — with visible text (best), visually hidden text, or <code>aria-label</code> — and hide the decorative SVG from assistive technology with <code>aria-hidden="true"</code>. Note that <code>title</code> tooltips are not reliably available to touch or keyboard users.</p>`) +
          lab({ id: 'lab-aname', num: '7.3', title: 'What a screen reader hears', lead: 'Choose how the button is labelled.',
            controls: seg({ name: 'an', label: 'Labelling technique', value: 'none', options: [['none', 'None'], ['title', 'title'], ['aria', 'aria-label'], ['visible', 'Visible text']] }),
            stage: `<div class="icon-name-demo" id="an-stage" inert></div><div class="readout" id="an-read" style="margin-top:16px"></div>${codeOut('an-code', 'Copy HTML')}`, why: '' }),
        init(root) {
          const upd = () => {
            const v = radio(root, 'an');
            const html = { none: '<button type="button">\n  <svg aria-hidden="true">…trash icon…</svg>\n</button>', title: '<button type="button" title="Delete draft">\n  <svg aria-hidden="true">…</svg>\n</button>', aria: '<button type="button" aria-label="Delete draft">\n  <svg aria-hidden="true">…</svg>\n</button>', visible: '<button type="button">\n  <svg aria-hidden="true">…</svg>\n  Delete draft\n</button>' }[v];
            $('#an-stage', root).innerHTML = `<button type="button" ${v === 'title' ? 'title="Delete draft"' : ''} ${v === 'aria' ? 'aria-label="Delete draft"' : ''}>${icon('trash-2')}${v === 'visible' ? ' Delete draft' : ''}</button>`;
            icons(); const b = $('#an-stage button', root); const name = UI.accName(b);
            $('#an-read', root).innerHTML = `Screen reader: <b>“${name ? name + ', button' : 'button'}”</b>`;
            $('#an-code', root).textContent = html;
            const m = { none: '<strong>No accessible name.</strong> A screen reader user hears only “button” — they cannot know it deletes anything. Automated checkers flag this as a failure of 4.1.2 Name, Role, Value.', title: '<code>title</code> provides a name in most browsers, but the tooltip appears only on mouse hover after a delay. Touch, keyboard and screen-magnifier users may never see it. Use it as a supplement at most.', aria: '<code>aria-label</code> gives a reliable accessible name. Sighted users still have to recognise the icon, so reserve this for very familiar icons in tight spaces.', visible: '<strong>Best for most cases:</strong> the visible text is the accessible name, everyone gets the same information, and speech-input users can say “click Delete draft”.' }[v];
            why(root, 'lab-aname', `<p>${m}</p>`);
          };
          $('#lab-aname', root).addEventListener('change', upd); upd();
        } },
    ],
    challenge: { title: 'Design a toolbar for a photo editor', brief: `<p>Design a toolbar with eight tools (crop, rotate, adjust, filters, text, draw, undo, export) for both desktop and mobile. Decide which tools are icon-only and which get labels, choose an icon size and stroke weight, and specify target sizes. Explain how each icon-only control gets an accessible name.</p>`,
      solution: `<p>A solid approach: on desktop, 20px icons in 36–40px targets with tooltips plus visible labels for less familiar tools (Adjust, Filters, Export). On mobile, a bottom bar with 24px icons and short labels in 48px targets, with secondary tools in an overflow menu. Undo is icon-only (well-known) with <code>aria-label="Undo"</code>. Active tool shown by a filled background and <code>aria-pressed="true"</code>, not colour alone.</p>` },
    reflect: ['Which icons in your work could be misunderstood?', 'When is an icon-only button acceptable?', 'How does stroke weight relate to the weight of your typography?'],
    takeaways: ['Use one consistent icon family.', 'Labels beat guessing.', 'Every icon-only control needs an accessible name.', 'Small icon, large target.'],
    reading: [{ t: 'Lucide icons', a: 'The open-source icon family used in this lab', url: 'https://lucide.dev/' }, { t: 'Icon Usability', a: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/icon-usability/' }, { t: 'Accessible icon buttons', a: 'Sara Soueidan', url: 'https://www.sarasoueidan.com/blog/accessible-icon-buttons/' }, { t: 'Material Symbols guide', a: 'Google — weight, grade and optical size', url: 'https://developers.google.com/fonts/docs/material_symbols' }],
  });

  /* ===================================================================== 08 */
  const GESTALT = {
    proximity: { name: 'Proximity', ctl: 'Column spacing', text: 'Elements close together are seen as a group. As you widen the space between columns, the grid of dots reorganises into columns — no lines or boxes required.', ex: 'Form labels close to their fields; cards separated by larger gaps than their contents.' },
    similarity: { name: 'Similarity', ctl: 'Difference strength', text: 'Elements that look alike — colour, shape, size — are seen as related. Even with equal spacing, the alternating rows read as rows.', ex: 'All links share one colour; all destructive actions share one style.' },
    continuity: { name: 'Continuity', ctl: 'Curve', text: 'The eye follows lines and curves, preferring smooth continuation over abrupt changes. We see two crossing lines, not four segments meeting.', ex: 'Progress steppers, carousels that bleed off-screen to suggest more, aligned edges that lead the eye.' },
    closure: { name: 'Closure', ctl: 'Gap size', text: 'We complete incomplete shapes. Even with large gaps, the circle is still perceived — until the gaps become too large.', ex: 'Loading spinners, logos built from fragments, partially visible cards suggesting scrollable content.' },
    figure: { name: 'Figure and ground', ctl: 'Contrast', text: 'We separate an object (figure) from its background (ground). With low contrast, figure and ground blur; modals and dialogs depend on a clear separation.', ex: 'Modal dialogs with a dimmed backdrop, cards raised on a tinted page.' },
    region: { name: 'Common region', ctl: 'Region opacity', text: 'Elements inside a shared boundary are seen as a group — so strongly that it can override proximity.', ex: 'Cards, panels, table rows with alternating backgrounds, grouped settings.' },
  };
  function gestaltSVG(k, v) {
    const t = v / 100; let s = '';
    if (k === 'proximity') { const gx = 18 + t * 50; for (let c = 0; c < 6; c++) for (let r = 0; r < 5; r++) s += `<circle cx="${60 + c * 30 + Math.floor(c / 2) * gx}" cy="${30 + r * 30}" r="8" fill="#1c1c22"/>`; }
    if (k === 'similarity') for (let c = 0; c < 8; c++) for (let r = 0; r < 5; r++) { const alt = r % 2; s += alt ? `<rect x="${52 + c * 50 - 9}" y="${30 + r * 30 - 9}" width="18" height="18" fill="${col.mix('#1c1c22', '#c8391a', t)}" transform="rotate(${t * 45} ${52 + c * 50} ${30 + r * 30})"/>` : `<circle cx="${52 + c * 50}" cy="${30 + r * 30}" r="9" fill="#1c1c22"/>`; }
    if (k === 'continuity') { const c = 20 + t * 80; s += `<path d="M30 160 C ${150} ${160 - c * 1.5}, ${330} ${20 + c}, 470 30" stroke="#1c1c22" stroke-width="6" fill="none"/><path d="M30 30 C 150 ${30 + c * 1.5}, 330 ${170 - c}, 470 160" stroke="#c8391a" stroke-width="6" fill="none"/>`; }
    if (k === 'closure') { const g = 5 + t * 60, n = 8; for (let i = 0; i < n; i++) { const a0 = (i / n) * 360 + g / 2, a1 = ((i + 1) / n) * 360 - g / 2; if (a1 <= a0) continue; const p = (a) => [250 + 70 * Math.cos((a * Math.PI) / 180), 95 + 70 * Math.sin((a * Math.PI) / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); s += `<path d="M${x0} ${y0} A70 70 0 0 1 ${x1} ${y1}" stroke="#1c1c22" stroke-width="12" fill="none" stroke-linecap="butt"/>`; } }
    if (k === 'figure') { const bg = col.mix('#dcd7cb', '#f5f2eb', 0), fg = col.mix('#d0cabd', '#1c1c22', t); s += `<rect width="500" height="190" fill="${bg}"/><rect x="140" y="40" width="220" height="110" rx="8" fill="${fg}"/><text x="250" y="102" text-anchor="middle" font-family="Instrument Sans" font-size="18" fill="${col.onColor(fg)}" opacity="${0.3 + t * 0.7}">Dialog</text>`; }
    if (k === 'region') { s += `<rect x="30" y="30" width="200" height="130" rx="10" fill="#2a39c9" opacity="${t * 0.18}" stroke="#2a39c9" stroke-opacity="${t}"/><rect x="270" y="30" width="200" height="130" rx="10" fill="#c8391a" opacity="${t * 0.18}" stroke="#c8391a" stroke-opacity="${t}"/>`; for (let c = 0; c < 8; c++) for (let r = 0; r < 3; r++) s += `<circle cx="${60 + c * 54}" cy="${60 + r * 35}" r="9" fill="#1c1c22"/>`; }
    return `<svg class="gs-svg" viewBox="0 0 500 190" role="img" aria-label="${GESTALT[k].name} demonstration"><rect width="500" height="190" fill="#fff"/>${s}</svg>`;
  }
  chapter({
    n: '08', title: 'Visual Hierarchy and Gestalt Principles', short: 'Hierarchy & Gestalt', minutes: 40, labs: 4,
    summary: 'Scale, contrast, position and the perceptual laws that group and order what we see.',
    intro: 'People do not read interfaces; they scan them. Hierarchy decides the order of that scan. Gestalt principles explain how the brain groups what it sees — and give you precise tools to steer it.',
    objectives: ['Manipulate size, weight, colour, contrast and position to set importance', 'Identify the primary action and the most important information on a screen', 'Explain six Gestalt principles and apply them to interfaces', 'Diagnose competing visual elements', 'Build hierarchy without relying solely on colour or size'],
    sections: [
      { title: 'The levers of hierarchy', html: () => prose(`<p>Importance is signalled by <strong>scale</strong>, <strong>weight</strong>, <strong>contrast</strong>, <strong>colour</strong>, <strong>position</strong> (top-left first in left-to-right languages), <strong>space</strong> around an element, and <strong>style</strong> (a filled button outweighs an outlined one). Hierarchy is relative: making one thing louder is the same as making everything else quieter.</p>`) +
          lab({ id: 'lab-hm', num: '8.1', title: 'Action hierarchy mixer', lead: 'Style three actions and see which one wins attention.',
            controls: [['A', 'Save draft', 'outline'], ['B', 'Publish', 'filled'], ['C', 'Delete', 'text']].map(([k, l, v]) => seg({ name: 'hm-' + k, label: `“${l}”`, value: v, options: [['filled', 'Filled'], ['outline', 'Outline'], ['text', 'Text']] })).join('') + toggle({ id: 'hm-red', label: 'Make “Delete” red' }) + toggle({ id: 'hm-big', label: 'Make “Publish” larger' }),
            stage: `<div class="stage-center"><div class="hm-card"><h5>Ready to publish your portfolio?</h5><p>Your 12 projects will be visible to anyone with the link.</p><div class="hm-acts" id="hm-acts"><button type="button" class="hb" data-k="C">Delete</button><button type="button" class="hb" data-k="A">Save draft</button><button type="button" class="hb" data-k="B">Publish</button></div></div></div>`, why: '' }),
        init(root) {
          const upd = () => {
            const w = { filled: 3, outline: 2, text: 1 }, sc = {};
            $$('#hm-acts .hb', root).forEach((b) => { const k = b.dataset.k, v = radio(root, 'hm-' + k); b.className = 'hb ' + v; let c = '#1f2a8a'; if (k === 'C' && $('#hm-red', root).checked) c = '#c4271b'; b.style.setProperty('--c', c); if (k === 'B' && $('#hm-big', root).checked) b.classList.add('lg'); sc[k] = w[v] + (k === 'B' && $('#hm-big', root).checked ? 1 : 0) + (k === 'C' && $('#hm-red', root).checked ? 0.5 : 0); });
            const top = Object.entries(sc).sort((a, b) => b[1] - a[1]); const names = { A: 'Save draft', B: 'Publish', C: 'Delete' };
            const tie = top[0][1] === top[1][1];
            let m;
            if (tie) m = `<strong>Competing actions:</strong> “${names[top[0][0]]}” and “${names[top[1][0]]}” carry equal weight. The user has to read both and decide — the interface has not helped them. Hesitation and mis-clicks rise.`;
            else if (top[0][0] === 'B') m = '<strong>Clear primary action.</strong> “Publish” dominates, “Save draft” is a visible alternative, and “Delete” is available but quiet. Order also helps: the primary action sits at the end of the reading path.';
            else if (top[0][0] === 'C') m = '<strong>The destructive action is the most prominent.</strong> People act on the most visually dominant button — making deletion the loudest invites irreversible mistakes. Red should mark danger, not attract clicks.';
            else m = '“Save draft” is the most prominent. That might be right if most users are not ready to publish — hierarchy should reflect what people usually need to do.';
            if (sc.A === 3 && sc.B >= 3 && sc.C === 3) m += ' Three filled buttons: when everything is emphasised, nothing is.';
            why(root, 'lab-hm', `<p>${m}</p>`);
          };
          $('#lab-hm', root).addEventListener('change', upd); upd();
        } },
      { title: 'Find the most important thing', html: () => prose(`<p>A useful test for any screen: <em>within two seconds, can someone point to the primary action and the most important information?</em> Try it below. Click the element you believe the designer wanted you to act on.</p>`) +
          lab({ id: 'lab-pq', num: '8.2', title: 'Primary action test', lead: 'Click (or Tab to and press Enter on) the primary action in each screen.',
            stage: `<div class="pq" id="pq">
              <div class="pq-screen" data-q="1"><p style="font-size:12px;color:#5b5a63;margin:0 0 4px">Step 2 of 3</p><b style="font-size:18px;display:block;margin-bottom:12px">Choose a delivery slot</b><p style="font-size:13px;margin:0 0 16px">Thu 12 Dec · 10:00–12:00</p><div style="display:flex;justify-content:space-between;align-items:center"><button type="button" data-a="0" style="background:none;border:0;color:#1f2a8a;text-decoration:underline;padding:8px">Back</button><button type="button" data-a="1" class="dbtn">Continue to payment</button></div></div>
              <div class="pq-screen" data-q="2"><b style="font-size:18px;display:block;margin-bottom:8px">Your free trial ends today</b><p style="font-size:13px;margin:0 0 16px">Keep your projects by choosing a plan.</p><div style="display:flex;flex-direction:column;gap:8px"><button type="button" data-a="0" class="dbtn" style="background:#c8391a;border-color:#c8391a">See plans</button><button type="button" data-a="0" class="dbtn">Upgrade now</button><button type="button" data-a="0" class="dbtn" style="background:#1d6b3f;border-color:#1d6b3f">Talk to sales</button><button type="button" data-a="0" class="dbtn" style="background:#5b5a63;border-color:#5b5a63">Remind me later</button></div></div>
              <div class="pq-screen" data-q="3"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:15px">Assessment results</b><button type="button" data-a="0" style="background:none;border:0;color:#1f2a8a;font-size:13px;padding:6px">Export</button></div><p style="font-size:44px;font-weight:700;margin:12px 0 0;line-height:1">72%</p><p style="font-size:13px;color:#5b5a63;margin:0 0 16px">First-class honours boundary: 70%</p><button type="button" data-a="1" class="dbtn sec">View feedback</button></div>
            </div><div class="quiz-feedback" id="pq-fb" aria-live="polite"></div>`, why: '<p>Screen 1 is easy: one filled button at the end of the reading path. Screen 2 is impossible by design — four equally loud buttons, so every answer is “wrong”. Screen 3 shows that the most important <em>information</em> (72%) can be the visual hero while a quieter button is the primary action.</p>' }),
        init(root) {
          const fb = { 1: { 1: ['ok', 'Yes — the filled button at the end of the reading path is the only high-emphasis element.'], 0: ['no', 'That is the secondary action: styled as a text link, it is intentionally quiet.'] }, 2: { 0: ['no', 'Any choice is a guess: four filled buttons in four colours compete equally. The designer never decided what mattered most — this is the lesson.'] }, 3: { 1: ['ok', 'Correct — it is the only button, but notice the most important information (the 72% result) is the visual hero, not the action.'], 0: ['no', 'Export is a utility action placed out of the main flow as a small text link.'] } };
          $$('#pq button', root).forEach((b) => b.addEventListener('click', () => {
            const q = b.closest('[data-q]').dataset.q; $$(`[data-q="${q}"] button`, root).forEach((x) => x.classList.remove('picked')); b.classList.add('picked');
            const [k, t] = fb[q][b.dataset.a]; const el = $('#pq-fb', root); el.className = 'quiz-feedback ' + k; el.textContent = `Screen ${q}: ${t}`;
          }));
        } },
      { title: 'Gestalt principles', html: () => prose(`<p>Gestalt psychology (early 20th century) describes how we perceive wholes rather than parts. These are not rules to obey but <strong>predictions about perception</strong> you can use deliberately — or violate by accident.</p>`) +
          lab({ id: 'lab-gs', num: '8.3', title: 'Gestalt laboratory', lead: 'Choose a principle and adjust its strength.',
            controls: `<div class="ctl"><label for="gs-k">Principle</label><select id="gs-k">${Object.entries(GESTALT).map(([k, g]) => `<option value="${k}">${g.name}</option>`).join('')}</select></div>` + range({ id: 'gs-v', label: 'Strength', min: 0, max: 100, value: 60 }),
            stage: `<div id="gs-stage"></div><div class="callout gs-ex" id="gs-ex"></div>`, why: '' }),
        init(root) {
          const upd = () => {
            const k = $('#gs-k', root).value, v = num('gs-v'), g = GESTALT[k];
            $('label[for="gs-v"]', root).textContent = g.ctl;
            $('#gs-stage', root).innerHTML = gestaltSVG(k, v);
            $('#gs-ex', root).innerHTML = `<p class="callout-t">${icon('layout-template')} In interfaces</p><p>${g.ex}</p>`; icons();
            why(root, 'lab-gs', `<p><strong>${g.name}.</strong> ${g.text}</p>`);
          };
          $('#lab-gs', root).addEventListener('input', upd); $('#lab-gs', root).addEventListener('change', upd); upd();
        } },
      { title: 'Hierarchy beyond colour and size', html: () => prose(`<p>If your hierarchy only works in colour, it fails for people with colour vision deficiencies and in greyscale printing. If it only works through size, it collapses on small screens. Robust hierarchy layers several cues: <strong>position, spacing, weight, grouping and style</strong>.</p>`) +
          lab({ id: 'lab-gray', num: '8.4', title: 'Stress-test the hierarchy', lead: 'Remove colour, then remove size differences. What survives?',
            controls: toggle({ id: 'gr-gray', label: 'Remove colour (greyscale)' }) + toggle({ id: 'gr-size', label: 'Make all text one size' }),
            stage: `<div class="stage-center"><div class="demo" id="gr-ui" style="padding:24px;max-width:380px;width:100%"><p class="g-s" data-s="12" style="text-transform:uppercase;letter-spacing:.08em;color:#5b5a63;margin:0 0 4px;font-weight:600">Module · ID402</p><p class="g-s" data-s="24" style="font-weight:700;margin:0 0 6px;line-height:1.15">Interaction Design Studio</p><p class="g-s" data-s="14" style="color:#4a4950;margin:0 0 20px">Semester 2 · 40 credits · Studio-based</p><div style="display:flex;gap:16px;border-top:1px solid #ddd;padding-top:16px;margin-bottom:20px">${[['Lectures', '12'], ['Crits', '6'], ['Deadline', '9 May']].map(([a, b]) => `<div><p class="g-s" data-s="12" style="margin:0;color:#5b5a63">${a}</p><p class="g-s" data-s="18" style="margin:0;font-weight:700">${b}</p></div>`).join('')}</div><span class="dbtn g-s" data-s="15" style="background:#c8391a;border-color:#c8391a">Enrol on module</span></div></div>`, why: '' }),
        init(root) {
          const upd = () => {
            const g = $('#gr-gray', root).checked, s = $('#gr-size', root).checked, ui = $('#gr-ui', root);
            ui.style.filter = g ? 'grayscale(1)' : ''; $$('.g-s', ui).forEach((e) => (e.style.fontSize = (s ? 15 : +e.dataset.s) + 'px'));
            why(root, 'lab-gray', `<p>${g && s ? 'Even without colour or size, the hierarchy survives: the title is bold and first, labels are uppercase and muted, values are bold, the button is a filled block, and spacing groups the stats. <strong>Position, weight, case, spacing and shape</strong> are carrying the structure.' : g ? 'In greyscale, the button is still the darkest filled block and the title is still the largest bold text. Colour was a reinforcement, not the only signal.' : s ? 'With uniform size, weight, case, colour and position still separate title, metadata and values.' : 'Toggle the stress tests. A robust hierarchy should survive each one.'}</p>`);
          };
          $('#lab-gray', root).addEventListener('change', upd); upd();
        } },
    ],
    challenge: { title: 'Redesign a cluttered notification', brief: `<p>Screen 2 of the primary action test shows four equally weighted buttons. Redesign it so there is one clear primary action, one secondary and the rest de-emphasised or removed. Then apply the stress tests from Lab 8.4 to your design: does the hierarchy survive in greyscale and at uniform text size?</p>`,
      solution: `<p>One answer: keep “Upgrade now” as a filled primary button; “See plans” becomes an outlined secondary (it overlaps with upgrade, so consider merging them); “Talk to sales” becomes a text link; “Remind me later” moves to a small close/dismiss control. The heading explains the consequence (“Keep your 14 projects — choose a plan by midnight”). In greyscale the filled button remains the heaviest element; at uniform size, weight and position still lead.</p>` },
    reflect: ['Squint at your current project. What do you see first? Is that what you intended?', 'Where have you used two primary buttons on one screen?', 'Which Gestalt principle do you use most without realising?'],
    takeaways: ['Hierarchy is relative: quieten to emphasise.', 'One primary action per view.', 'Gestalt principles predict how people group things.', 'Layer cues so hierarchy never depends on colour alone.'],
    reading: [{ t: 'Visual Hierarchy in UX', a: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/visual-hierarchy-ux-definition/' }, { t: 'Laws of UX — Gestalt principles', a: 'Jon Yablonski', url: 'https://lawsofux.com/law-of-proximity/' }, { t: 'Refactoring UI', a: 'Adam Wathan & Steve Schoger — hierarchy chapter', url: 'https://www.refactoringui.com/' }, { t: 'Designing with the Mind in Mind', a: 'Jeff Johnson — 3rd edition, Elsevier', url: 'https://shop.elsevier.com/books/designing-with-the-mind-in-mind/johnson/978-0-12-818202-4' }],
  });
})();
