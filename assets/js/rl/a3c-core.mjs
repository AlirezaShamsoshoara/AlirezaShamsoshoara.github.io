/*
 * Pure model for the A3C post (RL From Zero, Part 3). No DOM.
 *
 * The policy-gradient lab runs the same actor update A3C uses, on the smallest
 * possible problem: one situation, three choices with noisy rewards. Everything
 * else the figures show (rollouts, advantages, updates, checkpoints) is recorded
 * from a real training run of the repository's A3C and loaded as data.
 */

export const ACTIONS = Object.freeze(['Do nothing', 'Left engine', 'Main engine', 'Right engine']);
export const ACTION_SHORT = Object.freeze(['None', 'Left', 'Main', 'Right']);

/* LunarLander-v3 geometry (Gymnasium 1.3.0), in world units: pixels / SCALE. */
export const LANDER = Object.freeze({
  scale: 30,
  width: 600 / 30,
  height: 400 / 30,
  helipadY: 400 / 30 / 4,
  body: [[-14, 17], [-17, 0], [-17, -10], [17, -10], [17, 0], [14, 17]].map(([x, y]) => [x / 30, y / 30]),
  legAway: 20 / 30,
  legDown: 18 / 30,
  legW: 2 / 30,
  legH: 8 / 30,
});

/** Body polygon of the lander at a world position and angle (radians, counterclockwise). */
export function landerPolygon(x, y, angle) {
  const c = Math.cos(angle), s = Math.sin(angle);
  return LANDER.body.map(([px, py]) => [x + px * c - py * s, y + px * s + py * c]);
}

/** Small, fast, seeded generator (mulberry32). Returns numbers in [0, 1). */
export function createRandom(seed) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw new RangeError('seed must be a 32-bit unsigned integer');
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Approximately standard normal noise: the sum of 12 uniforms minus 6 (Irwin-Hall).
 * Plain arithmetic only, so every JavaScript engine draws exactly the same numbers.
 */
export function normal(random) {
  let total = 0;
  for (let i = 0; i < 12; i += 1) total += random();
  return total - 6;
}

/*
 * exp and log from basic arithmetic only. JavaScript fixes +, -, * and / bit for bit,
 * but the engine's built-in exp and log may differ in their last bits between
 * browsers, and the lab's noisiest settings amplify such differences. These keep
 * every browser identical.
 */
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

export function softmax(logits) {
  const top = Math.max(...logits);
  const exps = logits.map(x => expD(x - top));
  const total = exps.reduce((a, b) => a + b, 0);
  return exps.map(x => x / total);
}

export const entropy = probs => -probs.reduce((sum, p) => (p > 0 ? sum + p * logD(p) : sum), 0);

export function sampleCategorical(probs, random) {
  let u = random(), acc = 0;
  for (let i = 0; i < probs.length; i += 1) {
    acc += probs[i];
    if (u < acc) return i;
  }
  return probs.length - 1;
}

/**
 * One actor-critic step on a one-situation problem, exactly as A3C's loss prescribes:
 * the actor follows (advantage) * grad log pi(a) + entropyCoef * grad H, and the
 * critic (the baseline) moves toward the observed reward.
 */
export function actorCriticStep({ logits, baseline, action, reward, lr, criticLr, entropyCoef, useBaseline }) {
  const probs = softmax(logits);
  const advantage = useBaseline ? reward - baseline : reward;
  const h = entropy(probs);
  const next = logits.map((theta, k) => {
    const gradLogPi = (k === action ? 1 : 0) - probs[k];
    // p log p goes to 0 as p goes to 0, and so does this gradient; avoid 0 times log(0).
    const gradEntropy = probs[k] > 0 ? -probs[k] * (logD(probs[k]) + h) : 0;
    return theta + lr * (advantage * gradLogPi + entropyCoef * gradEntropy);
  });
  const nextBaseline = useBaseline ? baseline + criticLr * (reward - baseline) : baseline;
  return { logits: next, baseline: nextBaseline, advantage, probs };
}

/** Many independent learners, each sampling, rewarding and updating on its own. */
export function runPolicyGradientLab({
  learners = 40, updates = 600, lr = 0.05, criticLr = 0.05, entropyCoef = 0, useBaseline = true,
  means = [-10, -9.4, -10.6], noise = 1, seed = 3, every = 5,
} = {}) {
  if (!Number.isInteger(learners) || learners < 1 || learners > 500) throw new RangeError('learners must be between 1 and 500');
  if (!Number.isInteger(updates) || updates < 1 || updates > 5000) throw new RangeError('updates must be between 1 and 5000');
  const best = means.indexOf(Math.max(...means));
  const random = createRandom(seed);
  const curves = [], finals = [], stepSizes = [];
  for (let l = 0; l < learners; l += 1) {
    let logits = means.map(() => 0), baseline = 0;
    const curve = [softmax(logits)[best]];
    for (let u = 1; u <= updates; u += 1) {
      const probs = softmax(logits);
      const action = sampleCategorical(probs, random);
      const reward = means[action] + noise * normal(random);
      const before = logits;
      ({ logits, baseline } = actorCriticStep({ logits, baseline, action, reward, lr, criticLr, entropyCoef, useBaseline }));
      stepSizes.push(Math.hypot(...logits.map((x, k) => x - before[k])));
      if (u % every === 0) curve.push(softmax(logits)[best]);
    }
    curves.push(curve);
    finals.push(softmax(logits));
  }
  const preferBest = finals.filter(p => p.indexOf(Math.max(...p)) === best).length;
  const meanFinal = finals.reduce((s, p) => s + p[best], 0) / learners;
  const sorted = [...stepSizes].sort((a, b) => a - b);
  return Object.freeze({
    learners, updates, every, best, curves, finals, preferBest, meanFinal,
    medianStep: sorted[Math.floor(sorted.length / 2)],
    meanCurve: curves[0].map((_, i) => curves.reduce((s, c) => s + c[i], 0) / learners),
  });
}

/** Display format: up to 4 significant digits, a true minus sign, no exponent for ordinary values. */
export function formatValue(value, digits = 4) {
  if (!Number.isFinite(value)) return String(value);
  if (value === 0) return '0';
  // Plain decimals for readers: a value this close to zero is a numerical residue.
  if (Math.abs(value) < 1e-5) return '\u2248 0';
  return Number(value.toPrecision(digits)).toString().replace('-', '\u2212');
}

export const percent = (p, digits = 0) => `${(p * 100).toFixed(digits)}%`;
