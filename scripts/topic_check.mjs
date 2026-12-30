#!/usr/bin/env node
// MTX Master Motion Graphics Studio — topic scarcity / viral-pattern check
// Usage:
//   node scripts/topic_check.mjs --topic "ভাতার টাকা ৩১ ডিসেম্বরের আগে না তুললে বন্ধ?" \
//     [--yt-exact 2] [--yt-results 40] [--fear 5] [--number 5]
//     [--selfcheck 5] [--hook 4] [--dead procedure|ai-news|income|vague]
//   node scripts/topic_check.mjs --json topic.json   (same fields)
// Rubric (100): money/account-loss fear 25, specific number/date/deadline
// 20, 30-second phone self-check 20, scarcity evidence 20, hook 15.
// Sub-scores are 0-5 (scaled); omitted ones are auto-estimated from the
// title text and marked (auto) — override with flags after real research.
// Scarcity needs REAL YouTube counts supplied by the agent/user after
// running the printed queries; without them scarcity scores 0 and the
// verdict is PROVISIONAL. Never invent search counts.
// Dead patterns: pure procedure, AI news, income app, vague warning.
// Verdict: >=70 make, 50-69 reserve, <50 reject. See
// references/topic_scarcity_check.md.
import fs from 'node:fs';

const argv = process.argv.slice(2);
const opt = {};
for (let i = 0; i < argv.length; i++)
  if (argv[i].startsWith('--')) opt[argv[i].slice(2)] =
    (i + 1 < argv.length && !argv[i + 1].startsWith('--')) ? argv[++i] : true;
let inp = { ...opt };
if (opt.json) inp = { ...JSON.parse(fs.readFileSync(opt.json, 'utf8')), ...opt };
const topic = inp.topic || inp.title;
if (!topic) { console.error('Usage: node topic_check.mjs --topic "..." [--yt-exact N] [--yt-results N] [--fear 0-5] [--number 0-5] [--selfcheck 0-5] [--hook 0-5] [--dead kind]'); process.exit(2); }
const t = topic.toLowerCase();
const has = (...ws) => ws.some(w => t.includes(w));

// --- auto estimates (title text only, honest heuristics) ---
const auto = {
  fear: has('টাকা', 'বন্ধ', 'কেটে', 'হারা', 'বাতিল', 'জরিমানা', 'লক', 'ব্লক', 'money', 'blocked', 'cancel')
    ? (has('বন্ধ', 'কেটে', 'বাতিল', 'হারা', 'লক', 'ব্লক') ? 5 : 3) : 1,
  number: /[0-9০-৯]/.test(t) ? (has('আগে', 'তারিখ', 'ডিসেম্বর', 'জানুয়ারি', 'দিন', 'before', 'deadline') ? 5 : 4)
    : has('আজ', 'কাল', 'এখনই', 'today') ? 2 : 0,
  selfcheck: has('চেক', 'দেখুন', 'দেখো', 'মোবাইলে', 'ফোনে', 'check', 'আপনার') ? 4
    : has('কীভাবে', 'কিভাবে', 'how') ? 2 : 1,
  hook: /[?？]/.test(t) ? (has('না ', 'নাই', 'কি ', 'কেন') ? 5 : 4) : has('সাবধান', 'ভুল') ? 3 : 2,
};
const sub = k => inp[k] !== undefined ? { v: Math.max(0, Math.min(5, +inp[k])), src: 'given' }
                                     : { v: auto[k], src: 'auto' };
// --- scarcity from supplied counts ---
let scarcity = null;
if (inp['yt-exact'] !== undefined || inp.ytExact !== undefined) {
  const exact = +(inp['yt-exact'] ?? inp.ytExact);
  const total = +(inp['yt-results'] ?? inp.ytResults ?? NaN);
  scarcity = exact <= 2 ? 20 : exact <= 5 ? 16 : exact <= 10 ? 11 : exact <= 20 ? 6 : 2;
  if (!Number.isNaN(total) && total > 200) scarcity = Math.max(0, scarcity - 4);
  scarcity = { v: scarcity, exact, total };
}
// --- dead-pattern penalties ---
const deadRules = [
  ['procedure', -20, has('আবেদন করার নিয়ম', 'কীভাবে আবেদন', 'ফরম পূরণ', 'অফিসে গিয়ে', 'how to apply')],
  ['ai-news', -20, has('এআই এসেছে', 'নতুন এআই', 'ai news', 'chatgpt নতুন')],
  ['income', -25, has('ইনকাম অ্যাপ', 'টাকা আয় করার অ্যাপ', 'earn money app', 'ফ্রি টাকা অ্যাপ')],
  ['vague', -15, has('সাবধান থাকুন', 'সতর্ক থাকুন') && !/[0-9০-৯]/.test(t)],
];
const penalties = deadRules.filter(([k, , autoHit]) => inp.dead === k || autoHit);

const parts = [
  ['money/account-loss fear', sub('fear'), 25],
  ['specific number/date/deadline', sub('number'), 20],
  ['30s phone self-check', sub('selfcheck'), 20],
  ['hook strength', sub('hook'), 15],
];
let score = 0;
console.log(`topic_check: "${topic}"`);
for (const [name, s, max] of parts) {
  const pts = Math.round(s.v / 5 * max); score += pts;
  console.log(`  ${name.padEnd(32)} ${s.v}/5 (${s.src})  ${pts}/${max}`);
}
if (scarcity) {
  score += scarcity.v;
  console.log(`  ${'scarcity evidence'.padEnd(32)} exact=${scarcity.exact} total=${Number.isNaN(scarcity.total) ? '?' : scarcity.total}  ${scarcity.v}/20`);
} else console.log(`  ${'scarcity evidence'.padEnd(32)} NOT SUPPLIED  0/20  <- run queries below, rerun with --yt-exact N`);
for (const [k, p] of penalties) { score += p; console.log(`  DEAD PATTERN ${k}  ${p}`); }
score = Math.max(0, Math.min(100, score));
const verdict = score >= 70 ? 'MAKE' : score >= 50 ? 'RESERVE' : 'REJECT';
console.log(`SCORE ${score}/100  VERDICT ${verdict}${scarcity ? '' : ' (PROVISIONAL — no scarcity evidence yet)'}`);
console.log('\nYouTube queries to run (count exact-topic videos in first ~20 results):');
const core = topic.replace(/[?？।!]/g, '').trim();
console.log(`  1. ${core}`);
console.log(`  2. "${core.split(/\s+/).slice(0, 4).join(' ')}"`);
console.log(`  3. ${core} ২০২৬`);
console.log(`  4. (English equivalent of the same problem, e.g. translate the core terms)`);
console.log('Scarce = <=5 exact-topic videos and none with the same number/deadline angle. ' +
  'Crowded = >20 exact or a big channel already answered it. Record counts, never guess them.');
