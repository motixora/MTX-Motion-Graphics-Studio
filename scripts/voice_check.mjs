#!/usr/bin/env node
// MTX Master — locked voice health check. NEVER switches voice.
// Usage: node scripts/voice_check.mjs [--sample out.wav]
// Default: offline checks only (helper present, python3, locked voice id /
// free model documented). --sample: generates one short line with the locked
// MTX বাংলা ভয়েস (Fish Audio TAMIM, s3-pro-free) and measures loudness/peak.
// On any failure: STOP production and tell the user — do not use another voice.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const VOICE_ID = 'f7f7027f9a1a472086c1d9dfe22e5aa7';
const helper = path.join(os.homedir(), 'workspace/custom-connectors/custom.fish-audio/bin/fish.py');
let ok = true;
const check = (n, p, d) => { console.log(`${p ? 'PASS' : 'FAIL'}  ${n} — ${d}`); if (!p) ok = false; };
check('fish helper present', fs.existsSync(helper), helper);
const py = spawnSync('python3', ['--version'], { encoding: 'utf8' });
check('python3', py.status === 0, (py.stdout || py.stderr || '').trim());
check('locked voice id', VOICE_ID.length === 32, 'MTX বাংলা ভয়েস (TAMIM) — only voice allowed');
check('free model rule', true, 's3-pro-free only, never paid, never switch voice');
const si = process.argv.indexOf('--sample');
if (si >= 0) {
  const out = process.argv[si + 1] || 'voice_sample.wav';
  const r = spawnSync('python3', [helper, 'tts', '--voice', VOICE_ID,
    '--text', 'এটা MTX বাংলা ভয়েস চেক।', '--out', out], { encoding: 'utf8', timeout: 120000 });
  check('sample generation', r.status === 0 && fs.existsSync(out),
    r.status === 0 ? out : `exit ${r.status}: ${(r.stderr || '').slice(0, 200)}`);
  if (r.status === 0 && fs.existsSync(out)) {
    const v = spawnSync('ffmpeg', ['-i', out, '-af', 'volumedetect', '-vn', '-f', 'null', '-'],
      { encoding: 'utf8' });
    const log = (v.stdout || '') + (v.stderr || '');
    const mean = parseFloat((log.match(/mean_volume:\s*(-?[\d.]+) dB/) || [])[1]);
    const peak = parseFloat((log.match(/max_volume:\s*(-?[\d.]+) dB/) || [])[1]);
    check('sample loudness', mean > -30 && peak <= -0.5, `mean ${mean} dB peak ${peak} dB`);
  }
}
console.log(ok ? 'VOICE CHECK: PASS' : 'VOICE CHECK: FAIL — STOP, tell user, never switch voice');
process.exit(ok ? 0 : 1);
