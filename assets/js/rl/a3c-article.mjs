/*
 * Controller for the A3C post (RL From Zero, Part 3).
 * Figure 1 runs the policy-gradient lab in the browser. Figures 2 to 4 draw values
 * recorded from a real A3C training run of the repository's code.
 */
import { ACTIONS, ACTION_SHORT, LANDER, landerPolygon, runPolicyGradientLab, formatValue as fmt } from './a3c-core.mjs';

const NS = 'http://www.w3.org/2000/svg';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const int = n => Math.round(n).toLocaleString('en-US');
const pct = (x, d = 0) => `${(x * 100).toFixed(d)}%`;
const one = x => x.toFixed(1).replace('-', '\u2212');
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const ACTION_COLORS = ['#8d99a6', '#2356a8', '#996418', '#39754d'];
const WORKER_COLORS = ['#2356a8', '#39754d', '#996418', '#56616e'];
const OUTCOME = {
  pad: { label: 'Landed on the pad', short: 'on pad', color: '#39754d' },
  landed: { label: 'Landed off the pad', short: 'off pad', color: '#7d93b2' },
  crash: { label: 'Crashed', short: 'crash', color: '#996418' },
  'flew-off': { label: 'Flew off the screen', short: 'flew off', color: '#b7c1cc' },
  timeout: { label: 'Still flying at the 1,000-step limit', short: 'timeout', color: '#56616e' },
};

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
const int32 = base64 => { const b = bytes(base64); return new Int32Array(b.buffer, b.byteOffset, b.byteLength / 4); };
const mean = xs => xs.reduce((a, b) => a + b, 0) / xs.length;

/* ---------- LunarLander scene ---------- */
const sx = x => x * LANDER.scale;
const sy = y => 400 - y * LANDER.scale;
const pts = list => list.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ');

function drawTerrain(svg, terrain, helipad) {
  svg.append(el('polygon', { points: pts([...terrain, [LANDER.width, 0], [0, 0]]), fill: '#eef1f4', stroke: '#8d99a6', 'stroke-width': 1.5 }));
  for (const x of helipad.slice(0, 2)) {
    const top = sy(helipad[2]) - 50;
    svg.append(el('line', { x1: sx(x), x2: sx(x), y1: sy(helipad[2]), y2: top, stroke: '#56616e', 'stroke-width': 1.5 }));
    svg.append(el('path', { d: `M${sx(x)},${top} l0,10 l25,-5 z`, fill: '#996418' }));
  }
}
function local(x, y, angle, px, py) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [x + (px / 30) * c - (py / 30) * s, y + (px / 30) * s + (py / 30) * c];
}
// Leg polygons measured from Gymnasium's Box2D bodies with the lander at rest, in its own frame and pixels.
const LEG_RIGHT = [[25.7, -18.4], [29.5, -17.1], [24.1, -2.0], [20.3, -3.35]];
const LEG_LEFT = LEG_RIGHT.map(([px, py]) => [-px, py]);
function groundFrom(terrain) {
  return x => {
    for (let i = 1; i < terrain.length; i += 1) {
      const [x0, y0] = terrain[i - 1], [x1, y1] = terrain[i];
      if (x <= x1 || i === terrain.length - 1) return y0 + clamp((x - x0) / ((x1 - x0) || 1), 0, 1) * (y1 - y0);
    }
    return terrain[0][1];
  };
}
function drawLander(svg, x, y, angle, action = 0, { scale = 1, ground = null } = {}) {
  const g = el('g', { 'data-lander': '' });
  for (const leg of [LEG_LEFT, LEG_RIGHT]) {
    // A leg pressed into the ground compresses: no vertex is drawn below the terrain.
    const corners = leg.map(p => { const [wx, wy] = local(x, y, angle, ...p); return [wx, ground ? Math.max(wy, ground(wx)) : wy]; });
    g.append(el('polygon', { points: pts(corners), fill: '#1d2733', stroke: '#1d2733', 'stroke-width': 0.8 * scale, 'stroke-linejoin': 'round' }));
  }
  const flame = action === 2 ? [[-5, -11], [5, -11], [0, -25]] : action === 1 ? [[-17, 9], [-17, 3], [-27, 6]] : action === 3 ? [[17, 9], [17, 3], [27, 6]] : null;
  if (flame) g.append(el('polygon', { points: pts(flame.map(p => local(x, y, angle, ...p))), fill: '#996418', opacity: 0.9 }));
  g.append(el('polygon', { points: pts(landerPolygon(x, y, angle)), fill: '#ffffff', stroke: '#1d2733', 'stroke-width': 1.6 * scale, 'stroke-linejoin': 'round' }));
  svg.append(g);
  return g;
}
// A small ochre arrow at the edge of the scene when the craft is outside it.
function offscreenMarker(svg, x, y) {
  const px = sx(x), py = sy(y), minX = -20, maxX = 620, minY = -70, maxY = 400;
  if (px >= minX && px <= maxX && py >= minY) return null;
  const cx = clamp(px, minX + 16, maxX - 16), cy = clamp(py, minY + 16, maxY - 16);
  const dir = py < minY ? 'up' : px < minX ? 'left' : 'right';
  const d = dir === 'up' ? `M${cx - 10},${cy + 7} L${cx},${cy - 9} L${cx + 10},${cy + 7} Z`
    : dir === 'left' ? `M${cx + 7},${cy - 10} L${cx - 9},${cy} L${cx + 7},${cy + 10} Z` : `M${cx - 7},${cy - 10} L${cx + 9},${cy} L${cx - 7},${cy + 10} Z`;
  const g = el('g', { 'data-offscreen': dir });
  g.append(el('path', { d, fill: '#996418' }));
  const upAnchor = cx < minX + 160 ? 'start' : cx > maxX - 160 ? 'end' : 'middle';
  const upX = upAnchor === 'start' ? cx - 10 : upAnchor === 'end' ? cx + 10 : cx;
  g.append(el('text', { x: dir === 'left' ? cx + 16 : dir === 'right' ? cx - 16 : upX, y: dir === 'up' ? cy + 34 : cy + 6, 'text-anchor': dir === 'left' ? 'start' : dir === 'right' ? 'end' : upAnchor, class: 'rla3-note' },
    dir === 'up' ? 'above the screen' : 'off the screen'));
  svg.append(g);
  return g;
}
function drawPath(svg, path, attrs) {
  if (path.length < 2) return;
  svg.append(el('polyline', { points: pts(path.map(p => [p[0], p[1]])), fill: 'none', ...attrs }));
}

