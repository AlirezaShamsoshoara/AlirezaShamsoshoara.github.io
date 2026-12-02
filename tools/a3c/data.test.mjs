// Locks every recorded number the A3C post states to the exported data: node tools/a3c/data.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const json = path => JSON.parse(read(path));
const updates = json('assets/media/rl/a3c/a3c-update-steps.json');
const asyncDoc = json('assets/media/rl/a3c/a3c-async.json');
const training = json('assets/media/rl/a3c/a3c-checkpoints.json');
const native = json('assets/media/rl/a3c/lunarlander-a3c.json');
const post = read('_posts/2026-12-02-a3c-from-scoring-actions-to-choosing-them.md');
const figureText = ['_includes/rl/a3c-lab.html', '_includes/rl/a3c-update.html', '_includes/rl/a3c-async.html', '_includes/rl/a3c-training.html', '_includes/rl/a3c-native.html', 'assets/js/rl/a3c-article.mjs'].map(read).join('\n');
const facts = asyncDoc.run_a_facts;
const text = post.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const round = (x, d) => Number(x.toFixed(d));
const mean = xs => xs.reduce((a, b) => a + b, 0) / xs.length;
const byKey = key => updates.updates.find(u => u.key === key);

const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const says = (...phrases) => phrases.forEach(p => assert.ok(text.includes(p), `the post should say: ${p}`));

test('network size: 8 inputs, two shared layers of 128, four policy outputs, one value', () => {
  const params = 8 * 128 + 128 + 128 * 128 + 128 + 128 * 4 + 4 + 128 + 1;
  assert.equal(params, 18309);
  says('18,309 weights and biases');
});

test('early training: crashes and returns of the first 100 episodes', () => {
  const first = asyncDoc.curves.a.first_100;
  assert.equal(first.crashes, 92);
  assert.equal(Math.round(first.mean_return), -180);
  says('92 of the first 100 training episodes ended in a crash, and their returns averaged −180');
});

test('update 18 worked example: returns, advantages and rescaling', () => {
  const u = byKey('first-crash'), n = u.steps.length;
  assert.equal(u.version, 18);
  assert.equal(n, 13);
  assert.ok(u.episode_outcome.crash && u.episode_outcome.out_of_bounds);
  assert.equal(u.steps[n - 1].native, -100);
  assert.equal(u.returns[n - 1], -1);
  assert.equal(round(u.values_local[n - 1], 3), -0.058);
  assert.equal(round(u.advantages[n - 1], 3), -0.942);
  assert.equal(round(u.steps[n - 2].r, 4), -0.0638);
  assert.equal(u.steps[n - 2].a, 1, 'the step before the crash fired the left engine');
  assert.equal(round(u.returns[n - 2], 3), -1.054);
  assert.equal(round(-0.0638 + 0.99 * -1, 3), -1.054);
  assert.equal(round(u.values_local[n - 2], 4), -0.0583);
  assert.equal(round(u.advantages[n - 2], 3), -0.996);
  assert.ok(u.advantages.every(a => a < 0));
  assert.equal(round(Math.min(...u.advantages), 2), -1.54);
  assert.equal(round(Math.max(...u.advantages), 2), -0.94);
  const m = mean(u.advantages), sd = Math.sqrt(mean(u.advantages.map(a => (a - m) ** 2)));
  assert.equal(round(m, 3), -1.286);
  assert.equal(round(sd, 3), 0.182);
  assert.equal(round(u.normalized[n - 1], 2), 1.89);
  assert.equal(Math.max(...u.normalized), u.normalized[n - 1]);
  says('R = −1 + 0.99 × 0 = −1, A = −1 − (−0.058) = −0.942', 'R = −0.0638 + 0.99 × (−1) = −1.054, A = −1.054 − (−0.0583) = −0.996',
    'every one of the rollout\'s 13 advantages came out negative, from −1.54 to −0.94', 'the left engine\'s small fuel cost', 'the mean advantage was −1.286 and the spread 0.182', 'became +1.89, the highest in its rollout');
});

