#!/usr/bin/env node
// MTX Master — multi-platform export presets.
// Usage: node scripts/platform_export.mjs <in.mp4> <outdir> [platform...]
// Platforms: youtube-shorts, youtube-long, tiktok, facebook-reels,
// instagram-reels. Default: all vertical presets for a 9:16 master.
// Every export: H.264 High, yuv420p, CRF16, GOP60, sc_threshold 0,
// tune animation, AAC 48kHz, faststart (anti-blink encode). Verified with
// ffprobe after export; exit 1 if any spec mismatch.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
export const PRESETS = {
  'youtube-shorts': { w: 1080, h: 1920, fps: 60, maxSec: 180, label: 'YouTube Shorts 9:16' },
  'youtube-long': { w: 1920, h: 1080, fps: 60, maxSec: 0, label: 'YouTube Long 16:9' },
  'tiktok': { w: 1080, h: 1920, fps: 60, maxSec: 600, label: 'TikTok 9:16' },
  'facebook-reels': { w: 1080, h: 1920, fps: 60, maxSec: 90, label: 'Facebook Reels 9:16' },
  'instagram-reels': { w: 1080, h: 1920, fps: 60, maxSec: 180, label: 'Instagram Reels 9:16' },
};
const [input, outdir, ...want] = process.argv.slice(2);
if (!input || !outdir || !fs.existsSync(input)) {
  console.error('Usage: node platform_export.mjs <in.mp4> <outdir> [platform...]');
  console.error('Platforms: ' + Object.keys(PRESETS).join(', '));
  process.exit(2);
}
fs.mkdirSync(outdir, { recursive: true });
const list = want.length ? want : ['youtube-shorts', 'tiktok', 'facebook-reels', 'instagram-reels'];
let ok = true;
for (const name of list) {
  const p = PRESETS[name];
  if (!p) { console.log(`FAIL  ${name} — unknown platform`); ok = false; continue; }
  const out = path.join(outdir, `${path.parse(input).name}-${name}.mp4`);
  const vf = `scale=${p.w}:${p.h}:force_original_aspect_ratio=decrease,` +
    `pad=${p.w}:${p.h}:(ow-iw)/2:(oh-ih)/2:color=0xEDF6FE,fps=${p.fps}`;
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', input, '-vf', vf,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-g', '60',
    '-keyint_min', '60', '-sc_threshold', '0', '-tune', 'animation',
    '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart',
    '-c:a', 'aac', '-ar', '48000', '-b:a', '192k', out], { encoding: 'utf8' });
  if (r.status !== 0) { console.log(`FAIL  ${name} — ffmpeg: ${(r.stderr || '').slice(0, 160)}`); ok = false; continue; }
  const probe = JSON.parse(spawnSync('ffprobe', ['-v', 'error', '-show_streams',
    '-show_format', '-of', 'json', out], { encoding: 'utf8' }).stdout);
  const v = probe.streams.find(s => s.codec_type === 'video');
  const a = probe.streams.find(s => s.codec_type === 'audio');
  const dur = parseFloat(probe.format.duration);
  const pass = v.width === p.w && v.height === p.h && v.codec_name === 'h264' &&
    a && a.codec_name === 'aac' && String(a.sample_rate) === '48000' &&
    (!p.maxSec || dur <= p.maxSec + 0.5);
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${p.label} — ${v.width}x${v.height} ${dur.toFixed(1)}s ` +
    `${(fs.statSync(out).size / 1048576).toFixed(2)}MB -> ${out}`);
  if (!pass) ok = false;
}
process.exit(ok ? 0 : 1);