/* ---------- Figure 1: policy-gradient lab ---------- */
const LAB_BASELINES = [{ label: 'No baseline', value: false }, { label: 'Learned baseline (critic)', value: true }];
const LAB_STEPS = [{ label: 'Small steps (0.05)', value: 0.05 }, { label: 'Large steps (0.4)', value: 0.4 }];
const LAB_ENTROPY = [0, 0.05, 0.15, 0.3].map(v => ({ label: v ? `Entropy bonus ${v}` : 'No entropy bonus', value: v }));
const LAB_ROWS = [
  { name: 'No baseline, small steps', baseline: false, step: 0.05, entropy: 0 },
  { name: 'Baseline, small steps', baseline: true, step: 0.05, entropy: 0 },
  { name: 'Baseline, large steps', baseline: true, step: 0.4, entropy: 0 },
  { name: 'Baseline, large steps, entropy 0.3', baseline: true, step: 0.4, entropy: 0.3 },
];
function labRun({ baseline, step, entropy }, seed) {
  const run = runPolicyGradientLab({ learners: 40, updates: 600, lr: step, criticLr: 0.05, entropyCoef: entropy, useBaseline: baseline, seed, every: 5 });
  const stuck = run.finals.filter(p => Math.max(...p) > 0.95 && p.indexOf(Math.max(...p)) !== run.best).length;
  return { ...run, stuck };
}
function initLab(root) {
  const state = { baseline: false, step: 0.05, entropy: 0, seed: 3 };
  const groups = [
    ['[data-lab-baseline]', LAB_BASELINES, 'baseline'], ['[data-lab-step]', LAB_STEPS, 'step'], ['[data-lab-entropy]', LAB_ENTROPY, 'entropy'],
  ];
  for (const [selector, options, key] of groups) {
    const box = root.querySelector(selector);
    for (const option of options) {
      const button = html('button', { type: 'button', 'aria-pressed': 'false' }, option.label);
      button.addEventListener('click', () => { state[key] = option.value; render(); });
      box.append(button);
    }
  }
  root.querySelector('[data-action="seed"]').addEventListener('click', () => { state.seed += 1; render(); });
  const svg = root.querySelector('[data-lab-chart]');
  const W = 720, H = 400, L = 84, R = 12, T = 44, B = 46;
  const px = u => L + u / 600 * (W - L - R), py = p => T + (1 - p) * (H - T - B);
  function render() {
    for (const [selector, options, key] of groups) {
      root.querySelectorAll(`${selector} button`).forEach((button, i) => button.setAttribute('aria-pressed', String(options[i].value === state[key])));
    }
    const run = labRun(state, state.seed);
    svg.replaceChildren();
    svg.append(el('rect', { x: L, y: T, width: W - L - R, height: H - T - B, class: 'rla3-axis' }));
    for (const p of [0, 0.25, 0.5, 0.75, 1]) {
      svg.append(el('line', { x1: L - 5, x2: L, y1: py(p), y2: py(p), class: 'rla3-axis' }));
      svg.append(el('text', { x: L - 9, y: py(p) + 5, 'text-anchor': 'end', class: 'rla3-tick' }, fmt(p)));
    }
    svg.append(el('line', { x1: L, x2: W - R, y1: py(1 / 3), y2: py(1 / 3), stroke: '#8d99a6', 'stroke-dasharray': '3 5' }));

    for (const u of [0, 200, 400, 600]) svg.append(el('text', { x: px(u), y: H - B + 24, 'text-anchor': u ? (u === 600 ? 'end' : 'middle') : 'start', class: 'rla3-tick' }, u === 600 ? '600 updates' : String(u)));
    svg.append(el('text', { x: L, y: T - 14, 'text-anchor': 'start', class: 'rla3-label' }, 'Probability of the best choice'));
    const path = curve => curve.map((p, i) => `${i ? 'L' : 'M'}${px(i * run.every).toFixed(1)},${py(p).toFixed(1)}`).join('');
    for (const curve of run.curves) svg.append(el('path', { d: path(curve), fill: 'none', stroke: '#9fb3cf', 'stroke-width': 1, opacity: 0.55 }));
    svg.append(el('path', { d: path(run.meanCurve), fill: 'none', stroke: '#2356a8', 'stroke-width': 2.6 }));
    // Both labels sit at the right end, on opposite sides of their lines, so they never overlap.
    const finalMean = run.meanCurve[run.meanCurve.length - 1], above = finalMean >= 1 / 3;
    svg.append(el('text', { x: W - R - 6, y: py(1 / 3) + (above ? 30 : -10), 'text-anchor': 'end', class: 'rla3-note' }, 'even split'));
    svg.append(el('text', { x: W - R - 6, y: py(finalMean) + (above ? -10 : 30), 'text-anchor': 'end', class: 'rla3-note', fill: '#173f78' }, 'average of 40'));
    root.querySelector('[data-lab-count]').textContent = `${run.preferBest} of 40 learners prefer the best choice`;
    const lines = [];
    lines.push(state.baseline
      ? 'The critic learns what this situation usually pays, about −10, and each update uses the reward minus that. Only better-than-expected choices are pushed up. Same math, far less noise.'
      : 'Every reward here is about −10, so without a baseline every update pushes the sampled choice down, the best one included. Each step is large and mostly noise.');
    if (!state.baseline) lines.push(`Noise alone got ${run.stuck} learners stuck on a worse choice.`);
    else if (state.step === 0.4) lines.push(state.entropy ? `The entropy bonus pulls the probabilities back toward an even split, so fewer learners commit too early: ${run.stuck} got stuck on a worse choice.` : `With large steps, an early lucky streak can push one choice near certainty before the others are tried enough: ${run.stuck} learners got stuck on a worse choice.`);
    else if (state.entropy) lines.push('With small steps there is little early commitment to undo, so the entropy bonus mostly keeps the policy a little more random.');
    root.querySelector('[data-lab-copy]').textContent = lines.join(' ');
    const body = root.querySelector('[data-lab-table] tbody');
    body.replaceChildren();
    for (const row of LAB_ROWS) {
      const r = labRun(row, state.seed);
      const current = row.baseline === state.baseline && row.step === state.step && row.entropy === state.entropy;
      const tr = html('tr', { class: current ? 'is-current' : '' });
      tr.append(html('td', {}, row.name), html('td', {}, `${r.preferBest}/40`), html('td', {}, `${r.stuck}/40`));
      body.append(tr);
    }
    root.querySelector('[data-lab-seed]').textContent = `Seed ${state.seed}. "Stuck" means the probability of a worse choice passed 0.95. Counts change with the seed; the pattern holds.`;
  }
  render();
}

