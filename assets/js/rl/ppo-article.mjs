/*
 * Controller for the PPO post (RL From Zero, Part 5).
 * Figure 1 runs the clip lab in the browser. Figures 2 to 4 draw values recorded from real PPO
 * training runs of the repository's code. CartPole is drawn from recorded cart positions and pole
 * angles; no physics runs in the browser.
 */
import { STARTS, CLIPS, PASSES, RATES, labCompare, formatValue as fmt } from './ppo-core.mjs';

const NS = 'http://www.w3.org/2000/svg';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const int = n => Math.round(n).toLocaleString('en-US');
const one = x => x.toFixed(1).replace('-', '\u2212');
const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const BLUE = '#2356a8', GREEN = '#39754d', OCHRE = '#996418', INK = '#1d2733', MUTED = '#56616e', SOFT = '#8d99a6', GRID = '#eef1f4';
const PHASES = [['Collect', '2,048 steps'], ['Advantages', 'GAE'], ['The clip', 'before the passes'], ['Four passes', '128 steps'], ['The critic', 'value clip'], ['Effect', 'what changed']];
const ACTIONS = ['push left', 'push right'];

function el(tag, attrs = {}, text) {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
}
function html(tag, attrs = {}, text) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
}
async function loadJSON(url) {
  if (!url) throw new Error('the figure has no data source');
  if (url.startsWith('data:')) {
    // Review files embed the recorded data as data: URLs. Decode them here: sandboxed viewers block fetch().
    const comma = url.indexOf(',');
    const header = url.slice(5, comma), body = url.slice(comma + 1);
    const text = /;base64$/i.test(header)
      ? new TextDecoder().decode(Uint8Array.from(atob(body), ch => ch.charCodeAt(0)))
      : decodeURIComponent(body);
    return JSON.parse(text);
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`could not load ${url} (${response.status})`);
  return response.json();
}
const bytes = base64 => Uint8Array.from(atob(base64), ch => ch.charCodeAt(0));
const int16 = base64 => { const b = bytes(base64); return new Int16Array(b.buffer, b.byteOffset, b.byteLength / 2); };
const scaled = (base64, scale) => Array.from(int16(base64), v => v / scale);
function arith(content) { const box = html('div', { class: 'rlpp-arith' }); box.innerHTML = content; return box; }
const sel = (root, s) => root.querySelector(s);
const m = x => String(x).replace('-', '\u2212');

/* ---------- CartPole scene: 100 px per metre, track at y = 40, pole 1 m long ---------- */
function drawCart(svg, x, theta, { ghosts = [], outcome = null, action = null } = {}) {
  svg.replaceChildren();
  svg.append(el('rect', { x: -270, y: -125, width: 540, height: 175, fill: '#fff' }));
  svg.append(el('line', { x1: -240, x2: 240, y1: 40, y2: 40, stroke: '#b7c1cc', 'stroke-width': 3 }));
  for (const sx of [-240, 240]) svg.append(el('line', { x1: sx, x2: sx, y1: 30, y2: 50, stroke: '#b7c1cc', 'stroke-width': 3 }));
  svg.append(el('text', { x: -236, y: 42 - 16, class: 'rlpp-note', 'text-anchor': 'start' }, 'track edge'));
  const cx = clamp(x, -2.6, 2.6) * 100, py = 14;
  const lim = 12 * Math.PI / 180;
  for (const s of [-1, 1]) svg.append(el('line', { x1: cx, y1: py, x2: cx + 112 * Math.sin(s * lim), y2: py - 112 * Math.cos(lim), stroke: GRID, 'stroke-width': 2 }));
  ghosts.forEach(([gx, gt], i) => {
    const gcx = clamp(gx, -2.6, 2.6) * 100;
    svg.append(el('line', { x1: gcx, y1: py, x2: gcx + 100 * Math.sin(gt), y2: py - 100 * Math.cos(gt), stroke: '#9fb3cf', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: (0.2 + 0.45 * (i + 1) / ghosts.length).toFixed(2) }));
  });
  svg.append(el('rect', { x: cx - 27, y: py, width: 54, height: 26, rx: 3, fill: '#fff', stroke: INK, 'stroke-width': 3 }));
  const color = outcome === 'fell' ? OCHRE : outcome === 'up' ? GREEN : INK;   // 'fell': any failure, the pole past 12 degrees or the cart off the track
  svg.append(el('line', { x1: cx, y1: py, x2: cx + 100 * Math.sin(theta), y2: py - 100 * Math.cos(theta), stroke: color, 'stroke-width': 9, 'stroke-linecap': 'round' }));
  svg.append(el('circle', { cx, cy: py, r: 6, fill: '#fff', stroke: INK, 'stroke-width': 3 }));
  if (action === 0 || action === 1) {
    const dir = action === 1 ? 1 : -1, ax = cx + dir * 34, ay = py + 13;
    svg.append(el('path', { d: `M${ax},${ay} l${dir * 22},0`, stroke: BLUE, 'stroke-width': 3.5 }));
    svg.append(el('path', { d: `M${ax + dir * 28},${ay} l${-dir * 9},-6 l0,12 Z`, fill: BLUE }));
  }
}

