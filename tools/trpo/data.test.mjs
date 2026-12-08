// Locks every recorded number the TRPO post states to the exported data: node tools/trpo/data.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const json = path => JSON.parse(read(path));
const updates = json('assets/media/rl/trpo/trpo-update-steps.json');
const training = json('assets/media/rl/trpo/trpo-timeline.json');
const sweep = json('assets/media/rl/trpo/trpo-sweep.json');
const native = json('assets/media/rl/trpo/acrobot-trpo.json');
const POST_PATH = '_posts/2026-12-07-trpo-how-far-can-one-update-go.md';
const post = read(POST_PATH);
const figureText = ['_includes/rl/trpo-lab.html', '_includes/rl/trpo-update.html', '_includes/rl/trpo-training.html', '_includes/rl/trpo-sweep.html', '_includes/rl/trpo-native.html', 'assets/js/rl/trpo-article.mjs'].map(read).join('\n');
const text = post.replace(/&nbsp;/g, ' ').replace(/<\/?(sub|sup)>/g, '').replace(/\s+/g, ' ');
const r = (x, d) => Number(x.toFixed(d));
const median = xs => { const s = [...xs].sort((a, b) => a - b); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
const f32 = b64 => { const b = Buffer.from(b64, 'base64'); return Array.from(new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4)); };
const byUpdate = u => updates.updates.find(x => x.update === u);
const tl = training.timeline, snaps = training.snapshots;
const says = (...phrases) => phrases.forEach(p => assert.ok(text.includes(p), `the post should say: ${p}`));

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('run size: 48 updates of 8 x 1,024 steps; network of 4,803 weights', () => {
  assert.equal(tl.updates.length, 48);
  assert.equal(tl.global_step[47], 393216);
  assert.equal(6 * 64 + 64 + 64 * 64 + 64 + 64 * 3 + 3, 4803);
  says('48 updates, 393,216 steps', '4,803 weights', '8,192 steps in all');
});

test('A3C bridge numbers from Part 3', () => {
  const a3c = json('assets/media/rl/a3c/a3c-checkpoints.json');
  const c = step => a3c.checkpoints.find(k => k.step === step);
  assert.equal(c(270007).outcomes.filter(o => o === 'flew-off').length, 9);
  assert.equal(c(280035).outcomes.filter(o => o === 'pad').length, 8);
  says('flew off the screen from 9 of 10 starts at step 270,007', 'it landed on the pad from 8 of them');
});

test('update 24: equal-length plain step changes behaviour 7.6x; the worked KL example', () => {
  const u = byUpdate(24), s = u.scalars;
  assert.equal(r(u.probe_gradient.equal_norm.kl, 4), 0.0437);
  assert.equal(r(s.kl, 4), 0.0057);
  assert.equal(r(u.probe_gradient.equal_norm.kl / s.kl, 1), 7.6);
  const ex = u.examples.median;
  assert.deepEqual(ex.p_old.map(p => r(p, 4)), [0.0276, 0.2504, 0.722]);
  assert.deepEqual(ex.p_new.map(p => r(p, 4)), [0.0205, 0.2303, 0.7492]);
  assert.equal(r(ex.kl, 4), 0.0025);
  says('7.6 times as much: a KL of 0.0437 against 0.0057', '0.0276, 0.2504 and 0.7220', '0.0205, 0.2303 and 0.7492', '= 0.0025');
  assert.equal(r(s.improvement, 4), 0.0058);
  says('raised it to 0.0058');
});

test('advantages at a goal (update 24) and at a time limit (update 1), re-derived from rewards and values', () => {
  const u = byUpdate(24), end = u.ends[1], t = end.t;
  const V = f32(u.values), A = f32(u.adv_raw), R = f32(u.rewards);
  assert.equal(end.kind, 'goal'); assert.equal(t, 104); assert.equal(R[t], 0);
  assert.equal(r(V[t], 3), -11.062); assert.equal(r(A[t], 3), 11.062);
  assert.ok(Math.abs(A[t] - (R[t] - V[t])) < 1e-5, 'goal: A = r - V');
  const d = R[t - 1] + u.gamma * V[t] - V[t - 1];
  assert.equal(r(V[t - 1], 3), -11.324); assert.equal(r(d, 3), -0.627);
  assert.ok(Math.abs(A[t - 1] - (d + u.gamma * u.lambda * A[t])) < 1e-4, 'A = delta + gamma lambda A');
  assert.equal(r(A[t - 1], 3), 9.777);
  says('A = 0 − (−11.062) = 11.062', 'δ = −1 + 0.99 × (−11.062) − (−11.324) = −0.627', 'A = −0.627 + 0.9405 × 11.062 = 9.777', 'on step 105 of the rollout');
  const u1 = byUpdate(1), e1 = u1.ends[0], t1 = e1.t, V1 = f32(u1.values), A1 = f32(u1.adv_raw), R1 = f32(u1.rewards);
  assert.equal(e1.kind, 'time limit'); assert.equal(u1.batch.goals, 0); assert.equal(u1.batch.time_limits, u1.batch.episodes_ended);
  assert.equal(r(e1.bootstrap_value, 3), 0.267); assert.equal(r(V1[t1], 3), 0.172);
  assert.ok(Math.abs(A1[t1] - (R1[t1] + u1.gamma * e1.bootstrap_value - V1[t1])) < 1e-5);
  assert.equal(r(A1[t1], 3), -0.908);
  says('A = −1 + 0.99 × 0.267 − 0.172 = −0.908', 'every episode that ended hit the 500-step limit');
  assert.ok(training.episodes.first_goal_step > 8192, 'no goal before update 1');
});

