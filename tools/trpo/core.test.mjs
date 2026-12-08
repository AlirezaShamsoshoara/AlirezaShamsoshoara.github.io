// Node tests for the TRPO post's pure model: node tools/trpo/core.test.mjs
import assert from 'node:assert/strict';
import {
  ACTIONS, policy, kl, entropy, logitsFor, surrogate, gradient, fisher, labStep, trustEllipse, trajectory,
  acrobotPoints, tipHeight, GOAL_HEIGHT, expD, logD, formatValue,
} from '../../assets/js/rl/trpo-core.mjs';

const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const close = (a, b, tol, msg = '') => assert.ok(Math.abs(a - b) <= tol, `${msg} ${a} vs ${b}`);
const ADV = [-0.5, -0.5, 1];
const STARTS = { uncertain: [1 / 3, 1 / 3, 1 / 3], leaning: [0.6, 0.25, 0.15], confident: [0.9, 0.05, 0.05] };

test("Acrobot's three actions in Gymnasium order", () => {
  assert.deepEqual([...ACTIONS], ['torque \u22121', 'no torque', 'torque +1']);
});

test('arithmetic exp and log match the built-ins to about one unit in the last place', () => {
  let worst = 0;
  for (let i = 0; i <= 20000; i += 1) { const x = -700 + 1400 * i / 20000; worst = Math.max(worst, Math.abs(expD(x) - Math.exp(x)) / Math.exp(x)); }
  assert.ok(worst < 1e-15, `exp ${worst}`);
  worst = 0;
  for (let i = 1; i <= 20000; i += 1) { const x = 10 ** (-300 + 600 * i / 20000); worst = Math.max(worst, Math.abs(logD(x) - Math.log(x)) / Math.abs(Math.log(x) || 1)); }
  assert.ok(worst < 1e-15, `log ${worst}`);
});

test('policy and logits invert each other; probabilities sum to 1', () => {
  for (const p of Object.values(STARTS)) {
    const q = policy(logitsFor(p));
    q.forEach((x, k) => close(x, p[k], 1e-12));
    close(q.reduce((a, b) => a + b, 0), 1, 1e-15);
  }
  const big = policy([800, 0]);
  assert.ok(big.every(Number.isFinite));
});

test('KL is zero for equal policies, positive otherwise, and entropy peaks at log 3', () => {
  assert.equal(kl([0.2, 0.3, 0.5], [0.2, 0.3, 0.5]), 0);
  assert.ok(kl([0.2, 0.3, 0.5], [0.3, 0.3, 0.4]) > 0);
  close(entropy([1 / 3, 1 / 3, 1 / 3]), Math.log(3), 1e-15);
});

test('the surrogate gradient matches finite differences', () => {
  for (const p of Object.values(STARTS)) {
    const z = logitsFor(p), g = gradient(policy(z), ADV), h = 1e-6;
    for (const k of [0, 1]) {
      const zp = [...z], zm = [...z]; zp[k] += h; zm[k] -= h;
      close(g[k], (surrogate(policy(zp), ADV) - surrogate(policy(zm), ADV)) / (2 * h), 1e-8, `k=${k}`);
    }
  }
});

test('the Fisher matrix is the curvature of the KL at the old policy (finite differences)', () => {
  for (const p of Object.values(STARTS)) {
    const z = logitsFor(p), F = fisher(policy(z)), h = 1e-4;
    const klAt = d => kl(policy(z), policy([z[0] + d[0], z[1] + d[1]]));
    for (const [j, k] of [[0, 0], [0, 1], [1, 1]]) {
      const e = (i, s) => (i === 0 ? [s, 0] : [0, s]);
      const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
      const hess = (klAt(add(e(j, h), e(k, h))) - klAt(add(e(j, h), e(k, -h))) - klAt(add(e(j, -h), e(k, h))) + klAt(add(e(j, -h), e(k, -h)))) / (4 * h * h);
      close(F[j][k], hess, 1e-6, `F[${j}][${k}]`);
    }
  }
});

test("TRPO's full step lands exactly on the quadratic bound, and the line search keeps the real KL within it", () => {
  for (const p of Object.values(STARTS)) for (const delta of [0.001, 0.01, 0.1]) {
    const r = labStep({ z: logitsFor(p), adv: ADV, delta, lr: 1 });
    close(r.predictedKl, delta, 1e-12, 'predicted');
    assert.ok(r.trpo.kl <= delta + 1e-15, `real ${r.trpo.kl} for delta ${delta}`);
    assert.ok(r.trpo.gain > 0);
    r.attempts.slice(0, -1).forEach(a => assert.equal(a.accepted, false));
  }
});

test('the trust ellipse is the set where 1/2 d^T F d = delta', () => {
  const z = logitsFor(STARTS.leaning), F = fisher(policy(z));
  for (const pt of trustEllipse(z, F, 0.01)) {
    const d = [pt[0] - z[0], pt[1] - z[1]];
    close(0.5 * (d[0] * (F[0][0] * d[0] + F[0][1] * d[1]) + d[1] * (F[1][0] * d[0] + F[1][1] * d[1])), 0.01, 1e-12);
  }
});

test('lab numbers the article and the figure quote', () => {
  const at = (p, lr, delta = 0.01) => labStep({ z: logitsFor(p), adv: ADV, delta, lr });
  close(at(STARTS.uncertain, 1).plain.kl, 0.0031, 0.00005, 'uncertain plain');
  close(at(STARTS.confident, 1).plain.kl, 0.0002, 0.00005, 'confident plain');
  const trpo = Object.values(STARTS).map(p => at(p, 1).trpo.kl);
  assert.ok(Math.min(...trpo) >= 0.0066 - 5e-5 && Math.max(...trpo) <= 0.0075 + 5e-5, trpo.join(', '));
  close(at(STARTS.uncertain, 1).attempts[0].kl, 0.0103, 0.00005, 'uncertain full step');
});

test('trajectory gives policies for every step and stays finite', () => {
  const t = trajectory({ z: logitsFor(STARTS.leaning), adv: ADV, delta: 0.01, lr: 4, n: 8 });
  assert.equal(t.trpo.length, 9); assert.equal(t.plain.length, 9);
  assert.ok(t.pTrpo.every(p => p.every(Number.isFinite)));
});

test("Acrobot geometry matches Gymnasium's goal test", () => {
  const { elbow, tip } = acrobotPoints(0, 0);
  assert.deepEqual(elbow, [0, -1]); assert.deepEqual(tip, [0, -2]);
  for (const [a, b] of [[0.3, 2.1], [2.8, 0.4], [-1.9, -2.6]]) {
    const pts = acrobotPoints(a, b);
    close(pts.tip[1], tipHeight(a, b), 1e-12);
    // Gymnasium: terminal when -cos(theta1) - cos(theta2 + theta1) > 1.0
    assert.equal(tipHeight(a, b) > GOAL_HEIGHT, -Math.cos(a) - Math.cos(b + a) > 1.0);
  }
});

test('number formatting uses a true minus sign', () => {
  assert.equal(formatValue(-0.627, 3), '\u22120.627');
  assert.equal(formatValue(0), '0');
});

let failed = 0;
for (const [name, fn] of tests) {
  try { fn(); console.log(`ok   ${name}`); } catch (error) { failed += 1; console.log(`FAIL ${name}\n     ${error.message}`); }
}
console.log(`${tests.length - failed}/${tests.length} passed`);
process.exit(failed ? 1 : 0);
