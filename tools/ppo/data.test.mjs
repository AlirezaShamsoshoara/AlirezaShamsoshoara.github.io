// Locks every recorded number the PPO post states to the exported data: node tools/ppo/data.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { formatValue as fmt } from '../../assets/js/rl/ppo-core.mjs';

const root = new URL('../../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const json = path => JSON.parse(read(path));
const steps = json('assets/media/rl/ppo/ppo-update-steps.json');
const timeline = json('assets/media/rl/ppo/ppo-timeline.json');
const sweep = json('assets/media/rl/ppo/ppo-sweep.json').runs;
const native = json('assets/media/rl/ppo/cartpole-ppo.json');
const POST_PATH = '_posts/2026-12-31-ppo-can-a-simple-clip-do-a-trust-regions-job.md';
const post = read(POST_PATH);
const figureText = ['_includes/rl/ppo-lab.html', '_includes/rl/ppo-update.html', '_includes/rl/ppo-training.html', '_includes/rl/ppo-sweep.html', '_includes/rl/ppo-native.html', 'assets/js/rl/ppo-article.mjs'].map(read).join('\n');
const text = post.replace(/&nbsp;/g, ' ').replace(/<\/?(sub|sup)>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ');
const says = (...phrases) => phrases.forEach(p => assert.ok(text.includes(p), `the post should say: ${p}`));
const median = xs => { const s = [...xs].sort((a, b) => a - b); return (s[Math.floor((s.length - 1) / 2)] + s[Math.floor(s.length / 2)]) / 2; };
const tl = timeline.timeline, snaps = timeline.snapshots;
const upd = n => steps.updates.find(u => u.update === n);
const pct = x => `${(100 * x).toFixed(1)}%`;

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('run size: 123 updates, 250,000 steps, a final rollout of 144, 128 gradient steps per update, 4,675 weights', () => {
  assert.equal(tl.kl_final.length, 123);
  assert.equal(tl.global_step.at(-1), 250000);
  assert.equal(250000 - 122 * 2048, 144);
  assert.equal(4 * 64 + 64 + 64 * 64 + 64 + 64 * 2 + 2 + 64 + 1, 4675);
  assert.equal(upd(1).steps, 128);
  says('4,675 parameters in all', '128 gradient steps per update', 'that is 123 updates, the last on a partial rollout of 144 steps');
});

test('update 1: the rollout and the worked advantage at a fall', () => {
  const u = upd(1), w = u.worked;
  assert.equal(u.episodes_ended, 100);
  assert.ok(w.terminated); assert.equal(w.t + 1, 19); assert.equal(u.episode_returns[0], 19);
  assert.ok(Math.abs(w.adv - (w.reward - w.value)) < 1e-5);
  const r4 = x => Math.round(x * 1e4) / 1e4;
  const v = r4(w.value), a = r4(w.reward - v), d = r4(w.prev.reward + 0.99 * r4(w.prev.next_value) - r4(w.prev.value)), pa = r4(d + 0.9405 * a);
  assert.equal(fmt(v, 4), '\u22120.0207'); assert.equal(fmt(a, 4), '1.0207'); assert.equal(fmt(r4(w.prev.value), 4), '\u22120.0083');
  assert.equal(fmt(d, 4), '0.9878'); assert.equal(fmt(pa, 4), '1.9478');
  assert.ok(Math.abs(a - w.adv) < 1e-4 && Math.abs(d - w.prev.delta) < 1e-4 && Math.abs(pa - w.prev.adv) < 1e-4, 'shown arithmetic agrees with the recorded values');
  assert.ok(Math.abs(w.prev.adv - (w.prev.delta + 0.9405 * w.adv)) < 1e-4);
  says('the 2,048 steps hold 100 short episodes', 'ends on step 19, when the pole tips past 12 degrees', 'A = 1 − (−0.0207) = 1.0207', 'δ = 1 + 0.99 × (−0.0207) − (−0.0083) = 0.9878', 'A = 0.9878 + 0.9405 × 1.0207 = 1.9478');
});

test('update 119: a time limit is bootstrapped', () => {
  const w = upd(119).worked;
  assert.ok(!w.terminated); assert.deepEqual(upd(119).episode_returns, [500, 500, 500, 500]);
  const r4 = x => Math.round(x * 1e4) / 1e4, a = r4(1 + 0.99 * r4(w.next_value) - r4(w.value));
  assert.equal(fmt(r4(w.next_value), 4), '48.4085'); assert.equal(fmt(r4(w.value), 4), '48.1752'); assert.equal(fmt(a, 4), '0.7492');
  assert.ok(Math.abs(w.adv - (1 + 0.99 * w.next_value - w.value)) < 1e-4 && Math.abs(a - w.adv) < 1e-4);
  says('A = 1 + 0.99 × 48.4085 − 48.1752 = 0.7492', 'balances for the full 500 steps');
});

test('update 1: the clip pass by pass, the KL, and the samples outside the band', () => {
  const s = upd(1).stats;
  assert.deepEqual(s.clip_frac_by_epoch.map(pct), ['0.8%', '10.0%', '8.0%', '5.7%']);
  assert.equal(s.ever_clipped, 242);
  assert.equal(fmt(s.kl_by_epoch[0], 4), '0.0104'); assert.equal(fmt(s.kl_final, 4), '0.0086');
  assert.equal(s.outside_count, 261); assert.equal(pct(s.outside_final), '12.7%'); assert.equal(s.never_clipped_and_outside, 142);
  assert.equal(fmt(s.ratio_min, 2), '0.75'); assert.equal(fmt(s.ratio_max, 2), '1.36');
  says('0.8% of the samples in pass 1, then 10.0%, 8.0% and 5.7%', '242 of the 2,048 samples', '0.0104 after the first pass and 0.0086 after the last',
       '261 samples, 12.7%, had ratios outside the band, between 0.75 and 1.36', 'For 142 of them the clip never switched anything off');
});

test('update 1: sample 1,116 moved against its own push', () => {
  const ex = upd(1).examples.farthest;
  assert.equal(ex.i + 1, 1116);
  assert.ok(ex.adv_batch < 0 && ex.adv_minibatch.every(v => v < 0) && ex.adv_raw > 0);
  assert.equal(fmt(ex.adv_raw, 2), '1.15');
  assert.ok(ex.clip_off_by_epoch.every(v => !v));
  assert.equal(fmt(ex.p_old[ex.action], 3), '0.423'); assert.equal(fmt(ex.p_new[ex.action], 3), '0.575'); assert.equal(fmt(ex.ratio_final, 2), '1.36');
  says('Sample 1,116 is the clearest case', 'Its raw advantage, +1.15, was below the batch average', 'rose from 0.423 to 0.575, a ratio of 1.36');
});

test('the critic: clipped off by the second pass of update 1, lagging by update 119', () => {
  const a = upd(1).stats, b = upd(119).stats;
  assert.equal(Math.round(a.target_mean), 8); assert.ok(Math.abs(a.value_mean) < 0.1);
  assert.equal(a.vclip_frac_by_epoch[1], 1);
  assert.equal(Math.round(b.target_mean), 56); assert.equal(Math.round(b.value_mean), 48);
  says('its targets averaged about 8 in update 1', 'by the second pass of update 1 that had happened for every sample', 'the targets averaged 56 and the predictions only 48');
});

test('all updates: KL, the clip, the band, the gradient-norm clip', () => {
  assert.equal(fmt(median(tl.kl_final), 4), '0.0037'); assert.equal(fmt(Math.max(...tl.kl_final), 4), '0.0135');
  assert.equal(tl.kl_final.filter(v => v > 0.01).length, 5);
  assert.equal(fmt(Math.max(...tl.kl_max), 4), '0.0210'); assert.equal(tl.kl_max.indexOf(Math.max(...tl.kl_max)) + 1, 116);
  assert.equal(pct(median(tl.clip_frac)), '1.4%'); assert.equal(pct(Math.max(...tl.clip_frac)), '6.1%');
  assert.equal(pct(median(tl.outside_band_final)), '1.9%');
  assert.equal(tl.outside_band_final.indexOf(Math.max(...tl.outside_band_final)) + 1, 119); assert.ok(Math.max(...tl.outside_band_final) > 0.24);
  const n = tl.grad_norm_clipped_frac.map((f, i) => (i === 122 ? 12 : 128));
  const pooled = tl.grad_norm_clipped_frac.reduce((s, f, i) => s + f * n[i], 0) / n.reduce((a, b) => a + b, 0);
  assert.equal(Math.round(100 * pooled), 77);
  says('The median update ended 0.0037 from the policy that collected its data, the largest 0.0135, and only 5 of 123 ended above 0.01',
       'the KL peaked at 0.0210, in update 116', 'a median of 1.4% of the samples, and at most 6.1%', 'a median of 1.9% of samples ended outside the band, and in update 119 a quarter did',
       'rescaled 77% of all minibatch gradients before Adam used them');
});

test('test starts: greedy first all 20 after update 38, with later dips; sampled from 24.5 to 497.1', () => {
  assert.equal(snaps.findIndex(s => s.greedy.full_500 === 20), 38);
  assert.deepEqual(snaps.map((s, k) => (k >= 38 && s.greedy.full_500 === 0 ? k : null)).filter(k => k !== null), [53, 77, 81, 96, 101]);
  assert.equal(snaps[0].sampled.mean_return.toFixed(1), '24.5');
  assert.ok(Math.abs(snaps[30].sampled.mean_return - 300) < 15);
  assert.equal(snaps.at(-1).sampled.mean_return.toFixed(1), '497.1');
  says('first balanced for all 500 steps from every start after update 38, though not steadily: after updates 53, 77, 81, 96 and 101 it reached 500 steps from none of them', 'from 24.5 before training to about 300 by update 30 and 497.1 after the last update');
});

test('the sweep: clip on and off, 4 and 10 passes, three seeds', () => {
  const runs = (clip, ep) => [42, 0, 1].map(s => sweep[`${clip}_e${ep}_s${s}`]);
  const on = [...runs('clip0.2', 4), ...runs('clip0.2', 10)], off = [...runs('clipoff', 4), ...runs('clipoff', 10)];
  const meds = rs => rs.map(r => median(r.kl_final));
  assert.equal(fmt(Math.min(...meds(on)), 4), '0.0033'); assert.equal(fmt(Math.max(...meds(on)), 4), '0.0037');
  assert.equal(on.reduce((n, r) => n + r.kl_final.length, 0), 738);
  assert.equal(fmt(Math.max(...on.flatMap(r => r.kl_final)), 4), '0.0141');
  assert.ok(on.every(r => r.final_greedy.full_500 >= 99));
  const first = r => r.global_step[r.window_return.findIndex(v => v !== null && v >= 475)];
  assert.deepEqual([Math.min(...runs('clip0.2', 10).map(first)), Math.max(...runs('clip0.2', 10).map(first))], [55296, 59392]);
  assert.deepEqual([Math.min(...runs('clip0.2', 4).map(first)), Math.max(...runs('clip0.2', 4).map(first))], [194560, 223232]);
  assert.equal(fmt(Math.min(...meds(off)), 2), '0.19'); assert.equal(fmt(Math.max(...meds(off)), 2), '0.59');
  assert.equal(fmt(Math.max(...off.flatMap(r => r.kl_final)), 1), '8.0');
  const perfect = off.filter(r => r.final_greedy.full_500 === 100);
  assert.equal(perfect.length, 1);
  const rest = off.filter(r => r.final_greedy.full_500 < 100).map(r => r.final_greedy.mean_return);
  assert.equal(Math.min(...rest).toFixed(1), '12.8'); assert.equal(Math.max(...rest).toFixed(1), '396.7');
  assert.ok(off.every(r => median(r.grad_norm_clipped_frac) === 1), 'in a typical update the gradient clip trims every step');
  const ratios = [4, 10].flatMap(ep => [42, 0, 1].map(s => median(sweep[`clipoff_e${ep}_s${s}`].kl_final) / median(sweep[`clip0.2_e${ep}_s${s}`].kl_final)));
  assert.ok(Math.min(...ratios) >= 50 && Math.max(...ratios) <= 165, ratios.join(', '));
  says('the median update ended 0.0033 to 0.0037 from its collecting policy', 'across all 6 runs and 738 updates no update ended farther than 0.0141',
       'at least 99 of the 100 episodes', 'at 55,296 to 59,392 steps, against 194,560 to 223,232', 'by a KL of 0.19 to 0.59, and the largest by 8.0',
       'One final greedy policy still balanced in all 100 episodes; the other five averaged between 12.8 and 396.7', '50 to 160 times as far',
       'In a typical update of those runs the gradient-norm clip rescaled every minibatch gradient');
});

test('the repository agent: best.pt is update 109 of the recorded run; held-out scores', () => {
  assert.equal(native.checkpoint.update, 109); assert.equal(native.checkpoint.step, 223232);
  assert.equal(tl.global_step[108], 223232); assert.equal(tl.window_return[108], 500);
  assert.ok(tl.window_return.slice(0, 108).every(v => v === null || v < 500), 'first reached 500 at update 109');
  const h = timeline.held_out;
  assert.ok(h.best_1000_greedy.full_500 === 100 && h.best_2000_greedy.full_500 === 100);
  assert.equal(h.best_1000_sampled.mean_return.toFixed(1), '490.9'); assert.equal(h.best_2000_sampled.mean_return.toFixed(1), '482.3');
  assert.equal(h.best_1000_sampled.full_500, 95); assert.equal(h.best_2000_sampled.full_500, 95);
  assert.deepEqual(native.gif_selection.returns, new Array(8).fill(500));
  says('was trained earlier with the same code, config and seed, and the recorded run reproduces it weight for weight', 'the policy saved after update 109, at step 223,232, when the 10-episode training average first reached 500', 'balanced for all 500 steps in every episode with greedy pushes',
       'it averaged 490.9 and 482.3, with 95 of 100 episodes reaching 500 in each range');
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