/* ---------- Figure 2: one recorded update ---------- */
const PHASES = ['Collect', 'Returns', 'Advantages', 'Loss', 'Push', 'Effect'];
const PHASE_MS = [3200, 3000, 3600, 3400, 3400, 4600];
function updateNote(u) {
  const o = u.episode_outcome;
  switch (u.key) {
    case 'first-update': return `Update 1: worker ${u.worker} pushed first, ${u.global_step} steps into the run. The network was untrained, so every action had a probability near 0.25.`;
    case 'first-crash': return `Update ${int(u.version)}: worker ${u.worker}'s rollout ended when the lander ${o.crash && o.out_of_bounds ? 'crashed at the edge of the screen' : o.out_of_bounds ? 'left the screen' : 'crashed'}, at step ${o.length} of its episode (native return ${fmt(o.native_return)}).`;
    case 'first-pad-landing': return `Update ${int(u.version)}, at step ${int(u.global_step)}: the first time in this run the lander settled on the pad. These are the episode's last ${u.steps.length} steps, resting on the ground before the +100 landing reward.`;
    default: return `Update ${int(u.version)}, at step ${int(u.global_step)}: a crash later in training, at step ${o.length} of its episode.`;
  }
}
function initUpdate(root, data, timeline) {
  const q = sel => root.querySelector(sel);
  const scene = q('[data-update-scene] svg'), strip = q('[data-update-strip] svg');
  const state = { update: 0, phase: 0, tracked: data.updates[0].steps.length - 1, timer: null };
  const chips = q('[data-update-chips]');
  data.updates.forEach((u, i) => {
    const button = html('button', { type: 'button', 'aria-pressed': 'false' });
    button.append(document.createTextNode(u.label), html('small', {}, `update ${int(u.version)}`));
    button.addEventListener('click', () => { stop(); state.update = i; state.phase = 0; state.tracked = u.steps.length - 1; render(); });
    chips.append(button);
  });
  root.querySelectorAll('[data-phase]').forEach(b => b.addEventListener('click', () => { stop(); state.phase = Number(b.dataset.phase); render(); }));
  const controls = q('[data-update-controls]');
  controls.querySelector('[data-action="previous"]').addEventListener('click', () => { stop(); state.phase = Math.max(0, state.phase - 1); render(); });
  controls.querySelector('[data-action="next"]').addEventListener('click', () => { stop(); state.phase = Math.min(5, state.phase + 1); render(); });
  controls.querySelector('[data-action="track"]').addEventListener('click', () => { const n = data.updates[state.update].steps.length; state.tracked = (state.tracked + 1) % n; render(); });
  const playButton = controls.querySelector('[data-action="play"]');
  playButton.addEventListener('click', () => (state.timer ? stop() : play()));
  function play() {
    if (state.phase === 5) state.phase = 0;
    playButton.textContent = 'Pause';
    render();
    const advance = () => { if (state.phase >= 5) { stop(); return; } state.phase += 1; render(); state.timer = setTimeout(advance, PHASE_MS[state.phase]); };
    state.timer = setTimeout(advance, PHASE_MS[state.phase]);
  }
  function stop() { clearTimeout(state.timer); state.timer = null; playButton.textContent = 'Play this update'; }

  function render() {
    const u = data.updates[state.update], phase = state.phase, n = u.steps.length, t = clamp(state.tracked, 0, n - 1);
    chips.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === state.update)));
    q('[data-update-note]').textContent = updateNote(u);
    root.querySelectorAll('[data-phase]').forEach(b => {
      const i = Number(b.dataset.phase);
      b.classList.toggle('is-current', i === phase);
      b.classList.toggle('is-done', i < phase);
      b.setAttribute('aria-current', i === phase ? 'step' : 'false');
    });
    // Scene: the episode so far, the rollout, and the lander at the tracked step.
    scene.replaceChildren();
    drawTerrain(scene, u.terrain, u.helipad);
    const rollout = u.steps.map(s => [s.x, s.y]);
    const before = u.path_before.length ? [...u.path_before, rollout[0]] : [];
    drawPath(scene, [[u.start[0], u.start[1]], ...before], { stroke: '#b7c1cc', 'stroke-width': 1.6 });
    drawPath(scene, rollout, { stroke: '#1d2733', 'stroke-width': 2.2 });
    u.steps.forEach((s, i) => scene.append(el('circle', { cx: sx(s.x), cy: sy(s.y), r: i === t ? 6 : 3.6, fill: ACTION_COLORS[s.a], stroke: i === t ? '#1d2733' : '#ffffff', 'stroke-width': i === t ? 2 : 1 })));
    const s = u.steps[t];
    drawLander(scene, s.x, s.y, s.angle, s.a, { ground: groundFrom(u.terrain) });
    offscreenMarker(scene, s.x, s.y);
    scene.append(el('text', { x: 10, y: 390, class: 'rla3-note' }, `Worker ${u.worker} · steps ${int(u.episode_step_first)} to ${int(u.episode_step_first + n - 1)} of its episode`));
    // Strip: the quantity this phase is about, per step.
    drawStrip(u, phase, t);
    q('[data-update-caption]').textContent = stripCaption(phase, u);
    // Text.
    const title = q('[data-step-title]'), copy = q('[data-step-copy]'), numbers = q('[data-numbers]');
    numbers.replaceChildren();
    title.textContent = `${phase + 1} · ${PHASES[phase]}`;
    const a = s.a, R = u.returns[t], V = u.values_local[t];
    const advs = u.advantages, m = mean(advs), sd = Math.sqrt(mean(advs.map(x => (x - m) ** 2)));
    if (phase === 0) {
      copy.textContent = `Worker ${u.worker} flew ${n} steps with its own copy of the network, ${u.sync_version === 0 ? 'made at the start, before any update' : `refreshed after update ${int(u.sync_version)}`}. At each step it sampled an action from the policy's probabilities, so exploration is part of the policy itself. Its rewards are LunarLander's native rewards times 0.01.`;
      numbers.append(probTable(u.probs_local[t], a, `Step ${t + 1} of ${n}`), arith(`sampled: <b>${ACTIONS[a].toLowerCase()}</b> · native reward ${fmt(s.native)} · learning reward ${fmt(s.r)}`));
    } else if (phase === 1) {
      const last = t === n - 1;
      copy.textContent = (u.terminal ? 'The rollout ended with a true termination, so nothing follows its last step: that return is just its reward. ' : `The episode goes on after step ${n}, so the critic's estimate of the next state, ${fmt(u.bootstrap)}, stands in for everything after it. `) + 'Each earlier return adds its reward to 0.99 times the next one.';
      const next = last ? (u.terminal ? 0 : u.bootstrap) : u.returns[t + 1];
      const nextName = last ? (u.terminal ? '0 (terminal)' : `V(s<sub>${n + 1}</sub>)`) : `R<sub>${t + 2}</sub>`;
      numbers.append(arith(`R<sub>${t + 1}</sub> = r<sub>${t + 1}</sub> + 0.99 × ${nextName}<br>= ${fmt(s.r)} + 0.99 × (${fmt(next)})<br>= <b>${fmt(R)}</b>`));
    } else if (phase === 2) {
      const same = advs.every(x => x < 0) ? 'negative' : advs.every(x => x > 0) ? 'positive' : null;
      copy.textContent = `The critic, the second head of the same network, predicted V(s) for each step. The advantage is how much better the return turned out than that prediction. This recipe then rescales the ${n} advantages to mean 0 and spread 1, so the update compares the steps of this rollout with each other.` + (same ? ` Here all ${n} raw advantages are ${same}; after rescaling, ${same === 'negative' ? 'the least-bad steps count as positive' : 'the steps that beat expectations least count as negative'}.` : '');
      numbers.append(arith(`A<sub>${t + 1}</sub> = R − V(s) = ${fmt(R)} − (${fmt(V)}) = <b>${fmt(advs[t])}</b><br>rescaled = (A − mean) / spread<br>= (${fmt(advs[t])} − (${fmt(m)})) / ${fmt(sd)} = <b>${fmt(u.normalized[t])}</b>`));
    } else if (phase === 3) {
      const st = u.stats;
      copy.textContent = 'Three terms, each averaged over the rollout. The actor term raises the log-probability of steps with a positive rescaled advantage and lowers the rest. The critic term pulls V toward the returns. The entropy bonus rewards keeping options open.';
      numbers.append(arith(`actor = −mean(Â × log π(a|s)) = ${fmt(st.policy_loss, 5)}<br>critic = mean((V − R)²) = ${fmt(st.value_loss, 5)}<br>entropy = mean(H) = ${fmt(st.entropy, 5)}<br>L = ${fmt(st.policy_loss, 4)} + 0.01 × ${fmt(st.value_loss, 5)} − ${fmt(u.entropy_coef, 4)} × ${fmt(st.entropy, 5)} = <b>${fmt(st.total_loss, 4)}</b>`));
    } else if (phase === 4) {
      copy.textContent = `The worker computed its gradient on its own copy, then took the shared lock and applied it to the shared network with shared Adam: learning rate ${fmt(u.lr, 3)}, gradient norm ${fmt(u.grad_norm, 3)} (the clip is 40). ${u.sync_version === 0 ? 'Its copy was the starting network, and' : `Since its refresh after update ${int(u.sync_version)},`} other workers had pushed ${u.staleness} update${u.staleness === 1 ? '' : 's'}. It then copied the new shared weights and began its next rollout.`;
      numbers.append(arith(`${u.sync_version === 0 ? 'copy made at the start' : `copy refreshed after update ${int(u.sync_version)}`}<br>other workers' pushes since: <b>${u.staleness}</b><br>this push becomes update <b>${int(u.version)}</b>`));
    } else {
      copy.textContent = effectCopy(u);
      numbers.append(effectTable(u), arith(`critic: mean V over the rollout ${fmt(u.value_before_mean)} → <b>${fmt(u.value_after_mean)}</b> (returns averaged ${fmt(u.return_mean)})`));
    }
    q('[data-update-live]').textContent = `${u.label}, step ${phase + 1} of 6: ${PHASES[phase]}. Tracking step ${t + 1} of ${n}.`;
  }
  function stripCaption(phase, u) {
    switch (phase) {
      case 0: return 'Bars: the probabilities of the four actions at each step, from the worker\u2019s copy. The outlined segment is the action it sampled. Colors: gray none, blue left engine, ochre main engine, green right engine.';
      case 1: return 'Bars: the return R at each step, built backward from the end of the rollout. Dots: the learning reward r.';
      case 2: return 'Top row: raw advantages R − V. Bottom row: the same advantages rescaled to mean 0 and spread 1. Blue is positive, ochre negative.';
      case 3: return 'Bars: each step\u2019s term in the actor loss, −Â × log π(a|s). Because log π is negative, its sign follows Â: blue steps are made more likely, ochre ones less likely.';
      case 4: return `Pushes to the shared network around this update, by worker. The bracket spans from the worker\u2019s last refresh to its push.`;
      default: return 'Bars: the change in the probability of the action taken at each step, from just before this push to just after it, in percentage points.';
    }
  }
  function drawStrip(u, phase, t) {
    strip.replaceChildren();
    const n = u.steps.length, W = 600, H = 150, L = 8, R = 8, top = 10, bottom = 140;
    const bw = (W - L - R) / n;
    const bx = i => L + i * bw;
    if (phase === 4 && timeline) {
      const lo = Math.max(1, u.sync_version - 2), hi = Math.min(timeline.count, u.version + 3);
      const span = hi - lo + 1, cw = (W - 70) / span;
      const lx = v => 64 + (v - lo + 0.5) * cw, ly = w => 22 + w * 30;
      for (let w = 0; w < 4; w += 1) strip.append(el('text', { x: 4, y: ly(w) + 5, class: 'rla3-tick' }, `worker ${w}`));
      for (let v = lo; v <= hi; v += 1) {
        const w = timeline.worker[v - 1];
        strip.append(el('circle', { cx: lx(v), cy: ly(w), r: v === u.version ? 7 : 5, fill: WORKER_COLORS[w], stroke: v === u.version ? '#1d2733' : '#fff', 'stroke-width': v === u.version ? 2 : 1 }));
      }
      const y = ly(u.worker) + 14;
      strip.append(el('path', { d: `M${lx(u.sync_version)},${y - 6} L${lx(u.sync_version)},${y} L${lx(u.version)},${y} L${lx(u.version)},${y - 6}`, fill: 'none', stroke: '#1d2733', 'stroke-width': 1.4 }));
      return;
    }
    if (phase === 0) {
      u.probs_local.forEach((p, i) => {
        let y = bottom;
        p.forEach((v, k) => {
          const h = v * (bottom - top);
          strip.append(el('rect', { x: bx(i) + 1, y: y - h, width: bw - 2, height: h, fill: ACTION_COLORS[k], opacity: k === u.steps[i].a ? 1 : 0.28, stroke: k === u.steps[i].a ? '#1d2733' : 'none', 'stroke-width': 1.2 }));
          y -= h;
        });
      });
    } else {
      let rows;
      if (phase === 1) rows = [{ values: u.returns, dots: u.steps.map(s => s.r) }];
      else if (phase === 2) rows = [{ values: u.advantages }, { values: u.normalized, floor: 1 }];
      else if (phase === 3) rows = [{ values: u.normalized.map((a, i) => -a * u.log_probs[i]) }];
      else rows = [{ values: u.own_change.map(x => x * 100), floor: 0.5 }];
      const rh = (bottom - top) / rows.length;
      rows.forEach((row, r) => {
        const all = [...row.values, ...(row.dots || [])];
        const maxAbs = Math.max(row.floor || 1e-9, ...all.map(Math.abs));
        const mid = top + r * rh + rh / 2, half = rh / 2 - 6;
        strip.append(el('line', { x1: L, x2: W - R, y1: mid, y2: mid, stroke: '#b7c1cc' }));
        row.values.forEach((v, i) => {
          const h = Math.abs(v) / maxAbs * half;
          strip.append(el('rect', { x: bx(i) + 2, y: v >= 0 ? mid - h : mid, width: bw - 4, height: Math.max(1, h), fill: v >= 0 ? '#2356a8' : '#996418', opacity: i === t ? 1 : 0.65 }));
        });
        (row.dots || []).forEach((v, i) => strip.append(el('circle', { cx: bx(i) + bw / 2, cy: mid - v / maxAbs * half, r: 2.6, fill: '#1d2733' })));
      });
    }
    strip.append(el('rect', { x: bx(t), y: top - 6, width: bw, height: bottom - top + 12, fill: 'none', stroke: '#1d2733', 'stroke-width': 1, 'stroke-dasharray': '2 3' }));
  }
  function probTable(probs, chosen, caption) {
    const table = html('table');
    table.innerHTML = `<thead><tr><th>${caption}</th>${ACTION_SHORT.map(name => `<th>${name}</th>`).join('')}</tr></thead>`;
    const row = html('tr');
    row.append(html('td', {}, 'π(a | s)'));
    probs.forEach((p, k) => row.append(html('td', { class: k === chosen ? 'is-pick' : '' }, fmt(p, 3))));
    const body = html('tbody'); body.append(row); table.append(body);
    return table;
  }
  function effectCopy(u) {
    const acts = u.per_action.filter(x => x.count > 0);
    const consistent = acts.filter(x => Math.sign(x.mean_change) === Math.sign(x.mean_normalized)).length;
    if (acts.length === 1) {
      const only = acts[0];
      return `Every step chose "${ACTIONS[only.action].toLowerCase()}" from the same resting state, so its rescaled advantages average to zero: the actor learns almost nothing from this rollout (${fmt(only.mean_change * 100, 2)} points). The critic does learn: its value for these states rose toward the returns.`;
    }
    if (u.key === 'first-update') return `In this first update, each action moved the way its average rescaled advantage asked, ${consistent} of ${acts.length}. The starting states are so alike that the network changed each action's probability almost everywhere at once.`;
    if (consistent <= acts.length / 2) return `Here the probabilities moved against the rollout's advantages for ${acts.length - consistent} of ${acts.length} actions. Two things can outweigh one rollout: shared Adam's step follows a running average of recent gradients from all four workers, and the entropy bonus pulls the most likely action down. This run does not separate the two. Across the run, about two thirds of actions moved the way their advantage asked.`;
    return `${consistent} of ${acts.length} actions moved the way their average rescaled advantage asked. The steps share one network, and Adam's step also carries recent gradients from the other workers, so not every action follows its own rollout.`;
  }
  function effectTable(u) {
    const box = html('div', { class: 'rla3-effect' });
    box.append(html('span', { class: 'rla3-head-cell' }, 'Action'), html('span', { class: 'rla3-head-cell' }, 'Average rescaled advantage'), html('span', { class: 'rla3-head-cell' }, 'Change in probability'));
    // Floors: rescaled advantages have a spread of 1, and half a point is a small change in probability.
    const maxAdv = Math.max(1, ...u.per_action.filter(x => x.count).map(x => Math.abs(x.mean_normalized)));
    const maxChg = Math.max(0.005, ...u.per_action.map(x => Math.abs(x.mean_change)));
    for (const x of u.per_action) {
      box.append(html('span', {}, `${ACTION_SHORT[x.action]}${x.count ? ` ×${x.count}` : ''}`));
      box.append(diverging(x.count ? x.mean_normalized / maxAdv : 0, x.count ? fmt(x.mean_normalized, 2) : 'not taken'));
      box.append(diverging(x.mean_change / maxChg, `${x.mean_change >= 0 ? '+' : ''}${fmt(x.mean_change * 100, 2)} pts`));
    }
    return box;
  }
  function diverging(v, label) {
    const bar = html('span', { class: 'rla3-diverge' });
    const fill = html('i'); const w = Math.abs(v) * 48;
    fill.style.background = v >= 0 ? '#2356a8' : '#996418';
    fill.style.left = v >= 0 ? '50%' : `${50 - w}%`; fill.style.width = `${w}%`;
    const text = html('em', {}, label); text.style[v >= 0 ? 'left' : 'right'] = '4px';
    bar.append(fill, text);
    return bar;
  }
  function arith(content) { const box = html('div', { class: 'rla3-arith' }); box.innerHTML = content; return box; }

  render();
  return {
    exportFrame(updateIndex, phase, tracked = null, note = '') {
      stop();
      state.update = updateIndex; state.phase = phase;
      state.tracked = tracked ?? data.updates[updateIndex].steps.length - 1;
      root.dataset.exportMode = 'true';
      const label = q('[data-export-note]'); label.hidden = !note; label.textContent = note;
      render();
    },
    updates: data.updates.map(u => ({ key: u.key, version: u.version, steps: u.steps.length })),
  };
}