/* ---------- small chart helpers ---------- */
function axes(svg, { W, H, L, R, T, B, xTicks, yTicks, xLabel, yLabel, x, y }) {
  svg.append(el('rect', { x: L, y: T, width: W - L - R, height: H - T - B, class: 'rlpp-axis' }));
  for (const [v, label] of yTicks) {
    svg.append(el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: GRID }));
    svg.append(el('text', { x: L - 8, y: y(v) + 5, 'text-anchor': 'end', class: 'rlpp-tick' }, label));
  }
  xTicks.forEach(([v, label, anchor], i) => svg.append(el('text', { x: x(v), y: H - B + 22, 'text-anchor': anchor || (i === xTicks.length - 1 && xTicks.length > 1 ? 'end' : i === 0 && xTicks.length > 1 ? 'start' : 'middle'), class: 'rlpp-tick' }, label)));
  if (xLabel) svg.append(el('text', { x: L + (W - L - R) / 2, y: H - 2, 'text-anchor': 'middle', class: 'rlpp-label' }, xLabel));
  if (yLabel) svg.append(el('text', { x: 12, y: T - 9, 'text-anchor': 'start', class: 'rlpp-label' }, yLabel));
}
const legendItem = (color, name, dashed = false) => {
  const item = html('span'); const swatch = html('i');
  swatch.style.background = dashed ? `repeating-linear-gradient(90deg, ${color} 0 6px, transparent 6px 10px)` : color;
  item.append(swatch, document.createTextNode(name));
  return item;
};
const pathOf = pts => pts.filter(Boolean).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
function chips(box, labels, onPick) {
  box.replaceChildren();
  labels.forEach((label, i) => {
    const b = html('button', { type: 'button', 'aria-pressed': 'false' }, label);
    b.addEventListener('click', () => onPick(i));
    box.append(b);
  });
  return i => [...box.children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
}

/* ---------- Figure 1: clip lab ---------- */
function initLab(root) {
  const state = { start: 0, clip: 1, passes: 2, rate: 0 };
  const marks = {
    start: chips(sel(root, '[data-lab-start]'), STARTS.map(s => s.label), i => { state.start = i; render(); }),
    clip: chips(sel(root, '[data-lab-clip]'), CLIPS.map(c => (c === null ? 'Clip off' : `\u03b5 = ${c}`)), i => { state.clip = i; render(); }),
    passes: chips(sel(root, '[data-lab-passes]'), PASSES.map(n => `${n} pass${n === 1 ? '' : 'es'}`), i => { state.passes = i; render(); }),
    rate: chips(sel(root, '[data-lab-rate]'), RATES.map(r => `step size ${r}`), i => { state.rate = i; render(); }),
  };
  const svg = sel(root, '[data-lab-chart]');
  function render() {
    Object.entries(marks).forEach(([k, mark]) => mark(state[k]));
    const pOld = STARTS[state.start].p, eps = CLIPS[state.clip], lr = RATES[state.rate], passes = PASSES[state.passes];
    const { plain, clipped, stops } = labCompare({ pOld, eps, lr, passes });
    const P = plain.at(-1), C = clipped.at(-1);
    svg.replaceChildren();
    const W = 560, H = 340, L = 76, R = 16, T = 58, B = 58;
    const values = [...plain.map(s => s.p), ...clipped.map(s => s.p), pOld, ...(stops.right ? [stops.right] : []), ...(stops.left ? [stops.left] : [])];
    const lo = Math.max(0, Math.floor((Math.min(...values) - 0.03) * 20) / 20), hi = Math.min(1, Math.ceil((Math.max(...values) + 0.03) * 20) / 20);
    const X = k => L + (k / passes) * (W - L - R), Y = p => T + (1 - (p - lo) / (hi - lo)) * (H - T - B);
    const yt = []; const ys = hi - lo > 0.25 ? 0.1 : 0.05; for (let v = Math.ceil(lo / ys - 1e-9) * ys; v <= hi + 1e-9; v += ys) yt.push([v, v.toFixed(2)]);
    const xt = passes <= 10 ? Array.from({ length: passes + 1 }, (_, k) => [k, String(k)]).filter((_, k) => passes <= 4 || k % 2 === 0 || k === passes) : [0, 10, 20, 30].map(k => [k, String(k)]);
    axes(svg, { W, H, L, R, T, B, x: X, y: Y, xTicks: xt, yTicks: yt, yLabel: 'probability of pushing right', xLabel: 'pass' });
    const stopLine = (p, label, dy) => {
      svg.append(el('line', { x1: L, x2: W - R, y1: Y(p), y2: Y(p), stroke: GREEN, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }));
      svg.append(el('text', { x: W - R - 6, y: Y(p) + dy, 'text-anchor': 'end', class: 'rlpp-note', fill: '#2f6545' }, label));
    };
    const close = stops.right !== null && stops.left !== null && Math.abs(stops.left - stops.right) < 0.02;
    if (close) stopLine(stops.right, 'both pushes stop here', 20);
    else {
      if (stops.right !== null) stopLine(stops.right, 'right push stops', 20);
      if (stops.left !== null) stopLine(stops.left, 'left push stops', 20);
    }
    svg.append(el('path', { d: pathOf(plain.map(s => [X(s.k), Y(s.p)])), fill: 'none', stroke: OCHRE, 'stroke-width': 2.5 }));
    svg.append(el('path', { d: pathOf(clipped.map(s => [X(s.k), Y(s.p)])), fill: 'none', stroke: BLUE, 'stroke-width': 4 }));
    if (passes <= 10) {
      plain.forEach(s => svg.append(el('circle', { cx: X(s.k), cy: Y(s.p), r: 3.5, fill: OCHRE })));
      clipped.forEach(s => svg.append(el('circle', { cx: X(s.k), cy: Y(s.p), r: 4.5, fill: s.onR || s.onL ? BLUE : '#fff', stroke: BLUE, 'stroke-width': 2 })));
    }
    const legend = sel(root, '[data-lab-legend]');
    legend.replaceChildren(legendItem(OCHRE, 'plain gradient steps'), legendItem(BLUE, eps === null ? 'clip off (the same steps)' : `clipped, \u03b5 = ${eps}`), legendItem(GREEN, 'where each push stops', true));
    const onOff = s => `${s.onR ? 'on' : 'off'} / ${s.onL ? 'on' : 'off'}`;
    const row = (name, s) => `<tr><th>${name}</th><td>${fmt(s.p, 3)}</td><td>${fmt(s.rR, 2)} / ${fmt(s.rL, 2)}</td><td>${fmt(s.kl, 3)}</td><td>${onOff(s)}</td></tr>`;
    sel(root, '[data-lab-table]').innerHTML = `<table class="rlpp-table rlpp-compact"><thead><tr><th></th><th>p(right)</th><th>ratios</th><th>KL</th><th>pushes</th></tr></thead><tbody>${row('Plain', P)}${row(eps === null ? 'Clip off' : 'Clipped', C)}</tbody></table><p class="rlpp-caption">Ratios and pushes: right / left. A ratio is a push’s probability now over its probability at the start; a push is on until the clip switches it off.</p>`;
    sel(root, '[data-lab-headline]').textContent = `After ${passes} pass${passes === 1 ? '' : 'es'}: plain steps ${fmt(P.p, 3)} (KL ${fmt(P.kl, 3)}), ${eps === null ? 'clip off' : 'clipped'} ${fmt(C.p, 3)} (KL ${fmt(C.kl, 3)}).`;
    const lines = [];
    if (eps === null) lines.push('With the clip off, both runs take the same steps: nothing ever switches a push off.');
    else {
      const both = clipped.findIndex(s => !s.onR && !s.onL);
      if (both >= 0) lines.push(`Both pushes switched off at pass ${both}; the policy stopped there. ${C.p > Math.max(stops.right ?? 0, stops.left) + 0.005 ? 'The last step crossed the edge: the clip stops the pushing, not the step that crosses the line.' : ''}`);
      else if (!C.onR && C.onL) lines.push('The push on the right action has stopped, but the push away from left is still on, so the probability of pushing right keeps rising, and the right action\u2019s ratio leaves the band.');
      else if (C.onR && !C.onL) lines.push('The push away from left has stopped, but the right action\u2019s push is still on.');
      else lines.push('Both pushes are still on: neither ratio has reached the edge of the band yet.');
      if (stops.right === null) lines.push(`Here the right action\u2019s ratio can never reach ${(1 + eps).toFixed(1)}: ${(1 + eps).toFixed(1)} \u00d7 ${pOld} is more than 1. The clip cannot stop pushing an action that is already this likely.`);
    }
    lines.push('This is a teaching model with exact gradients and fixed advantages of \u22121 and +1, not the recorded run.');
    sel(root, '[data-lab-copy]').textContent = lines.join(' ');
  }
  render();
  return { render };
}

/* ---------- Figure 2: one recorded update ---------- */
function decodeUpdate(u, scale) {
  const D = u.drawn, F = u.frames.length;
  const raw = int16(u.ratio);
  const ratio = Array.from({ length: F }, (_, f) => Float32Array.from({ length: D }, (_, j) => raw[f * D + j] / 10000 + 1));
  const packed = bytes(u.clip_off), rowBytes = Math.ceil(D / 8);
  const clipOff = Array.from({ length: u.epochs }, (_, e) => Array.from({ length: D }, (_, j) => (packed[e * rowBytes + (j >> 3)] >> (j & 7)) & 1));
  const mbRaw = u.mb_index ? bytes(u.mb_index) : null;
  const mbIndex = Array.from({ length: u.epochs }, (_, e) => Array.from({ length: D }, (_, j) => (mbRaw ? mbRaw[e * D + j] : 0)));
  return { mbIndex, x: scaled(u.scene.x, scale), theta: scaled(u.scene.theta, scale), actions: Array.from(bytes(u.scene.actions)), adv: scaled(u.adv_batch, 1000), ratio, clipOff, D, F };
}

function initUpdate(root, data) {
  const updates = data.updates, decoded = updates.map(u => decodeUpdate(u, data.scale));
  const state = { index: 0, phase: 0, frame: null, timer: null, raf: null };
  const mark = chips(sel(root, '[data-update-chips]'), updates.map(u => `Update ${u.update}`), i => { stop(); state.index = i; state.frame = null; render(true); });
  const phaseBox = sel(root, '[data-phases]');
  phaseBox.replaceChildren(...PHASES.map(([name, sub], i) => {
    const li = html('li'); const b = html('button', { type: 'button' });
    b.append(html('strong', {}, name), html('span', {}, sub));
    b.addEventListener('click', () => { stop(); state.phase = i; state.frame = null; render(true); });
    li.append(b); return li;
  }));
  const scene = sel(root, '[data-scene] svg'), strip = sel(root, '[data-strip] svg'), chart = sel(root, '[data-phase-chart]');
  const title = sel(root, '[data-step-title]'), copy = sel(root, '[data-step-copy]'), numbers = sel(root, '[data-numbers]'), stripCaption = sel(root, '[data-strip-caption]');
  const playButton = sel(root, '[data-action="play"]');
  function stop() { if (state.timer) clearInterval(state.timer); if (state.raf) cancelAnimationFrame(state.raf); state.timer = state.raf = null; playButton.textContent = 'Play this update'; }

  function drawStrip(u, d) {
    strip.replaceChildren();
    const W = 600, H = 150, L = 40, R = 10, T = 22, Bt = 22, n = d.theta.length;
    const X = t => L + (t / (n - 1)) * (W - L - R), Y = th => T + (1 - (th + 0.22) / 0.44) * (H - T - Bt);
    strip.append(el('rect', { x: L, y: T, width: W - L - R, height: H - T - Bt, class: 'rlpp-axis' }));
    strip.append(el('line', { x1: L, x2: W - R, y1: Y(0), y2: Y(0), stroke: GRID }));
    for (const s of [-1, 1]) strip.append(el('line', { x1: L, x2: W - R, y1: Y(s * 0.2094), y2: Y(s * 0.2094), stroke: '#e7d7bd', 'stroke-dasharray': '4 4' }));
    const step = Math.max(1, Math.floor(n / 600));
    const pts = []; for (let t = 0; t < n; t += step) pts.push([X(t), Y(d.theta[t])]);
    strip.append(el('path', { d: pathOf(pts), fill: 'none', stroke: INK, 'stroke-width': 1.2 }));
    const endOpacity = u.scene.ends.length > 30 ? 0.3 : 0.75;
    u.scene.ends.forEach((t, i) => strip.append(el('line', { x1: X(t), x2: X(t), y1: T, y2: H - Bt, stroke: u.scene.terminated[i] ? OCHRE : GREEN, 'stroke-width': 1.2, opacity: endOpacity })));
    if (u.worked) strip.append(el('circle', { cx: X(u.worked.t), cy: Y(d.theta[u.worked.t]), r: 5, fill: BLUE }));
    strip.append(el('text', { x: L, y: 14, class: 'rlpp-note' }, 'pole angle over the rollout'));
    strip.append(el('text', { x: W - R, y: 14, 'text-anchor': 'end', class: 'rlpp-note' }, `${int(n)} steps`));
    const fell = u.scene.terminated.filter(Boolean).length, limits = u.scene.ends.length - fell;
    stripCaption.textContent = `Ochre lines: failures, the pole past 12 degrees or the cart off the track (${fell}); green: the 500-step limit (${limits}). The dashed lines are the 12-degree limit. The blue dot is the step worked through below.`;
  }
  function drawScene(u, d) {
    const t = u.worked ? u.worked.t : 0;
    const ghosts = []; for (let k = Math.max(0, t - 12); k < t; k += 3) ghosts.push([d.x[k], d.theta[k]]);
    drawCart(scene, d.x[t], d.theta[t], { ghosts, outcome: u.worked ? (u.worked.terminated ? 'fell' : 'up') : null, action: d.actions[t] });
  }
  function clipChart(eps) {
    chart.setAttribute('viewBox', '0 0 520 280');
    const W = 520, H = 280, L = 56, R = 14, T = 30, B = 40;
    const X = r => L + ((r - 0.5) / 1.0) * (W - L - R), Y = v => T + (1 - (v + 1.6) / 3.2) * (H - T - B);
    axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: [[0.6, '0.6'], [0.8, '0.8'], [1, '1'], [1.2, '1.2'], [1.4, '1.4']], yTicks: [[-1.5, '\u22121.5'], [-1, '\u22121'], [0, '0'], [1, '1'], [1.5, '1.5']], yLabel: 'one sample\u2019s term in the objective', xLabel: 'ratio r' });
    chart.append(el('rect', { x: X(1 - eps), y: T, width: X(1 + eps) - X(1 - eps), height: H - T - B, fill: '#eef4ee' }));
    const curve = (A, color) => {
      const pts = [], dashed = [];
      for (let r = 0.5; r <= 1.5001; r += 0.01) { pts.push([X(r), Y(Math.min(r * A, clamp(r, 1 - eps, 1 + eps) * A))]); dashed.push([X(r), Y(r * A)]); }
      chart.append(el('path', { d: pathOf(dashed), fill: 'none', stroke: color, 'stroke-width': 1.4, 'stroke-dasharray': '5 5', opacity: 0.7 }));
      chart.append(el('path', { d: pathOf(pts), fill: 'none', stroke: color, 'stroke-width': 3.5 }));
    };
    curve(1, BLUE); curve(-1, OCHRE);
    chart.append(el('text', { x: X(1.35), y: Y(1.2) + 22, 'text-anchor': 'middle', class: 'rlpp-note', fill: BLUE }, 'flat: no more push'));
    chart.append(el('text', { x: X(0.65), y: Y(-0.8) - 12, 'text-anchor': 'middle', class: 'rlpp-note', fill: OCHRE }, 'flat: no more push'));
    chart.append(el('text', { x: X(0.52), y: Y(1.25), class: 'rlpp-note', fill: BLUE }, 'good action, \u00c2 = +1'));
    chart.append(el('text', { x: X(0.52), y: Y(-1.25), class: 'rlpp-note', fill: OCHRE }, 'bad action, \u00c2 = \u22121'));
  }
  function scatter(u, d, frame, { rings = false, highlight = null } = {}) {
    chart.setAttribute('viewBox', '0 0 520 300');
    const W = 520, H = 300, L = 56, R = 14, T = 30, B = 40, eps = u.clip;
    const X = a => L + ((clamp(a, -3, 3) + 3) / 6) * (W - L - R), Y = r => T + (1 - (clamp(r, 0.55, 1.45) - 0.55) / 0.9) * (H - T - B);
    axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: [[-3, '\u22123'], [-2, '\u22122'], [-1, '\u22121'], [0, '0'], [1, '1'], [2, '2'], [3, '3']], yTicks: [[0.6, '0.6'], [0.8, '0.8'], [1, '1'], [1.2, '1.2'], [1.4, '1.4']], yLabel: 'probability ratio r of the action taken', xLabel: 'advantage \u00c2 (batch rescaled)' });
    chart.append(el('rect', { x: L, y: Y(1 + eps), width: W - L - R, height: Y(1 - eps) - Y(1 + eps), fill: '#eef4ee' }));
    for (const v of [1 - eps, 1 + eps]) chart.append(el('line', { x1: L, x2: W - R, y1: Y(v), y2: Y(v), stroke: GREEN, 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }));
    const s = u.frames[frame], pass = s === 0 ? 0 : Math.ceil(s / u.minibatches_per_epoch) - 1;
    const r = d.ratio[frame], off = s === 0 ? null : d.clipOff[pass], within = s - pass * u.minibatches_per_epoch;
    for (let j = 0; j < d.D; j += 1) {
      const isOff = off && off[j] && within > d.mbIndex[pass][j];   // only once this sample's own minibatch has run in this pass
      chart.append(el('circle', { cx: X(d.adv[j]).toFixed(1), cy: Y(r[j]).toFixed(1), r: isOff ? 3.4 : 2.6, fill: isOff ? OCHRE : BLUE, opacity: isOff ? 0.95 : 0.45 }));
      if (rings && Math.abs(r[j] - 1) > eps) chart.append(el('circle', { cx: X(d.adv[j]).toFixed(1), cy: Y(r[j]).toFixed(1), r: 5.5, fill: 'none', stroke: INK, 'stroke-width': 1 }));
    }
    if (highlight) {
      chart.append(el('circle', { cx: X(highlight.adv_batch), cy: Y(highlight.ratio_final), r: 8, fill: 'none', stroke: INK, 'stroke-width': 2.5 }));
      chart.append(el('text', { x: X(highlight.adv_batch) + 12, y: Y(highlight.ratio_final) + 4, class: 'rlpp-note' }, `sample ${int(highlight.i + 1)}`));
    }
    return { s, pass, r };
  }

  function render(animate = false) {
    mark(state.index);
    [...phaseBox.querySelectorAll('button')].forEach((b, i) => { b.setAttribute('aria-current', i === state.phase ? 'step' : 'false'); b.classList.toggle('is-current', i === state.phase); b.classList.toggle('is-done', i < state.phase); });
    const u = updates[state.index], d = decoded[state.index], st = u.stats;
    drawStrip(u, d); drawScene(u, d);
    numbers.replaceChildren(); chart.replaceChildren(); chart.style.display = ''; chart.setAttribute('viewBox', '0 0 520 280');
    const w = u.worked;
    if (state.phase === 0) {
      title.textContent = `Update ${u.update} of 123: collect ${int(u.rollout_length)} steps`;
      const lens = u.episode_returns;
      copy.textContent = `One copy of CartPole runs the current policy for ${int(u.rollout_length)} steps, sampling each push. ${lens.length} episode${lens.length === 1 ? '' : 's'} ended inside this rollout${lens.length ? `, lasting ${int(Math.min(...lens))} to ${int(Math.max(...lens))} steps` : ''}. The scene shows the first end${w ? `, at step ${int(w.t + 1)}` : ''}; faded poles are the steps just before it.`;
      numbers.append(arith(`<b>${int(u.rollout_length)}</b> steps, then <b>${u.epochs}</b> passes \u00d7 <b>${u.minibatches_per_epoch}</b> minibatches of ${u.minibatch_size} = <b>${u.steps}</b> gradient steps`));
      const W = 520, H = 280, L = 56, R = 14, T = 30, B = 40, n = lens.length;
      const top = Math.max(...lens, 1) > 250 ? 500 : Math.max(...lens, 1) > 100 ? 250 : 100;
      const X = i => L + ((i + 0.5) / Math.max(n, 1)) * (W - L - R), Y = v => T + (1 - v / top) * (H - T - B);
      axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: [], yTicks: [[0, '0'], [top / 2, String(top / 2)], [top, String(top)]], yLabel: 'length of each episode that ended here', xLabel: 'episodes, in order' });
      const bw = Math.max(1.5, Math.min(30, (W - L - R) / Math.max(n, 1) - 2));
      lens.forEach((v, i) => chart.append(el('rect', { x: X(i) - bw / 2, y: Y(v), width: bw, height: Y(0) - Y(v), fill: v >= 500 ? GREEN : BLUE })));
    } else if (state.phase === 1) {
      title.textContent = 'Advantages: how much better than expected';
      copy.textContent = w && w.terminated
        ? 'At a real end, here the pole tipping past 12 degrees, nothing is bootstrapped: the advantage is the last reward minus the critic\u2019s value. One step earlier, the surprise \u03b4 adds 0.9405 times that advantage.'
        : 'This rollout\u2019s first end is the 500-step limit: the episode was cut off, not finished, so the critic\u2019s value of the last state stands in for the rest. One step earlier, the surprise \u03b4 adds 0.9405 times that advantage.';
      if (w) {
        // Show 4 decimals and compute each result from the shown inputs, so the arithmetic checks on screen.
        const r4 = x => Math.round(x * 1e4) / 1e4;
        const v = r4(w.value), nv = r4(w.next_value), a = r4(w.terminated ? w.reward - v : w.reward + 0.99 * nv - v);
        const pv = r4(w.prev.value), pnv = r4(w.prev.next_value), d = r4(w.prev.reward + 0.99 * pnv - pv), pa = r4(d + 0.9405 * a);
        numbers.append(arith(w.terminated
          ? `last step: A = r \u2212 V(s) = ${fmt(w.reward, 0)} \u2212 (${fmt(v, 4)}) = <b>${fmt(a, 4)}</b>`
          : `last step: A = r + \u03b3V(s\u2032) \u2212 V(s) = ${fmt(w.reward, 0)} + 0.99 \u00d7 ${fmt(nv, 4)} \u2212 ${fmt(v, 4)} = <b>${fmt(a, 4)}</b>`));
        numbers.append(arith(`one step earlier: \u03b4 = ${fmt(w.prev.reward, 0)} + 0.99 \u00d7 (${fmt(pnv, 4)}) \u2212 (${fmt(pv, 4)}) = ${fmt(d, 4)}, &nbsp; A = ${fmt(d, 4)} + 0.9405 \u00d7 ${fmt(a, 4)} = <b>${fmt(pa, 4)}</b>`));
      }
      numbers.append(arith(`Before each gradient step the minibatch\u2019s advantages are rescaled to mean 0 and spread 1. Raw advantages in this batch: mean ${fmt(st.adv_raw_mean, 2)}, spread ${fmt(st.adv_raw_std, 2)}.`));
      const W = 520, H = 280, L = 56, R = 14, T = 30, B = 40, bins = 24, counts = new Array(bins).fill(0);
      d.adv.forEach(a => { counts[clamp(Math.floor((clamp(a, -3, 2.999) + 3) / 6 * bins), 0, bins - 1)] += 1; });
      const cmax = Math.max(...counts), X = a => L + ((a + 3) / 6) * (W - L - R), Y = c => T + (1 - c / cmax) * (H - T - B);
      axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: [[-3, '\u22123'], [-1, '\u22121'], [0, '0'], [1, '1'], [3, '3']], yTicks: [[0, '0'], [cmax, String(cmax)]], yLabel: `advantages of ${d.D} drawn samples, rescaled`, xLabel: '\u00c2' });
      counts.forEach((c, b) => chart.append(el('rect', { x: X(-3 + b * 6 / bins) + 1, y: Y(c), width: (W - L - R) / bins - 2, height: Y(0) - Y(c), fill: -3 + (b + 0.5) * 6 / bins > 0 ? BLUE : OCHRE, opacity: 0.8 })));
    } else if (state.phase === 2) {
      title.textContent = `The clip, \u03b5 = ${u.clip}`;
      copy.textContent = 'Each sample\u2019s term is the smaller of r \u00d7 \u00c2 and clip(r, 0.8, 1.2) \u00d7 \u00c2. For a good action the term stops growing at r = 1.2; for a bad one it stops falling at r = 0.8. Past those edges the gradient is zero: that sample stops pushing. At the first minibatch every ratio is 1, so the first step is an ordinary policy gradient step.';
      numbers.append(arith('term = min( r \u00d7 \u00c2, clip(r, 0.8, 1.2) \u00d7 \u00c2 ) &nbsp; \u00b7 &nbsp; dashed: without the clip'));
      clipChart(u.clip);
    } else if (state.phase === 3) {
      const last = u.frames.length - 1;
      const f = state.frame === null ? last : state.frame;
      title.textContent = 'Four passes over the same batch';
      const res = scatter(u, d, f);
      const kl = res.s ? u.kl_after_step[res.s - 1] : 0;
      const outsideNow = res.r.reduce((n, v) => n + (Math.abs(v - 1) > u.clip ? 1 : 0), 0);
      copy.textContent = `Each dot is one of ${d.D} randomly drawn samples of the ${int(u.rollout_length)}: its advantage across, its probability ratio up. Ochre dots are samples the clip switched off in the current pass; blue ones still push. A dot turns ochre once its own minibatch has run in the current pass and the clip switched its push off. Play the update to watch the ${u.steps} steps.`;
      numbers.append(arith(res.s === 0 ? 'before the first step: every ratio is 1' : `pass <b>${res.pass + 1}</b> of ${u.epochs}, step <b>${res.s}</b> of ${u.steps} &nbsp; \u00b7 &nbsp; KL to the collecting policy <b>${fmt(kl, 4)}</b> &nbsp; \u00b7 &nbsp; outside the band now: ${outsideNow} of ${d.D} drawn`));
      numbers.append(arith(`switched off by the clip, all ${int(u.rollout_length)} samples, by pass: ${st.clip_frac_by_epoch.map(v => pct(v)).join(', ')} &nbsp; \u00b7 &nbsp; KL after each pass: ${st.kl_by_epoch.map(v => fmt(v, 4)).join(', ')}`));
    } else if (state.phase === 4) {
      title.textContent = 'The critic, clipped by the same \u03b5';
      copy.textContent = `The value loss is clipped too: each prediction\u2019s own push switches off once it has moved ${u.clip} from where the update started, in return units. The targets here averaged ${fmt(st.target_mean, 1)} and the predictions ${fmt(st.value_mean, 1)}, so most predictions\u2019 own pushes switched off early.`;
      numbers.append(arith(`value push switched off, by pass: ${st.vclip_frac_by_epoch.map(v => pct(v, 0)).join(', ')} of the minibatch samples &nbsp; \u00b7 &nbsp; ochre: the critic\u2019s clip; blue: the policy\u2019s clip, for comparison`));
      const W = 520, H = 280, L = 64, R = 18, T = 34, B = 44, n = u.vclip_frac_step.length;
      const X = k => L + (k / (n - 1)) * (W - L - R), Y = v => T + (1 - v) * (H - T - B);
      axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: Array.from({ length: u.epochs + 1 }, (_, e) => [Math.min(n - 1, e * u.minibatches_per_epoch), e === 0 ? '1' : String(e * u.minibatches_per_epoch)]), yTicks: [[0, '0%'], [0.5, '50%'], [1, '100%']], yLabel: 'value push switched off', xLabel: 'gradient step' });
      chart.append(el('path', { d: pathOf(u.vclip_frac_step.map((v, k) => [X(k), Y(v)])), fill: 'none', stroke: OCHRE, 'stroke-width': 2.5 }));
      chart.append(el('path', { d: pathOf(u.clip_frac_step.map((v, k) => [X(k), Y(v)])), fill: 'none', stroke: BLUE, 'stroke-width': 2 }));

    } else {
      title.textContent = `What changed in update ${u.update}`;
      const ex = u.examples.farthest;
      const res = scatter(u, d, u.frames.length - 1, { rings: true, highlight: ex && ex.drawn ? ex : null });
      copy.textContent = `The clip is not a wall. ${int(st.outside_count)} of the ${int(u.rollout_length)} samples (${pct(st.outside_final)}) ended outside the band, with ratios from ${fmt(st.ratio_min, 2)} to ${fmt(st.ratio_max, 2)}; for ${int(st.never_clipped_and_outside)} of them the clip never switched anything off. Ringed dots are drawn samples outside the band.`;
      numbers.append(arith(`KL to the collecting policy: <b>${fmt(st.kl_final, 4)}</b> &nbsp; \u00b7 &nbsp; most likely push changed at <b>${int(st.flips)}</b> of ${int(u.rollout_length)} states`));
      if (ex) {
        const offPasses = ex.clip_off_by_epoch.map((v, k) => (v ? k + 1 : null)).filter(Boolean);
        const clipText = offPasses.length ? `the clip switched its push off in pass${offPasses.length > 1 ? 'es' : ''} ${offPasses.join(', ')}` : 'the clip never switched its push off';
        const moved = ex.p_new[ex.action] > ex.p_old[ex.action] ? 'rose' : 'fell';
        const against = (ex.adv_batch < 0) === (moved === 'rose');
        numbers.append(arith(`sample ${int(ex.i + 1)} (${ACTIONS[ex.action]}, rescaled advantage ${fmt(ex.adv_batch, 2)}, raw ${ex.adv_raw >= 0 ? '+' : ''}${fmt(ex.adv_raw, 2)}): ${clipText}. The probability of ${ACTIONS[ex.action]} ${moved} from ${fmt(ex.p_old[ex.action], 3)} to ${fmt(ex.p_new[ex.action], 3)}, a ratio of <b>${fmt(ex.ratio_final, 2)}</b>${against ? ', against its own push: other samples moved the shared weights' : ', past the band: other samples kept pushing the same way'}.`));
      }
      void res;
    }
    sel(root, '[data-export-note]').hidden = true;
  }

  sel(root, '[data-action="prev"]').addEventListener('click', () => { stop(); state.phase = (state.phase + PHASES.length - 1) % PHASES.length; state.frame = null; render(true); });
  sel(root, '[data-action="next"]').addEventListener('click', () => { stop(); state.phase = (state.phase + 1) % PHASES.length; state.frame = null; render(true); });
  playButton.addEventListener('click', () => {
    if (state.timer) { stop(); return; }
    playButton.textContent = 'Pause';
    if (state.phase !== 3) { state.phase = 3; state.frame = 0; render(); }
    if (state.frame === null || state.frame >= updates[state.index].frames.length - 1) state.frame = 0;
    state.timer = setInterval(() => {
      const last = updates[state.index].frames.length - 1;
      if (state.frame >= last) {
        if (state.phase < PHASES.length - 1) { state.phase += 1; state.frame = null; render(); }
        if (state.phase === PHASES.length - 1) stop();
        return;
      }
      state.frame += 1; render();
    }, reduceMotion.matches ? 400 : 90);
  });
  render();
  return {
    exportFrame(index, phase, frame = null, note = '') {
      stop(); root.dataset.exportMode = 'true'; state.index = index; state.phase = phase; state.frame = frame; render();
      const n = sel(root, '[data-export-note]'); n.hidden = !note; n.textContent = note;
      return { frames: updates[index].frames.length };
    },
    frames: index => updates[index].frames.length,
  };
}

