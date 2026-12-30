#!/usr/bin/env node
// Insane Motion Graphics v1.3.0 — Auto QC (measured, one command)
// Usage: node scripts/qc_video.mjs <video.mp4> [--json]
// Checks: resolution/fps/duration/codec, blackdetect (must be zero),
// per-frame brightness min/max/max-jump, dark-pixel %, top-area frame diff,
// freezedetect long freezes, audio loudness mean/max, file size.
// Exit code 0 = all PASS, 1 = at least one FAIL. Numbers are always printed —
// "fixed/100%" claims need these numbers plus human-eye hero-frame QC.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';

const file = process.argv[2];
const asJson = process.argv.includes('--json');
if (!file || !fs.existsSync(file)) {
  console.error('Usage: node qc_video.mjs <video.mp4> [--json]');
  process.exit(2);
}
const results = [];
function check(name, pass, detail) {
  results.push({ name, pass: !!pass, detail });
}
function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return (r.stdout || '') + (r.stderr || '');
}

// --- ffprobe basics ---
const probe = JSON.parse(execFileSync('ffprobe', [
  '-v', 'error', '-show_entries',
  'stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels',
  '-show_entries', 'format=duration,size', '-of', 'json', file
], { encoding: 'utf8' }));
const v = probe.streams.find(s => s.codec_type === 'video') || {};
const a = probe.streams.find(s => s.codec_type === 'audio') || {};
const [fn, fd] = (v.r_frame_rate || '0/1').split('/').map(Number);
const fps = fd ? fn / fd : 0;
const duration = parseFloat(probe.format.duration || 0);
const sizeMB = (parseInt(probe.format.size || 0) / 1048576);
const sizeOk = (v.width === 1080 && v.height === 1920) || (v.width === 1920 && v.height === 1080) || (v.width === 1280 && v.height === 720);
check('resolution', sizeOk, `${v.width}x${v.height}`);
check('fps 60', Math.abs(fps - 60) < 0.5, `${fps.toFixed(2)} fps`);
check('video codec h264', v.codec_name === 'h264', v.codec_name || 'none');
check('audio aac 48kHz', a.codec_name === 'aac' && String(a.sample_rate) === '48000',
  `${a.codec_name || 'none'} ${a.sample_rate || '-'}Hz ${a.channels || '-'}ch`);
check('duration', duration > 3, `${duration.toFixed(2)}s`);
check('file size', sizeMB > 0.1 && sizeMB < 200, `${sizeMB.toFixed(2)} MB`);

// --- keyframe interval: GOP60 anti-pumping (max gap <= 1.1s) ---
try {
  const kf = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'frame=key_frame,pts_time', '-of', 'csv=p=0', file],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const times = kf.split('\n').filter(l => l.startsWith('1,'))
    .map(l => parseFloat(l.split(',')[1])).filter(isFinite);
  let maxGap = 0;
  for (let i = 1; i < times.length; i++) maxGap = Math.max(maxGap, times[i] - times[i - 1]);
  check('keyframe interval <= 1.1s (GOP60)', times.length > 1 && maxGap <= 1.1,
    `${times.length} keyframes, max gap ${maxGap.toFixed(2)}s`);
} catch (e) { check('keyframe interval <= 1.1s (GOP60)', false, String(e).slice(0, 100)); }

// --- blackdetect: zero black frames ---
const black = run('ffmpeg', ['-i', file, '-vf', 'blackdetect=d=0.01:pix_th=0.10', '-an', '-f', 'null', '-']);
const blackCount = (black.match(/black_start/g) || []).length;
check('black frames = 0', blackCount === 0, `${blackCount} black segment(s)`);

// --- freezedetect: no long freeze (>2.5s fully static) ---
const freeze = run('ffmpeg', ['-i', file, '-vf', 'freezedetect=n=-60dB:d=2.5', '-an', '-f', 'null', '-']);
const freezeCount = (freeze.match(/freeze_start/g) || []).length;
check('no freeze > 2.5s', freezeCount === 0, `${freezeCount} long freeze(s)`);

// --- per-frame brightness / dark pixels / top-area diff (270px wide luma) ---
const W = 270, H = Math.max(2, Math.round(270 * (v.height || 1920) / (v.width || 1080)) / 2) * 2;
const raw = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', `scale=${W}:${H},format=gray`,
  '-f', 'rawvideo', '-'], { maxBuffer: 512 * 1024 * 1024 });
const buf = raw.stdout;
const frameSize = W * H;
const frames = Math.floor(buf.length / frameSize);
let bMin = 255, bMax = 0, maxJump = 0, darkMax = 0, topSum = 0, topMax = 0, prevMean = null, prevTop = null;
const topRows = Math.max(1, Math.round(H * 0.16));
for (let f = 0; f < frames; f++) {
  const off = f * frameSize;
  let sum = 0, dark = 0;
  for (let i = 0; i < frameSize; i++) { const px = buf[off + i]; sum += px; if (px < 40) dark++; }
  const mean = sum / frameSize;
  bMin = Math.min(bMin, mean); bMax = Math.max(bMax, mean);
  if (prevMean !== null) maxJump = Math.max(maxJump, Math.abs(mean - prevMean));
  prevMean = mean;
  darkMax = Math.max(darkMax, 100 * dark / frameSize);
  const top = buf.subarray(off, off + topRows * W);
  if (prevTop) {
    let d = 0; for (let i = 0; i < top.length; i++) d += Math.abs(top[i] - prevTop[i]);
    const md = d / top.length; topSum += md; topMax = Math.max(topMax, md);
  }
  prevTop = Buffer.from(top);
}
const topMean = frames > 1 ? topSum / (frames - 1) : 0;
check('frames analysed', frames > 60, `${frames} frames @ ${W}x${H}`);
check('brightness range (no black/harsh)', bMin > 60, `min ${bMin.toFixed(1)} max ${bMax.toFixed(1)}`);
check('brightness max jump < 25', maxJump < 25, `max jump ${maxJump.toFixed(2)}`);
check('dark pixels < 5%', darkMax < 5, `max ${darkMax.toFixed(2)}%`);
check('top-area diff mean < 0.5 (blink)', topMean < 0.5, `mean ${topMean.toFixed(3)} max ${topMax.toFixed(3)}`);

// --- audio loudness ---
const vol = run('ffmpeg', ['-i', file, '-af', 'volumedetect', '-vn', '-f', 'null', '-']);
const meanDb = parseFloat((vol.match(/mean_volume:\s*(-?[\d.]+) dB/) || [])[1] ?? 'NaN');
const maxDb = parseFloat((vol.match(/max_volume:\s*(-?[\d.]+) dB/) || [])[1] ?? 'NaN');
check('audio mean -24..-12 dB', meanDb > -24 && meanDb < -12, `mean ${meanDb} dB`);
check('audio peak <= -1 dB (no clipping)', maxDb <= -1, `max ${maxDb} dB`);

const allPass = results.every(r => r.pass);
if (asJson) {
  console.log(JSON.stringify({ file, pass: allPass, checks: results }, null, 2));
} else {
  console.log(`QC: ${file}`);
  for (const r of results) console.log(`  ${r.pass ? 'PASS' : 'FAIL'}  ${r.name} — ${r.detail}`);
  console.log(allPass ? 'RESULT: PASS (measured) — now human-eye hero-frame QC'
                      : 'RESULT: FAIL — fix, re-render, re-run QC');
}
process.exit(allPass ? 0 : 1);
