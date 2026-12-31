/*
 * Pure model for the PPO post's clip lab (RL From Zero, Part 5). No DOM.
 * One state, two actions: push left (advantage -1) and push right (advantage +1). The policy is
 * p = sigmoid(z), the probability of pushing right. A "pass" is one gradient-ascent step on the
 * surrogate averaged over the old policy's samples: weight p_old for right, 1 - p_old for left.
 *   plain:   J(z) = p_old * r_R * A_R + (1 - p_old) * r_L * A_L
 *   clipped: each term is min(r A, clip(r, 1 - eps, 1 + eps) A)
 * with r_R = p / p_old and r_L = (1 - p) / (1 - p_old). A term's gradient is switched off when the
 * clip binds: r_R > 1 + eps for the right push, r_L < 1 - eps for the left push.
 */
export const ADV = { left: -1, right: 1 };
export const STARTS = [
  { id: 'uncertain', label: 'Uncertain: 50% right', p: 0.5 },
  { id: 'wrong', label: 'Leaning wrong: 20% right', p: 0.2 },
  { id: 'confident', label: 'Confident: 90% right', p: 0.9 },
];
export const CLIPS = [0.1, 0.2, 0.3, null];
export const PASSES = [1, 4, 10, 30];
export const RATES = [0.25, 1];

export const sigmoid = z => (z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z)));
export const logit = p => Math.log(p / (1 - p));
export function kl2(pOld, p) {
  const term = (a, b) => (a > 0 ? a * Math.log(a / b) : 0);
  return term(pOld, p) + term(1 - pOld, 1 - p);
}

/** The surrogate value and its gradient with respect to z, at probability p, for an old policy pOld. */
export function surrogate(p, pOld, eps) {
  const rR = p / pOld, rL = (1 - p) / (1 - pOld);
  const clip = (r) => (eps === null ? r : Math.min(1 + eps, Math.max(1 - eps, r)));
  const termR = Math.min(rR * ADV.right, clip(rR) * ADV.right);
  const termL = Math.min(rL * ADV.left, clip(rL) * ADV.left);
  const onR = eps === null || rR <= 1 + eps;   // the right push (A > 0) stops once r_R passes 1 + eps
  const onL = eps === null || rL >= 1 - eps;   // the left push (A < 0) stops once r_L falls below 1 - eps
  const dpdz = p * (1 - p);
  const grad = (onR ? pOld * ADV.right * dpdz / pOld : 0) + (onL ? (1 - pOld) * ADV.left * (-dpdz) / (1 - pOld) : 0);
  return { value: pOld * termR + (1 - pOld) * termL, grad, rR, rL, onR, onL };
}

/** Where each push would stop, as a probability of pushing right; null when its ratio can never reach the edge. */
export function stopPoints(pOld, eps) {
  if (eps === null) return { right: null, left: null };
  const right = (1 + eps) * pOld;
  return { right: right < 1 ? right : null, left: 1 - (1 - eps) * (1 - pOld) };
}

/** Run `passes` ascent steps of size lr from pOld, plain or clipped. Returns every step. */
export function labRun({ pOld, eps, lr, passes }) {
  let z = logit(pOld);
  const steps = [];
  for (let k = 0; k <= passes; k += 1) {
    const p = sigmoid(z);
    const s = surrogate(p, pOld, eps);
    steps.push({ k, p, kl: kl2(pOld, p), ...s });
    if (k < passes) z += lr * s.grad;
  }
  return steps;
}

/** Plain and clipped runs side by side with the same settings. */
export function labCompare({ pOld, eps, lr, passes }) {
  return { plain: labRun({ pOld, eps: null, lr, passes }), clipped: labRun({ pOld, eps, lr, passes }), stops: stopPoints(pOld, eps) };
}

export function formatValue(x, digits = 3) {
  const s = Number(x).toFixed(digits);
  return (Number(s) === 0 ? s.replace('-', '') : s).replace('-', '\u2212');
}