test('update 18 loss', () => {
  const u = byKey('first-crash'), st = u.stats;
  assert.equal(round(u.entropy_coef, 4), 0.1499);
  assert.equal(round(st.policy_loss, 6), 0.002811);
  assert.equal(round(st.value_loss, 4), 1.6869);
  assert.equal(round(st.entropy, 4), 1.3774);
  assert.equal(round(st.total_loss, 4), -0.1868);
  assert.equal(round(0.002811 + 0.01 * 1.6869 - 0.1499 * 1.3774, 4), -0.1868);
  says('L = 0.002811 + 0.01 × 1.6869 − 0.1499 × 1.3774 = −0.1868');
});

test('first landing on the pad: the actor learns almost nothing, the critic learns', () => {
  const u = byKey('first-pad-landing');
  assert.equal(u.version, 9872);
  assert.equal(u.steps.length, 12);
  assert.ok(u.steps.every(s => s.a === 0));
  assert.equal(u.steps[11].native, 100);
  assert.ok(u.advantages.every(a => a > 0.9 && a < 1.02));
  const none = u.per_action[0];
  assert.equal(round(none.mean_change * 100, 3), -0.025);
  assert.equal(round(u.value_before_mean, 3), -0.017);
  assert.equal(round(u.value_after_mean, 3), 0);
  says('In update 9,872', 'for its last 12 steps', 'about +0.9 to +1.0', 'moved by −0.025 percentage points', 'rose from −0.017 to 0.000');
});

test('first update: every action moved the way its rescaled advantage asked', () => {
  const u = byKey('first-update');
  assert.equal(u.version, 1);
  for (const a of u.per_action) { assert.ok(a.count > 0, `action ${a.action} was taken`); assert.equal(Math.sign(a.mean_change), Math.sign(a.mean_normalized), `action ${a.action}`); }
  assert.equal(round(u.per_action[1].mean_normalized, 2), 0.68);
  assert.equal(round(u.per_action[1].mean_change * 100, 2), 1.35);
  assert.equal(round(u.per_action[2].mean_normalized, 2), -0.45);
  assert.equal(round(u.per_action[2].mean_change * 100, 2), -1.3);
  says('+0.68, and its probability rose by 1.35 points', 'averaged −0.45, and it fell by 1.30 points');
});

test('late crash: every action moved against its rescaled advantage', () => {
  const u = byKey('late-crash');
  assert.equal(u.version, 14524);
  for (const a of u.per_action) { assert.ok(a.count > 0, `action ${a.action} was taken`); assert.notEqual(Math.sign(a.mean_change), Math.sign(a.mean_normalized), `action ${a.action}`); }
  assert.ok(Math.max(...u.per_action.map(a => Math.abs(a.mean_change * 100))) < 0.14);
  assert.equal(round(u.per_action[2].mean_prob_before, 2), 0.51);
  says('update 14,524', 'the main engine at 0.51', 'about 26,000 of them', 'to which this rollout adds a tenth');
  const share = facts.direction_agreement.agree / facts.direction_agreement.total;
  assert.ok(share > 0.64 && share < 0.7, `share ${share}`);
  says('only about two thirds of actions moved the way their rescaled advantage asked', 'about a third of actions moved against their rescaled advantage');
  assert.equal(Math.round(asyncDoc.timeline.count / 1000), 26);
});

test('asynchrony: staleness and the mid-run snapshot', () => {
  const t = asyncDoc.timeline;
  assert.equal(t.count, 25786);
  assert.equal(t.staleness_hist['3'], 21611);
  assert.equal(Math.round(100 * 21611 / 25786), 84);
  assert.equal(asyncDoc.snapshot_version, 12893);
  assert.deepEqual(asyncDoc.snapshot.map(s => s.episode_step), [120, 20, 60, 40]);
  const sh = asyncDoc.staleness_share_3;
  assert.equal(sh.a.three, 21611);
  assert.equal(Math.round(100 * sh.b.three / sh.b.total), 77);
  assert.equal(Math.round(100 * sh.c.three / sh.c.total), 75);
  says('21,611 of the 25,786 pushes, 84%', 'In runs B and C, recorded lightly, the share was 77% and 75%', 'At update 12,893, the four workers were at steps 120, 20, 60 and 40');
});