/* ---------- flights ---------- */
function flightOf(f, scale) {
  return { x: scaled(f.x, scale), theta: scaled(f.theta, scale), actions: Array.from(bytes(f.actions)), steps: f.steps, fell: f.fell, stride: f.stride, return: f.return };
}
function endCause(f) {
  // CartPole fails when the pole passes 12 degrees or the cart passes the track edge at 2.4 m.
  if (!f.fell) return 'up';
  return Math.abs(f.x.at(-1)) > 2.4 ? 'track' : 'angle';
}
function flightText(label, f) {
  const cause = endCause(f);
  const what = cause === 'up' ? 'balanced for all 500 steps' : cause === 'track' ? `the cart left the track after ${int(f.steps)} steps` : `the pole tipped past 12 degrees after ${int(f.steps)} steps`;
  return `${label}: ${what} (return ${int(f.return)})`;
}
function playFlight(svg, out, label, f, state, animate) {
  const last = f.x.length - 1;
  const place = k => {
    const ghosts = []; for (let g = Math.max(0, k - 8); g < k; g += 2) ghosts.push([f.x[g], f.theta[g]]);
    const done = k >= last;
    drawCart(svg, f.x[k], f.theta[k], { ghosts, outcome: done ? (f.fell ? 'fell' : 'up') : null, action: f.actions[Math.min(f.actions.length - 1, k * f.stride)] });
    out.textContent = done ? flightText(label, f) : `${label}: step ${int(Math.min(f.steps, k * f.stride))}`;
  };
  if (state.raf) cancelAnimationFrame(state.raf);
  state.raf = null;
  if (animate && !reduceMotion.matches) {
    let t0 = null; place(0);
    const tick = time => { if (t0 === null) t0 = time; const k = Math.min(last, Math.floor((time - t0) / 1000 * 60)); place(k); if (k < last) state.raf = requestAnimationFrame(tick); };
    state.raf = requestAnimationFrame(tick);
  } else place(last);
}

