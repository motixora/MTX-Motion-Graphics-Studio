#!/usr/bin/env node
// MTX Master Motion Graphics Studio — Sync Table Helper
// Usage: node scripts/sync_table.mjs <vo_trimmed.wav> <script.txt> [--json] [--words]
// Detects speech phrases with ffmpeg silencedetect and maps them, in order,
// to the non-empty lines of script.txt. Prints a sync table:
//   start | end | spoken line | visual (fill in) | SFX (fill in)
// Voice + caption + logo/visual must land together on these times.
//
// --words: also split each exact phrase [start,end] into word rows for
// karaoke captions / naming-moment sync. Words are weighted Bangla-aware
// (base per word + grapheme/syllable-ish units, long words longer, digits
// heavier, punctuation pause bonus) inside the REAL phrase bounds — word
// times are monotonic, inside the phrase, and cover it exactly.
// --words --json: rows gain a `words` array and a flat `wordRows` list is
// added. Without --words, output is unchanged from before.
//
// Manual refine guidance: phrase bounds are real (silence-detected), word
// splits inside a phrase are weighted estimates. When forced alignment /
// Whisper word timestamps are available, replace the word rows with those
// real timings. Always ear-check the naming-moment words (app/company/
// object names, numbers, লাইক/সাবস্ক্রাইব): voice + caption highlight +
// logo/visual + SFX must land at that exact word start; nudge that word's
// start by ear if needed and shift its neighbours to keep monotonic order.
import { spawnSync, execFileSync } from 'node:child_process';
import fs from 'node:fs';

const argv = process.argv.slice(2);
const [wav, scriptPath] = argv.filter(a => !a.startsWith('--'));
const asJson = argv.includes('--json');
const withWords = argv.includes('--words');
if (!wav || !scriptPath || !fs.existsSync(wav) || !fs.existsSync(scriptPath)) {
  console.error('Usage: node sync_table.mjs <vo_trimmed.wav> <script.txt> [--json] [--words]');
  process.exit(2);
}
const lines = fs.readFileSync(scriptPath, 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
const duration = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries',
  'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', wav], { encoding: 'utf8' }).trim());

