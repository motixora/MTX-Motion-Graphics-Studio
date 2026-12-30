#!/usr/bin/env node
// MTX Master — thumbnail A/B/C CTR-proxy scorer.
// Usage: node scripts/thumbnail_ab.mjs thumbA.jpg thumbB.jpg [thumbC.jpg] [--title "…"]
// Measures at feed size (135px wide): contrast (luma std), colour pop
// (mean saturation), edge density (text/object legibility proxy), dark %,
// bright %. Prints a ranked table + winner. Proxy only — real CTR is known
// after upload; use this to pick the strongest variant before publishing.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
const files = process.argv.slice(2).filter(a => !a.startsWith('--'));
const ti = process.argv.indexOf('--title');
const title = ti >= 0 ? process.argv[ti + 1] : '';
if (!files.length) { console.error('Usage: node thumbnail_ab.mjs <img...> [--title "…"]'); process.exit(2); }
function pixels(file, w) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', `scale=${w}:-1`,
    '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(`ffmpeg failed for ${file}`);
  return r.stdout;
}
function score(file) {
  const buf = pixels(file, 135);
  const n = buf.length / 3;
  let lum = [], sat = 0, dark = 0, bright = 0;
  for (let i = 0; i < buf.length; i += 3) {
    const [r, g, b] = [buf[i], buf[i + 1], buf[i + 2]];
    const l = 0.299 * r + 0.587 * g + 0.114 * b;
    lum.push(l);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    sat += mx ? (mx - mn) / mx : 0;
    if (l < 40) dark++; if (l > 220) bright++;
  }
  const mean = lum.reduce((a, b) => a + b, 0) / n;
  const std = Math.sqrt(lum.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
  // edge density: horizontal luma jumps > 40 (row width 135)
  let edges = 0, pairs = 0;
  for (let i = 0; i + 1 < lum.length; i++) {
    if ((i + 1) % 135 === 0) continue;
    pairs++; if (Math.abs(lum[i] - lum[i + 1]) > 40) edges++;
  }
  const m = {
    contrast: +std.toFixed(1), saturation: +(sat / n).toFixed(3),
    edgePct: +(100 * edges / pairs).toFixed(2),
    darkPct: +(100 * dark / n).toFixed(2), brightPct: +(100 * bright / n).toFixed(1),
  };
  // CTR-proxy: contrast + colour pop + legible edges, penalise mostly-dark
  m.score = +(Math.min(std, 80) * 0.6 + m.saturation * 40 +
    Math.min(m.edgePct, 12) * 2 - Math.max(0, m.darkPct - 10)).toFixed(1);
  return m;
}
const rows = files.filter(f => fs.existsSync(f)).map(f => ({ file: f, ...score(f) }));
rows.sort((a, b) => b.score - a.score);
for (const r of rows)
  console.log(`${r.file}  score ${r.score}  contrast ${r.contrast}  sat ${r.saturation}  edge ${r.edgePct}%  dark ${r.darkPct}%  bright ${r.brightPct}%`);
if (title) console.log(`title: ${title} (${title.split(/\s+/).length} words — thumbnail must complete, not repeat, the title)`);
console.log(`WINNER: ${rows[0].file} (CTR-proxy; real CTR after upload)`);
