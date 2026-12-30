#!/usr/bin/env node
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [sceneHtmlPath, audioWavPath, outMp4Path, durationArg, previewCsvArg, sizeArg] = process.argv.slice(2);
if (!sceneHtmlPath || !audioWavPath || !outMp4Path || !durationArg) {
  console.error('Usage: node render_cdp.mjs <scene.html> <audio.wav> <output.mp4> <duration_sec> [preview_frames_csv] [WxH]');
  process.exit(1);
}

const FPS = 60;
const [WIDTH, HEIGHT] = (sizeArg || '1920x1080').split('x').map(n => parseInt(n, 10));
const DURATION = parseFloat(durationArg);
const TOTAL_FRAMES = Math.round(FPS * DURATION);
const PREVIEW_DIR = path.join(path.dirname(sceneHtmlPath), 'previews');
const USER_DATA = path.join(os.tmpdir(), `img_chrome_profile_${Date.now()}`);

const defaultPreviews = [0.14, 0.36, 0.58, 0.78, 0.94].map(r => Math.min(TOTAL_FRAMES - 1, Math.round(TOTAL_FRAMES * r)));
const PREVIEW_FRAMES = new Set(
  previewCsvArg
    ? previewCsvArg.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !Number.isNaN(n))
    : defaultPreviews
);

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
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
      ]
    : [
        '/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/usr/bin/microsoft-edge'
      ];
  for (const c of candidates) if (fs.existsSync(c)) return c;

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
  throw new Error('No supported Chromium browser (Chrome/Edge) found.');
}

fs.mkdirSync(PREVIEW_DIR, { recursive: true });
fs.mkdirSync(USER_DATA, { recursive: true });
fs.mkdirSync(path.dirname(path.resolve(outMp4Path)), { recursive: true });

const absScene = path.resolve(sceneHtmlPath).replace(/\\/g, '/');
const SCENE_URL = absScene.startsWith('/') ? `file://${absScene}` : `file:///${absScene}`;
const PORT = 9250 + Math.floor(Math.random() * 140);
const BROWSER = findBrowser();

const chrome = spawn(BROWSER, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${USER_DATA}`,
  `--window-size=${WIDTH},${HEIGHT}`,
  '--force-device-scale-factor=1',
  '--hide-scrollbars',
  '--disable-gpu-sandbox',
  '--no-sandbox',
  '--allow-file-access-from-files',
  'about:blank'
], { stdio: ['ignore', 'pipe', 'pipe'] });

async function waitForCDP() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(t => t.type === 'page');
        if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await new Promise(r => setTimeout(r, 150));
  }
  throw new Error(`Timed out connecting to Chrome CDP on 127.0.0.1:${PORT}`);
}

class CDPClient {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.id = 1;
    this.pending = new Map();
    this.events = new Map();
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method && this.events.has(msg.method)) {
        const cbs = this.events.get(msg.method);
        this.events.delete(msg.method);
        cbs.forEach(cb => cb(msg.params));
      }
    });
  }
  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  once(method) {
    return new Promise(resolve => {
      if (!this.events.has(method)) this.events.set(method, []);
      this.events.get(method).push(resolve);
    });
  }
  close() { this.ws.close(); }
}

try {
  const wsUrl = await waitForCDP();
  const cdp = new CDPClient(wsUrl);
  await cdp.connect();

  await cdp.send('Page.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false
  });

  const loadDone = cdp.once('Page.loadEventFired');
  await cdp.send('Page.navigate', { url: SCENE_URL });
  await loadDone;

  await cdp.send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });

  console.log(`Rendering ${TOTAL_FRAMES} frames (${WIDTH}x${HEIGHT} @ ${FPS}fps) -> ${outMp4Path}`);

  const ff = spawn('ffmpeg', [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'png',
    '-framerate', String(FPS),
    '-i', '-',
    '-i', audioWavPath,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '16',
    '-g', '60', '-keyint_min', '60', '-sc_threshold', '0',
    '-tune', 'animation',
    '-pix_fmt', 'yuv420p',
    '-profile:v', 'high',
    '-movflags', '+faststart',
    '-c:a', 'aac',
    '-b:a', '256k',
    '-shortest',
    outMp4Path
  ], { stdio: ['pipe', 'pipe', 'pipe'] });

  let ffErr = '';
  ff.stderr.on('data', d => { ffErr += d.toString(); });

  const t0 = Date.now();
  let pIdx = 1;
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const t = f / FPS;
    await cdp.send('Runtime.evaluate', {
      expression: `window.renderAt(${t.toFixed(6)}); new Promise(r => requestAnimationFrame(() => r(true)))`,
      awaitPromise: true
    });
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
    const buf = Buffer.from(data, 'base64');

    if (PREVIEW_FRAMES.has(f)) {
      fs.writeFileSync(path.join(PREVIEW_DIR, `hero_${pIdx}_f${f}.jpg`), buf);
      pIdx++;
    }

    if (!ff.stdin.write(buf)) {
      await new Promise(r => ff.stdin.once('drain', r));
    }
    if (f % 120 === 0 || f === TOTAL_FRAMES - 1) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`Frame ${f + 1}/${TOTAL_FRAMES} (${elapsed}s)`);
    }
  }

  ff.stdin.end();
  const code = await new Promise(resolve => ff.on('close', resolve));
  cdp.close();
  if (code !== 0) throw new Error(`ffmpeg failed (${code}): ${ffErr.slice(-800)}`);
  const stat = fs.statSync(outMp4Path);
  console.log(`SUCCESS! Rendered ${outMp4Path} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
  console.log(`PREVIEWS_DIR=${PREVIEW_DIR}`);
} finally {
  chrome.kill();
  try { fs.rmSync(USER_DATA, { recursive: true, force: true }); } catch {}
}
