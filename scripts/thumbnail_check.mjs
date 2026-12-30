#!/usr/bin/env node
// MTX Master Motion Graphics Studio — thumbnail auto-check (proxy metrics)
// Usage: node scripts/thumbnail_check.mjs <thumbnail.jpg|png> [--title "..."]
// Downscales with ffmpeg to 270px and 135px wide (feed sizes) and measures:
// dimensions/aspect, mean brightness, luma contrast (stddev), edge density
// at 135px (readability/clutter proxy), dark-pixel %, saturated-colour %.
// HONEST LIMIT: these are proxies. A PASS means "not obviously broken at
// tiny size" — the human-eye 1-second test at 135px is still required,
// plus the title-thumbnail pair check (references/thumbnail_clickable.md):
// title completes thumbnail, no repeated word >1, curiosity gap, honest
// payoff. --title runs the word-repeat part of that pair check.
// Exit 0 = PASS, 1 = FAIL.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const argv = process.argv.slice(2);
const file = argv.find(a => !a.startsWith('--'));
const titleIdx = argv.indexOf('--title');
const title = titleIdx >= 0 ? argv[titleIdx + 1] : null;
if (!file || !fs.existsSync(file)) {
  console.error('Usage: node thumbnail_check.mjs <image> [--title "..."]'); process.exit(2);
}
function probe() {
  const r = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file], { encoding: 'utf8' });
  const [w, h] = r.stdout.trim().split(',').map(Number); return { w, h };
}
function raw(w, fmt) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', `scale=${w}:-2,format=${fmt}`,
    '-frames:v', '1', '-f', 'rawvideo', '-'], { maxBuffer: 64 * 1024 * 1024 });
  return r.stdout;
}
const { w, h } = probe();
const aspect = w / h;
const g270 = raw(270, 'gray'), g135 = raw(135, 'gray'), rgb = raw(270, 'rgb24');
const stats = buf => {
  let sum = 0, dark = 0;
  for (const px of buf) { sum += px; if (px < 40) dark++; }
  const mean = sum / buf.length;
  let sq = 0; for (const px of buf) sq += (px - mean) ** 2;
  return { mean, std: Math.sqrt(sq / buf.length), darkPct: 100 * dark / buf.length };
};
const s = stats(g270);
// edge density at 135px: fraction of pixels with strong horizontal gradient
const w135 = 135, h135 = Math.floor(g135.length / w135);
let edges = 0, total = 0;
for (let y = 0; y < h135; y++) for (let x = 1; x < w135; x++) {
  total++; if (Math.abs(g135[y * w135 + x] - g135[y * w135 + x - 1]) > 30) edges++;
}
const edgePct = 100 * edges / Math.max(1, total);
let sat = 0; const pxCount = Math.floor(rgb.length / 3);
for (let i = 0; i < pxCount; i++) {
  const r = rgb[i * 3], g = rgb[i * 3 + 1], b = rgb[i * 3 + 2];
  if (Math.max(r, g, b) - Math.min(r, g, b) > 60) sat++;
}
const satPct = 100 * sat / Math.max(1, pxCount);

let fails = 0;
const check = (pass, name, detail) => {
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${name} — ${detail}`); if (!pass) fails++;
};
console.log(`thumbnail_check: ${file}`);
check((Math.abs(aspect - 9 / 16) < 0.03 && w >= 720) || (Math.abs(aspect - 16 / 9) < 0.03 && w >= 1280),
  'dimensions/aspect', `${w}x${h} aspect ${aspect.toFixed(3)} (want 1080x1920 Shorts or 1920x1080 long)`);
check(s.mean >= 80 && s.mean <= 248, 'mean brightness 80..248', s.mean.toFixed(1));
check(s.std >= 32, 'contrast luma stddev >= 32', s.std.toFixed(1));
check(edgePct >= 1.5 && edgePct <= 32, 'edge density @135px 1.5..32% (readable, not cluttered)', `${edgePct.toFixed(2)}%`);
check(s.darkPct < 25, 'dark pixels < 25% (no black-shadow look)', `${s.darkPct.toFixed(2)}%`);
check(satPct >= 3, 'saturated colour >= 3% (sky-blue/red accent present)', `${satPct.toFixed(2)}%`);
if (title) {
  const words = title.replace(/[?？।!,]/g, ' ').split(/\s+/).filter(x => x.length > 2);
  const dup = words.filter((x, i) => words.indexOf(x) !== i);
  check(dup.length === 0, 'title word-repeat (pair check)', dup.length ? `repeated: ${[...new Set(dup)].join(', ')}` : `${words.length} content words, none repeated`);
  console.log('  INFO  pair check rest is human: thumbnail (<=3 words, huge object/number) + title must complete each other, curiosity gap, honest payoff.');
}
console.log(fails ? `RESULT: FAIL (${fails}) — fix thumbnail, re-check` :
  'RESULT: PASS (proxy metrics) — human-eye 1-second test at 135px still required');
process.exit(fails ? 1 : 0);