/* ---------- Figure 3: asynchrony ---------- */
function initAsync(root, data) {
  const tl = data.timeline;
  const worker = bytes(tl.worker), staleness = int16(tl.staleness), steps = int32(tl.global_step);
  const timeline = { count: tl.count, worker, staleness, steps };
  const lanes = root.querySelector('[data-async-lanes]');
  const windows = [
    { label: 'The first 60 updates', from: 1 },
    { label: 'The middle of the run', from: Math.floor(tl.count / 2) - 29 },
    { label: 'The last 60 updates', from: tl.count - 59 },
  ];
  const state = { window: 0, selected: 30 };
  const chips = root.querySelector('[data-async-chips]');
  windows.forEach((w, i) => {
    const b = html('button', { type: 'button', 'aria-pressed': 'false' }, w.label);
    b.addEventListener('click', () => { state.window = i; state.selected = 30; render(); });
    chips.append(b);
  });
  const W = 960, H = 250, L = 86, R = 14, T = 20;
  function render() {
    chips.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === state.window)));
    const from = windows[state.window].from, count = 60, cw = (W - L - R) / count;
    const x = v => L + (v - from + 0.5) * cw, y = w => T + 22 + w * 44;
    lanes.replaceChildren();
    for (let w = 0; w < 4; w += 1) {
      lanes.append(el('text', { x: 6, y: y(w) + 5, class: 'rla3-label' }, `Worker ${w}`));
      lanes.append(el('line', { x1: L, x2: W - R, y1: y(w), y2: y(w), stroke: '#e4e8ed' }));
    }
    const sel = from + state.selected;
    for (let v = from; v < from + count; v += 1) {
      const w = worker[v - 1];
      const dot = el('circle', { cx: x(v), cy: y(w), r: v === sel ? 7.5 : 5.5, fill: WORKER_COLORS[w], stroke: v === sel ? '#1d2733' : '#fff', 'stroke-width': v === sel ? 2 : 1, tabindex: 0, role: 'button', 'aria-label': `Update ${v} by worker ${w}` });
      const pick = () => { state.selected = v - from; render(); };
      dot.addEventListener('click', pick);
      dot.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      lanes.append(dot);
    }
    const w = worker[sel - 1], s = staleness[sel - 1], sync = sel - 1 - s;
    const by = y(w) + 18;
    if (sync >= from - 1) {
      lanes.append(el('path', { d: `M${x(Math.max(sync, from - 0.5))},${by - 7} L${x(Math.max(sync, from - 0.5))},${by} L${x(sel)},${by} L${x(sel)},${by - 7}`, fill: 'none', stroke: '#1d2733', 'stroke-width': 1.5 }));
    }
    for (let v = from; v < from + count; v += 10) lanes.append(el('text', { x: x(v), y: H - 8, 'text-anchor': 'middle', class: 'rla3-tick' }, int(v)));
    root.querySelector('[data-async-caption]').textContent = `Update ${int(sel)}, pushed by worker ${w} at step ${int(steps[sel - 1])}: its copy was refreshed after update ${int(sync)}, so ${s} push${s === 1 ? '' : 'es'} by other workers landed in between. The bracket spans that gap.`;
  }
  render();
  // Workers at the middle of the run.
  root.querySelector('[data-snapshot-version]').textContent = int(data.snapshot_version);
  const box = root.querySelector('[data-async-workers]');
  for (const snap of data.snapshot) {
    const card = html('div', { class: 'rla3-worker' });
    const svg = el('svg', { viewBox: '-20 -70 640 470', role: 'img', 'aria-label': `Worker ${snap.worker}'s current episode` });
    drawTerrain(svg, snap.terrain, snap.helipad);
    drawPath(svg, snap.path, { stroke: WORKER_COLORS[snap.worker], 'stroke-width': 3 });
    const last = snap.path[snap.path.length - 1];
    drawLander(svg, last[0], last[1], last[2], snap.actions[snap.actions.length - 1], { scale: 1.4, ground: groundFrom(snap.terrain) });
    offscreenMarker(svg, last[0], last[1]);
    card.append(svg, html('p', {}, `Worker ${snap.worker}: step ${int(snap.episode_step)} of its episode ${int(snap.episode + 1)}`));
    box.append(card);
  }
  // Staleness histogram.
  root.querySelector('[data-async-total]').textContent = int(tl.count);
  const hist = root.querySelector('[data-async-hist]');
  const entries = Object.entries(tl.staleness_hist).map(([k, v]) => [Number(k), v]);
  const maxCount = Math.max(...entries.map(e => e[1]));
  const HW = 420, HH = 270, HL = 20, HB = 58, HT = 40, bw = (HW - HL - 20) / entries.length;
  entries.forEach(([k, v], i) => {
    const h = v / maxCount * (HH - HT - HB);
    hist.append(el('rect', { x: HL + i * bw + 6, y: HH - HB - h, width: bw - 12, height: Math.max(1, h), fill: k === 3 ? '#2356a8' : '#9fb3cf' }));
    hist.append(el('text', { x: HL + i * bw + bw / 2, y: HH - HB + 22, 'text-anchor': 'middle', class: 'rla3-tick' }, String(k)));
    hist.append(el('text', { x: HL + i * bw + bw / 2, y: HH - HB - h - 6, 'text-anchor': 'middle', class: 'rla3-tick' }, int(v)));
  });
  hist.append(el('text', { x: HW / 2, y: HH - 6, 'text-anchor': 'middle', class: 'rla3-label' }, 'Other workers\u2019 pushes in between'));
  const three = tl.staleness_hist['3'] || 0;
  root.querySelector('[data-async-hist-caption]').textContent = `${int(three)} of ${int(tl.count)} pushes (${pct(three / tl.count)}) came exactly 3 updates after the worker refreshed its copy, nearly always one from each of the other three workers. The average was ${tl.staleness_mean.toFixed(2)}. Runs B and C, recorded lightly, had shares of ${pct(data.staleness_share_3.b.three / data.staleness_share_3.b.total)} and ${pct(data.staleness_share_3.c.three / data.staleness_share_3.c.total)}.`;
  // Three runs.
  const runs = root.querySelector('[data-async-runs]');
  const RW = 960, RH = 300, RL = 84, RR = 16, RT = 16, RB = 40, lo = -300, hi = 250;
  const rx = s => RL + s / 500000 * (RW - RL - RR), ry = v => RT + (hi - clamp(v, lo, hi)) / (hi - lo) * (RH - RT - RB);
  runs.append(el('rect', { x: RL, y: RT, width: RW - RL - RR, height: RH - RT - RB, class: 'rla3-axis' }));
  for (const v of [-300, -200, -100, 0, 100, 200]) {
    runs.append(el('text', { x: RL - 8, y: ry(v) + 5, 'text-anchor': 'end', class: 'rla3-tick' }, fmt(v)));
    runs.append(el('line', { x1: RL, x2: RW - RR, y1: ry(v), y2: ry(v), stroke: v === 200 ? '#39754d' : '#eef1f4', 'stroke-dasharray': v === 200 ? '5 4' : '' }));
  }
  runs.append(el('text', { x: RW - RR - 6, y: ry(200) - 6, 'text-anchor': 'end', class: 'rla3-note', fill: '#2f6545' }, 'solved: +200'));
  for (const s of [0, 100000, 200000, 300000, 400000, 500000]) runs.append(el('text', { x: rx(s), y: RH - 14, 'text-anchor': s ? (s === 500000 ? 'end' : 'middle') : 'start', class: 'rla3-tick' }, s ? `${s / 1000}k` : '0'));
  const styles = { a: { color: '#2356a8', name: 'Run A (recorded in full; Figures 2 to 4)' }, b: { color: '#996418', name: 'Run B' }, c: { color: '#39754d', name: 'Run C' } };
  for (const [name, curve] of Object.entries(data.curves)) {
    const d = curve.mean_return.map((v, i) => (v === null ? null : [rx((i + 1) * curve.every), ry(v)])).filter(Boolean).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
    runs.append(el('path', { d, fill: 'none', stroke: styles[name].color, 'stroke-width': name === 'a' ? 2.4 : 1.8 }));
    for (const g of data.greedy[name]) runs.append(el('circle', { cx: rx(g.step), cy: ry(g.mean_return), r: 4, fill: '#fff', stroke: styles[name].color, 'stroke-width': 2 }));
  }
  const legend = root.querySelector('[data-async-runs-legend]');
  Object.values(styles).forEach(st => {
    const item = html('span'); const swatch = html('i'); swatch.style.background = st.color; item.append(swatch, document.createTextNode(st.name)); legend.append(item);
  });
  const final = data.greedy;
  root.querySelector('[data-async-runs-caption]').textContent = `Horizontal axis: training steps. Lines: average native return of the previous 100 training episodes, flown with the sampled policy. Circles: the greedy mean over 10 test starts, every 50,000 steps. At 500,000 steps the greedy means were ${one(final.a[final.a.length - 1].mean_return)}, ${one(final.b[final.b.length - 1].mean_return)} and ${one(final.c[final.c.length - 1].mean_return)}. The only difference between the runs is the order in which the workers' pushes happened to arrive. Values below −300 are drawn at −300.`;
  return timeline;
}

