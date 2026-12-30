#!/usr/bin/env node
// MTX Master — skill self-audit. Usage: node scripts/audit_skill.mjs [skillDir]
// Checks: version consistent everywhere, every file referenced in SKILL.md /
// README / instruction exists, no secret-looking strings, scripts parse.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const root = process.argv[2] || path.dirname(path.dirname(new URL(import.meta.url).pathname));
let ok = true;
const check = (n, p, d) => { console.log(`${p ? 'PASS' : 'FAIL'}  ${n} — ${d}`); if (!p) ok = false; };
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const skill = read('SKILL.md');
const version = (skill.match(/version:\s*([\d.]+)/) || [])[1];
check('version found', !!version, version || 'none');
for (const f of ['README.md', 'instruction.txt']) {
  if (fs.existsSync(path.join(root, f)))
    check(`${f} version`, read(f).includes(version), `expects ${version}`);
}
const refs = new Set();
for (const f of ['SKILL.md', 'README.md', 'instruction.txt']) {
  if (!fs.existsSync(path.join(root, f))) continue;
  for (const m of read(f).matchAll(/`((?:scripts|references|templates|examples|assets)\/[\w.\/-]+)`/g))
    refs.add(m[1]);
}
const missing = [...refs].filter(r => !fs.existsSync(path.join(root, r)));
check('referenced files exist', missing.length === 0,
  missing.length ? 'missing: ' + missing.join(', ') : `${refs.size} references OK`);
let secrets = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of walk(root)) {
  if (/\.(png|jpg|jpeg|zip)$/i.test(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  if (/(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY)/.test(t))
    secrets.push(path.relative(root, f));
}
check('secret scan', secrets.length === 0, secrets.join(', ') || 'clean');
for (const f of walk(path.join(root, 'scripts')).filter(f => f.endsWith('.mjs'))) {
  const r = spawnSync('node', ['--check', f], { encoding: 'utf8' });
  check(`parse ${path.basename(f)}`, r.status === 0, r.status === 0 ? 'ok' : (r.stderr || '').slice(0, 120));
}
console.log(ok ? 'AUDIT: PASS' : 'AUDIT: FAIL');
process.exit(ok ? 0 : 1);
