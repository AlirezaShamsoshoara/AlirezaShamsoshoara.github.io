// Node tests for the A3C post's pure model: node tools/a3c/core.test.mjs
import assert from 'node:assert/strict';
import {
  ACTIONS, LANDER, landerPolygon, createRandom, normal, softmax, entropy, expD, logD, sampleCategorical,
  actorCriticStep, runPolicyGradientLab, formatValue,
} from '../../assets/js/rl/a3c-core.mjs';

const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg ?? ''} ${a} vs ${b}`);

test('four LunarLander actions in Gymnasium order', () => {
  assert.deepEqual([...ACTIONS], ['Do nothing', 'Left engine', 'Main engine', 'Right engine']);
});

test('lander geometry matches Gymnasium constants', () => {
  assert.equal(LANDER.width, 20);
  close(LANDER.height, 400 / 30, 1e-12);
  close(LANDER.helipadY, 400 / 30 / 4, 1e-12);
  const flat = landerPolygon(10, 5, 0);
  assert.deepEqual(flat[0], [10 - 14 / 30, 5 + 17 / 30]);
  const turned = landerPolygon(0, 0, Math.PI / 2);
  close(turned[0][0], -17 / 30, 1e-12); close(turned[0][1], -14 / 30, 1e-12);
});

test('arithmetic exp and log agree with the built-ins to about one unit in the last place', () => {
  let worst = 0;
  for (let i = 0; i <= 20000; i += 1) {
    const x = -700 + 1400 * i / 20000;
    worst = Math.max(worst, Math.abs(expD(x) - Math.exp(x)) / Math.exp(x));
  }
  assert.ok(worst < 1e-15, `exp ${worst}`);
  worst = 0;
  for (let i = 1; i <= 20000; i += 1) {
    const x = 10 ** (-300 + 600 * i / 20000);
    worst = Math.max(worst, Math.abs(logD(x) - Math.log(x)) / Math.abs(Math.log(x) || 1));
  }
  assert.ok(worst < 1e-15, `log ${worst}`);
  assert.equal(expD(-800), 0); assert.equal(logD(0), -Infinity); assert.equal(logD(1), 0);
});

test('softmax is stable and entropy peaks at log of the action count', () => {
  const p = softmax([1000, 1000, 1000]);
  p.forEach(x => close(x, 1 / 3, 1e-15));
  close(entropy([0.25, 0.25, 0.25, 0.25]), Math.log(4), 1e-15);
  close(entropy([1, 0, 0]), 0, 0, 'a certain policy has zero entropy');
});

test('seeded random numbers repeat, and the noise has mean near 0 and spread near 1', () => {
  const a = createRandom(9), b = createRandom(9);
  assert.deepEqual(Array.from({ length: 50 }, a), Array.from({ length: 50 }, b));
  const r = createRandom(5), xs = Array.from({ length: 20000 }, () => normal(r));
  const m = xs.reduce((s, x) => s + x, 0) / xs.length;
  const sd = Math.sqrt(xs.reduce((s, x) => s + (x - m) ** 2, 0) / xs.length);
  close(m, 0, 0.03, 'mean'); close(sd, 1, 0.03, 'spread');
});

test('categorical sampling follows the probabilities', () => {
  const r = createRandom(1), counts = [0, 0, 0];
  for (let i = 0; i < 30000; i += 1) counts[sampleCategorical([0.2, 0.5, 0.3], r)] += 1;
  close(counts[1] / 30000, 0.5, 0.015);
});

test('actor step follows advantage times the gradient of log pi', () => {
  const logits = [0, 0, 0];
  const out = actorCriticStep({ logits, baseline: 0, action: 1, reward: 2, lr: 0.1, criticLr: 0.5, entropyCoef: 0, useBaseline: true });
  // pi is uniform, so grad log pi(1) = [-1/3, 2/3, -1/3]; advantage 2; step 0.1.
  close(out.logits[0], -0.2 / 3, 1e-15); close(out.logits[1], 0.4 / 3, 1e-15); close(out.logits[2], -0.2 / 3, 1e-15);
  close(out.baseline, 1, 1e-15);
  assert.equal(out.advantage, 2);
  const none = actorCriticStep({ logits, baseline: 5, action: 1, reward: 2, lr: 0.1, criticLr: 0.5, entropyCoef: 0, useBaseline: false });
  assert.equal(none.advantage, 2); assert.equal(none.baseline, 5);
});

test('the entropy bonus pulls probabilities toward an even split and is safe at zero probability', () => {
  const out = actorCriticStep({ logits: [2, 0, 0], baseline: 0, action: 0, reward: 0, lr: 0.5, criticLr: 0, entropyCoef: 1, useBaseline: true });
  assert.ok(softmax(out.logits)[0] < softmax([2, 0, 0])[0]);
  const extreme = actorCriticStep({ logits: [800, 0, 0], baseline: 0, action: 0, reward: 1, lr: 0.1, criticLr: 0, entropyCoef: 0.3, useBaseline: true });
  assert.ok(extreme.logits.every(Number.isFinite));
});

test('subtracting a baseline leaves the expected actor step unchanged', () => {
  const logits = [0.3, -0.2, 0.1], probs = softmax(logits), rewards = [-10, -9.4, -10.6], baseline = -10;
  const expected = useBaseline => logits.map((_, k) => probs.reduce((sum, p, a) => sum + p * (rewards[a] - (useBaseline ? baseline : 0)) * ((a === k ? 1 : 0) - probs[k]), 0));
  expected(true).forEach((g, k) => close(g, expected(false)[k], 1e-12));
});

test('lab results the article quotes (seed 3, 40 learners, 600 updates)', () => {
  const run = (useBaseline, lr, entropyCoef) => {
    const r = runPolicyGradientLab({ learners: 40, updates: 600, lr, criticLr: 0.05, entropyCoef, useBaseline, seed: 3, every: 5 });
    return { best: r.preferBest, stuck: r.finals.filter(p => Math.max(...p) > 0.95 && p.indexOf(Math.max(...p)) !== r.best).length };
  };
  assert.deepEqual(run(false, 0.05, 0), { best: 20, stuck: 16 });
  assert.deepEqual(run(true, 0.05, 0), { best: 38, stuck: 0 });
  assert.deepEqual(run(true, 0.4, 0).stuck, 17);
  assert.deepEqual(run(true, 0.4, 0.3).stuck, 6);
});

test('lab is deterministic and its curves are probabilities', () => {
  const a = runPolicyGradientLab({ seed: 11, learners: 5, updates: 100 }), b = runPolicyGradientLab({ seed: 11, learners: 5, updates: 100 });
  assert.deepEqual(a.meanCurve, b.meanCurve);
  assert.ok(a.curves.every(c => c.every(p => p >= 0 && p <= 1)));
  assert.equal(a.curves[0].length, 100 / 5 + 1);
  assert.throws(() => runPolicyGradientLab({ learners: 0 }), RangeError);
});

test('number formatting uses a true minus sign', () => {
  assert.equal(formatValue(-0.942013), '\u22120.942');
  assert.equal(formatValue(0), '0');
  assert.equal(formatValue(0.000215875, 3), '0.000216');
  assert.equal(formatValue(-2.92e-6, 3), '\u2248 0');
});

let failed = 0;
for (const [name, fn] of tests) {
  try { fn(); console.log(`ok   ${name}`); } catch (error) { failed += 1; console.log(`FAIL ${name}\n     ${error.message}`); }
}
console.log(`${tests.length - failed}/${tests.length} passed`);
process.exit(failed ? 1 : 0);