/* ---------- Figure 4: training explorer ---------- */
function initTraining(root, data) {
  const scene = root.querySelector('[data-training-scene] svg');
  const slider = root.querySelector('[data-training-slider]');
  const label = root.querySelector('[data-training-label]');
  const startsBox = root.querySelector('[data-training-starts]');
  const curve = root.querySelector('[data-training-curve]');
  const checkpoints = data.checkpoints;
  const bestIndex = checkpoints.reduce((b, c, i) => (c.mean_return > checkpoints[b].mean_return ? i : b), 0);
  const state = { index: bestIndex, start: 0, timer: null };
  let cancel = () => {};
  slider.max = String(checkpoints.length - 1);
  slider.value = String(state.index);
  data.seeds.forEach((seed, i) => {
    const b = html('button', { type: 'button', 'aria-pressed': 'false' }, String(i + 1));
    b.addEventListener('click', () => { state.start = i; render(true); });
    startsBox.append(b);
  });
  slider.addEventListener('input', () => { stop(); state.index = Number(slider.value); render(true); });
  const playButton = root.querySelector('[data-action="play-training"]');
  playButton.addEventListener('click', () => (state.timer ? stop() : play()));
  root.querySelector('[data-action="drive"]').addEventListener('click', () => render(true));
  function play() {
    if (state.index >= checkpoints.length - 1) state.index = 0;
    playButton.textContent = 'Pause';
    const advance = () => {
      render(false);
      if (state.index >= checkpoints.length - 1) { stop(); render(true); return; }
      state.timer = setTimeout(() => { state.index += 1; advance(); }, reduceMotion.matches ? 1400 : 700);
    };
    advance();
  }
  function stop() { clearTimeout(state.timer); state.timer = null; playButton.textContent = 'Play training'; }
  const episode = (c, i) => {
    const e = c.episodes[i];
    const xs = int16(e.x), ys = int16(e.y), as = int16(e.angle), acts = bytes(e.actions);
    return { ...e, path: Array.from(xs, (x, k) => [x / data.scales.xy, ys[k] / data.scales.xy, as[k] / data.scales.angle]), actions: acts };
  };
  function render(drive, frame = null) {
    const c = checkpoints[state.index], e = episode(c, state.start), terrain = data.terrains[String(e.seed)];
    slider.value = String(state.index);
    label.textContent = `Step ${int(c.step)}${state.index === bestIndex ? ' · best on these starts' : ''}`;
    cancel();
    scene.replaceChildren();
    drawTerrain(scene, terrain.terrain, terrain.helipad);
    const outcome = OUTCOME[e.outcome];
    drawPath(scene, e.path, { stroke: '#b7c1cc', 'stroke-width': 1.6 });
    const trail = el('polyline', { fill: 'none', stroke: outcome.color === '#b7c1cc' ? '#56616e' : outcome.color, 'stroke-width': 2.4 });
    scene.append(trail);
    let lander = null, marker = null;
    const ground = groundFrom(terrain.terrain);
    const place = k => {
      const p = e.path[k];
      trail.setAttribute('points', pts(e.path.slice(0, k + 1).map(q => [q[0], q[1]])));
      lander?.remove(); marker?.remove();
      lander = drawLander(scene, p[0], p[1], p[2], k > 0 ? e.actions[k - 1] : 0, { ground });
      marker = offscreenMarker(scene, p[0], p[1]);
    };
    const last = e.path.length - 1;
    if (frame !== null) place(clamp(frame, 0, last));
    else if (drive && !reduceMotion.matches) {
      let start = null, raf = null;
      const tick = time => { if (start === null) start = time; const k = Math.min(last, Math.floor((time - start) / 1000 * 60)); place(k); if (k < last) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      cancel = () => cancelAnimationFrame(raf);
    } else place(last);
    startsBox.querySelectorAll('button').forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === state.start));
      b.style.borderBottom = `3px solid ${OUTCOME[c.episodes[i].outcome].color}`;
    });
    root.querySelector('[data-training-outcome]').textContent = `Start ${state.start + 1}: ${outcome.label.toLowerCase()} after ${int(e.steps)} steps, native return ${fmt(e.return)}`;
    const tally = root.querySelector('[data-training-tally]');
    tally.replaceChildren();
    for (const key of Object.keys(OUTCOME)) {
      const count = c.outcomes.filter(o => o === key).length;
      if (!count) continue;
      const chip = html('span', { class: key === e.outcome ? 'is-current' : '' });
      const swatch = html('i'); swatch.style.background = OUTCOME[key].color;
      chip.append(swatch, document.createTextNode(`${count} ${OUTCOME[key].short}`));
      tally.append(chip);
    }
    root.querySelector('[data-training-summary]').textContent = `Greedy mean native return over the 10 starts: ${fmt(c.mean_return)}.`;
    const probs = root.querySelector('[data-training-probs]');
    probs.replaceChildren();
    e.start_probs.forEach((p, k) => {
      const bar = html('span', { class: 'rla3-bar' }); const fill = html('i'); fill.style.width = `${p * 100}%`; fill.style.background = ACTION_COLORS[k]; bar.append(fill);
      probs.append(html('b', {}, ACTIONS[k]), bar, html('span', {}, fmt(p, 3)));
    });
    drawCurve(c);
  }
  function drawCurve(c) {
    const W = 960, H = 170, L = 92, R = 14, T = 12, B = 30, lo = -300, hi = 260;
    const cx = s => L + s / 500000 * (W - L - R), cy = v => T + (hi - clamp(v, lo, hi)) / (hi - lo) * (H - T - B);
    curve.replaceChildren();
    curve.append(el('rect', { x: L, y: T, width: W - L - R, height: H - T - B, class: 'rla3-axis' }));
    curve.append(el('line', { x1: L, x2: W - R, y1: cy(200), y2: cy(200), stroke: '#39754d', 'stroke-dasharray': '5 4' }));
    for (const v of [-300, 0, 200]) curve.append(el('text', { x: L - 8, y: cy(v) + 5, 'text-anchor': 'end', class: 'rla3-tick' }, fmt(v)));
    const tr = data.curve;
    curve.append(el('path', { d: tr.mean_return.map((v, i) => (v === null ? null : [cx((i + 1) * tr.every), cy(v)])).filter(Boolean).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(''), fill: 'none', stroke: '#7d93b2', 'stroke-width': 1.6 }));
    for (const k of checkpoints) curve.append(el('circle', { cx: cx(k.step), cy: cy(k.mean_return), r: 3.4, fill: k.mean_return < lo ? '#fff' : '#2356a8', stroke: '#2356a8', 'stroke-width': 1.4 }));
    curve.append(el('line', { x1: cx(c.step), x2: cx(c.step), y1: T, y2: H - B, stroke: '#996418', 'stroke-width': 1.6 }));
    for (const s of [0, 100000, 200000, 300000, 400000, 500000]) curve.append(el('text', { x: cx(s), y: H - 8, 'text-anchor': s ? (s === 500000 ? 'end' : 'middle') : 'start', class: 'rla3-tick' }, s ? `${s / 1000}k` : '0'));
  }
  render(false);
  return {
    exportFrame(index, start = 0, frame = null) { stop(); state.index = index; state.start = start; slider.value = String(index); root.dataset.exportMode = 'true'; render(false, frame); },
    pathLength(index, start = 0) { return episode(checkpoints[index], start).path.length; },
    checkpoints: checkpoints.map(c => ({ step: c.step, mean_return: c.mean_return })), bestIndex,
  };
}