test('natural gradient beats the plain gradient at the same predicted KL in all 48 updates', () => {
  const nat = tl.kl, plain = tl.gradient_same_pred_kl;
  assert.ok(tl.improvement.every((v, i) => v > tl.gradient_same_pred_kl_improvement[i]));
  assert.equal(r(median(nat), 4), 0.0049);
  assert.equal(r(median(plain), 4), 0.009);
  says('In all 48 updates of the recorded run, a natural-gradient step improved the surrogate more', 'a median real KL of 0.0049 against 0.0090');
});

test('conjugate gradient, step scale and damping in update 24', () => {
  const u = byUpdate(24), s = u.scalars;
  assert.equal(u.cg_residuals.length, 11);
  assert.equal(Number(u.cg_residuals[0].toExponential(1)), 1.0e-3);
  assert.equal(Number(u.cg_residuals[10].toExponential(1)), 2.8e-8);
  assert.equal(r(s.shs_damped, 6), 0.001779);
  assert.equal(r(s.step_scale, 3), 3.353);
  assert.equal(r(Math.sqrt(0.02 / s.shs_damped), 3), 3.353);
  // The repository adds 1e-8 under the square root for safety, so the prediction is 0.01 to five digits.
  assert.ok(Math.abs(s.pred_kl_damped - 0.01) < 1e-6, String(s.pred_kl_damped));
  assert.equal(r(s.pred_kl_undamped, 4), 0.0055);
  assert.equal(4803 * 4803, 23068809);
  says('from 1.0×10⁻³ to 2.8×10⁻⁸', '= 0.001779', '= 3.353', 'predicts a KL of 0.0055 for this step, close to the real 0.0057', 'about 23 million');
});

test('every update: KL range, full step accepted, about half the budget used', () => {
  assert.equal(r(Math.min(...tl.kl), 4), 0.0032);
  assert.equal(r(Math.max(...tl.kl), 4), 0.0069);
  assert.ok(tl.line_search_steps.every(x => x === 1));
  assert.ok(median(tl.kl) / 0.01 > 0.4 && median(tl.kl) / 0.01 < 0.6);
  says('between 0.0032 and 0.0069', 'the full step passed on the first try in all 48 updates');
});

test('update 48: the bound is on the average', () => {
  const u = byUpdate(48), b = u.batch, ex = u.examples.max;
  assert.equal(r(b.kl_quantiles[0], 4), 0.0012);
  assert.equal(r(ex.kl, 2), 0.3);
  assert.equal(r(ex.p_old[0], 3), 0.665); assert.equal(r(ex.p_new[2], 3), 0.691);
  assert.ok(ex.p_old.indexOf(Math.max(...ex.p_old)) === 0 && ex.p_new.indexOf(Math.max(...ex.p_new)) === 2);
  assert.equal(b.flips, 223);
  says('less than 0.0012', 'from 0.665 on torque −1 to 0.691 on torque +1, a KL of 0.30', 'changed at 223 of the 8,192 states');
});