test('three runs with the same seed', () => {
  const last = name => asyncDoc.greedy[name][asyncDoc.greedy[name].length - 1];
  assert.equal(last('a').step, 500000);
  assert.equal(round(last('a').mean_return, 1), 175.6);
  assert.equal(round(last('b').mean_return, 1), -140.8);
  assert.equal(round(last('c').mean_return, 1), -24.3);
  const c300 = asyncDoc.greedy.c.find(g => Math.abs(g.step - 300000) < 100);
  assert.equal(round(c300.mean_return, 1), 186.1);
  says('their policies at 500,000 steps averaged 175.6, −140.8 and −24.3 for runs A, B and C', 'Run C had reached 186.1 at step 300,000');
});

test('training explorer numbers', () => {
  const c = step => training.checkpoints.find(k => k.step === step);
  const count = (k, o) => k.outcomes.filter(x => x === o).length;
  assert.equal(round(c(170001).mean_return, 1), 208.2);
  assert.equal(count(c(170001), 'crash'), 1);
  assert.deepEqual([facts.after_170k.episodes, facts.after_170k.crashes], [1120, 803]);
  says('crashed on only 1 of them, while 803 of the 1,120 training episodes after that step still crashed');
  assert.equal(count(c(200016), 'timeout'), 10);
  assert.equal(count(c(270007), 'flew-off'), 9);
  assert.equal(round(c(280035).mean_return, 1), 223.3);
  assert.equal(count(c(280035), 'pad'), 8);
  const best = training.checkpoints.reduce((b, k) => (k.mean_return > b.mean_return ? k : b));
  assert.equal(best.step, 280035);
  const curve = asyncDoc.curves.a;
  assert.equal(curve.episodes, 1859);
  assert.equal(curve.landed, 164);
  assert.equal(curve.crash, 1460);
  assert.equal(Math.round(10000 / (500000 / 25786) / 100) * 100, 500);
  says('step 170,001 averaged 208.2', 'At step 200,016 it hovered until the 1,000-step limit on all 10 starts', 'At step 270,007 it flew off the screen on 9 of them',
    'at step 280,035, it averaged 223.3, landing on the pad from 8 starts', 'Over all 1,859 training episodes it landed 164 times and crashed 1,460', 'about 500 pushes');
});

test('first landings during training (from the run log summary)', () => {
  assert.equal(facts.first_landing_step, 122507);
  assert.equal(facts.first_pad_landing_step, 190323);
  says('first landing came at step 122,507, and its first on the pad at step 190,323');
  assert.ok(byKey('first-pad-landing').global_step >= 190323 && byKey('first-pad-landing').global_step < 190400);
});

test('the repository agent: unfiltered evaluation and provenance', () => {
  const e = native.unfiltered_evaluation;
  assert.equal(e.pooled.episodes, 200);
  assert.equal(e.pooled.mean_return, 210.68);
  assert.equal(e.pooled.std_return, 60.32);
  assert.equal(e.ranges['380000'].mean_return, 212.04);
  assert.equal(e.ranges['580000'].mean_return, 209.32);
  assert.equal(e.ranges['380000'].native_landings + e.ranges['580000'].native_landings, 192);
  assert.equal(e.ranges['380000'].on_pad + e.ranges['580000'].on_pad, 135);
  assert.equal(e.ranges['380000'].crashes + e.ranges['580000'].crashes, 8);
  assert.equal(e.ranges['380000'].timeouts + e.ranges['580000'].timeouts, 0);
  assert.equal(native.checkpoint.step_tag, 250004);
  assert.equal(round(training.selected.mean_return, 1), 202.3);
  assert.equal(training.selected.outcomes.filter(o => o === 'pad' || o === 'landed').length, 10);
  says('averaged 210.68 with a standard deviation of 60.32', '192 of the 200 episodes, 135 of them on the pad, crashed 8 times', '212.04 on seeds 380000 to 380099 and 209.32 on 580000 to 580099',
    'it averaged 202.3 and landed all 10 times', 'saved at step 250,004');
});

test('lab sentence matches the lab', () => {
  says('20 of the 40 learners preferred the best choice after 600 updates without a baseline. With a learned baseline, 38 did', '17 learners got stuck', 'cut that to 6');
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
