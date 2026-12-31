// Node tests for the PPO post's lab model: node tools/ppo/core.test.mjs
import assert from 'node:assert/strict';
import { STARTS, CLIPS, PASSES, RATES, sigmoid, logit, kl2, surrogate, stopPoints, labRun, labCompare, formatValue } from '../../assets/js/rl/ppo-core.mjs';

const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const close = (a, b, tol, msg = '') => assert.ok(Math.abs(a - b) <= tol, `${msg} ${a} vs ${b}`);

test('controls match the figure', () => {
  assert.deepEqual(STARTS.map(s => s.p), [0.5, 0.2, 0.9]);
  assert.deepEqual(CLIPS, [0.1, 0.2, 0.3, null]);
  assert.deepEqual(PASSES, [1, 4, 10, 30]);
  assert.deepEqual(RATES, [0.25, 1]);
});

test('sigmoid and logit invert each other; KL is zero at the start and positive away from it', () => {
  for (const p of [0.01, 0.2, 0.5, 0.9, 0.99]) close(sigmoid(logit(p)), p, 1e-12);
  assert.ok(Number.isFinite(sigmoid(800)) && Number.isFinite(sigmoid(-800)));
  assert.equal(kl2(0.3, 0.3), 0);
  assert.ok(kl2(0.3, 0.4) > 0);
});

test('the surrogate gradient matches finite differences wherever no edge is crossed', () => {
  for (const pOld of [0.2, 0.5, 0.9]) for (const eps of [0.2, null]) for (const p of [pOld * 0.9, pOld, pOld * 1.05, Math.min(0.99, pOld * 1.3)]) {
    const z = logit(p), h = 1e-6;
    const f = q => surrogate(q, pOld, eps).value;
    const s = surrogate(p, pOld, eps);
    const up = surrogate(sigmoid(z + h), pOld, eps), down = surrogate(sigmoid(z - h), pOld, eps);
    if (up.onR !== down.onR || up.onL !== down.onL) continue;
    close(s.grad, (f(sigmoid(z + h)) - f(sigmoid(z - h))) / (2 * h), 1e-6, `pOld ${pOld} eps ${eps} p ${p}`);
  }
});

test('without the clip the surrogate is 2p - 1, and each push is switched off exactly past its edge', () => {
  for (const p of [0.1, 0.5, 0.8]) close(surrogate(p, 0.5, null).value, 2 * p - 1, 1e-12);
  const at = (p, eps = 0.2) => surrogate(p, 0.5, eps);
  assert.ok(at(0.59).onR && at(0.59).onL);
  assert.ok(!at(0.61).onR && !at(0.61).onL);
  assert.equal(at(0.61).grad, 0);
});

test('stop points: (1 + eps) p_old for the right push, 1 - (1 - eps)(1 - p_old) for the left push, none when out of reach', () => {
  const s = stopPoints(0.5, 0.2); close(s.right, 0.6, 1e-12); close(s.left, 0.6, 1e-12);
  const w = stopPoints(0.2, 0.2); close(w.right, 0.24, 1e-12); close(w.left, 0.36, 1e-12);
  const c = stopPoints(0.9, 0.2); assert.equal(c.right, null); close(c.left, 0.92, 1e-12);
  assert.deepEqual(stopPoints(0.5, null), { right: null, left: null });
});

test('the numbers the article quotes', () => {
  const d = labCompare({ pOld: 0.5, eps: 0.2, lr: 0.25, passes: 10 });
  assert.equal(formatValue(d.plain.at(-1).p, 3), '0.757'); assert.equal(formatValue(d.plain.at(-1).kl, 3), '0.154');
  assert.equal(formatValue(d.clipped.at(-1).p, 3), '0.621'); assert.equal(formatValue(d.clipped.at(-1).kl, 3), '0.030');
  assert.equal(d.clipped.findIndex(s => !s.onR && !s.onL), 4, 'both pushes switch off after 4 passes');
  assert.ok(d.clipped.at(-1).p > 0.6, 'the last step crosses the edge');
  const w = labRun({ pOld: 0.2, eps: 0.2, lr: 0.25, passes: 30 }).at(-1);
  assert.equal(formatValue(w.rR, 2), '1.81');
  assert.ok(!w.onR && !w.onL && w.p > 0.36 - 1e-9 && w.p < 0.37);
  const c = labRun({ pOld: 0.9, eps: 0.2, lr: 0.25, passes: 30 });
  assert.ok(c.every(s => s.onR), 'the right push of a confident policy is never switched off');
});

test('clipped runs never move farther than plain runs, and the clip off reproduces the plain run', () => {
  for (const s of STARTS) for (const lr of RATES) for (const n of PASSES) {
    const d = labCompare({ pOld: s.p, eps: 0.2, lr, passes: n });
    assert.ok(d.clipped.at(-1).kl <= d.plain.at(-1).kl + 1e-12);
    const off = labRun({ pOld: s.p, eps: null, lr, passes: n });
    off.forEach((step, k) => close(step.p, d.plain[k].p, 1e-15));
  }
});

test('number formatting uses a true minus sign and no negative zero', () => {
  assert.equal(formatValue(-0.25, 2), '\u22120.25');
  assert.equal(formatValue(-0.0001, 2), '0.00');
});

let failed = 0;
for (const [name, fn] of tests) {
  try { fn(); console.log(`ok   ${name}`); } catch (error) { failed += 1; console.log(`FAIL ${name}\n     ${error.message}`); }
}
console.log(`${tests.length - failed}/${tests.length} passed`);
process.exit(failed ? 1 : 0);