/* ---------- Figure 3: all updates ---------- */
function initTraining(root, data) {
  const tl = data.timeline, snaps = data.snapshots, scale = data.scale, n = tl.kl_final.length;
  const withFlights = snaps.map((s, k) => (s.sampled.flights ? k : null)).filter(k => k !== null);
  const state = { pos: withFlights.indexOf(38) >= 0 ? withFlights.indexOf(38) : 19, mode: 'greedy', start: 0, timer: null, raf: null };
  const slider = sel(root, '[data-snapshot-slider]');
  slider.max = String(withFlights.length - 1); slider.value = String(state.pos);
  const markMode = chips(sel(root, '[data-mode-chips]'), ['Sampled pushes', 'Greedy: the more likely push'], i => { state.mode = i ? 'greedy' : 'sampled'; render(true); });
  const markStart = chips(sel(root, '[data-start-chips]'), data.flight_seeds.map((_, i) => `Start ${i + 1}`), i => { state.start = i; render(true); });
  const W = 640, L = 86, R = 12, T = 30, B = 38;
  const X = u => L + ((u - 1) / (n - 1)) * (W - L - R);
  const klSvg = sel(root, '[data-kl-chart]'), H = 200, kmax = 0.016, Yk = v => T + (1 - Math.min(v, kmax) / kmax) * (H - T - B);
  axes(klSvg, { W, H, L, R, T, B, x: X, y: Yk, xTicks: [[1, '1'], [30, '30'], [60, '60'], [90, '90'], [123, '123']], yTicks: [[0, '0'], [0.005, '0.005'], [0.01, '0.01'], [0.015, '0.015']], yLabel: 'KL to the collecting policy, by update' });
  tl.kl_final.forEach((v, i) => klSvg.append(el('rect', { x: X(i + 1) - 1.6, y: Yk(v), width: 3.2, height: Yk(0) - Yk(v), fill: v > 0.01 ? OCHRE : BLUE })));
  klSvg.append(el('line', { x1: L, x2: W - R, y1: Yk(0.01), y2: Yk(0.01), stroke: GREEN, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }));
  klSvg.append(el('text', { x: L + 6, y: Yk(0.01) - 6, class: 'rlpp-note', fill: '#2f6545' }, 'TRPO\u2019s bound in Part 4'));
  const shareSvg = sel(root, '[data-share-chart]'), H2 = 190, Ys = v => T + (1 - Math.min(v, 0.26) / 0.26) * (H2 - T - B);
  axes(shareSvg, { W, H: H2, L, R, T, B, x: X, y: Ys, xTicks: [[1, '1'], [30, '30'], [60, '60'], [90, '90'], [123, '123']], yTicks: [[0, '0%'], [0.1, '10%'], [0.2, '20%']], yLabel: 'share of the batch, by update' });
  shareSvg.append(el('path', { d: pathOf(tl.outside_band_final.map((v, i) => [X(i + 1), Ys(v)])), fill: 'none', stroke: GREEN, 'stroke-width': 2 }));
  shareSvg.append(el('path', { d: pathOf(tl.clip_frac.map((v, i) => [X(i + 1), Ys(v)])), fill: 'none', stroke: OCHRE, 'stroke-width': 2 }));
  const retSvg = sel(root, '[data-return-chart]'), H3 = 230, X2 = k => L + (k / n) * (W - L - R), Yr = v => T + (1 - v / 500) * (H3 - T - B);
  axes(retSvg, { W, H: H3, L, R, T, B, x: X2, y: Yr, xTicks: [[0, '0'], [30, '30'], [60, '60'], [90, '90'], [123, '123']], yTicks: [[0, '0'], [100, '100'], [250, '250'], [500, '500']], yLabel: 'mean return on 20 test starts (0: before training)' });
  retSvg.append(el('path', { d: pathOf(snaps.map((s, k) => [X2(k), Yr(s.sampled.mean_return)])), fill: 'none', stroke: BLUE, 'stroke-width': 2.2 }));
  retSvg.append(el('path', { d: pathOf(snaps.map((s, k) => [X2(k), Yr(s.greedy.mean_return)])), fill: 'none', stroke: OCHRE, 'stroke-width': 2.2 }));
  const cursor = el('line', { y1: T, y2: H3 - B, stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }); retSvg.append(cursor);
  sel(root, '[data-training-legend]').replaceChildren(legendItem(BLUE, 'sampled pushes'), legendItem(OCHRE, 'greedy: the more likely push'));
  sel(root, '[data-share-legend]').replaceChildren(legendItem(GREEN, 'outside the band at the end of the update'), legendItem(OCHRE, 'switched off by the clip, average over passes'));
  const svg = sel(root, '[data-flight-scene] svg'), out = sel(root, '[data-flight-outcome]');
  const label = sel(root, '[data-snapshot-label]'), summary = sel(root, '[data-snapshot-summary]');
  function render(animate = false) {
    const k = withFlights[state.pos], snap = snaps[k];
    slider.value = String(state.pos);
    markMode(state.mode === 'greedy' ? 1 : 0); markStart(state.start);
    label.textContent = k === 0 ? 'Before training' : `After update ${k} of ${n} \u00b7 step ${int(snap.global_step)}`;
    cursor.setAttribute('x1', X2(k)); cursor.setAttribute('x2', X2(k));
    const f = flightOf(snap[state.mode].flights[state.start], scale);
    playFlight(svg, out, `Start ${state.start + 1}`, f, state, animate);
    const s = snap.sampled, g = snap.greedy;
    summary.textContent = `On all 20 test starts: sampled ${one(s.mean_return)} on average, 500 steps from ${s.full_500}; greedy ${one(g.mean_return)}, 500 steps from ${g.full_500}.`;
  }
  slider.addEventListener('input', () => { stopPlay(); state.pos = Number(slider.value); render(true); });
  const playBtn = sel(root, '[data-action="play-training"]');
  function stopPlay() { if (state.timer) clearInterval(state.timer); state.timer = null; playBtn.textContent = 'Play all updates'; }
  playBtn.addEventListener('click', () => {
    if (state.timer) { stopPlay(); return; }
    if (state.pos >= withFlights.length - 1) state.pos = 0;
    playBtn.textContent = 'Pause';
    render(false);
    state.timer = setInterval(() => { if (state.pos >= withFlights.length - 1) { stopPlay(); return; } state.pos += 1; render(false); }, reduceMotion.matches ? 1200 : 700);
  });
  const greedyAll = snaps.findIndex(s => s.greedy.full_500 === 20);
  sel(root, '[data-training-caption]').textContent = `Every update stayed small: a median KL of ${fmt(median(tl.kl_final), 4)}, and ${tl.kl_final.filter(v => v > 0.01).length} of ${n} above 0.01. The greedy policy first balanced for 500 steps from all 20 test starts after update ${greedyAll}, though not steadily.`;
  render(false);
  return {
    exportFrame(pos, start = 0, mode = 'greedy', frame = null, note = '') {
      stopPlay(); root.dataset.exportMode = 'true'; state.pos = pos; state.start = start; state.mode = mode; render(false);
      const k = withFlights[pos], f = flightOf(snaps[k][mode].flights[start], scale);
      if (frame !== null) {
        const kk = clamp(frame, 0, f.x.length - 1);
        const ghosts = []; for (let g = Math.max(0, kk - 8); g < kk; g += 2) ghosts.push([f.x[g], f.theta[g]]);
        drawCart(svg, f.x[kk], f.theta[kk], { ghosts, outcome: kk >= f.x.length - 1 ? (f.fell ? 'fell' : 'up') : null, action: f.actions[Math.min(f.actions.length - 1, kk * f.stride)] });
        out.textContent = kk >= f.x.length - 1 ? flightText(`Start ${start + 1}`, f) : `Start ${start + 1}: step ${int(Math.min(f.steps, kk * f.stride))}`;
      }
      const n2 = sel(root, '[data-export-note]'); n2.hidden = !note; n2.textContent = note;
    },
    pathLength: (pos, start = 0, mode = 'greedy') => flightOf(snaps[withFlights[pos]][mode].flights[start], scale).x.length,
    positions: withFlights,
  };
}
const median = xs => { const s = [...xs].sort((a, b) => a - b); return (s[Math.floor((s.length - 1) / 2)] + s[Math.floor(s.length / 2)]) / 2; };

