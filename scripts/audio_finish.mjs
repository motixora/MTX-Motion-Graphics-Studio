#!/usr/bin/env node
// Insane Motion Graphics — audio finish (loud, clear, no clipping)
// Usage:
//   node scripts/audio_finish.mjs <in.wav|mp3> <out.wav>
//   node scripts/audio_finish.mjs <voice.wav> <out.wav> --music bed.mp3 --duck
//   --preset shorts (-14 LUFS, default) | --preset long (-16 LUFS)
//
// Chain: highpass f=70 -> light acompressor -> loudnorm I=-14 TP=-1.5
// LRA=11 (two-pass measured, linear when possible) -> alimiter (<= -1.5dB)
// -> 48kHz stereo WAV. Measures before/after (volumedetect mean/peak +
// loudnorm integrated LUFS) and prints a table. Exit 1 if peak > -1dB
// after finishing. --music --duck: music is sidechain-ducked under the
// voice (threshold 0.02, ratio 8) and mixed at reduced level; with music
// the voice loudnorm is single-pass (documented limit), limiter still last.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const argv = process.argv.slice(2);
const pos = argv.filter(a => !a.startsWith('--'));
const opt = {};
for (let i = 0; i < argv.length; i++)
  if (argv[i].startsWith('--')) opt[argv[i].slice(2)] =
    (i + 1 < argv.length && !argv[i + 1].startsWith('--')) ? argv[++i] : true;
const [input, output] = pos;
if (!input || !output || !fs.existsSync(input)) {
  console.error('Usage: node audio_finish.mjs <in> <out.wav> [--music bed.mp3 --duck]');
  process.exit(2);
}
if (opt.music && !fs.existsSync(opt.music)) { console.error(`music not found: ${opt.music}`); process.exit(2); }

function ff(args) {
  const r = spawnSync('ffmpeg', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return { status: r.status, log: (r.stdout || '') + (r.stderr || '') };
}
function measure(file) {
  const vol = ff(['-i', file, '-af', 'volumedetect', '-vn', '-f', 'null', '-']).log;
  const ln = ff(['-i', file, '-af', `loudnorm=I=${targetI}:TP=-1.5:LRA=11:print_format=json`,
    '-vn', '-f', 'null', '-']).log;
  let lufs = NaN, tp = NaN;
  const m = ln.match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
  if (m) { try { const j = JSON.parse(m[0]); lufs = parseFloat(j.input_i); tp = parseFloat(j.input_tp); } catch {} }
  return {
    mean: parseFloat((vol.match(/mean_volume:\s*(-?[\d.]+) dB/) || [])[1]),
    peak: parseFloat((vol.match(/max_volume:\s*(-?[\d.]+) dB/) || [])[1]),
    lufs, truePeak: tp,
  };
}

const targetI = opt.preset === 'long' ? -16 : -14; // shorts -14 LUFS, long -16 LUFS
const before = measure(input);
const voiceChain = 'highpass=f=70,acompressor=threshold=-18dB:ratio=2.5:attack=10:release=180:makeup=1.5';
let r;
if (opt.music) {
  const duck = opt.duck
    ? '[m][sc]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=300[ducked];[v][ducked]'
    : '[v][m]';
  const fc = `[0:a]${voiceChain},loudnorm=I=${targetI}:TP=-1.5:LRA=11,aresample=48000,asplit=2[v][sc];` +
    `[1:a]aresample=48000,volume=0.35[m];${duck}amix=inputs=2:duration=first:normalize=0,` +
    `alimiter=limit=0.84:level=false[out]`;
  r = ff(['-y', '-v', 'error', '-i', input, '-i', opt.music, '-filter_complex', fc,
    '-map', '[out]', '-ac', '2', '-ar', '48000', output]);
} else {
  // Pass 1: measure the hp+comp signal so loudnorm can run linear two-pass.
  const m1 = ff(['-i', input, '-af',
    `${voiceChain},loudnorm=I=${targetI}:TP=-1.5:LRA=11:print_format=json`, '-vn', '-f', 'null', '-']).log;
  let ln = `loudnorm=I=${targetI}:TP=-1.5:LRA=11`;
  const mm = m1.match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
  if (mm) {
    const j = JSON.parse(mm[0]);
    ln += `:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}` +
          `:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`;
    console.log(`two-pass loudnorm: measured I=${j.input_i} LUFS TP=${j.input_tp} dBTP offset=${j.target_offset}`);
  } else console.log('loudnorm measure parse failed — single-pass fallback (same target)');
  r = ff(['-y', '-v', 'error', '-i', input, '-af',
    `${voiceChain},${ln},aresample=48000,alimiter=limit=0.84:level=false`,
    '-ac', '2', '-ar', '48000', output]);
}
if (r.status !== 0) { console.error(r.log); console.error('FAIL audio_finish: ffmpeg error'); process.exit(1); }

const after = measure(output);
const row = (k, u) => console.log(
  `  ${k.padEnd(14)} before ${String(before[k]).padStart(7)} ${u}   after ${String(after[k]).padStart(7)} ${u}`);
console.log(`audio_finish: ${input} -> ${output}${opt.music ? ` (+music ${opt.music}${opt.duck ? ', ducked' : ''})` : ''}`);
row('mean', 'dB '); row('peak', 'dB '); row('lufs', 'LUFS'); row('truePeak', 'dBTP');
if (!(after.peak <= -1)) { console.error(`FAIL peak ${after.peak} dB > -1 dB — clipping risk, do not ship`); process.exit(1); }
console.log(`PASS peak ${after.peak} dB <= -1 dB, integrated ${after.lufs} LUFS (target ${targetI})`);