const r = spawnSync('ffmpeg', ['-i', wav, '-af', 'silencedetect=noise=-38dB:d=0.14',
  '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const log = (r.stdout || '') + (r.stderr || '');
const events = [];
for (const m of log.matchAll(/silence_(start|end):\s*([\d.]+)/g)) {
  events.push({ type: m[1], t: parseFloat(m[2]) });
}
// Build speech segments between silences
const segments = [];
let speechStart = 0;
for (const e of events) {
  if (e.type === 'start' && e.t > speechStart + 0.05) segments.push([speechStart, e.t]);
  if (e.type === 'end') speechStart = e.t;
}
if (duration > speechStart + 0.05) segments.push([speechStart, duration]);

// If segment count != line count, merge/split proportionally by line length
// but keep real segment boundaries wherever possible.
let rows;
if (segments.length >= lines.length && lines.length > 1) {
  // Phrase boundary = real silence gap nearest to where the script line
  // should end by character share of total speech time.
  const totalChars = lines.reduce((sum, l) => sum + l.length, 0);
  const speechTotal = segments.reduce((sum, [a, b]) => sum + (b - a), 0) || duration;
  const timeAt = (share) => {
    let target = share * speechTotal;
    for (const [a, b] of segments) {
      if (target <= b - a) return a + target;
      target -= (b - a);
    }
    return duration;
  };
  const gaps = [];
  for (let i = 0; i < segments.length - 1; i++) {
    gaps.push({ after: i, mid: (segments[i][1] + segments[i + 1][0]) / 2 });
  }
  const used = new Set(); const cuts = []; let acc = 0;
  for (let i = 0; i < lines.length - 1; i++) {
    acc += lines[i].length;
    const expected = timeAt(acc / totalChars);
    let best = null;
    for (const g of gaps) {
      if (used.has(g.after)) continue;
      if (!best || Math.abs(g.mid - expected) < Math.abs(best.mid - expected)) best = g;
    }
    used.add(best.after); cuts.push(best.after);
  }
  cuts.sort((a, b) => a - b);
  rows = []; let segFrom = 0;
  cuts.forEach((cut, i) => {
    rows.push({ start: segments[segFrom][0], end: segments[cut][1], line: lines[i] });
    segFrom = cut + 1;
  });
  rows.push({ start: segments[segFrom][0], end: segments[segments.length - 1][1],
    line: lines[lines.length - 1] });
} else if (segments.length === lines.length) {
  rows = lines.map((line, i) => ({ start: segments[i][0], end: segments[i][1], line }));
} else {
  // Map each line to the segment span by cumulative character share of speech time
  const totalChars = lines.reduce((s, l) => s + l.length, 0);
  const speechTotal = segments.reduce((s, [a, b]) => s + (b - a), 0) || duration;
  let acc = 0;
  const timeAt = (share) => {
    let target = share * speechTotal;
    for (const [a, b] of segments) {
      if (target <= b - a) return a + target;
      target -= (b - a);
    }
    return duration;
  };
  rows = lines.map(line => {
    const start = timeAt(acc / totalChars);
    acc += line.length;
    const end = timeAt(acc / totalChars);
    return { start, end, line };
  });
  console.error(`note: ${segments.length} speech segments vs ${lines.length} script lines — boundaries mapped by line length inside real speech time; verify by ear.`);
}
rows = rows.map(r => ({ ...r, start: +r.start.toFixed(2), end: +r.end.toFixed(2),
  visual: '', sfx: '' }));

// ---- --words: Bangla-aware weighted word split inside each phrase -------
function graphemeUnits(word) {
  const bare = word.replace(/[।,;:?!…—–\-()"“”'‘’]/g, '');
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return [...new Intl.Segmenter('bn', { granularity: 'grapheme' }).segment(bare)].length;
  }
  return [...bare].filter(c => !/\p{M}/u.test(c)).length;
}
function wordWeight(word) {
  const units = Math.max(1, graphemeUnits(word));
  let w = 0.6 + 0.5 * units;                    // base + syllable-ish length
  if (units > 6) w += (units - 6) * 0.2;       // long words run longer
  const digits = (word.match(/[0-9০-৯]/g) || []).length;
  w += digits * 0.8;                            // spoken numbers are heavy
  if (/[।?!…]$/.test(word)) w += 1.4;           // sentence pause after word
  else if (/[,;:]$/.test(word)) w += 0.9;       // clause pause after word
  else if (/[—–-]$/.test(word)) w += 0.5;
  return w;
}
function splitWords(row) {
  const tokens = row.line.trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const weights = tokens.map(wordWeight);
  const total = weights.reduce((s, w) => s + w, 0);
  const span = Math.max(0, row.end - row.start);
  // Shared boundaries: monotonic, inside [start,end], covering the phrase.
  const bounds = [row.start];
  let acc = 0;
  for (let i = 0; i < tokens.length - 1; i++) {
    acc += weights[i];
    bounds.push(+(row.start + (acc / total) * span).toFixed(2));
  }
  bounds.push(row.end);
  for (let i = 1; i < bounds.length; i++) {
    bounds[i] = Math.min(row.end, Math.max(bounds[i - 1], bounds[i]));
  }
  bounds[bounds.length - 1] = row.end;
  return tokens.map((w, i) => ({ w, start: bounds[i], end: bounds[i + 1] }));
}
let wordRows = null;
if (withWords) {
  wordRows = [];
  rows.forEach((row, lineIndex) => {
    row.words = splitWords(row);
    for (const word of row.words) {
      wordRows.push({ line: lineIndex, word: word.w, start: word.start, end: word.end });
    }
  });
}

if (asJson) {
  const out = { wav, script: scriptPath, duration: +duration.toFixed(2), rows };
  if (withWords) out.wordRows = wordRows;
  console.log(JSON.stringify(out, null, 2));
} else {
  console.log(`Sync table — ${scriptPath} (${duration.toFixed(2)}s voice)`);
  console.log('| start | end | spoken line | visual | SFX |');
  console.log('|------:|----:|-------------|--------|-----|');
  for (const r of rows) console.log(`| ${r.start.toFixed(2)} | ${r.end.toFixed(2)} | ${r.line} |  |  |`);
  if (withWords) {
    console.log('');
    console.log('Word rows (--words, weighted inside real phrase bounds; ear-check naming-moment words):');
    console.log('| line | start | end | word |');
    console.log('|-----:|------:|----:|------|');
    for (const w of wordRows) {
      console.log(`| ${w.line + 1} | ${w.start.toFixed(2)} | ${w.end.toFixed(2)} | ${w.word} |`);
    }
  }
}
