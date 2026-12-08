// Pure, DOM-free model for the TRPO post: a one-state, three-action policy lab and Acrobot geometry.
// The lab is a teaching model, not the recorded Acrobot run: one state, two free logits (the third
// is fixed at 0), fixed advantages, the exact softmax gradient and Fisher matrix, TRPO's step to
// the quadratic trust region with a line search, and a plain gradient step at a fixed learning rate.

export const ACTIONS = ['torque \u22121', 'no torque', 'torque +1'];
export const ACTION_SHORT = ['\u22121', '0', '+1'];

/* exp and log from basic arithmetic only, so every browser gives identical lab numbers
   (JavaScript fixes +, -, * and / bit for bit, but not the built-in exp and log). */
const LN2_HI = 6.93147180369123816490e-01, LN2_LO = 1.90821492927058770002e-10, INV_LN2 = 1.44269504088896338700e+00;
const EXP_COEFFS = [1, 1, 1 / 2, 1 / 6, 1 / 24, 1 / 120, 1 / 720, 1 / 5040, 1 / 40320, 1 / 362880, 1 / 3628800, 1 / 39916800, 1 / 479001600, 1 / 6227020800];
function pow2(k) {
  let result = 1, base = k < 0 ? 0.5 : 2, n = Math.abs(k);
  while (n > 0) { if (n & 1) result *= base; n >>= 1; if (n) base *= base; }
  return result;
}
export function expD(x) {
  if (Number.isNaN(x)) return NaN;
  if (x > 709) return Infinity;
  if (x < -745) return 0;
  const k = Math.round(x * INV_LN2);
  const r = (x - k * LN2_HI) - k * LN2_LO;
  let poly = EXP_COEFFS[EXP_COEFFS.length - 1];
  for (let i = EXP_COEFFS.length - 2; i >= 0; i -= 1) poly = poly * r + EXP_COEFFS[i];
  return k > 1000 ? poly * pow2(k - 1000) * pow2(1000) : k < -1000 ? poly * pow2(k + 1000) * pow2(-1000) : poly * pow2(k);
}
export function logD(x) {
  if (!(x > 0)) return x === 0 ? -Infinity : NaN;
  if (x === Infinity) return Infinity;
  let m = x, k = 0;
  while (m < 1) { m *= 2; k -= 1; }
  while (m >= 2) { m /= 2; k += 1; }
  if (m > 1.4142135623730951) { m /= 2; k += 1; }
  const s = (m - 1) / (m + 1), s2 = s * s;
  let term = s, sum = 0;
  for (let n = 1; n <= 41; n += 2) { sum += term / n; term *= s2; }
  return (k * LN2_HI + 2 * sum) + k * LN2_LO;
}

/** Probabilities of the three actions for free logits (z1, z2); the third logit is 0. */
export function policy([z1, z2]) {
  const top = Math.max(z1, z2, 0);
  const e = [expD(z1 - top), expD(z2 - top), expD(-top)];
  const total = e[0] + e[1] + e[2];
  return e.map(x => x / total);
}

/** KL(old || new) for two probability vectors; terms with old probability 0 contribute 0. */
export const kl = (pOld, pNew) => pOld.reduce((sum, p, k) => (p > 0 ? sum + p * (logD(p) - logD(pNew[k])) : sum), 0);
export const entropy = p => -p.reduce((sum, x) => (x > 0 ? sum + x * logD(x) : sum), 0);

/** Logits (z1, z2) that give probabilities p (with the third logit at 0). */
export const logitsFor = p => [logD(p[0] / p[2]), logD(p[1] / p[2])];

/** TRPO's single-state surrogate: the expected advantage under the new policy, sum p(a) A(a). */
export const surrogate = (p, adv) => p[0] * adv[0] + p[1] * adv[1] + p[2] * adv[2];

/** Gradient of the surrogate with respect to (z1, z2): g_k = p_k (A_k - sum_j p_j A_j). */
export function gradient(p, adv) {
  const mean = surrogate(p, adv);
  return [p[0] * (adv[0] - mean), p[1] * (adv[1] - mean)];
}

/** Fisher matrix of the softmax in (z1, z2): F_jk = p_j [j = k] - p_j p_k, the Hessian of KL at the old policy. */
export const fisher = p => [[p[0] - p[0] * p[0], -p[0] * p[1]], [-p[1] * p[0], p[1] - p[1] * p[1]]];

const quad = (F, d) => d[0] * (F[0][0] * d[0] + F[0][1] * d[1]) + d[1] * (F[1][0] * d[0] + F[1][1] * d[1]);

function solve2(F, g) {
  const det = F[0][0] * F[1][1] - F[0][1] * F[1][0];
  return [(F[1][1] * g[0] - F[0][1] * g[1]) / det, (F[0][0] * g[1] - F[1][0] * g[0]) / det];
}

