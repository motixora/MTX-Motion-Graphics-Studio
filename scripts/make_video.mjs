#!/usr/bin/env node
// MTX Master Motion Graphics Studio — one-command pipeline
// Usage:
//   node scripts/make_video.mjs --scene scene.html --audio final.wav \
//     --out out.mp4 --duration 24.9 --size 1080x1920 \
//     [--voice vo_raw.mp3 --script script.txt] [--work dir] [--skip-qc]
//
// Stages: [1/5] check_env -> [2/5] trim_vo (only with --voice)
//         -> [3/5] sync_table --words (only with --voice + --script;
//            writes <work>/sync.json) -> [4/5] render_cdp -> [5/5] qc_video
// Stops at the first failing stage with a nonzero exit code.
//
// LOCKED VOICE RULE: --voice must be the already-generated locked-voice
// file. If it is missing this script errors and stops — it NEVER falls
// back to another TTS voice. Generate the locked voice first, then rerun.
// render_cdp usage (from its source):
//   node render_cdp.mjs <scene.html> <audio.wav> <output.mp4>
//        <duration_sec> [preview_frames_csv] [WxH]   (60fps, PNG pipe)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = {};
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith('--')) {
    const k = argv[i].slice(2);
    opt[k] = (i + 1 < argv.length && !argv[i + 1].startsWith('--')) ? argv[++i] : true;
  }
}
if (opt.help || !opt.scene || !opt.out) {
  console.error('Usage: node make_video.mjs --scene scene.html --audio final.wav --out out.mp4 --duration 24.9 --size 1080x1920 [--voice vo.mp3 --script script.txt] [--work dir] [--skip-qc]');
  process.exit(2);
}
const scene = path.resolve(opt.scene);
const out = path.resolve(opt.out);
const size = opt.size || '1080x1920';
const work = path.resolve(opt.work || path.dirname(out));
fs.mkdirSync(work, { recursive: true });
fs.mkdirSync(path.dirname(out), { recursive: true });

function fail(stage, msg) { console.error(`FAIL [${stage}] ${msg}`); process.exit(1); }
if (!fs.existsSync(scene)) fail('0/5', `scene not found: ${scene}`);
if (opt.voice && !fs.existsSync(opt.voice)) {
  fail('0/5', `voice file not found: ${opt.voice}\n` +
    'Locked-voice rule: generate the locked MTX voice file first. ' +
    'This pipeline will NOT switch to any other TTS voice.');
}
if (opt.script && !fs.existsSync(opt.script)) fail('0/5', `script not found: ${opt.script}`);
if (opt.audio && !fs.existsSync(opt.audio)) fail('0/5', `audio not found: ${opt.audio}`);
if (!opt.audio && !opt.voice) fail('0/5', 'give --audio final.wav and/or --voice vo.mp3');

function run(stage, label, args, { capture = false } = {}) {
  console.log(`\n[${stage}] ${label}`);
  const r = spawnSync(process.execPath, args, {
    encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
    stdio: capture ? 'pipe' : 'inherit',
  });
  if (r.status !== 0) {
    if (capture) process.stderr.write((r.stdout || '') + (r.stderr || ''));
    fail(stage, `${label} exited ${r.status} — pipeline stopped, nothing after this stage ran.`);
  }
  return r.stdout || '';
}

// [1/5] environment
const envOut = run('1/5', 'check_env', [path.join(here, 'check_env.mjs')], { capture: true });
try {
  const env = JSON.parse(envOut);
  console.log(`  ready=${env.ready} node=${env.nodeVersion} ffmpeg=${env.ffmpeg} browser=${env.browser}`);
} catch { console.log(envOut.trim()); }

// [2/5] trim voiceover (optional)
let trimmed = null;
if (opt.voice) {
  const o = run('2/5', `trim_vo ${opt.voice} -> ${work}`, [path.join(here, 'trim_vo.mjs'), path.resolve(opt.voice), work], { capture: true });
  const m = o.match(/TRIMMED_WAV=(.+)/); const d = o.match(/DURATION_SEC=([\d.]+)/);
  trimmed = m ? m[1].trim() : path.join(work, 'vo_trimmed.wav');
  console.log(`  trimmed=${trimmed} duration=${d ? d[1] : '?'}s`);
} else console.log('\n[2/5] trim_vo — skipped (no --voice)');

// [3/5] sync table with word rows (optional, needs voice + script)
if (opt.voice && opt.script) {
  const o = run('3/5', 'sync_table --words --json', [path.join(here, 'sync_table.mjs'), trimmed, path.resolve(opt.script), '--words', '--json'], { capture: true });
  const syncPath = path.join(work, 'sync.json');
  fs.writeFileSync(syncPath, o);
  const sync = JSON.parse(o);
  console.log(`  wrote ${syncPath}: ${sync.rows.length} lines, ${(sync.wordRows || []).length} words, voice ${sync.duration}s`);
  console.log('  NOTE: ear-check naming-moment words, then validate: node scripts/sync_qc.mjs ' + syncPath);
} else console.log('\n[3/5] sync_table — skipped (needs both --voice and --script)');

// [4/5] render
const audio = opt.audio ? path.resolve(opt.audio) : trimmed;
let duration = parseFloat(opt.duration);
if (!duration) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1', audio], { encoding: 'utf8' });
  duration = parseFloat(r.stdout) + 0.16;
  console.log(`\n  duration not given — using audio+0.16 = ${duration.toFixed(2)}s`);
}
run('4/5', `render_cdp ${path.basename(scene)} + ${path.basename(audio)} -> ${out} (${duration}s, ${size}, 60fps)`,
  [path.join(here, 'render_cdp.mjs'), scene, audio, out, String(duration), '', size]);
console.log(`  rendered ${(fs.statSync(out).size / 1048576).toFixed(2)} MB`);

// [5/5] measured QC
if (opt['skip-qc']) console.log('\n[5/5] qc_video — SKIPPED by --skip-qc (not a pass; run QC before delivery)');
else run('5/5', 'qc_video', [path.join(here, 'qc_video.mjs'), out]);

console.log(`\nDONE make_video -> ${out}`);
console.log('Measured QC is not delivery: human-eye hero-frame QC (2 passes) still required.');
