/*
 * Controller for the TRPO post (RL From Zero, Part 4).
 * Figure 1 runs the step-size lab in the browser. Figures 2 to 4 draw values recorded from
 * real TRPO training runs of the repository's code. The Acrobot is drawn from recorded link
 * angles with Gymnasium's geometry; no physics runs in the browser.
 */
import { ACTIONS, ACTION_SHORT, policy, logitsFor, labStep, trustEllipse, acrobotPoints, tipHeight, GOAL_HEIGHT, formatValue as fmt } from './trpo-core.mjs';

const NS = 'http://www.w3.org/2000/svg';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const int = n => Math.round(n).toLocaleString('en-US');
const one = x => x.toFixed(1).replace('-', '\u2212');
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const BLUE = '#2356a8', GREEN = '#39754d', OCHRE = '#996418', INK = '#1d2733', MUTED = '#56616e', SOFT = '#8d99a6', RULE = '#d5dbe2', GRID = '#eef1f4';
const ACTION_COLORS = [OCHRE, SOFT, BLUE];
const PHASES = [['Collect', '8 copies'], ['Advantages', 'GAE'], ['Direction', 'natural gradient'], ['Step size', 'conjugate gradient'], ['Line search', 'real KL'], ['Effect', 'what changed']];
const POLICY_WEIGHTS = 4803;   // 6 x 64 + 64, 64 x 64 + 64, 64 x 3 + 3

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
const f32 = base64 => { const b = bytes(base64); return new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4); };
const angles = (base64, scale) => Array.from(int16(base64), v => v / scale);
const SUP = '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079';
const pow10 = e => (e === 0 ? '1' : `10${e < 0 ? '\u207b' : ''}${String(Math.abs(e)).replace(/\d/g, c => SUP[c])}`);
const sci = (x, d = 1) => { const [m, e] = x.toExponential(d).split('e'); return `${m.replace('-', '\u2212')}\u00d710${e.replace('+', '').replace('-', '\u207b').replace(/\d/g, c => '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[c])}`; };
function arith(content) { const box = html('div', { class: 'rltr-arith' }); box.innerHTML = content; return box; }
const sel = (root, s) => root.querySelector(s);