/**
 * One update from logits z with advantages adv. TRPO: the natural direction F^-1 g, scaled so the
 * quadratic model predicts KL = delta, then a backtracking line search on the true KL and the
 * surrogate. Plain: lr * g. Returns probabilities, true KLs and gains for both.
 */
export function labStep({ z, adv, delta = 0.01, lr = 1, backtrack = 0.8, maxSteps = 10 }) {
  const p = policy(z), F = fisher(p), g = gradient(p, adv);
  const natural = solve2(F, g);
  const scale = Math.sqrt((2 * delta) / quad(F, natural));
  const full = [natural[0] * scale, natural[1] * scale];
  const base = surrogate(p, adv);
  const attempts = [];
  let frac = 1, accepted = null;
  for (let i = 0; i < maxSteps; i += 1) {
    const zt = [z[0] + frac * full[0], z[1] + frac * full[1]];
    const pt = policy(zt);
    const klt = kl(p, pt), gain = surrogate(pt, adv) - base;
    const ok = klt <= delta && gain >= 0;
    attempts.push({ fraction: frac, kl: klt, gain, accepted: ok });
    if (ok) { accepted = { z: zt, p: pt, kl: klt, gain, fraction: frac }; break; }
    frac *= backtrack;
  }
  if (!accepted) accepted = { z: [...z], p, kl: 0, gain: 0, fraction: 0 };
  const zPlain = [z[0] + lr * g[0], z[1] + lr * g[1]];
  const pPlain = policy(zPlain);
  const norm = v => Math.hypot(v[0], v[1]);
  return {
    p, F, g, natural, scale, full, attempts, trpo: accepted,
    predictedKl: 0.5 * quad(F, full),
    plain: { z: zPlain, p: pPlain, kl: kl(p, pPlain), gain: surrogate(pPlain, adv) - base, length: lr * norm(g) },
    trpoLength: accepted.fraction * norm(full),
  };
}

/** Points of the trust-region ellipse 1/2 d^T F d = delta around z, for drawing. */
export function trustEllipse(z, F, delta, points = 72) {
  const a = F[0][0], b = F[0][1], c = F[1][1];
  const tr = a + c, det = a * c - b * b, disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
  const l1 = tr / 2 + disc, l2 = tr / 2 - disc;
  const v1 = Math.abs(b) > 1e-15 ? [l1 - c, b] : (a >= c ? [1, 0] : [0, 1]);
  const n1 = Math.hypot(v1[0], v1[1]);
  const u = [v1[0] / n1, v1[1] / n1], w = [-u[1], u[0]];
  const r1 = Math.sqrt((2 * delta) / l1), r2 = Math.sqrt((2 * delta) / l2);
  const out = [];
  for (let i = 0; i <= points; i += 1) {
    const t = (2 * Math.PI * i) / points, x = r1 * Math.cos(t), y = r2 * Math.sin(t);
    out.push([z[0] + x * u[0] + y * w[0], z[1] + x * u[1] + y * w[1]]);
  }
  return out;
}

/** Repeated updates from a start, for the lab's trajectory: TRPO and plain, n steps each. */
export function trajectory({ z, adv, delta, lr, n = 8 }) {
  const trpo = [z], plain = [z];
  for (let i = 0; i < n; i += 1) {
    trpo.push(labStep({ z: trpo[trpo.length - 1], adv, delta, lr }).trpo.z);
    const g = gradient(policy(plain[plain.length - 1]), adv);
    const last = plain[plain.length - 1];
    plain.push([last[0] + lr * g[0], last[1] + lr * g[1]]);
  }
  return { trpo, plain, pTrpo: trpo.map(policy), pPlain: plain.map(policy) };
}

/* ---------- Acrobot geometry (Gymnasium Acrobot-v1: two links of length 1, pivot at the origin) ---------- */

/** Pivot, elbow and tip for link angles theta1 (from straight down) and theta2 (relative to link 1). */
export function acrobotPoints(theta1, theta2) {
  const elbow = [Math.sin(theta1), -Math.cos(theta1)];
  const tip = [elbow[0] + Math.sin(theta1 + theta2), elbow[1] - Math.cos(theta1 + theta2)];
  return { pivot: [0, 0], elbow, tip };
}

/** The goal: the tip above height 1, i.e. -cos(theta1) - cos(theta1 + theta2) > 1. */
export const tipHeight = (theta1, theta2) => -Math.cos(theta1) - Math.cos(theta1 + theta2);
export const GOAL_HEIGHT = 1;

/** Display format with a true minus sign. */
export function formatValue(value, digits = 4) {
  if (!Number.isFinite(value)) return String(value);
  if (value === 0) return '0';
  if (Math.abs(value) < 1e-6) return '\u2248 0';
  return Number(value.toPrecision(digits)).toString().replace('-', '\u2212');
}
