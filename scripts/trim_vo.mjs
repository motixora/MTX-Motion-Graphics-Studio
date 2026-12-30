#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [inputPath, workDir] = process.argv.slice(2);
if (!inputPath || !workDir) {
  console.error('Usage: node trim_vo.mjs <input_audio_path> <work_dir>');
  process.exit(1);
}

fs.mkdirSync(workDir, { recursive: true });
const outWav = path.join(workDir, 'vo_trimmed.wav');

// Remove leading/trailing silence, tighten mid-pauses > 0.14s to a natural 0.06s breath,
// broadcast-normalize to -15 LUFS, and resample to 48kHz stereo PCM.
execFileSync('ffmpeg', [
  '-y', '-v', 'error',
  '-i', inputPath,
  '-af', [
    'silenceremove=start_periods=1:start_duration=0.02:start_threshold=-38dB:stop_periods=-1:stop_duration=0.14:stop_threshold=-38dB:stop_silence=0.06',
    'areverse',
    'silenceremove=start_periods=1:start_duration=0.02:start_threshold=-38dB',
    'areverse',
    'loudnorm=I=-15:TP=-1.5:LRA=8',
    'aresample=48000'
  ].join(','),
  '-ac', '2',
  outWav
], { stdio: 'inherit' });

const durRaw = execFileSync('ffprobe', [
  '-v', 'error',
  '-show_entries', 'format=duration',
  '-of', 'default=noprint_wrappers=1:nokey=1',
  outWav
], { encoding: 'utf8' }).trim();

const duration = parseFloat(durRaw);
console.log(`TRIMMED_WAV=${outWav}`);
console.log(`DURATION_SEC=${duration.toFixed(3)}`);
console.log(`SUGGESTED_VIDEO_DURATION=${(duration + 0.16).toFixed(2)}`);
console.log('--- 100ms SPEECH ENERGY TIMELINE ---');

const buf = fs.readFileSync(outWav);
const sr = 48000;
const ds = buf.indexOf(Buffer.from('data')) + 8;
const tf = Math.floor((buf.length - ds) / 4);
const step = Math.floor(sr * 0.10);

for (let f = 0; f < tf; f += step) {
  let sum = 0, cnt = 0;
  for (let i = f; i < Math.min(tf, f + step); i++) {
    const v = buf.readInt16LE(ds + i * 4) / 32768;
    sum += v * v;
    cnt++;
  }
  const db = 20 * Math.log10(Math.sqrt(sum / Math.max(1, cnt)) + 1e-7);
  const bar = '#'.repeat(Math.max(0, Math.min(26, Math.round((db + 48) * 0.65))));
  console.log(`${(f / sr).toFixed(2).padStart(5)}s | ${db.toFixed(1).padStart(5)}dB | ${bar}`);
}