test('test starts: sampled improves steadily; greedy peaks then collapses', () => {
  assert.equal(r(snaps[0].sampled.mean_return, 1), -496.1);
  assert.equal(r(snaps[48].sampled.mean_return, 1), -95.8);
  const goalsFrom4 = snaps.slice(4).map(s => s.sampled.goals);
  assert.ok(goalsFrom4.every((g, i) => g === 20 || (i + 4 === 44 && g === 19)), goalsFrom4.join(','));
  assert.equal(snaps[1].greedy.goals, 20); assert.equal(r(snaps[1].greedy.mean_return, 1), -112.8);
  const best = snaps.reduce((b, s, i) => (s.greedy.mean_return > snaps[b].greedy.mean_return ? i : b), 0);
  assert.equal(best, 22); assert.equal(r(snaps[22].greedy.mean_return, 1), -75.5);
  assert.ok(snaps.slice(32).every(s => s.greedy.goals <= 2));
  assert.ok(snaps[31].greedy.goals > 2);
  const acts = b64 => Array.from(Buffer.from(b64, 'base64'));
  for (let k = 32; k <= 48; k += 1) {
    const f = snaps[k].greedy.flights[0];
    assert.ok(!f.goal && acts(f.actions).every(a => a === 1), `update ${k}: greedy chose no torque at every step`);
    const p = snaps[k].start_probs;
    assert.ok(p.indexOf(Math.max(...p)) === 1);
  }
  const torque = snaps.slice(32).map(s => s.start_probs[0] + s.start_probs[2]);
  assert.equal(Math.round(Math.min(...torque) * 100), 40); assert.equal(Math.round(Math.max(...torque) * 100), 49);
  says('chose it at every one of its 500 steps from test start 1', 'still chose a torque 40 to 49% of the time');
  says('from −496.1 before training to −95.8 after the last update', 'except one start after update 44', 'from all 20 starts, at −112.8', 'peaked at −75.5 after update 22', 'From update 32 on, it reached the goal from at most 2 of the 20 starts', 'collapsed after update 31');
});

test('the sweep: KL per bound, steps to -150, final scores, one backtrack in 432 updates', () => {
  const runs = Object.values(sweep.runs);
  const by = d => runs.filter(x => x.max_kl === d).sort((a, b) => a.seed - b.seed);
  assert.equal(runs.length, 9);
  const medKl = d => median(by(d).flatMap(x => x.kl));
  assert.equal(r(medKl(0.001), 4), 0.0006); assert.equal(r(medKl(0.1), 3), 0.047);
  const firstAt = d => by(d).map(x => x.global_step[x.window_return.findIndex(v => v !== null && v >= -150)]);
  assert.deepEqual([Math.min(...firstAt(0.001)), Math.max(...firstAt(0.001))], [221184, 294912]);
  assert.deepEqual([Math.min(...firstAt(0.01)), Math.max(...firstAt(0.01))], [73728, 98304]);
  assert.deepEqual([Math.min(...firstAt(0.1)), Math.max(...firstAt(0.1))], [40960, 65536]);
  const mean = xs => xs.reduce((a, b) => a + b, 0) / xs.length;
  assert.equal(r(mean(by(0.1).map(x => x.final_sampled.mean_return)), 1), -90.7);
  assert.equal(r(mean(by(0.01).map(x => x.final_sampled.mean_return)), 1), -90.3);
  assert.equal(r(by(0.01)[0].final_sampled.mean_return, 1), -99.7);
  assert.ok(by(0.01).slice(1).every(x => x.final_greedy.goals >= 99));
  assert.equal(runs.reduce((s, x) => s + x.line_search_steps.filter(v => v > 1).length, 0), 1);
  assert.equal(runs.reduce((s, x) => s + x.line_search_steps.length, 0), 432);
  for (const u of updates.updates) assert.equal(u.batch.kl_hist.reduce((a, b) => a + b, 0), 8192, `update ${u.update} histogram covers every state`);
  says('a KL of only 0.0006', '221,184 to 294,912 steps', '73,728 to 98,304 at δ = 0.01', 'the median KL was 0.047', '40,960 to 65,536 steps', '−90.7 on average with sampled actions, against −90.3', 'Only one of the 432 updates needed the line search to shrink its step', 'averaged −99.7 with sampled actions');
});

test('the repository agent: best.pt and its evaluation', () => {
  const e = native.unfiltered_evaluation;
  assert.equal(native.checkpoint.step, 245760); assert.equal(native.checkpoint.update, 30);
  assert.equal(e.sampled.mean_return, -109.28); assert.equal(e.sampled.std_return, 38.83); assert.equal(e.sampled.goal_reached, 100);
  assert.equal(e.greedy.mean_return, -127.6); assert.equal(e.greedy.goal_reached, 91);
  const snap30 = snaps[30];
  assert.equal(snap30.global_step, 245760);
  says('after update 30, at step 245,760', 'peaked at −96.1', 'averaged −109.3 with a spread of 38.8 and reached the goal every time', 'averaged −127.6 and reached the goal 91 times');
  assert.equal(r(Math.max(...tl.window_return.filter(v => v !== null)), 1), -96.1);
});

test('no em or en dashes in the post or in any figure text', () => {
  assert.ok(!/[\u2013\u2014]/.test(post));
  assert.ok(!/[\u2013\u2014]/.test(figureText));
});

let failed = 0;
for (const [name, fn] of tests) {
  try { fn(); console.log(`ok   ${name}`); } catch (error) { failed += 1; console.log(`FAIL ${name}\n     ${error.message}`); }
}
console.log(`${tests.length - failed}/${tests.length} passed`);
process.exit(failed ? 1 : 0);
