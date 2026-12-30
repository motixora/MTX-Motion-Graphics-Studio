#!/usr/bin/env node
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

function hasCmd(cmd) {
  try {
    execSync(`${process.platform === 'win32' ? 'where' : 'which'} ${cmd}`, { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}

function findBrowser() {
  const candidates = process.platform === 'win32'
    ? [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
      ]
    : process.platform === 'darwin'
    ? [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
        '/Applications/Chromium.app/Contents/MacOS/Chromium'
      ]
    : [
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/usr/bin/microsoft-edge'
      ];

  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }

  // Extra locations: env override, Muse/Playwright Chromium caches
  const extraCandidates = [process.env.CHROME_PATH, '/opt/meta-chromium/chrome'].filter(Boolean);
  try {
    const pwDir = path.join(os.homedir(), '.cache', 'ms-playwright');
    if (fs.existsSync(pwDir)) for (const d of fs.readdirSync(pwDir)) {
      extraCandidates.push(path.join(pwDir, d, 'chrome-linux64', 'chrome'));
      extraCandidates.push(path.join(pwDir, d, 'chrome-linux', 'chrome'));
    }
  } catch {}
  for (const c of extraCandidates) if (fs.existsSync(c)) return c;
  return null;
}

function findLocalFonts() {
  const fontDirs = process.platform === 'win32'
    ? ['C:\\Windows\\Fonts', path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Windows', 'Fonts')]
    : process.platform === 'darwin'
    ? ['/Library/Fonts', path.join(os.homedir(), 'Library', 'Fonts')]
    : ['/usr/share/fonts', path.join(os.homedir(), '.local', 'share', 'fonts')];

  const found = { anton: null, poppins: [], inter: [] };
  for (const dir of fontDirs) {
    if (!dir || !fs.existsSync(dir)) continue;
    try {
      for (const f of fs.readdirSync(dir)) {
        const lower = f.toLowerCase();
        const full = path.join(dir, f);
        if (lower.includes('anton') && lower.endsWith('.ttf')) found.anton = full;
        if (lower.startsWith('poppins') && lower.endsWith('.ttf')) found.poppins.push(full);
        if (lower.startsWith('inter') && (lower.endsWith('.otf') || lower.endsWith('.ttf'))) found.inter.push(full);
      }
    } catch {}
  }
  return found;
}

const nodeMajor = parseInt(process.versions.node.split('.')[0], 10);
const hasNode = nodeMajor >= 18;
const hasFfmpeg = hasCmd('ffmpeg');
const hasFfprobe = hasCmd('ffprobe');
const browser = findBrowser();
const fonts = findLocalFonts();

const missing = [];
if (!hasNode) missing.push('Node.js (v18 or higher)');
if (!hasFfmpeg || !hasFfprobe) missing.push('FFmpeg & FFprobe');
if (!browser) missing.push('Google Chrome or Microsoft Edge (for 60fps frame rendering)');

const report = {
  ready: missing.length === 0,
  nodeVersion: process.versions.node,
  ffmpeg: hasFfmpeg,
  ffprobe: hasFfprobe,
  browser,
  localFontsFound: {
    anton: Boolean(fonts.anton),
    poppinsCount: fonts.poppins.length,
    interCount: fonts.inter.length
  },
  missing
};

console.log(JSON.stringify(report, null, 2));
process.exit(report.ready ? 0 : 1);