/* ---------- boot ---------- */
const settle = promise => promise.then(value => ({ value }), error => ({ error }));
function showFailure(root, error) {
  root.append(html('p', { class: 'rla3-fallback' }, 'This figure could not load its recorded data. The text describes the same numbers.'));
  console.error(`${root.id}:`, error);
}
async function boot() {
  const api = {};
  window.A3CPilot = api;
  let failures = 0;
  const run = (root, init) => { try { return init(); } catch (error) { failures += 1; showFailure(root, error); return undefined; } };
  const labRoot = document.querySelector('[data-a3c-lab]');
  const updateRoot = document.querySelector('[data-a3c-update]');
  const asyncRoot = document.querySelector('[data-a3c-async]');
  const trainingRoot = document.querySelector('[data-a3c-training]');
  if (labRoot) run(labRoot, () => initLab(labRoot));
  const [asyncData, updates, training] = await Promise.all([asyncRoot, updateRoot, trainingRoot].map(root => (root ? settle(loadJSON(root.dataset.src)) : Promise.resolve(null))));
  const loaded = (root, result) => {
    if (!root || !result) return false;
    if (result.error) { failures += 1; showFailure(root, result.error); return false; }
    return true;
  };
  let timeline = null;
  if (loaded(asyncRoot, asyncData)) timeline = run(asyncRoot, () => initAsync(asyncRoot, asyncData.value)) || null;
  if (loaded(updateRoot, updates)) api.update = run(updateRoot, () => initUpdate(updateRoot, updates.value, timeline));
  if (loaded(trainingRoot, training)) api.training = run(trainingRoot, () => initTraining(trainingRoot, training.value));
  document.documentElement.dataset.a3cReady = failures ? 'partial' : 'true';
}
boot();