/* ---------- Acrobot scene: world units, 100 px per unit, pivot at the origin, y up ---------- */
function drawAcrobot(svg, theta1, theta2, { action = null, ghosts = [], result = null } = {}) {
  svg.replaceChildren();
  const P = ([x, y]) => [x * 100, -y * 100];
  svg.append(el('rect', { x: -240, y: -240, width: 480, height: 480, fill: '#fff' }));
  const goalY = -GOAL_HEIGHT * 100;
  svg.append(el('line', { x1: -230, x2: 230, y1: goalY, y2: goalY, stroke: GREEN, 'stroke-width': 2, 'stroke-dasharray': '7 6' }));
  svg.append(el('text', { x: 226, y: goalY + 26, 'text-anchor': 'end', class: 'rltr-note', fill: '#2f6545' }, 'goal: tip above this line'));
  svg.append(el('circle', { cx: 0, cy: 0, r: 205, fill: 'none', stroke: GRID, 'stroke-width': 1.5 }));
  const pose = ([a, b], color, width, opacity) => {
    const g = acrobotPoints(a, b);
    svg.append(el('polyline', { points: [g.pivot, g.elbow, g.tip].map(P).map(p => p.join(',')).join(' '), fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity }));
  };
  ghosts.forEach((g, i) => pose(g, '#9fb3cf', 8, (0.2 + 0.45 * (i + 1) / ghosts.length).toFixed(2)));
  if (result) pose(result, '#8fbf9c', 9, 0.85);
  const { pivot, elbow, tip } = acrobotPoints(theta1, theta2);
  const [ex, ey] = P(elbow), [tx, ty] = P(tip);
  svg.append(el('line', { x1: 0, y1: 0, x2: ex, y2: ey, stroke: INK, 'stroke-width': 11, 'stroke-linecap': 'round' }));
  svg.append(el('line', { x1: ex, y1: ey, x2: tx, y2: ty, stroke: '#3d4a59', 'stroke-width': 11, 'stroke-linecap': 'round' }));
  svg.append(el('circle', { cx: 0, cy: 0, r: 9, fill: '#fff', stroke: INK, 'stroke-width': 3 }));
  svg.append(el('circle', { cx: ex, cy: ey, r: 8, fill: '#fff', stroke: INK, 'stroke-width': 3 }));
  svg.append(el('circle', { cx: tx, cy: ty, r: 6, fill: tipHeight(theta1, theta2) > GOAL_HEIGHT ? GREEN : INK }));
  if (action === 0 || action === 2) {
    // Torque at the elbow: +1 turns link 2 counterclockwise, -1 clockwise (Gymnasium's sign convention).
    const ccw = action === 2, r = 30, a0 = ccw ? -0.2 : 1.2, a1 = ccw ? 1.2 : -0.2;
    const start = [ex + r * Math.cos(a0 * Math.PI), ey - r * Math.sin(a0 * Math.PI)];
    const end = [ex + r * Math.cos(a1 * Math.PI), ey - r * Math.sin(a1 * Math.PI)];
    const color = ACTION_COLORS[action];
    svg.append(el('path', { d: `M${start[0].toFixed(1)},${start[1].toFixed(1)} A${r},${r} 0 1 ${ccw ? 0 : 1} ${end[0].toFixed(1)},${end[1].toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': 3.5 }));
    const tang = ccw ? a1 * Math.PI + Math.PI / 2 : a1 * Math.PI - Math.PI / 2;
    const hx = end[0], hy = end[1], dx = Math.cos(tang), dy = -Math.sin(tang);
    svg.append(el('path', { d: `M${(hx + 9 * dx).toFixed(1)},${(hy + 9 * dy).toFixed(1)} L${(hx - 6 * dx - 6 * dy).toFixed(1)},${(hy - 6 * dy + 6 * dx).toFixed(1)} L${(hx - 6 * dx + 6 * dy).toFixed(1)},${(hy - 6 * dy - 6 * dx).toFixed(1)} Z`, fill: color }));
  }
  if (action !== null) svg.append(el('text', { x: 226, y: 226, 'text-anchor': 'end', class: 'rltr-note' }, `action: ${ACTIONS[action]}`));
}

/* ---------- small chart helpers ---------- */
function axes(svg, { W, H, L, R, T, B, xTicks, yTicks, xLabel, yLabel, x, y }) {
  svg.append(el('rect', { x: L, y: T, width: W - L - R, height: H - T - B, class: 'rltr-axis' }));
  for (const [v, label] of yTicks) {
    svg.append(el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: GRID }));
    svg.append(el('text', { x: L - 8, y: y(v) + 5, 'text-anchor': 'end', class: 'rltr-tick' }, label));
  }
  for (const [v, label, anchor] of xTicks) svg.append(el('text', { x: x(v), y: H - B + 22, 'text-anchor': anchor || 'middle', class: 'rltr-tick' }, label));
  if (xLabel) svg.append(el('text', { x: W - R, y: H - 4, 'text-anchor': 'end', class: 'rltr-label' }, xLabel));
  if (yLabel) svg.append(el('text', { x: L, y: T - 8, 'text-anchor': 'start', class: 'rltr-label' }, yLabel));
}
const legendItem = (color, name, dashed = false) => {
  const item = html('span'); const swatch = html('i');
  swatch.style.background = dashed ? `repeating-linear-gradient(90deg, ${color} 0 6px, transparent 6px 10px)` : color;
  item.append(swatch, document.createTextNode(name));
  return item;
};
const pathOf = pts => pts.filter(Boolean).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');

/* ---------- Figure 1: step-size lab ---------- */
const LAB_STARTS = [
  { label: 'Uncertain', small: '1/3 each', p: [1 / 3, 1 / 3, 1 / 3] },
  { label: 'Leaning', small: '0.6 on torque \u22121', p: [0.6, 0.25, 0.15] },
  { label: 'Confident', small: '0.9 on torque \u22121', p: [0.9, 0.05, 0.05] },
];
const LAB_LR = [1, 4];
const LAB_DELTA = [0.001, 0.01, 0.1];
const LAB_ADV = [-0.5, -0.5, 1];

function initLab(root) {
  const state = { start: 0, lr: 1, delta: 0.01 };
  const groups = [
    ['[data-lab-start]', LAB_STARTS.map((s, i) => ({ value: i, label: s.label, small: s.small })), 'start'],
    ['[data-lab-lr]', LAB_LR.map(v => ({ value: v, label: `Plain step: learning rate ${v}` })), 'lr'],
    ['[data-lab-delta]', LAB_DELTA.map(v => ({ value: v, label: `TRPO bound \u03b4 = ${v}` })), 'delta'],
  ];
  for (const [selector, options, key] of groups) {
    const box = sel(root, selector);
    for (const option of options) {
      const button = html('button', { type: 'button', 'aria-pressed': 'false' }, option.label);
      if (option.small) button.append(html('small', {}, option.small));
      button.addEventListener('click', () => { state[key] = option.value; render(); });
      box.append(button);
    }
  }
  const svg = sel(root, '[data-lab-plane]');
  const W = 560, H = 440, L = 86, R = 14, T = 34, B = 62;
  function render() {
    for (const [selector, options, key] of groups) sel(root, selector).querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(options[i].value === state[key])));
    const z = logitsFor(LAB_STARTS[state.start].p);
    const r = labStep({ z, adv: LAB_ADV, delta: state.delta, lr: state.lr });
    const ell = trustEllipse(z, r.F, state.delta);
    const pts = [...ell, z, r.trpo.z, r.plain.z, ...r.attempts.map(a => [z[0] + a.fraction * r.full[0], z[1] + a.fraction * r.full[1]])];
    let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
    const pad = 0.12 * Math.max(x1 - x0, y1 - y0, 0.2);
    x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
    const scale = Math.min((W - L - R) / (x1 - x0), (H - T - B) / (y1 - y0));
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, mx = (L + W - R) / 2, my = (T + H - B) / 2;
    const X = v => mx + (v - cx) * scale, Y = v => my - (v - cy) * scale;
    const span = Math.max(x1 - x0, y1 - y0), step = span > 4 ? 1 : span > 2 ? 0.5 : span > 0.8 ? 0.25 : 0.1;
    svg.replaceChildren();
    svg.append(el('rect', { x: L, y: T, width: W - L - R, height: H - T - B, class: 'rltr-axis' }));
    const xmin = cx - (W - L - R) / 2 / scale, xmax = cx + (W - L - R) / 2 / scale, ymin = cy - (H - T - B) / 2 / scale, ymax = cy + (H - T - B) / 2 / scale;
    for (let v = Math.ceil(xmin / step) * step; v <= xmax; v += step) {
      svg.append(el('line', { x1: X(v), x2: X(v), y1: T, y2: H - B, stroke: GRID }));
      svg.append(el('text', { x: X(v), y: H - B + 20, 'text-anchor': 'middle', class: 'rltr-tick' }, fmt(Number(v.toFixed(2)), 3)));
    }
    for (let v = Math.ceil(ymin / step) * step; v <= ymax; v += step) {
      svg.append(el('line', { x1: L, x2: W - R, y1: Y(v), y2: Y(v), stroke: GRID }));
      svg.append(el('text', { x: L - 7, y: Y(v) + 5, 'text-anchor': 'end', class: 'rltr-tick' }, fmt(Number(v.toFixed(2)), 3)));
    }
    svg.append(el('text', { x: W - R, y: H - 6, 'text-anchor': 'end', class: 'rltr-label' }, 'logit of torque \u22121'));
    svg.append(el('text', { x: L, y: T - 10, class: 'rltr-label' }, 'logit of no torque'));
    svg.append(el('polygon', { points: ell.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' '), fill: '#edf5ef', stroke: GREEN, 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
    for (const a of r.attempts.filter(a => !a.accepted)) svg.append(el('circle', { cx: X(z[0] + a.fraction * r.full[0]), cy: Y(z[1] + a.fraction * r.full[1]), r: 4, fill: '#fff', stroke: '#9fb3cf', 'stroke-width': 2 }));
    const arrow = (to, color, width) => {
      const ax = X(z[0]), ay = Y(z[1]), bx = X(to[0]), by = Y(to[1]);
      const len = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / len, uy = (by - ay) / len;
      svg.append(el('line', { x1: ax, y1: ay, x2: bx - 9 * ux, y2: by - 9 * uy, stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' }));
      svg.append(el('path', { d: `M${bx},${by} L${bx - 12 * ux - 6 * uy},${by - 12 * uy + 6 * ux} L${bx - 12 * ux + 6 * uy},${by - 12 * uy - 6 * ux} Z`, fill: color }));
    };
    arrow(r.trpo.z, BLUE, 6);
    arrow(r.plain.z, OCHRE, 2.5);
    svg.append(el('circle', { cx: X(z[0]), cy: Y(z[1]), r: 6, fill: INK }));
    svg.append(el('text', { x: X(z[0]) + 10, y: Y(z[1]) - 10, class: 'rltr-note' }, 'start'));
    const ratio = r.plain.kl / r.trpo.kl;
    sel(root, '[data-lab-headline]').textContent = `KL of the plain step: ${fmt(r.plain.kl, 2)}. KL of TRPO's step: ${fmt(r.trpo.kl, 2)}.`;
    sel(root, '[data-lab-legend]').replaceChildren(legendItem(SOFT, 'start'), legendItem(OCHRE, 'after the plain step'), legendItem(BLUE, "after TRPO's step"));
    const bars = sel(root, '[data-lab-bars]');
    bars.replaceChildren(html('span', { class: 'rltr-head-cell' }, 'Action'), html('span', { class: 'rltr-head-cell' }, 'Probability'), html('span', { class: 'rltr-head-cell' }, 'start \u2192 plain / TRPO'));
    ACTIONS.forEach((name, k) => {
      const bar = html('span', { class: 'rltr-pbar' });
      for (const [cls, p] of [['is-old', r.p[k]], ['is-plain', r.plain.p[k]], ['is-trpo', r.trpo.p[k]]]) { const i = html('i', { class: cls }); i.style.width = `${(p * 100).toFixed(1)}%`; bar.append(i); }
      bars.append(html('b', {}, name), bar, html('span', {}, `${r.p[k].toFixed(3)} \u2192 ${r.plain.p[k].toFixed(3)} / ${r.trpo.p[k].toFixed(3)}`));
    });
    const kv = sel(root, '[data-lab-numbers]');
    kv.replaceChildren();
    const rows = [
      ['Step length in logits: plain, TRPO', `${r.plain.length.toFixed(3)}, ${r.trpoLength.toFixed(3)}`],
      ["TRPO's predicted KL at the full step", fmt(r.predictedKl, 3)],
      ['Line-search attempts', `${r.attempts.length} (accepted ${r.trpo.fraction === 1 ? 'the full step' : `${fmt(r.trpo.fraction, 3)} of it`})`],
      ['Gain in expected advantage: plain, TRPO', `${fmt(r.plain.gain, 3)}, ${fmt(r.trpo.gain, 3)}`],
    ];
    for (const [k, v] of rows) kv.append(html('dt', {}, k), html('dd', {}, v));
    const lines = [];
    if (ratio > 1.5) lines.push(`With a learning rate of ${state.lr}, the plain step changes this policy ${ratio.toFixed(1)} times as much as TRPO's step allows.`);
    else if (ratio < 0.67) lines.push(`With a learning rate of ${state.lr}, the plain step changes this policy only ${(ratio * 100).toFixed(0)}% as much as TRPO's step.`);
    else lines.push(`With a learning rate of ${state.lr}, the plain step happens to change this policy about as much as TRPO's step.`);
    if (state.start === 2) lines.push('A confident policy has a small gradient, and small changes to its logits barely move its probabilities. The trust region is wide here, so TRPO takes a long step in logits that still changes the probabilities by about \u03b4.');
    else if (state.start === 0) lines.push('An uncertain policy reacts strongly to its logits, so the trust region is narrow and TRPO takes a short step.');
    else lines.push('Try the other starting policies: the plain step changes the probabilities by very different amounts, while TRPO keeps the change near \u03b4.');
    if (r.trpo.fraction < 1) lines.push(`The full step broke the bound (its real KL was ${fmt(r.attempts[0].kl, 3)}), so the line search shrank it.`);
    sel(root, '[data-lab-copy]').textContent = lines.join(' ');
  }
  render();
}

/* ---------- Figure 2: one recorded update ---------- */
function decodeUpdate(u, scale) {
  const th1 = angles(u.theta1, scale), th2 = angles(u.theta2, scale);
  const actions = Array.from(bytes(u.actions));
  const pOld = f32(u.p_old), pNew = f32(u.p_new);
  const probs = (arr, t) => [arr[3 * t], arr[3 * t + 1], arr[3 * t + 2]];
  return { ...u, th1, th2, actions, rewards: Array.from(f32(u.rewards)), values: Array.from(f32(u.values)), returns: Array.from(f32(u.returns)),
    advRaw: Array.from(f32(u.adv_raw)), advNorm: Array.from(f32(u.adv_norm)), klEnv: Array.from(f32(u.kl_env)), pOldAt: t => probs(pOld, t), pNewAt: t => probs(pNew, t) };
}

function initUpdate(root, data) {
  const updates = data.updates.map(u => decodeUpdate(u, data.scale));
  const tracked = updates.map((u, i) => (i === 0 || u.ends.length < 2 ? u.ends[0] : u.ends[1]));
  const state = { index: 1, phase: 0, timer: null };
  const scene = sel(root, '[data-scene] svg'), strip = sel(root, '[data-strip] svg'), chart = sel(root, '[data-phase-chart]');
  const chips = sel(root, '[data-update-chips]'), phasesBox = sel(root, '[data-phases]');
  updates.forEach((u, i) => {
    const b = html('button', { type: 'button', 'aria-pressed': 'false' }, `Update ${u.update}`);
    b.append(html('small', {}, i === 0 ? 'the first' : i === updates.length - 1 ? 'the last' : 'midway'));
    b.addEventListener('click', () => { stop(); state.index = i; render(); });
    chips.append(b);
  });
  PHASES.forEach(([name, sub], i) => {
    const li = html('li'); const b = html('button', { type: 'button' }, name); b.append(html('span', {}, sub));
    b.addEventListener('click', () => { stop(); state.phase = i; render(); });
    li.append(b); phasesBox.append(li);
  });
  sel(root, '[data-action="prev"]').addEventListener('click', () => { stop(); state.phase = Math.max(0, state.phase - 1); render(); });
  sel(root, '[data-action="next"]').addEventListener('click', () => { stop(); state.phase = Math.min(PHASES.length - 1, state.phase + 1); render(); });
  const playButton = sel(root, '[data-action="play"]');
  playButton.addEventListener('click', () => (state.timer ? stop() : play()));
  function play() {
    state.phase = 0; render(); playButton.textContent = 'Pause';
    const advance = () => {
      if (state.phase >= PHASES.length - 1) { stop(); return; }
      state.phase += 1; render();
      state.timer = setTimeout(advance, reduceMotion.matches ? 6000 : 4200);
    };
    state.timer = setTimeout(advance, reduceMotion.matches ? 6000 : 4200);
  }
  function stop() { clearTimeout(state.timer); state.timer = null; playButton.textContent = 'Play this update'; }

  function drawStrip(u, end, phase) {
    strip.replaceChildren();
    const W = 600, L = 4, R = 4, T = 22, rowH = 16, T2 = 52, H2 = 80, n = u.T;
    const x = t => L + (t + 0.5) * (W - L - R) / n;
    strip.append(el('text', { x: L, y: 14, class: 'rltr-note' }, 'actions'));
    const bw = (W - L - R) / n + 0.35;
    u.actions.forEach((a, t) => strip.append(el('rect', { x: L + t * (W - L - R) / n, y: T, width: bw, height: rowH, fill: ACTION_COLORS[a], opacity: 0.9 })));
    const series = phase === 0 ? u.th1.map((a, t) => tipHeight(a, u.th2[t])) : phase === 1 ? u.advRaw : phase === 5 ? u.klEnv : u.advNorm;
    const label = phase === 0 ? 'tip height (goal: 1)' : phase === 1 ? 'advantage before rescaling' : phase === 5 ? 'KL at each state' : 'rescaled advantage, the weight on each step';
    const lo = phase === 0 ? -2 : phase === 5 ? 0 : Math.min(...series), hi = phase === 0 ? 2 : Math.max(...series);
    const y = v => T2 + H2 - (v - lo) / ((hi - lo) || 1) * H2;
    if (phase === 0) strip.append(el('line', { x1: L, x2: W - R, y1: y(GOAL_HEIGHT), y2: y(GOAL_HEIGHT), stroke: GREEN, 'stroke-dasharray': '4 4' }));
    if (phase === 1 || (phase >= 2 && phase <= 4)) strip.append(el('line', { x1: L, x2: W - R, y1: y(0), y2: y(0), stroke: RULE }));
    strip.append(el('path', { d: pathOf(series.map((v, t) => [x(t), y(v)])), fill: 'none', stroke: phase === 5 ? BLUE : INK, 'stroke-width': 1.2 }));
    for (const e of u.ends) strip.append(el('line', { x1: x(e.t), x2: x(e.t), y1: T - 4, y2: T2 + H2, stroke: e.kind === 'goal' ? GREEN : MUTED, 'stroke-width': 1.5, opacity: 0.8 }));
    strip.append(el('rect', { x: x(end.t) - 4, y: T - 6, width: 8, height: T2 + H2 - T + 10, fill: 'none', stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '2 3' }));
    strip.append(el('text', { x: W - R, y: T2 - 6, 'text-anchor': 'end', class: 'rltr-note' }, label));
    const goals = u.ends.filter(e => e.kind === 'goal').length, limits = u.ends.length - goals;
    sel(root, '[data-strip-caption]').textContent = `The first copy's ${int(u.T)} steps. Colours: torque \u22121 ochre, no torque grey, torque +1 blue. Lines mark episode ends in this copy: ${goals} reached the goal (green) and ${limits} hit the time limit (grey). The dashed box is the step the panel follows.`;
  }
  function stepTable(rows) {
    const t = html('table'); t.innerHTML = `<thead><tr><th>torque</th>${ACTION_SHORT.map(a => `<th>${a}</th>`).join('')}</tr></thead>`;
    const body = html('tbody');
    for (const [label, vals, pick] of rows) {
      const tr = html('tr'); tr.append(html('td', {}, label));
      vals.forEach((v, k) => tr.append(html('td', { class: k === pick ? 'is-pick' : '' }, typeof v === 'number' ? v.toFixed(3) : v)));
      body.append(tr);
    }
    t.append(body); return t;
  }
  function render(exportNote = '') {
    const u = updates[state.index], end = tracked[state.index], t = end.t, phase = state.phase, s = u.scalars, b = u.batch;
    chips.querySelectorAll('button').forEach((x, i) => x.setAttribute('aria-pressed', String(i === state.index)));
    phasesBox.querySelectorAll('button').forEach((x, i) => { x.classList.toggle('is-current', i === phase); x.classList.toggle('is-done', i < phase); x.setAttribute('aria-current', i === phase ? 'step' : 'false'); });
    const ghosts = [t - 24, t - 18, t - 12, t - 6].filter(k => k >= 0).map(k => [u.th1[k], u.th2[k]]);
    if (phase === 5) {
      const ex = u.examples.max;
      drawAcrobot(scene, ex.theta[0], ex.theta[1], { action: ex.action });
    } else drawAcrobot(scene, u.th1[t], u.th2[t], { action: u.actions[t], ghosts, result: end.final && phase === 0 ? end.final : null });
    drawStrip(u, end, phase);
    const title = sel(root, '[data-step-title]'), copy = sel(root, '[data-step-copy]'), numbers = sel(root, '[data-numbers]');
    numbers.replaceChildren(); chart.replaceChildren(); chart.style.display = ''; chart.setAttribute('viewBox', '0 0 520 260');
    const g = u.gamma, gl = u.gamma * u.lambda;
    if (phase === 0) {
      title.textContent = `Update ${u.update}: collect 8 \u00d7 1,024 steps`;
      copy.textContent = `The current policy controls eight copies of Acrobot for 1,024 steps each: ${int(b.states)} states. In this rollout ${b.episodes_ended} episodes ended: ${b.goals} reached the goal and ${b.time_limits} hit the 500-step time limit. Every step costs \u22121 until the tip swings above the goal line; the step that gets there scores 0 and ends the episode.`;
      const p = u.pOldAt(t);
      numbers.append(stepTable([['probability at this step', p, u.actions[t]]]));
      numbers.append(arith(`step ${t + 1} of 1,024 in the first copy: action <b>${ACTIONS[u.actions[t]]}</b>, reward ${fmt(u.rewards[t])}, ${end.kind === 'goal' ? 'the tip crossed the goal line' : 'the 500-step time limit ended the episode'}`));
      chart.style.display = 'none';
    } else if (phase === 1) {
      title.textContent = 'Advantages: better or worse than expected';
      const V = u.values[t], A = u.advRaw[t], r = u.rewards[t];
      const prev = t - 1, Vp = u.values[prev], Ap = u.advRaw[prev], rp = u.rewards[prev], dp = rp + g * V - Vp;
      if (end.kind === 'goal') {
        copy.textContent = `This step reached the goal, so the episode truly ended and nothing follows it: the advantage is the reward minus what the critic expected. Each earlier step adds its own surprise, \u03b4 = r + \u03b3V(s\u2032) \u2212 V(s), and passes the rest back discounted by \u03b3\u03bb = ${fmt(gl)}. An episode end stops it there, so the next episode never leaks in.`;
        numbers.append(arith(`last step: A = \u03b4 = r \u2212 V(s) = ${fmt(r)} \u2212 (${fmt(V)}) = <b>${fmt(A)}</b><br>one step earlier: \u03b4 = \u22121 + ${g} \u00d7 (${fmt(V)}) \u2212 (${fmt(Vp)}) = ${fmt(dp)}<br>A = \u03b4 + \u03b3\u03bb \u00d7 ${fmt(A)} = <b>${fmt(Ap)}</b>`));
      } else {
        const Vs = end.bootstrap_value, d = r + g * Vs - V;
        copy.textContent = `Here the 500-step time limit cut the episode off. It did not finish, so the critic's value of the final state, V(s\u2032), stands in for the rest. The untrained critic still predicts about 0 everywhere. Each earlier step adds its own surprise and passes the rest back discounted by \u03b3\u03bb = ${fmt(gl)}.`;
        numbers.append(arith(`last step: A = \u03b4 = r + \u03b3V(s\u2032) \u2212 V(s) = ${fmt(r)} + ${g} \u00d7 ${fmt(Vs)} \u2212 (${fmt(V)}) = <b>${fmt(d)}</b><br>one step earlier: \u03b4 = ${fmt(dp)}, A = \u03b4 + \u03b3\u03bb \u00d7 ${fmt(A)} = <b>${fmt(Ap)}</b>`));
      }
      numbers.append(arith(`all ${int(b.states)} advantages: mean ${fmt(b.adv_raw_mean)}, spread ${fmt(b.adv_raw_std)}<br>rescaled: \u00c2 = (A \u2212 mean) / spread, so this step's \u00c2 = <b>${fmt(u.advNorm[t])}</b>`));
      const lo = Math.max(0, t - 39), xs = u.advRaw.slice(lo, t + 1);
      const W = 520, H = 260, L = 56, R = 12, T = 26, B = 40, max = Math.max(...xs.map(Math.abs), 1e-9), n = xs.length;
      const X = i => L + (i + 0.5) * (W - L - R) / n, Y = v => T + (H - T - B) / 2 - v / max * (H - T - B) / 2;
      axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: [[0, `step ${lo + 1}`, 'start'], [n - 1, `step ${t + 1}`, 'end']], yTicks: [[max, fmt(max, 3)], [0, '0'], [-max, fmt(-max, 3)]], yLabel: 'advantage A, the last 40 steps of the episode' });
      xs.forEach((v, i) => chart.append(el('rect', { x: X(i) - (W - L - R) / n * 0.4, y: v >= 0 ? Y(v) : Y(0), width: (W - L - R) / n * 0.8, height: Math.max(1, Math.abs(Y(v) - Y(0))), fill: v >= 0 ? BLUE : OCHRE })));
    } else if (phase === 2) {
      title.textContent = 'Direction: the natural gradient';
      const angle = Math.acos(clamp(s.cos_grad_step, -1, 1)) * 180 / Math.PI;
      const pg = u.probe_gradient.equal_norm.kl;
      copy.textContent = `The plain gradient says how to change the policy's ${int(POLICY_WEIGHTS)} weights to raise the surrogate fastest, but not how much each change alters what the policy does. TRPO solves F x = g, where F, the Fisher matrix, is the curvature of the KL: it measures how strongly each direction changes the action probabilities. The answer points ${angle.toFixed(0)}\u00b0 away from the plain gradient. Moved the same distance in weights, the plain gradient would have changed the policy ${(pg / s.kl).toFixed(1)} times as much.`;
      numbers.append(arith(`same step length, ${fmt(s.full_step_norm, 3)} in weight space:<br>KL along TRPO's direction = <b>${fmt(s.kl, 3)}</b><br>KL along the plain gradient = <b>${fmt(pg, 3)}</b> (${(pg / s.kl).toFixed(1)}\u00d7)<br>cosine between the two directions = ${fmt(s.cos_grad_step, 3)}`));
      const W = 520, H = 220, L = 196, R = 70, T = 26, B = 30, max = pg * 1.1;
      const X = v => L + v / max * (W - L - R);
      chart.setAttribute('viewBox', `0 0 ${W} ${H}`);
      chart.append(el('text', { x: 12, y: T - 8, class: 'rltr-label' }, 'KL of a step of the same length'));
      [['TRPO direction', s.kl, BLUE], ['plain gradient', pg, OCHRE]].forEach(([name, v, color], i) => {
        const y = T + 22 + i * 62;
        chart.append(el('text', { x: L - 10, y: y + 22, 'text-anchor': 'end', class: 'rltr-tick' }, name));
        chart.append(el('rect', { x: L, y, width: Math.max(2, X(v) - L), height: 34, fill: color, rx: 2 }));
        chart.append(el('text', { x: X(v) + 8, y: y + 23, class: 'rltr-tick' }, fmt(v, 3)));
      });
      chart.append(el('line', { x1: X(s.max_kl), x2: X(s.max_kl), y1: T + 10, y2: H - B + 8, stroke: GREEN, 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
      chart.append(el('text', { x: X(s.max_kl) + 5, y: H - B + 22, class: 'rltr-tick', fill: '#2f6545' }, `\u03b4 = ${s.max_kl}`));
      chart.setAttribute('viewBox', `0 0 ${W} ${H + 10}`);
    } else if (phase === 3) {
      title.textContent = 'Step size: as far as the trust region allows';
      const res = u.cg_residuals;
      copy.textContent = `Conjugate gradient solves the damped system (F + \u03bbI) x = g with ${res.length - 1} Fisher-vector products and never builds the ${int(POLICY_WEIGHTS)} \u00d7 ${int(POLICY_WEIGHTS)} matrix. TRPO then scales x so its quadratic model of the KL predicts \u03b4. The model adds damping, \u03bb = ${s.damping}, to keep the solve stable. That extra curvature makes it overestimate the KL: without damping, the same model predicts ${fmt(s.pred_kl_undamped, 3)} for this step, close to the real ${fmt(s.kl, 3)}.`;
      numbers.append(arith(`x\u1d40(F + \u03bbI)x = ${fmt(s.shs_damped, 4)}<br>scale = \u221a(2\u03b4 / x\u1d40(F + \u03bbI)x) = \u221a(2 \u00d7 ${s.max_kl} / ${fmt(s.shs_damped, 4)}) = <b>${fmt(s.step_scale, 4)}</b><br>predicted KL = \u00bd \u00d7 scale\u00b2 \u00d7 x\u1d40(F + \u03bbI)x = <b>${fmt(s.pred_kl_damped, 3)}</b><br>without damping: \u00bd \u00d7 scale\u00b2 \u00d7 x\u1d40Fx = ${fmt(s.pred_kl_undamped, 3)}`));
      const W = 520, H = 250, L = 92, R = 12, T = 28, B = 44, lmin = Math.floor(Math.log10(Math.min(...res))), lmax = Math.ceil(Math.log10(Math.max(...res)));
      const X = i => L + (i + 0.5) * (W - L - R) / res.length, Y = v => T + (lmax - Math.log10(v)) / (lmax - lmin) * (H - T - B);
      const yTicks = []; for (let e = lmin; e <= lmax; e += 2) yTicks.push([10 ** e, pow10(e)]);
      axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: res.map((_, i) => [i, i % 2 ? '' : String(i)]), yTicks, yLabel: 'squared residual (log scale)', xLabel: 'iteration' });
      res.forEach((v, i) => chart.append(el('rect', { x: X(i) - 12, y: Y(v), width: 24, height: H - B - Y(v), fill: '#9fb3cf' })));
    } else if (phase === 4) {
      title.textContent = 'Line search: check the real KL';
      const pr = u.probe_natural, first = u.line_search[0];
      let cross = null;
      for (let i = 1; i < pr.length; i += 1) if (pr[i - 1].kl <= s.max_kl && pr[i].kl > s.max_kl) cross = pr[i - 1].fraction + (s.max_kl - pr[i - 1].kl) / (pr[i].kl - pr[i - 1].kl) * (pr[i].fraction - pr[i - 1].fraction);
      copy.textContent = `TRPO measures the real KL and the real surrogate at the full step. Here the KL was ${fmt(first.kl, 3)}, within the bound, and the surrogate improved by ${fmt(first.improvement, 3)}, so the first attempt was accepted. That happened in all 48 updates of this run. Had a check failed, the step would shrink by 0.8 and be tried again, up to 10 times. The probes beyond it show the KL would pass the bound ${cross ? `at about ${cross.toFixed(2)}\u00d7 the full step` : 'beyond 3\u00d7 the full step'}, while the surrogate keeps rising.`;
      numbers.append(arith(u.line_search.map((a, i) => `attempt ${i + 1}: ${a.fraction === 1 ? 'full step' : `${fmt(a.fraction, 3)} \u00d7 step`}, KL ${fmt(a.kl, 3)} ${a.kl <= s.max_kl ? '\u2264' : '>'} ${s.max_kl}, improvement ${fmt(a.improvement, 3)} \u2192 <b>${a.accepted ? 'accepted' : 'rejected'}</b>`).join('<br>')));
      const pts = [{ fraction: 0, kl: 0, improvement: 0 }, ...pr];
      const W = 520, H = 260, L = 64, R = 58, T = 28, B = 40, kmax = Math.max(...pts.map(p => p.kl)) * 1.05, imax = Math.max(...pts.map(p => p.improvement)) * 1.05;
      const X = f => L + f / 3 * (W - L - R), Y = v => T + (1 - v / kmax) * (H - T - B), Y2 = v => T + (1 - v / imax) * (H - T - B);
      axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: [[0, '0'], [1, '1 (full step)'], [2, '2'], [3, '3\u00d7']], yTicks: [[0, '0'], [kmax / 2, fmt(kmax / 2, 2)], [kmax / 1.05, fmt(kmax / 1.05, 2)]], yLabel: 'real KL (blue) and surrogate gain (green)' });
      for (const v of [imax / 2, imax / 1.05]) chart.append(el('text', { x: W - R + 6, y: Y2(v) + 5, class: 'rltr-tick', fill: '#2f6545' }, fmt(v, 2)));
      chart.append(el('line', { x1: L, x2: W - R, y1: Y(s.max_kl), y2: Y(s.max_kl), stroke: GREEN, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
      chart.append(el('text', { x: L + 6, y: Y(s.max_kl) - 6, class: 'rltr-note', fill: '#2f6545' }, `bound \u03b4 = ${s.max_kl}`));
      chart.append(el('path', { d: pathOf(pts.map(p => [X(p.fraction), Y2(p.improvement)])), fill: 'none', stroke: GREEN, 'stroke-width': 2.2 }));
      chart.append(el('path', { d: pathOf(pts.map(p => [X(p.fraction), Y(p.kl)])), fill: 'none', stroke: BLUE, 'stroke-width': 2.6 }));
      pts.slice(1).forEach(p => chart.append(el('circle', { cx: X(p.fraction), cy: Y(p.kl), r: 3.5, fill: '#fff', stroke: BLUE, 'stroke-width': 2 })));
      chart.append(el('circle', { cx: X(1), cy: Y(first.kl), r: 6.5, fill: BLUE }));
    } else {
      title.textContent = 'What changed';
      const q = b.kl_quantiles, ex = u.examples;
      copy.textContent = `On average the policy moved by a KL of ${fmt(s.kl, 3)}, but not evenly. Half the states moved less than ${fmt(q[0], 2)}, one in a hundred more than ${fmt(q[2], 2)}, and the most-changed state, drawn on the left, by ${fmt(q[3], 2)}. The bound limits the average, not each state. The most likely torque changed at ${int(b.flips)} of ${int(b.states)} states. Entropy went from ${fmt(s.entropy_before, 3)} to ${fmt(s.entropy_after, 3)}.`;
      numbers.append(stepTable([
        ['typical state: before', ex.median.p_old, ex.median.p_old.indexOf(Math.max(...ex.median.p_old))],
        ['typical state: after', ex.median.p_new, ex.median.p_new.indexOf(Math.max(...ex.median.p_new))],
        ['most-changed state: before', ex.max.p_old, ex.max.p_old.indexOf(Math.max(...ex.max.p_old))],
        ['most-changed state: after', ex.max.p_new, ex.max.p_new.indexOf(Math.max(...ex.max.p_new))],
      ]));
      numbers.append(arith(`KL at the typical state = ${fmt(ex.median.kl, 3)}; at the most-changed state = <b>${fmt(ex.max.kl, 3)}</b>`));
      const edges = b.kl_hist_edges, counts = b.kl_hist, n = counts.length;
      const W = 520, H = 250, L = 84, R = 12, T = 28, B = 40, cmax = Math.max(...counts);
      const X = i => L + i / n * (W - L - R), Y = c => T + (1 - c / cmax) * (H - T - B);
      const xt = []; edges.forEach((e, i) => { const ex10 = Math.log10(e); if (Math.abs(ex10 - Math.round(ex10)) < 1e-6 && i % 8 === 0) xt.push([i, pow10(Math.round(ex10))]); });
      axes(chart, { W, H, L, R, T, B, x: X, y: Y, xTicks: xt, yTicks: [[0, '0'], [cmax, int(cmax)]], yLabel: `states by their KL (log scale), ${int(b.states)} in all` });
      counts.forEach((c, i) => chart.append(el('rect', { x: X(i) + 1, y: Y(c), width: (W - L - R) / n - 2, height: H - B - Y(c), fill: '#9fb3cf' })));
      const qx = v => X(Math.log10(v / edges[0]) / Math.log10(edges[1] / edges[0]));
      chart.append(el('line', { x1: qx(s.kl), x2: qx(s.kl), y1: T, y2: H - B, stroke: BLUE, 'stroke-width': 2 }));
      chart.append(el('text', { x: qx(s.kl) + 5, y: T + 14, class: 'rltr-note' }, `average ${fmt(s.kl, 2)}`));
    }
    const note = sel(root, '[data-export-note]'); note.hidden = !exportNote; note.textContent = exportNote;
  }
  render();
  return {
    exportFrame(index, phase, note = '') { stop(); state.index = index; state.phase = phase; root.dataset.exportMode = 'true'; render(note); },
    updates: updates.map(u => ({ update: u.update, global_step: u.global_step })),
  };
}

/* ---------- Figure 3: all updates ---------- */
function initTraining(root, data) {
  const tl = data.timeline, snaps = data.snapshots, scale = data.scale;
  const state = { index: 24, mode: 'sampled', start: 0, timer: null, raf: null };
  const slider = sel(root, '[data-snapshot-slider]');
  slider.max = String(snaps.length - 1); slider.value = String(state.index);
  const modeBox = sel(root, '[data-mode-chips]'), startBox = sel(root, '[data-start-chips]');
  for (const [mode, label] of [['sampled', 'Sampled actions'], ['greedy', 'Greedy: most likely action']]) {
    const b = html('button', { type: 'button', 'aria-pressed': 'false' }, label);
    b.addEventListener('click', () => { stopAll(); state.mode = mode; render(true); });
    modeBox.append(b);
  }
  data.flight_seeds.forEach((seed, i) => {
    const b = html('button', { type: 'button', 'aria-pressed': 'false' }, String(i + 1));
    b.addEventListener('click', () => { stopAll(); state.start = i; render(true); });
    startBox.append(b);
  });
  slider.addEventListener('input', () => { stopAll(); state.index = Number(slider.value); render(true); });
  sel(root, '[data-action="fly"]').addEventListener('click', () => { stopAll(); render(true); });
  const playButton = sel(root, '[data-action="play-training"]');
  playButton.addEventListener('click', () => (state.timer ? stopAll() : playAll()));
  function playAll() {
    if (state.index >= snaps.length - 1) state.index = 0;
    playButton.textContent = 'Pause';
    const advance = () => {
      render(false);
      if (state.index >= snaps.length - 1) { stopAll(); render(true); return; }
      state.timer = setTimeout(() => { state.index += 1; advance(); }, reduceMotion.matches ? 1200 : 600);
    };
    advance();
  }
  function stopAll() { clearTimeout(state.timer); state.timer = null; cancelAnimationFrame(state.raf); playButton.textContent = 'Play all updates'; }
  const flight = (snap, mode, start) => {
    const f = snap[mode].flights[start];
    return { ...f, th1: angles(f.theta1, scale), th2: angles(f.theta2, scale), actions: Array.from(bytes(f.actions)) };
  };
  const scene = sel(root, '[data-flight-scene] svg');

  // Charts.
  const n = tl.updates.length;
  function drawCharts() {
    const kl = sel(root, '[data-kl-chart]'); kl.replaceChildren();
    const W = 640, H = 220, L = 86, R = 12, T = 30, B = 38, kmax = 0.012;
    const X = u => L + (u - 0.5) / n * (W - L - R), Y = v => T + (1 - v / kmax) * (H - T - B);
    axes(kl, { W, H, L, R, T, B, x: X, y: Y, xTicks: [[1, '1'], [12, '12'], [24, '24'], [36, '36'], [48, '48']], yTicks: [[0, '0'], [0.005, '0.005'], [0.01, '0.01']], yLabel: 'KL to the previous policy, by update' });
    tl.kl.forEach((v, i) => kl.append(el('rect', { x: X(i + 1) - 4.5, y: Y(v), width: 9, height: H - B - Y(v), fill: i + 1 === state.index ? '#173f78' : BLUE, opacity: i + 1 === state.index ? 1 : 0.85 })));
    tl.pred_kl_undamped.forEach((v, i) => kl.append(el('line', { x1: X(i + 1) - 6, x2: X(i + 1) + 6, y1: Y(v), y2: Y(v), stroke: INK, 'stroke-width': 2 })));
    kl.append(el('line', { x1: L, x2: W - R, y1: Y(0.01), y2: Y(0.01), stroke: GREEN, 'stroke-width': 2, 'stroke-dasharray': '6 5' }));
    const ret = sel(root, '[data-return-chart]'); ret.replaceChildren();
    const H2 = 250, lo = -520, hi = -60;
    const X2 = u => L + u / n * (W - L - R), Y2 = v => T + (hi - clamp(v, lo, hi)) / (hi - lo) * (H2 - T - B);
    axes(ret, { W, H: H2, L, R, T, B, x: X2, y: Y2, xTicks: [[0, '0'], [12, '12'], [24, '24'], [36, '36'], [48, '48']], yTicks: [[-500, '\u2212500'], [-400, '\u2212400'], [-300, '\u2212300'], [-200, '\u2212200'], [-100, '\u2212100']], yLabel: 'mean return, after each update (0: before training)' });
    ret.append(el('line', { x1: L, x2: W - R, y1: Y2(-100), y2: Y2(-100), stroke: GREEN, 'stroke-dasharray': '5 4' }));
    ret.append(el('text', { x: W - R - 6, y: Y2(-100) + 22, 'text-anchor': 'end', class: 'rltr-note', fill: '#2f6545' }, 'solved: \u2212100'));
    ret.append(el('path', { d: pathOf(tl.window_return.map((v, i) => (v === null ? null : [X2(i + 1), Y2(v)]))), fill: 'none', stroke: SOFT, 'stroke-width': 2 }));
    for (const [mode, color] of [['sampled', BLUE], ['greedy', OCHRE]]) {
      ret.append(el('path', { d: pathOf(snaps.map((s, i) => [X2(i), Y2(s[mode].mean_return)])), fill: 'none', stroke: color, 'stroke-width': 2.2 }));
      snaps.forEach((s, i) => ret.append(el('circle', { cx: X2(i), cy: Y2(s[mode].mean_return), r: 3.2, fill: '#fff', stroke: color, 'stroke-width': 2 })));
    }
    ret.append(el('line', { x1: X2(state.index), x2: X2(state.index), y1: T, y2: H2 - B, stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }));
    const fl = sel(root, '[data-flip-chart]'); fl.replaceChildren();
    const H3 = 150, fmin = 100, fmax = 10000;
    const Y3 = v => T + (Math.log10(fmax) - Math.log10(clamp(v, fmin, fmax))) / (Math.log10(fmax) - Math.log10(fmin)) * (H3 - T - B);
    axes(fl, { W, H: H3, L, R, T, B, x: X, y: Y3, xTicks: [[1, '1'], [12, '12'], [24, '24'], [36, '36'], [48, '48']], yTicks: [[100, '100'], [1000, '1,000'], [10000, '10,000']], yLabel: 'states of 8,192 (log scale), by update' });
    tl.flips.forEach((v, i) => fl.append(el('rect', { x: X(i + 1) - 4.5, y: Y3(v), width: 9, height: H3 - B - Y3(v), fill: i + 1 === state.index ? '#6f4a10' : OCHRE, opacity: 0.85 })));
  }
  const kLeg = sel(root, '[data-kl-legend]'); kLeg.append(legendItem(BLUE, 'real KL of the accepted step'), legendItem(INK, 'quadratic prediction without damping'), legendItem(GREEN, 'bound \u03b4 = 0.01', true));
  const rLeg = sel(root, '[data-return-legend]'); rLeg.append(legendItem(SOFT, 'training: last 10 episodes'), legendItem(BLUE, 'test starts, sampled actions'), legendItem(OCHRE, 'test starts, greedy actions'));
  const s0 = snaps[0].sampled.mean_return, sN = snaps[snaps.length - 1].sampled.mean_return;
  const bestG = snaps.reduce((b, s, i) => (s.greedy.mean_return > snaps[b].greedy.mean_return ? i : b), 0);
  sel(root, '[data-training-caption]').textContent = `The KL of every update stayed between ${fmt(Math.min(...tl.kl), 2)} and ${fmt(Math.max(...tl.kl), 2)}, and every line search accepted the full step. On the 20 test starts, sampling went from ${one(s0)} before training to ${one(sN)} after update ${snaps.length - 1}. Greedy play peaked at ${one(snaps[bestG].greedy.mean_return)} after update ${bestG}, then fell apart: near the hanging start, \u201cno torque\u201d became its favorite, so it stopped pushing. The bottom chart shows why that is possible: every update changed the most likely torque at hundreds of states.`;

  function render(animate) {
    const snap = snaps[state.index], f = flight(snap, state.mode, state.start);
    slider.value = String(state.index);
    sel(root, '[data-snapshot-label]').textContent = state.index === 0 ? 'Before training' : `Update ${state.index} of ${snaps.length - 1} \u00b7 step ${int(snap.global_step)}`;
    modeBox.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String((i === 0) === (state.mode === 'sampled'))));
    startBox.querySelectorAll('button').forEach((b, i) => { b.setAttribute('aria-pressed', String(i === state.start)); b.style.borderBottom = `3px solid ${snap[state.mode].goal[i] ? GREEN : MUTED}`; });
    drawCharts();
    cancelAnimationFrame(state.raf);
    const last = f.th1.length - 1;
    const outcomeText = `Start ${state.start + 1}: ${f.goal ? `reached the goal in ${int(f.steps)} steps` : 'did not reach the goal in 500 steps'} (return ${one(f.return)})`;
    const outcome = sel(root, '[data-flight-outcome]');
    const progress = k => { outcome.textContent = k >= last ? outcomeText : `Start ${state.start + 1}: step ${int(k)} of the flight`; };
    const place = k => drawAcrobot(scene, f.th1[k], f.th2[k], { action: k < f.actions.length ? f.actions[k] : f.actions[f.actions.length - 1], ghosts: [k - 20, k - 15, k - 10, k - 5].filter(j => j >= 0).map(j => [f.th1[j], f.th2[j]]) });
    if (animate && !reduceMotion.matches) {
      let t0 = null;
      place(0); progress(0);
      const tick = time => { if (t0 === null) t0 = time; const k = Math.min(last, Math.floor((time - t0) / 1000 * 60)); place(k); progress(k); if (k < last) state.raf = requestAnimationFrame(tick); };
      state.raf = requestAnimationFrame(tick);
    } else { place(last); progress(last); }
    const sm = snap[state.mode];
    sel(root, '[data-flight-summary]').textContent = `${state.mode === 'sampled' ? 'Sampling' : 'Greedy play'} after ${state.index === 0 ? 'no updates' : `update ${state.index}`}: mean return ${one(sm.mean_return)} on the 20 test starts, ${sm.goals} of 20 reached the goal. ${state.mode === 'sampled' ? `Greedy: ${one(snap.greedy.mean_return)}, ${snap.greedy.goals} of 20.` : `Sampled: ${one(snap.sampled.mean_return)}, ${snap.sampled.goals} of 20.`}`;
    const probs = sel(root, '[data-start-probs]'); probs.replaceChildren();
    (snap[state.mode].flights[state.start].start_probs || snap.start_probs).forEach((p, k) => {
      const bar = html('span', { class: 'rltr-bar' }); const fill = html('i'); fill.style.width = `${p * 100}%`; fill.style.background = ACTION_COLORS[k]; bar.append(fill);
      probs.append(html('b', {}, `start ${state.start + 1}: ${ACTIONS[k]}`), bar, html('span', {}, p.toFixed(3)));
    });
  }
  render(false);
  return {
    exportFrame(index, start = 0, mode = 'sampled', frame = null, note = '') {
      stopAll(); state.index = index; state.start = start; state.mode = mode; root.dataset.exportMode = 'true';
      render(false);
      if (frame !== null) { const f = flight(snaps[index], mode, start); const k = clamp(frame, 0, f.th1.length - 1);
        sel(root, '[data-flight-outcome]').textContent = k >= f.th1.length - 1 ? `Start ${start + 1}: ${f.goal ? `reached the goal in ${int(f.steps)} steps` : 'did not reach the goal in 500 steps'} (return ${one(f.return)})` : `Start ${start + 1}: step ${int(k)} of the flight`; drawAcrobot(scene, f.th1[k], f.th2[k], { action: f.actions[Math.min(k, f.actions.length - 1)], ghosts: [k - 20, k - 15, k - 10, k - 5].filter(j => j >= 0).map(j => [f.th1[j], f.th2[j]]) }); }
      const n2 = sel(root, '[data-export-note]'); n2.hidden = !note; n2.textContent = note;
    },
    pathLength(index, start = 0, mode = 'sampled') { return angles(snaps[index][mode].flights[start].theta1, scale).length; },
    snapshots: snaps.map(s => ({ update: s.update, global_step: s.global_step, sampled: s.sampled.mean_return, greedy: s.greedy.mean_return })),
  };
}

/* ---------- Figure 4: trust-region size sweep ---------- */
function initSweep(root, data) {
  const COLORS = { 0.001: OCHRE, 0.01: BLUE, 0.1: GREEN };
  const runs = Object.values(data.runs);
  const by = d => runs.filter(r => r.max_kl === d).sort((a, b) => a.seed - b.seed);
  const svg = sel(root, '[data-sweep-chart]'), klSvg = sel(root, '[data-sweep-kl]');
  const W = 640, H = 290, L = 86, R = 12, T = 30, B = 38, lo = -520, hi = -60, n = runs[0].window_return.length;
  const X = u => L + (u + 0.5) / n * (W - L - R), Y = v => T + (hi - clamp(v, lo, hi)) / (hi - lo) * (H - T - B);
  axes(svg, { W, H, L, R, T, B, x: X, y: Y, xTicks: [[0, '1'], [11, '12'], [23, '24'], [35, '36'], [47, '48']], yTicks: [[-500, '\u2212500'], [-400, '\u2212400'], [-300, '\u2212300'], [-200, '\u2212200'], [-100, '\u2212100']], yLabel: 'training return (last 10 episodes), by update' });
  svg.append(el('line', { x1: L, x2: W - R, y1: Y(-100), y2: Y(-100), stroke: '#9bb7a3', 'stroke-dasharray': '5 4' }));
  const legend = sel(root, '[data-sweep-legend]');
  for (const d of data.deltas) {
    const rs = by(d);
    for (const r of rs) svg.append(el('path', { d: pathOf(r.window_return.map((v, i) => (v === null ? null : [X(i), Y(v)]))), fill: 'none', stroke: COLORS[d], 'stroke-width': 1.1, opacity: 0.55 }));
    const meanLine = rs[0].window_return.map((_, i) => { const vs = rs.map(r => r.window_return[i]).filter(v => v !== null); return vs.length ? [X(i), Y(vs.reduce((a, b) => a + b, 0) / vs.length)] : null; });
    svg.append(el('path', { d: pathOf(meanLine), fill: 'none', stroke: COLORS[d], 'stroke-width': 3 }));
    legend.append(legendItem(COLORS[d], `\u03b4 = ${d}`));
  }
  const H2 = 170, kmin = 1e-4, kmax = 0.1;
  const Y2 = v => T + (Math.log10(kmax) - Math.log10(clamp(v, kmin, kmax))) / (Math.log10(kmax) - Math.log10(kmin)) * (H2 - T - B);
  axes(klSvg, { W, H: H2, L, R, T, B, x: X, y: Y2, xTicks: [[0, '1'], [23, '24'], [47, '48']], yTicks: [[1e-4, '0.0001'], [1e-3, '0.001'], [1e-2, '0.01'], [1e-1, '0.1']], yLabel: 'real KL per update (log scale)' });
  for (const d of data.deltas) {
    klSvg.append(el('line', { x1: L, x2: W - R, y1: Y2(d), y2: Y2(d), stroke: COLORS[d], 'stroke-dasharray': '5 4', opacity: 0.8 }));
    for (const r of by(d)) r.kl.forEach((v, i) => klSvg.append(el('circle', { cx: X(i), cy: Y2(v), r: 2, fill: COLORS[d], opacity: 0.7 })));
  }
  const tbody = sel(root, '[data-sweep-table] tbody');
  const med = xs => { const s = [...xs].sort((a, b) => a - b); return (s[Math.floor((s.length - 1) / 2)] + s[Math.floor(s.length / 2)]) / 2; };
  for (const d of data.deltas) {
    const rs = by(d), tr = html('tr');
    const sm = rs.map(r => r.final_sampled.mean_return), gm = rs.map(r => r.final_greedy.mean_return);
    const kls = rs.flatMap(r => r.kl);
    const cell = vals => { const td = html('td', {}, one(vals.reduce((a, b) => a + b, 0) / vals.length)); td.append(html('small', {}, vals.map(one).join(' \u00b7 '))); return td; };
    tr.append(html('td', {}, String(d)), cell(sm), cell(gm), html('td', {}, fmt(med(kls), 2)));
    tbody.append(tr);
  }
  const back = runs.reduce((s, r) => s + r.line_search_steps.filter(x => x > 1).length, 0), total = runs.reduce((s, r) => s + r.line_search_steps.length, 0);
  sel(root, '[data-sweep-caption]').textContent = `Dashed lines in the lower chart are the three bounds. Seeds 0, 1 and 2 for each bound; the δ = 0.01, seed 0 run is the recorded run of Figures 2 and 3.`;
  sel(root, '[data-sweep-copy]').textContent = `Final policies on 100 held-out episodes, averaged over the three seeds, with each seed below the mean. Real KL is the median over all accepted updates. Only ${back} of the ${int(total)} updates needed the line search to shrink its step, so here the bound, not the line search, set the size of ${back ? 'all but that one' : 'every step'}.`;
  return { runs: runs.length };
}

/* ---------- boot ---------- */
const settle = promise => promise.then(value => ({ value }), error => ({ error }));
function showFailure(root, error) {
  root.append(html('p', { class: 'rltr-fallback' }, 'This figure could not load its recorded data. The text describes the same numbers.'));
  console.error(`${root.id}:`, error);
}
async function boot() {
  const api = {};
  window.TRPOPilot = api;
  let failures = 0;
  const run = (root, init) => { try { return init(); } catch (error) { failures += 1; showFailure(root, error); return undefined; } };
  const labRoot = sel(document, '[data-trpo-lab]');
  const updateRoot = sel(document, '[data-trpo-update]'), trainingRoot = sel(document, '[data-trpo-training]'), sweepRoot = sel(document, '[data-trpo-sweep]');
  if (labRoot) run(labRoot, () => initLab(labRoot));
  const roots = [updateRoot, trainingRoot, sweepRoot];
  const results = await Promise.all(roots.map(root => (root ? settle(loadJSON(root.dataset.src)) : Promise.resolve(null))));
  const inits = [initUpdate, initTraining, initSweep], names = ['update', 'training', 'sweep'];
  roots.forEach((root, i) => {
    const result = results[i];
    if (!root || !result) return;
    if (result.error) { failures += 1; showFailure(root, result.error); return; }
    api[names[i]] = run(root, () => inits[i](root, result.value));
  });
  document.documentElement.dataset.trpoReady = failures ? 'partial' : 'true';
}
boot();