/* ---------- Figure 4: clip on and off ---------- */
const CONFIGS = [['clip0.2', 4, 'Clip 0.2, 4 passes'], ['clip0.2', 10, 'Clip 0.2, 10 passes'], ['clipoff', 4, 'Clip off, 4 passes'], ['clipoff', 10, 'Clip off, 10 passes']];
const SEEDS = [42, 0, 1];
const CONFIG_COLORS = [BLUE, '#5b86c9', OCHRE, '#c9954a'];
function initSweep(root, data) {
  const runs = data.runs, key = (c, s) => `${CONFIGS[c][0]}_e${CONFIGS[c][1]}_s${s}`;
  const state = { config: 2, seed: 0, raf: null };
  const W = 640, L = 86, R = 12, T = 30, B = 38;
  const retSvg = sel(root, '[data-sweep-chart]'), H = 260, X = s => L + (s / 250000) * (W - L - R), Y = v => T + (1 - clamp(v, 0, 500) / 500) * (H - T - B);
  axes(retSvg, { W, H, L, R, T, B, x: X, y: Y, xTicks: [[0, '0'], [125000, '125,000'], [250000, '250,000 steps', 'end']], yTicks: [[0, '0'], [250, '250'], [500, '500']], yLabel: 'training return (last 10 episodes)' });
  retSvg.append(el('line', { x1: L, x2: W - R, y1: Y(475), y2: Y(475), stroke: GREEN, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }));
  retSvg.append(el('text', { x: L + 6, y: Y(475) + 18, class: 'rlpp-note', fill: '#2f6545' }, 'solved: 475'));
  const klSvg = sel(root, '[data-sweep-kl]'), H2 = 220, Y2 = v => T + (1 - (Math.log10(clamp(v, 1e-4, 10)) + 4) / 5) * (H2 - T - B);
  axes(klSvg, { W, H: H2, L, R, T, B, x: X, y: Y2, xTicks: [[0, '0'], [125000, '125,000'], [250000, '250,000 steps', 'end']], yTicks: [[1e-4, '0.0001'], [1e-3, '0.001'], [1e-2, '0.01'], [1e-1, '0.1'], [1, '1'], [10, '10']], yLabel: 'KL per update (log scale)' });
  CONFIGS.forEach((_, c) => SEEDS.forEach(s => {
    const r = runs[key(c, s)];
    const dash = CONFIGS[c][1] === 10 ? '6 4' : null;
    const attrs = { fill: 'none', stroke: CONFIG_COLORS[c], 'stroke-width': 1.6, opacity: 0.85, 'data-run': key(c, s) };
    if (dash) attrs['stroke-dasharray'] = dash;
    retSvg.append(el('path', { d: pathOf(r.global_step.map((g, i) => (r.window_return[i] === null ? null : [X(g), Y(r.window_return[i])]))), ...attrs }));
    klSvg.append(el('path', { d: pathOf(r.global_step.map((g, i) => [X(g), Y2(r.kl_final[i])])), ...attrs }));
  }));
  klSvg.append(el('line', { x1: L, x2: W - R, y1: Y2(0.01), y2: Y2(0.01), stroke: GREEN, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' }));
  klSvg.append(el('text', { x: L + 8, y: Y2(0.01) - 6, class: 'rlpp-note', fill: '#2f6545' }, 'TRPO\u2019s bound in Part 4'));
  sel(root, '[data-sweep-legend]').replaceChildren(...CONFIGS.map((c, i) => legendItem(CONFIG_COLORS[i], c[2], c[1] === 10)));
  const rows = CONFIGS.map((c, i) => {
    const rs = SEEDS.map(s => runs[key(i, s)]);
    const meds = rs.map(r => median(r.kl_final)), maxes = rs.map(r => Math.max(...r.kl_final));
    const first = rs.map(r => { const j = r.window_return.findIndex(v => v !== null && v >= 475); return j < 0 ? 'never' : int(r.global_step[j]); });
    const greedy = rs.map(r => `<td>${one(r.final_greedy.mean_return)}<small>${r.final_greedy.full_500} of 100</small></td>`);
    const kd = Math.max(...meds) >= 0.1 ? 2 : 4;
    return `<tr><th>${c[2]}</th><td>${fmt(Math.min(...meds), kd)} to ${fmt(Math.max(...meds), kd)}</td><td>${fmt(Math.max(...maxes), maxes.some(v => v > 1) ? 1 : 4)}</td>${first.map(v => `<td>${v}</td>`).join('')}${greedy.join('')}</tr>`;
  });
  sel(root, '[data-sweep-table]').innerHTML = `<table class="rlpp-table rlpp-sweep-table"><thead><tr><th rowspan="2">Setting</th><th rowspan="2">Median KL per update</th><th rowspan="2">Largest KL</th><th colspan="3">First training average \u2265 475, in steps</th><th colspan="3">Final greedy policy on 100 held-out episodes: mean return, episodes reaching 500</th></tr><tr><th>seed 42</th><th>seed 0</th><th>seed 1</th><th>seed 42</th><th>seed 0</th><th>seed 1</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
  const markConfig = chips(sel(root, '[data-sweep-configs]'), CONFIGS.map(c => c[2]), i => { state.config = i; render(true); });
  const markSeed = chips(sel(root, '[data-sweep-seeds]'), SEEDS.map(s => `Seed ${s}`), i => { state.seed = i; render(true); });
  const svg = sel(root, '[data-sweep-scene] svg'), out = sel(root, '[data-sweep-outcome]');
  function render(animate = false) {
    markConfig(state.config); markSeed(state.seed);
    const name = key(state.config, SEEDS[state.seed]);
    [...retSvg.querySelectorAll('[data-run]'), ...klSvg.querySelectorAll('[data-run]')].forEach(p => { p.setAttribute('stroke-width', p.dataset.run === name ? 3.2 : 1.4); p.setAttribute('opacity', p.dataset.run === name ? 1 : 0.55); });
    const f = flightOf(runs[name].flight_greedy, 10000);
    playFlight(svg, out, `${CONFIGS[state.config][2]}, seed ${SEEDS[state.seed]}`, f, state, animate);
  }
  render(false);
  return {
    exportFrame(config, seed = 0, frame = null, note = '') {
      state.config = config; state.seed = seed; render(false);
      const f = flightOf(runs[key(config, SEEDS[seed])].flight_greedy, 10000);
      if (frame !== null) {
        const kk = clamp(frame, 0, f.x.length - 1);
        drawCart(svg, f.x[kk], f.theta[kk], { outcome: kk >= f.x.length - 1 ? (f.fell ? 'fell' : 'up') : null, action: f.actions[Math.min(f.actions.length - 1, kk * f.stride)] });
        out.textContent = kk >= f.x.length - 1 ? flightText(`${CONFIGS[config][2]}, seed ${SEEDS[seed]}`, f) : `${CONFIGS[config][2]}, seed ${SEEDS[seed]}: step ${int(Math.min(f.steps, kk * f.stride))}`;
      }
      const n2 = sel(root, '[data-export-note]'); if (n2) { n2.hidden = !note; n2.textContent = note; }
    },
    pathLength: (config, seed = 0) => flightOf(runs[key(config, SEEDS[seed])].flight_greedy, 10000).x.length,
    flight: (config, seed = 0) => { const f = runs[key(config, SEEDS[seed])].flight_greedy; return { steps: f.steps, fell: f.fell }; },
  };
}

/* ---------- boot ---------- */
const settle = promise => promise.then(value => ({ value }), error => ({ error }));
function showFailure(root, error) {
  root.append(html('p', { class: 'rlpp-fallback' }, 'This figure could not load its recorded data. The text describes the same numbers.'));
  console.error(`${root.id}:`, error);
}
async function boot() {
  const api = {};
  window.PPOPilot = api;
  let failures = 0;
  const run = (root, init) => { try { return init(); } catch (error) { failures += 1; showFailure(root, error); return undefined; } };
  const labRoot = sel(document, '[data-ppo-lab]');
  if (labRoot) api.lab = run(labRoot, () => initLab(labRoot));
  const roots = [sel(document, '[data-ppo-update]'), sel(document, '[data-ppo-training]'), sel(document, '[data-ppo-sweep]')];
  const results = await Promise.all(roots.map(root => (root ? settle(loadJSON(root.dataset.src)) : Promise.resolve(null))));
  const inits = [initUpdate, initTraining, initSweep], names = ['update', 'training', 'sweep'];
  roots.forEach((root, i) => {
    const result = results[i];
    if (!root || !result) return;
    if (result.error) { failures += 1; showFailure(root, result.error); return; }
    api[names[i]] = run(root, () => inits[i](root, result.value));
  });
  document.documentElement.dataset.ppoReady = failures ? 'partial' : 'true';
}
boot();
