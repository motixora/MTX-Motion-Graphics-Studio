#!/usr/bin/env node
// MTX Master Motion Graphics Studio — sync QC (measured, honest)
// Usage:
//   node scripts/sync_qc.mjs <sync.json|words.js> [--duration 24.9]
//        [--naming "মোবাইল@3.35,এনআইডি@6.47,সিম@9.62"]
// Accepts: sync_table --words --json ({rows:[{start,end,line,words:[{w,
// start,end}]}], wordRows}), generic [{start,end,text|word|w}],
// {lines|words|wordRows:[...]}, and words.js (const LINES=[[...],...]).
// Checks: monotonic starts, end>start, overlap > 0.05s = FAIL, gaps
// (reported; > 1.5s = FAIL), coverage vs --duration (last end within
// 0.75s), naming moments: a word/line containing the term must START
// within ±0.35s of the given time (voice+caption+visual+SFX land there).
// Exit 0 = PASS, 1 = FAIL. See references/sync_timing.md.
import fs from 'node:fs';

const argv = process.argv.slice(2);
const file = argv.find(a => !a.startsWith('--'));
const opt = {};
for (let i = 0; i < argv.length; i++)
  if (argv[i].startsWith('--')) opt[argv[i].slice(2)] = argv[i + 1];
if (!file || !fs.existsSync(file)) {
  console.error('Usage: node sync_qc.mjs <sync.json|words.js> [--duration 24.9] [--naming "term@sec,..."]');
  process.exit(2);
}
let data;
const raw = fs.readFileSync(file, 'utf8');
try { data = JSON.parse(raw); }
catch { // words.js style: extract the first [...] array literal
  const m = raw.match(/=\s*(\[[\s\S]*\])\s*;?\s*$/);
  if (!m) { console.error('FAIL cannot parse file as JSON or words.js array'); process.exit(1); }
  data = JSON.parse(m[1]);
}
const norm = e => ({
  start: +e.start, end: +e.end,
  text: String(e.text ?? e.word ?? e.w ?? e.line ?? ''),
});
let lines = [], words = [];
if (Array.isArray(data) && data.length && Array.isArray(data[0])) { // LINES
  words = data.flat().map(norm);
} else if (Array.isArray(data)) {
  words = data.map(norm);
} else {
  if (Array.isArray(data.rows)) {
    lines = data.rows.map(norm);
    words = data.rows.flatMap(r => (r.words || []).map(norm));
  }
  if (!words.length && Array.isArray(data.wordRows)) words = data.wordRows.map(norm);
  if (!words.length && Array.isArray(data.words)) words = data.words.map(norm);
  if (!lines.length && Array.isArray(data.lines)) lines = data.lines.map(norm);
  if (!opt.duration && data.duration) opt.duration = data.duration;
}
const entries = words.length ? words : lines;
if (!entries.length) { console.error('FAIL no timed entries found'); process.exit(1); }

let fails = 0;
const line = (pass, name, detail) => {
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name} — ${detail}`);
  if (!pass) fails++;
};
console.log(`sync_qc: ${file} (${lines.length} lines, ${words.length} words)`);
const badSpan = entries.filter(e => !(e.end > e.start) || e.start < 0);
line(!badSpan.length, 'every end > start >= 0', badSpan.length ? JSON.stringify(badSpan[0]) : `${entries.length} entries ok`);
let mono = true, maxOverlap = 0, maxGap = 0, gapAt = '';
for (let i = 1; i < entries.length; i++) {
  if (entries[i].start < entries[i - 1].start) mono = false;
  maxOverlap = Math.max(maxOverlap, entries[i - 1].end - entries[i].start);
  const gap = entries[i].start - entries[i - 1].end;
  if (gap > maxGap) { maxGap = gap; gapAt = `${entries[i - 1].text} -> ${entries[i].text}`; }
}
line(mono, 'monotonic starts', mono ? 'starts never go backwards' : 'a start goes backwards');
line(maxOverlap <= 0.05, 'overlap <= 0.05s', `max overlap ${maxOverlap.toFixed(3)}s`);
line(maxGap <= 1.5, 'no gap > 1.5s', `max gap ${maxGap.toFixed(2)}s (${gapAt})`);
if (lines.length && words.length) {
  const outside = words.filter(w => !lines.some(l => w.start >= l.start - 0.01 && w.end <= l.end + 0.01));
  line(!outside.length, 'words inside their phrase bounds', outside.length ? JSON.stringify(outside[0]) : 'all words inside lines');
}
const lastEnd = Math.max(...entries.map(e => e.end));
if (opt.duration) {
  const d = parseFloat(opt.duration), diff = d - lastEnd;
  line(diff >= -0.05 && diff <= 0.75, 'coverage vs duration',
    `last end ${lastEnd.toFixed(2)}s, duration ${d}s, tail ${diff.toFixed(2)}s (allowed -0.05..0.75)`);
} else console.log(`  INFO  coverage — last end ${lastEnd.toFixed(2)}s (pass --duration to check tail)`);
if (opt.naming) {
  for (const part of String(opt.naming).split(',')) {
    const [term, t] = part.split('@'); const target = parseFloat(t);
    const hits = entries.filter(e => e.text.includes(term.trim()));
    if (!hits.length) { line(false, `naming "${term}"`, 'term not found in timed entries'); continue; }
    const best = hits.reduce((a, b) => Math.abs(b.start - target) < Math.abs(a.start - target) ? b : a);
    line(Math.abs(best.start - target) <= 0.35, `naming "${term}" @ ${target}s`,
      `closest "${best.text}" starts ${best.start.toFixed(2)}s (off by ${Math.abs(best.start - target).toFixed(2)}s, allowed 0.35)`);
  }
}
console.log(fails ? `RESULT: FAIL (${fails} check(s)) — fix timings, re-run` :
  'RESULT: PASS (measured) — naming moments still need one ear-check at 1x');
process.exit(fails ? 1 : 0);
