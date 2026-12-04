/* UI Lab — core: router, rendering helpers, controls, colour maths, inspectors, progress. */
window.UI = (function () {
  'use strict';

  const chapters = [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const round = (v, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Storage (per-viewer convenience only; always optional) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('uilab:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('uilab:' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
  };

  const PARTS = [
    { no: 'Part I', title: 'Foundations', desc: 'The raw materials of every interface: type, space, grids and proportion.', range: ['01', '05'] },
    { no: 'Part II', title: 'Perception', desc: 'How colour, icons and hierarchy shape what people notice and understand.', range: ['06', '08'] },
    { no: 'Part III', title: 'Interaction', desc: 'Components, forms, motion and access — designing for use, not just for looks.', range: ['09', '12'] },
    { no: 'Part IV', title: 'Practice', desc: 'Assemble, stress-test and critique complete interfaces.', range: ['13', '16'] },
  ];

  /* ---------- Icons ---------- */
  const icon = (n, cls = '') => `<i data-lucide="${n}" class="ic ${cls}" aria-hidden="true"></i>`;
  function icons() { try { if (window.lucide) window.lucide.createIcons({ attrs: { 'aria-hidden': 'true', focusable: 'false' } }); } catch (e) { /* offline */ } }

  /* ---------- Control builders ---------- */
  function range({ id, label, min, max, step = 1, value, unit = '', hint = '' }) {
    return `<div class="ctl">
      <div class="ctl-top"><label for="${id}">${label}</label>
        <span class="ctl-num"><input type="number" id="${id}-n" data-pair="${id}" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${esc(label)} (exact value)"><span class="unit" aria-hidden="true">${unit}</span></span></div>
      <input type="range" id="${id}" data-pair="${id}-n" min="${min}" max="${max}" step="${step}" value="${value}">
      ${hint ? `<p class="ctl-hint">${hint}</p>` : ''}</div>`;
  }
  function select({ id, label, options, value, hint = '' }) {
    return `<div class="ctl"><label for="${id}">${label}</label><select id="${id}">${options
      .map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${l}</option>`; })
      .join('')}</select>${hint ? `<p class="ctl-hint">${hint}</p>` : ''}</div>`;
  }
  function seg({ name, label, options, value }) {
    return `<fieldset class="seg ctl"><legend>${label}</legend><div class="seg-opts">${options
      .map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<label><input type="radio" name="${name}" value="${esc(v)}"${String(v) === String(value) ? ' checked' : ''}><span>${l}</span></label>`; })
      .join('')}</div></fieldset>`;
  }
  function toggle({ id, label, checked = false }) {
    return `<label class="switch" for="${id}"><span>${label}</span><input type="checkbox" role="switch" id="${id}"${checked ? ' checked' : ''}></label>`;
  }
  function color({ id, label, value }) {
    return `<div class="ctl"><label for="${id}-t">${label}</label><div class="color-row"><input type="color" id="${id}" value="${value}" aria-label="${esc(label)} picker" data-cpair="${id}-t"><input type="text" id="${id}-t" value="${value}" data-cpair="${id}" spellcheck="false" autocomplete="off" pattern="#[0-9a-fA-F]{6}"></div></div>`;
  }
  const radio = (root, name) => { const r = root.querySelector(`input[name="${name}"]:checked`); return r ? r.value : null; };
  const num = (id) => parseFloat(document.getElementById(id).value);

  // Keep range <-> number and colour <-> text pairs in sync. Capture phase so labs read synced values.
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.pair) { const p = document.getElementById(t.dataset.pair); if (p && t.value !== '') p.value = t.value; }
    if (t.dataset && t.dataset.cpair) {
      const p = document.getElementById(t.dataset.cpair);
      if (!p) return;
      if (t.type === 'color') p.value = t.value;
      else if (/^#[0-9a-f]{6}$/i.test(t.value.trim())) p.value = t.value.trim().toLowerCase();
    }
  }, true);

  /* ---------- Content builders ---------- */
  function lab({ id, num: n, title, lead = '', controls = '', stage = '', why }) {
    return `<section class="lab" id="${id}" aria-labelledby="${id}-t">
      <header class="lab-head"><span class="lab-tag">Lab ${n}</span><h3 id="${id}-t">${title}</h3>${lead ? `<p>${lead}</p>` : ''}</header>
      <div class="lab-body${controls ? '' : ' no-controls'}">
        ${controls ? `<div class="lab-controls" role="group" aria-label="${esc(title)} controls">${controls}</div>` : ''}
        <div class="lab-stage">${stage}</div>
      </div>
      ${why != null ? `<div class="lab-why"><h4>${icon('lightbulb')} Why it matters</h4><div class="why-live" aria-live="polite">${why}</div></div>` : ''}
    </section>`;
  }
  function compare({ poor, good, poorNote, goodNote, poorLabel = 'Less effective', goodLabel = 'More effective' }) {
    return `<div class="compare">
      <figure class="poor"><div class="fig-stage">${poor}</div><figcaption><strong>${icon('x')} ${poorLabel}</strong>${poorNote}</figcaption></figure>
      <figure class="good"><div class="fig-stage">${good}</div><figcaption><strong>${icon('check')} ${goodLabel}</strong>${goodNote}</figcaption></figure>
    </div>`;
  }
  function callout(kind, title, body) {
    const ic = { rule: 'compass', exception: 'git-branch', wcag: 'accessibility', note: 'info' }[kind] || 'info';
    return `<aside class="callout ${kind}"><p class="callout-t">${icon(ic)} ${title}</p>${body}</aside>`;
  }
  function codeOut(id, label = 'Copy CSS') {
    return `<div class="code-out"><pre id="${id}" tabindex="0" aria-label="Generated code"></pre><button class="btn small" data-copy="${id}">${icon('copy')} ${label}</button></div>`;
  }
  const prose = (html) => `<div class="prose">${html}</div>`;

  /* ---------- Clipboard, download, toast ---------- */
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast('Copied to clipboard'); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Copied to clipboard'); } catch (e2) { toast('Copy failed — select the code and copy manually'); }
      ta.remove();
    }
  }
  function download(name, text, type = 'text/css') {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Saved ' + name);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]'); if (b) { const el = document.getElementById(b.dataset.copy); if (el) copy(el.textContent); }
  });

  /* ---------- Colour maths ---------- */
  const col = {
    hexToRgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; },
    rgbToHex(r, g, b) { return '#' + [r, g, b].map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join(''); },
    rgbToHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2;
      if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
        h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
      return [h, s * 100, l * 100];
    },
    hslToRgb(h, s, l) {
      h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
      const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return [f(0) * 255, f(8) * 255, f(4) * 255];
    },
    hsl(h, s, l) { return col.rgbToHex(...col.hslToRgb(h, s, l)); },
    hexToHsl(hex) { return col.rgbToHsl(...col.hexToRgb(hex)); },
    parse(str) { // rgb()/rgba() from computed style
      const m = String(str).match(/rgba?\(([^)]+)\)/); if (!m) return null;
      const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); return { rgb: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 };
    },
    // WCAG 2.x relative luminance
    lum(rgb) {
      const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    },
    contrast(a, b) {
      const la = col.lum(typeof a === 'string' ? col.hexToRgb(a) : a), lb = col.lum(typeof b === 'string' ? col.hexToRgb(b) : b);
      return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    },
    mix(a, b, t) { const A = col.hexToRgb(a), B = col.hexToRgb(b); return col.rgbToHex(...A.map((v, i) => v + (B[i] - v) * t)); },
    // Pick black or white text for a background
    onColor(bg) { return col.contrast(bg, '#ffffff') >= col.contrast(bg, '#111111') ? '#ffffff' : '#111111'; },
  };

  /* ---------- Spacing inspector (Figma-style overlay) ---------- */
  function inspect(stage, on) {
    let layer = stage.querySelector(':scope > .inspect-layer');
    if (!on) { if (layer) layer.remove(); return; }
    if (!layer) { layer = document.createElement('div'); layer.className = 'inspect-layer'; layer.setAttribute('aria-hidden', 'true'); stage.appendChild(layer); }
    layer.innerHTML = '';
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    const base = stage.getBoundingClientRect();
    const box = (cls, x, y, w, h) => { if (w < 0.5 || h < 0.5) return; const d = document.createElement('div'); d.className = 'ins-box ' + cls; Object.assign(d.style, { left: x - base.left + 'px', top: y - base.top + 'px', width: w + 'px', height: h + 'px' }); layer.appendChild(d); };
    const tag = (cls, txt, x, y) => { const d = document.createElement('div'); d.className = 'ins-tag ' + cls; d.textContent = txt; Object.assign(d.style, { left: x - base.left + 'px', top: y - base.top + 'px' }); layer.appendChild(d); };
    stage.querySelectorAll('[data-spec]').forEach((el) => {
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (!r.width) return;
      const p = ['Top', 'Right', 'Bottom', 'Left'].map((s) => parseFloat(cs['padding' + s]) || 0);
      const b = ['Top', 'Right', 'Bottom', 'Left'].map((s) => parseFloat(cs['border' + s + 'Width']) || 0);
      const m = ['Top', 'Right', 'Bottom', 'Left'].map((s) => parseFloat(cs['margin' + s]) || 0);
      const mode = el.dataset.spec || 'pad';
      const outl = document.createElement('div'); outl.className = 'ins-outline'; Object.assign(outl.style, { left: r.left - base.left + 'px', top: r.top - base.top + 'px', width: r.width + 'px', height: r.height + 'px' }); layer.appendChild(outl);
      if (mode.includes('pad')) {
        const ix = r.left + b[3], iy = r.top + b[0], iw = r.width - b[1] - b[3], ih = r.height - b[0] - b[2];
        box('ins-pad', ix, iy, iw, p[0]); box('ins-pad', ix, iy + ih - p[2], iw, p[2]);
        box('ins-pad', ix, iy + p[0], p[3], ih - p[0] - p[2]); box('ins-pad', ix + iw - p[1], iy + p[0], p[1], ih - p[0] - p[2]);
        if (p[0] >= 6) tag('pad', Math.round(p[0]), ix + iw / 2, iy + p[0] / 2);
        if (p[3] >= 6) tag('pad', Math.round(p[3]), ix + p[3] / 2, iy + ih / 2);
        if (p[1] >= 6 && p[1] !== p[3]) tag('pad', Math.round(p[1]), ix + iw - p[1] / 2, iy + ih / 2);
        if (p[2] >= 6 && p[2] !== p[0]) tag('pad', Math.round(p[2]), ix + iw / 2, iy + ih - p[2] / 2);
      }
      if (mode.includes('mar')) {
        box('ins-mar', r.left, r.top - m[0], r.width, m[0]); box('ins-mar', r.left, r.bottom, r.width, m[2]);
        if (m[0] >= 6) tag('mar', Math.round(m[0]), r.left + r.width / 2, r.top - m[0] / 2);
        if (m[2] >= 6) tag('mar', Math.round(m[2]), r.left + r.width / 2, r.bottom + m[2] / 2);
      }
      if (mode.includes('gap')) {
        const kids = Array.from(el.children).filter((k) => k.getBoundingClientRect().width && getComputedStyle(k).position !== 'absolute');
        for (let i = 0; i < kids.length - 1; i++) {
          const a = kids[i].getBoundingClientRect(), c = kids[i + 1].getBoundingClientRect();
          if (c.top >= a.bottom - 1) { const g = c.top - a.bottom; if (g > 0.5) { box('ins-gap', Math.min(a.left, c.left), a.bottom, Math.max(a.right, c.right) - Math.min(a.left, c.left), g); tag('gap', Math.round(g), (a.left + a.right) / 2, a.bottom + g / 2); } }
          else if (c.left >= a.right - 1) { const g = c.left - a.right; if (g > 0.5) { const top = Math.min(a.top, c.top), bot = Math.max(a.bottom, c.bottom); box('ins-gap', a.right, top, g, bot - top); tag('gap', Math.round(g), a.right + g / 2, (top + bot) / 2); } }
        }
      }
    });
  }

  /* ---------- Automated accessibility audit (for demo regions only) ---------- */
  function effectiveBg(el) {
    let n = el;
    while (n && n.nodeType === 1) {
      const c = col.parse(getComputedStyle(n).backgroundColor);
      if (c && c.a > 0.5) return c.rgb;
      n = n.parentElement;
    }
    return [255, 255, 255];
  }
  function accName(el) {
    if (el.getAttribute('aria-label')) return el.getAttribute('aria-label').trim();
    const lb = el.getAttribute('aria-labelledby');
    if (lb) return lb.split(/\s+/).map((i) => (document.getElementById(i) || {}).textContent || '').join(' ').trim();
    if (el.id) { const l = el.ownerDocument.querySelector(`label[for="${CSS.escape(el.id)}"]`); if (l) return l.textContent.trim(); }
    const wrap = el.closest('label'); if (wrap) return wrap.textContent.trim();
    if (/^(BUTTON|A)$/.test(el.tagName) || el.getAttribute('role') === 'button') {
      const t = (el.textContent || '').trim(); if (t) return t;
      const img = el.querySelector('img[alt]'); if (img) return img.alt.trim();
      const svgT = el.querySelector('svg title'); if (svgT) return svgT.textContent.trim();
    }
    if (el.tagName === 'IMG') return el.getAttribute('alt');
    return el.getAttribute('title') || '';
  }
  function audit(root) {
    const out = [];
    const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
    // Images
    root.querySelectorAll('img, [role="img"]').forEach((el) => {
      if (el.tagName === 'IMG' && !el.hasAttribute('alt')) out.push({ el, sc: '1.1.1', msg: 'Image has no alt attribute. Add alt text, or alt="" if purely decorative.' });
    });
    // Form fields
    root.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea').forEach((el) => {
      if (!visible(el)) return;
      if (!accName(el)) out.push({ el, sc: '1.3.1 / 4.1.2', msg: el.placeholder ? `Field relies on placeholder “${el.placeholder}” instead of a label. Placeholders disappear on input and are not a reliable accessible name.` : 'Form field has no programmatic label.' });
    });
    // Buttons and links
    root.querySelectorAll('button, a[href], [role="button"]').forEach((el) => {
      if (!visible(el)) return;
      if (!accName(el)) out.push({ el, sc: '4.1.2', msg: 'Interactive control has no accessible name (icon-only, no label).' });
    });
    // Target size (2.5.8 minimum)
    root.querySelectorAll('button, a[href], [role="button"], input[type=checkbox], input[type=radio]').forEach((el) => {
      if (!visible(el)) return;
      const r = el.getBoundingClientRect();
      if (r.width < 24 || r.height < 24) out.push({ el, sc: '2.5.8', msg: `Target is ${Math.round(r.width)}×${Math.round(r.height)}px — below 24×24. Passes only if the spacing exception or another exception applies (verify manually).`, warn: true });
    });
    // Contrast of text
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    while (walker.nextNode()) {
      const tn = walker.currentNode; if (!tn.textContent.trim()) continue;
      const el = tn.parentElement; if (!el || seen.has(el) || !visible(el)) continue; seen.add(el);
      { const ah = el.closest('[aria-hidden="true"]'); if (ah && ah !== root && root.contains(ah)) continue; }
      const cs = getComputedStyle(el), fg = col.parse(cs.color); if (!fg) continue;
      const bg = effectiveBg(el);
      const fgRgb = fg.a < 1 ? fg.rgb.map((v, i) => v * fg.a + bg[i] * (1 - fg.a)) : fg.rgb;
      const ratio = col.contrast(fgRgb, bg), size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
      const large = size >= 24 || (bold && size >= 18.66);
      const need = large ? 3 : 4.5;
      const disabled = el.closest('button:disabled, [aria-disabled="true"], input:disabled');
      if (ratio < need && !disabled) out.push({ el, sc: '1.4.3', msg: `Text contrast ${round(ratio, 2)}:1 — needs ${need}:1 for ${large ? 'large' : 'normal'} text (“${tn.textContent.trim().slice(0, 32)}”).` });
    }
    // Heading order
    let last = 0;
    root.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach((h) => {
      const lv = +h.tagName[1]; if (last && lv > last + 1) out.push({ el: h, sc: '1.3.1', msg: `Heading level jumps from h${last} to h${lv}.`, warn: true }); last = lv;
    });
    return out;
  }
  function pinIssues(stage, issues) {
    stage.querySelectorAll('.issue-pin').forEach((p) => p.remove());
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    const base = stage.getBoundingClientRect();
    issues.forEach((it, i) => {
      const r = it.el.getBoundingClientRect(); const p = document.createElement('span');
      p.className = 'issue-pin' + (it.warn ? ' manual' : ''); p.textContent = i + 1; p.setAttribute('aria-hidden', 'true');
      p.style.left = r.left - base.left + 'px'; p.style.top = r.top - base.top + 'px'; stage.appendChild(p);
    });
  }

  /* ---------- Simple accessible tabs (platform) ---------- */
  function tabs(root, onChange) {
    const list = root.querySelector('[role="tablist"]'); if (!list) return;
    const ts = $$('[role="tab"]', list);
    const activate = (t, focus) => {
      ts.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      if (focus) t.focus(); if (onChange) onChange(t);
    };
    ts.forEach((t, i) => {
      t.addEventListener('click', () => activate(t));
      t.addEventListener('keydown', (e) => {
        let j = null; if (e.key === 'ArrowRight') j = (i + 1) % ts.length; if (e.key === 'ArrowLeft') j = (i - 1 + ts.length) % ts.length; if (e.key === 'Home') j = 0; if (e.key === 'End') j = ts.length - 1;
        if (j != null) { e.preventDefault(); activate(ts[j], true); }
      });
    });
  }

  /* ---------- Chapters & progress ---------- */
  function chapter(def) { chapters.push(def); chapters.sort((a, b) => a.n.localeCompare(b.n)); }
  const progress = {
    get() { return store.get('progress', { done: {}, seen: {} }); },
    mark(n, key) { const p = progress.get(); p[key][n] = true; store.set('progress', p); renderRail(); },
    unmark(n) { const p = progress.get(); delete p.done[n]; store.set('progress', p); renderRail(); },
  };
  const partOf = (n) => PARTS.find((p) => n >= p.range[0] && n <= p.range[1]);

  function renderRail() {
    const p = progress.get(); const cur = currentN();
    const doneCount = Object.keys(p.done).length;
    const pct = Math.round((doneCount / 16) * 100);
    $('#rail-meter').style.width = pct + '%';
    $('#rail-meter-wrap').setAttribute('aria-label', `${doneCount} of 16 chapters complete`);
    $('#rail-count').textContent = `${doneCount} of 16 complete · ${pct}%`;
    const row = (c) => {
      const st = p.done[c.n] ? 'done' : p.seen[c.n] ? 'seen' : '';
      const stTxt = p.done[c.n] ? 'completed' : p.seen[c.n] ? 'started' : 'not started';
      return `<li><a class="rail-link" href="#/${c.n}"${c.n === cur ? ' aria-current="page"' : ''}><span class="rail-num">${c.n}</span><span>${c.short || c.title}</span><span class="state-dot ${st}" aria-hidden="true"></span><span class="sr">, ${stTxt}</span></a></li>`;
    };
    const html = PARTS.map((pt) => `<li class="rail-part" aria-hidden="true">${pt.no} · ${pt.title}</li>` + chapters.filter((c) => partOf(c.n) === pt).map(row).join('')).join('');
    $('#rail-list').innerHTML = `<li><a class="rail-link" href="#/"${cur === null ? ' aria-current="page"' : ''}><span class="rail-num">00</span><span>Contents</span><span></span></a></li>` + html;
    $('#cd-list').innerHTML = $('#rail-list').innerHTML;
  }

  function currentN() { const m = location.hash.match(/^#\/(\d\d)/); return m ? m[1] : null; }

  /* ---------- Views ---------- */
  function renderHome() {
    const p = progress.get();
    const next = chapters.find((c) => !p.done[c.n]) || chapters[0];
    return `<div class="page page-enter">
      <section class="cover">
        <div>
          <p class="eyebrow">An interactive textbook &amp; laboratory</p>
          <h1 id="page-title" tabindex="-1">UI <em>Lab</em></h1>
          <p class="cover-sub">The science of interface design — why good interfaces work, and how to prove it.</p>
        </div>
        <div class="cover-aside">
          <p>Sixteen chapters of experiments on typography, spacing, layout, colour, hierarchy, components, motion and accessibility. Every chapter asks you to <strong>adjust, observe, break and repair</strong> real interfaces, then justify your decisions.</p>
          <p class="mono" style="font-size:var(--t-xs);color:var(--ink-3)">Built on a 4px grid · Major Third type scale · WCAG 2.2 AA as a baseline</p>
          <div class="cover-actions">
            <a class="btn" href="#/${next.n}">${Object.keys(p.done).length ? 'Continue with' : 'Begin'} chapter ${next.n} ${icon('arrow-right')}</a>
            <a class="btn ghost" href="#/16">Run a design health check</a>
          </div>
        </div>
      </section>
      <div class="home-band">
        <div><strong>16</strong><span>chapters</span></div>
        <div><strong>${chapters.reduce((a, c) => a + (c.labs || 0), 0)}+</strong><span>interactive labs</span></div>
        <div><strong>${Object.keys(p.done).length}</strong><span>chapters you have completed</span></div>
        <div><strong>0</strong><span>universal rules — only justified decisions</span></div>
      </div>
      ${PARTS.map((pt) => `<section class="toc-part reveal" aria-labelledby="pt-${pt.no.replace(/\W/g, '')}">
        <div><span class="part-no">${pt.no}</span><h2 id="pt-${pt.no.replace(/\W/g, '')}">${pt.title}</h2><p>${pt.desc}</p></div>
        <ol class="toc-rows">${chapters.filter((c) => partOf(c.n) === pt).map((c) => `<li class="toc-row"><a href="#/${c.n}">
          <span class="big" aria-hidden="true">${c.n}</span>
          <span><h3><span class="sr">Chapter ${c.n}: </span>${c.title}</h3><p class="desc">${c.summary}</p></span>
          <span class="status ${p.done[c.n] ? 'done' : ''}">${p.done[c.n] ? icon('circle-check') + ' Complete' : p.seen[c.n] ? 'In progress' : c.minutes + ' min'}</span></a></li>`).join('')}</ol>
      </section>`).join('')}
      <section class="toc-part reveal" aria-labelledby="how">
        <div><span class="part-no">Method</span><h2 id="how">How to use this lab</h2></div>
        <div class="prose" style="font-size:var(--t-base)">
          <p>Each chapter follows the same rhythm: <strong>objectives → short explanation → lab → comparison → challenge → reflection → takeaways</strong>. Read a little, then play. The “Why it matters” panel under every lab updates as you experiment, explaining the consequence of what you just changed.</p>
          <p>Conventions in this lab — 8px grids, 4.5:1 contrast, 44px targets — are presented as <em>tools with reasons</em>, not commandments. Look for the <strong>Exceptions</strong> callouts, and always be ready to justify a decision with evidence.</p>
          <p>Your progress, type scale, spacing scale and palette are remembered in this browser only, and come together in <a href="#/13">Chapter 13 — Interactive Style Guide</a>. Nothing is sent anywhere.</p>
          <p style="font-size:var(--t-sm);color:var(--ink-3)">Editorial structure inspired by Christopher Murphy’s <a href="https://bbuis.org/">Building Beautiful UIs</a>.</p>
        </div>
      </section>
    </div>`;
  }

  function renderChapter(c) {
    const i = chapters.indexOf(c), prev = chapters[i - 1], next = chapters[i + 1];
    const p = progress.get(), done = !!p.done[c.n], pt = partOf(c.n);
    const secs = c.sections.map((s, k) => ({ ...s, num: `${+c.n}.${k + 1}`, id: `s${c.n}-${k + 1}` }));
    return `<article class="page page-enter" data-ch="${c.n}">
      <header class="ch-hero">
        <div class="ch-num" aria-hidden="true">${c.n[0]}<span>${c.n[1]}</span></div>
        <p class="eyebrow">Chapter ${c.n} · ${pt.no} ${pt.title}</p>
        <h1 id="page-title" tabindex="-1">${c.title}</h1>
        <div><p class="lede">${c.intro}</p>
        <dl class="ch-meta"><div><dt>Time</dt><dd>~${c.minutes} min</dd></div><div><dt>Labs</dt><dd>${c.labs}</dd></div><div><dt>Status</dt><dd>${done ? 'Complete' : p.seen[c.n] ? 'In progress' : 'New'}</dd></div></dl></div>
      </header>
      <div class="ch-layout">
        <nav class="ch-toc" aria-label="On this page"><p>On this page</p><ol>
          <li><a href="#obj-${c.n}" data-scroll><span class="n">—</span>Objectives</a></li>
          ${secs.map((s) => `<li><a href="#${s.id}" data-scroll><span class="n">${s.num}</span>${s.title}</a></li>`).join('')}
          <li><a href="#chal-${c.n}" data-scroll><span class="n">—</span>Challenge</a></li>
          <li><a href="#end-${c.n}" data-scroll><span class="n">—</span>Reflect &amp; review</a></li></ol></nav>
        <div class="ch-body">
          <section class="objectives" id="obj-${c.n}" aria-labelledby="obj-h-${c.n}">
            <div><h2 id="obj-h-${c.n}">Learning objectives</h2><p style="font-size:var(--t-sm);color:var(--ink-2);margin:0">By the end of this chapter you should be able to:</p></div>
            <ol>${c.objectives.map((o) => `<li><span>${o}</span></li>`).join('')}</ol>
          </section>
          ${secs.map((s) => `<section class="sec" id="${s.id}" aria-labelledby="${s.id}-h">
            <div class="sec-head reveal"><span class="sec-num">${s.num}</span><h2 id="${s.id}-h">${s.title}</h2></div>
            ${typeof s.html === 'function' ? s.html() : s.html}
          </section>`).join('')}
          <section class="challenge" id="chal-${c.n}" aria-labelledby="chal-h-${c.n}">
            <p class="eyebrow">Design challenge</p>
            <h2 id="chal-h-${c.n}">${c.challenge.title}</h2>
            ${c.challenge.brief}
            <details><summary>${icon('chevron-right')} Show a possible solution &amp; reasoning</summary><div style="margin-top:var(--s-3)">${c.challenge.solution}</div></details>
          </section>
          <div class="endmatter" id="end-${c.n}">
            <section class="em-block" aria-labelledby="ref-${c.n}"><h2 id="ref-${c.n}">${icon('message-circle-question')} Reflect</h2><ol>${c.reflect.map((r) => `<li>${r}</li>`).join('')}</ol></section>
            <section class="em-block takeaways" aria-labelledby="take-${c.n}"><h2 id="take-${c.n}">${icon('bookmark')} Key takeaways</h2><ul>${c.takeaways.map((r) => `<li>${r}</li>`).join('')}</ul></section>
            <section class="em-block wide reading" aria-labelledby="read-${c.n}"><h2 id="read-${c.n}">${icon('book-open')} Further reading</h2><ul class="grid-2" style="gap:0 var(--s-5)">${c.reading.map((r) => `<li><a href="${r.url}" target="_blank" rel="noopener">${r.t}<span class="sr"> (opens in a new tab)</span></a><span>${r.a}</span></li>`).join('')}</ul></section>
          </div>
          <div class="complete-bar">
            <p>${done ? 'You marked this chapter complete.' : 'Worked through the labs and the challenge?'}</p>
            <button class="btn${done ? ' ghost' : ''}" id="mark-done" aria-pressed="${done}">${done ? icon('rotate-ccw') + ' Mark as not complete' : icon('check') + ' Mark chapter complete'}</button>
          </div>
          <nav class="pager" aria-label="Chapter">
            ${prev ? `<a class="prev" href="#/${prev.n}" rel="prev"><span class="dir">${icon('arrow-left')} Previous · ${prev.n}</span><span class="t">${prev.title}</span></a>` : `<a class="prev" href="#/"><span class="dir">${icon('arrow-left')} Back</span><span class="t">Contents</span></a>`}
            ${next ? `<a class="next" href="#/${next.n}" rel="next"><span class="dir">Next · ${next.n} ${icon('arrow-right')}</span><span class="t">${next.title}</span></a>` : `<a class="next" href="#/"><span class="dir">Finish ${icon('arrow-right')}</span><span class="t">Back to contents</span></a>`}
          </nav>
        </div>
      </div>
    </article>`;
  }

  let observers = [];
  function route() {
    observers.forEach((o) => o.disconnect()); observers = [];
    const n = currentN();
    const main = $('#main');
    const c = n && chapters.find((x) => x.n === n);
    if (c) {
      main.innerHTML = renderChapter(c);
      progress.mark(n, 'seen');
      document.title = `${c.n} ${c.title} — UI Lab`;
      try { c.sections.forEach((s) => s.init && s.init(main)); if (c.init) c.init(main); } catch (e) { console.error(e); }
      const b = $('#mark-done');
      b.addEventListener('click', () => {
        const isDone = progress.get().done[n];
        if (isDone) progress.unmark(n); else progress.mark(n, 'done');
        toast(isDone ? 'Chapter marked as not complete' : `Chapter ${n} complete — nice work`);
        const keep = window.scrollY; route(); window.scrollTo(0, keep); $('#mark-done').focus();
      });
    } else {
      main.innerHTML = renderHome();
      document.title = 'UI Lab — The Science of Interface Design';
    }
    renderRail(); icons();
    // In-page anchors: scroll without changing the route hash.
    $$('[data-scroll]', main).forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault(); const t = document.getElementById(a.getAttribute('href').slice(1));
      if (t) { t.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' }); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
    }));
    // Reveal-on-scroll and active section tracking
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
      $$('.reveal', main).forEach((el) => io.observe(el)); observers.push(io);
      const links = $$('.ch-toc a', main);
      const so = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
      }), { rootMargin: '-30% 0px -60% 0px' });
      $$('.sec, .objectives, .challenge, .endmatter', main).forEach((s) => so.observe(s)); observers.push(so);
    } else { $$('.reveal', main).forEach((el) => el.classList.add('in')); }
    window.scrollTo(0, 0);
    const h = $('#page-title'); if (h && route._booted) h.focus({ preventScroll: true });
    $('#announcer').textContent = document.title;
    route._booted = true;
    const d = $('#contents-dialog'); if (d.open) d.close();
  }

  function start() {
    window.addEventListener('hashchange', route);
    window.addEventListener('scroll', () => {
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      $('#read-bar').style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    }, { passive: true });
    const tt = $('#theme-toggle');
    const applyTheme = () => {
      const t = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      tt.setAttribute('aria-pressed', t === 'dark'); tt.innerHTML = `${icon(t === 'dark' ? 'sun' : 'moon')}<span class="sr">Dark theme</span>`; icons();
    };
    tt.addEventListener('click', () => {
      const curDark = (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
      document.documentElement.dataset.theme = curDark ? 'light' : 'dark'; store.set('theme', document.documentElement.dataset.theme); applyTheme();
    });
    applyTheme();
    const dlg = $('#contents-dialog');
    $('#open-contents').addEventListener('click', () => dlg.showModal());
    $('#close-contents').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    route();
  }

  return { chapter, chapters, start, $, $$, esc, clamp, round, store, icon, icons, range, select, seg, toggle, color, radio, num, lab, compare, callout, codeOut, prose, toast, copy, download, col, inspect, audit, accName, pinIssues, tabs, reduceMotion };
})();
