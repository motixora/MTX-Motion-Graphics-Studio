import fs from 'node:fs';

const SR = 48000;

function createRng(initialSeed = 717171) {
  let seed = initialSeed >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 4294967296) * 2 - 1;
  };
}

function createPinkNoise(rand) {
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  return () => {
    const w = rand();
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520;
    b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.0168980;
    const out = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
    b6 = w * 0.115926;
    return out;
  };
}

function createBrownNoise(rand) {
  let last = 0;
  return () => {
    const w = rand();
    last = (last + 0.035 * w) / 1.035;
    return last * 2.6;
  };
}

function createSVF() {
  let ic1eq = 0, ic2eq = 0;
  return (x, freq, q, mode = 'lp') => {
    const f = Math.min(0.45, Math.max(0.001, freq / SR));
    const g = Math.tan(Math.PI * f);
    const k = 1 / Math.max(0.5, q);
    const a1 = 1 / (1 + g * (g + k));
    const a2 = g * a1;
    const a3 = g * a2;
    const v3 = x - ic2eq;
    const v1 = a1 * ic1eq + a2 * v3;
    const v2 = ic2eq + a2 * ic1eq + a3 * v3;
    ic1eq = 2 * v1 - ic1eq;
    ic2eq = 2 * v2 - ic2eq;
    if (mode === 'lp') return v2;
    if (mode === 'hp') return x - k * v1 - v2;
    return v1;
  };
}

/**
 * Reusable Pro Motion-Graphics Audio & SFX Mixer.
 * Produces warm, punchy, ear-friendly acoustic whooshes, risers, impacts,
 * glass pops, coin shimmers, and downlifters synced cleanly under voiceover.
 */
export function createAudioProject(voWavPath, durationSec, seed = 717171) {
  const N = Math.floor(SR * durationSec);
  const rand = createRng(seed);

  const sfxL = new Float32Array(N);
  const sfxR = new Float32Array(N);
  const dryL = new Float32Array(N);
  const dryR = new Float32Array(N);
  const padL = new Float32Array(N);
  const padR = new Float32Array(N);
  const voL = new Float32Array(N);
  const voR = new Float32Array(N);

  if (voWavPath && fs.existsSync(voWavPath)) {
    const voBuf = fs.readFileSync(voWavPath);
    const ds = voBuf.indexOf(Buffer.from('data')) + 8;
    const voFrames = Math.min(N, Math.floor((voBuf.length - ds) / 4));
    for (let i = 0; i < voFrames; i++) {
      let env = 1.0;
      if (i < 380) env = i / 380;
      if (i > voFrames - 800) env = Math.max(0, (voFrames - i) / 800);
      voL[i] = (voBuf.readInt16LE(ds + i * 4) / 32768) * env * 0.96;
      voR[i] = (voBuf.readInt16LE(ds + i * 4 + 2) / 32768) * env * 0.96;
    }
  }

  function addSFX(i, l, r = l) {
    if (i >= 0 && i < N) { sfxL[i] += l; sfxR[i] += r; }
  }
  function addDrySFX(i, l, r = l) {
    if (i >= 0 && i < N) { dryL[i] += l; dryR[i] += r; }
  }

  // 1. True Acoustic Cloth/Air Whoosh (Flat Butterworth Q=0.707 — zero resonant whistle, zero synth hum)
  function addAcousticWhoosh(tPeak, dur = 0.34, amp = 0.38, fPeak = 2200, panStart = -0.5, panEnd = 0.5) {
    const peakFrac = 0.52;
    const s0 = Math.floor((tPeak - dur * peakFrac) * SR);
    const len = Math.floor(dur * SR);
    const pinkL = createPinkNoise(rand), pinkR = createPinkNoise(rand);
    const brL = createBrownNoise(rand), brR = createBrownNoise(rand);
    const hpL = createSVF(), lpL1 = createSVF(), lpL2 = createSVF();
    const hpR = createSVF(), lpR1 = createSVF(), lpR2 = createSVF();
    const lpGL = createSVF(), lpGR = createSVF();

    for (let n = 0; n < len; n++) {
      const p = n / len;
      const env = p < peakFrac ? Math.pow(p / peakFrac, 2.35) : Math.pow(1 - (p - peakFrac) / (1 - peakFrac), 1.85);
      const lpFreq = 320 + (fPeak - 320) * Math.pow(env, 0.75);
      const hpFreq = 260 + 240 * env;
      const rawL = pinkL();
      const rawR = pinkR() * 0.75 + rawL * 0.25;
      const airL = lpL2(lpL1(hpL(rawL, hpFreq, 0.707, 'hp'), lpFreq, 0.707, 'lp'), lpFreq, 0.707, 'lp');
      const airR = lpR2(lpR1(hpR(rawR, hpFreq, 0.707, 'hp'), lpFreq, 0.707, 'lp'), lpFreq, 0.707, 'lp');
      const gustEnv = Math.pow(env, 1.3);
      const gustCut = 110 + 160 * env;
      const gustL = lpGL(brL(), gustCut, 0.707, 'lp') * 0.55 * gustEnv;
      const gustR = lpGR(brR(), gustCut, 0.707, 'lp') * 0.55 * gustEnv;
      const pan = panStart + (panEnd - panStart) * p;
      const gL = Math.cos(((pan + 1) * Math.PI) / 4);
      const gR = Math.sin(((pan + 1) * Math.PI) / 4);
      addSFX(s0 + n, (airL * 2.15 + gustL) * env * amp * gL, (airR * 2.15 + gustR) * env * amp * gR);
    }
  }

  // 2. Smooth Harmonic Tension Riser
  function addRiser(tStart, tEnd, amp = 0.34, fStart = 125, fEnd = 640) {
    const s0 = Math.floor(tStart * SR);
    const len = Math.floor((tEnd - tStart) * SR);
    const brL = createBrownNoise(rand), brR = createBrownNoise(rand);
    const lpAL1 = createSVF(), lpAL2 = createSVF(), lpAR1 = createSVF(), lpAR2 = createSVF();
    const svfSL = createSVF(), svfSR = createSVF();
    let ph1 = 0, ph2 = 0, ph3 = 0;

    for (let n = 0; n < len; n++) {
      const p = n / len;
      const swell = Math.pow(p, 2.2) * Math.min(1, (1 - p) * 24);
      const freq = fStart * Math.pow(fEnd / fStart, Math.pow(p, 1.2));
      const base = 110 * Math.pow(1.5, p);
      ph1 += (2 * Math.PI * base) / SR;
      ph2 += (2 * Math.PI * base * 1.502) / SR;
      ph3 += (2 * Math.PI * base * 2.004) / SR;
      const synL = svfSL(Math.sin(ph1) * 0.58 + Math.sin(ph2) * 0.30 + Math.sin(ph3) * 0.18, freq, 0.85, 'lp');
      const synR = svfSR(Math.sin(ph1 * 1.002) * 0.58 + Math.sin(ph2 * 0.998) * 0.30 + Math.sin(ph3) * 0.18, freq, 0.85, 'lp');
      const ac = 110 + 260 * p;
      const airL = lpAL2(lpAL1(brL(), ac, 0.72, 'lp'), ac, 0.72, 'lp') * 0.80;
      const airR = lpAR2(lpAR1(brR(), ac, 0.72, 'lp'), ac, 0.72, 'lp') * 0.80;
      addSFX(s0 + n, (synL * 0.82 + airL * 0.45) * swell * amp, (synR * 0.82 + airR * 0.45) * swell * amp);
    }
  }

  // 3. Punchy Multi-Layer Cinema Impact Boom
  function addCinemaImpact(tHit, amp = 0.46, subPeak = 142, subEnd = 40, dur = 0.80) {
    const s0 = Math.floor(tHit * SR);
    const len = Math.floor(dur * SR);
    const brL = createBrownNoise(rand), brR = createBrownNoise(rand);
    const svfL = createSVF(), svfR = createSVF();
    let phSub = 0, phMid = 0;

    for (let n = 0; n < len; n++) {
      const t = n / SR;
      const p = n / len;
      const atk = Math.min(1, t / 0.006);
      const fSub = subPeak * Math.pow(subEnd / subPeak, Math.pow(p, 0.32));
      phSub += (2 * Math.PI * fSub) / SR;
      const sub = Math.tanh(Math.sin(phSub) * 2.0) * 0.74 * atk * Math.exp(-t * 4.2);
      const fMid = 225 * Math.pow(80 / 225, Math.min(1, t / 0.075));
      phMid += (2 * Math.PI * fMid) / SR;
      const mid = Math.sin(phMid) * 0.52 * atk * Math.exp(-t * 24);
      const cut = 320 * Math.exp(-t * 3.8) + 95;
      const airL = svfL(brL(), cut, 0.75, 'lp') * 0.62 * atk * Math.exp(-t * 6.5);
      const airR = svfR(brR(), cut, 0.75, 'lp') * 0.62 * atk * Math.exp(-t * 6.5);
      addSFX(s0 + n, (sub + mid + airL) * amp, (sub + mid + airR) * amp);
    }
  }

  // 4. Organic Glass UI Pop
  function addGlassPop(tHit, freq = 587.33, amp = 0.24, dur = 0.24, pan = 0) {
    const s0 = Math.floor(tHit * SR);
    const len = Math.floor(dur * SR);
    const gL = Math.cos(((pan + 1) * Math.PI) / 4);
    const gR = Math.sin(((pan + 1) * Math.PI) / 4);
    let ph = 0;
    for (let n = 0; n < len; n++) {
      const t = n / SR;
      const fNow = freq * (0.88 + 0.12 * Math.min(1, t / 0.016));
      ph += (2 * Math.PI * fNow) / SR;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * (5.2 / dur));
      const sig = (Math.sin(ph) * 0.78 + Math.sin(ph * 2.0) * 0.16 * Math.exp(-t * 26)) * env * amp;
      addSFX(s0 + n, sig * gL, sig * gR);
    }
  }

  // 5. Metallic Coin / Confirmation Shimmer
  function addCoinShimmer(tHit, amp = 0.30, pan = 0.15) {
    addGlassPop(tHit, 1046.5, amp * 0.65, 0.42, pan);
    addGlassPop(tHit + 0.055, 1318.5, amp * 0.75, 0.52, -pan);
  }

  // 6. Sparkle Chord Resolve
  function addSparkleResolve(tHit, amp = 0.28) {
    addGlassPop(tHit, 587.33, amp * 0.55, 0.55, -0.3);
    addGlassPop(tHit + 0.05, 880.00, amp * 0.65, 0.65, 0.3);
    addGlassPop(tHit + 0.10, 1174.66, amp * 0.50, 0.75, 0.0);
  }

  // 7. Smooth Cinema Downlifter / Power-Down Drop
  function addDownlifter(tStart, dur = 0.90, amp = 0.32, fStart = 520, fEnd = 85) {
    const s0 = Math.floor(tStart * SR);
    const len = Math.floor(dur * SR);
    const brL = createBrownNoise(rand), brR = createBrownNoise(rand);
    const svfL = createSVF(), svfR = createSVF();
    let ph1 = 0, ph2 = 0;
    for (let n = 0; n < len; n++) {
      const p = n / len;
      const env = Math.min(1, p * 18) * Math.pow(1 - p, 1.5);
      const fNote = 185 * Math.pow(52 / 185, Math.pow(p, 0.72));
      ph1 += (2 * Math.PI * fNote) / SR;
      ph2 += (2 * Math.PI * fNote * 1.498) / SR;
      const cut = fStart * Math.pow(fEnd / fStart, Math.pow(p, 0.7));
      const toneL = Math.tanh((Math.sin(ph1) * 0.7 + Math.sin(ph2) * 0.35) * 1.25);
      const toneR = Math.tanh((Math.sin(ph1 * 1.003) * 0.7 + Math.sin(ph2 * 0.997) * 0.35) * 1.25);
      const airL = svfL(brL() * 0.45 + toneL * 0.45, cut, 0.9, 'lp');
      const airR = svfR(brR() * 0.45 + toneR * 0.45, cut, 0.9, 'lp');
      addSFX(s0 + n, (toneL * 0.48 + airL * 0.65) * env * amp, (toneR * 0.48 + airR * 0.65) * env * amp);
    }
  }

  // 8. Modern Game Score / XP Tally Counter SFX (for rolling numbers, percentages & stats)
  function addGameCounterTally(tStart, tEnd, amp = 0.24, fLow = 800, fHigh = 1480, pan = 0.14) {
    const dur = Math.max(0.15, tEnd - tStart);
    const stepSec = 0.036;
    const tickCount = Math.max(8, Math.floor(dur / stepSec));
    const lp = createSVF();

    for (let k = 0; k < tickCount; k++) {
      const u = k / Math.max(1, tickCount - 1);
      const tTick = tStart + (u * 0.88 + Math.pow(u, 3) * 0.12) * dur;
      const s0 = Math.floor(tTick * SR);

      const freq = fLow + (fHigh - fLow) * Math.pow(u, 0.85);
      const blipLen = Math.floor(0.026 * SR);
      const vel = amp * (0.78 + 0.22 * u);

      let ph = 0;
      for (let n = 0; n < blipLen; n++) {
        const t = n / SR;
        const env = Math.min(1, t / 0.0015) * Math.exp(-t * 145);
        const fInst = freq * (0.94 + 0.09 * Math.min(1, t / 0.004));
        ph += (2 * Math.PI * fInst) / SR;
        const tri = (2 / Math.PI) * Math.asin(Math.sin(ph));
        const softSq = Math.tanh(Math.sin(ph) * 2.2) * 0.45;
        const clean = lp((tri * 0.65 + softSq * 0.35) * env * vel, 3400, 0.72, 'lp');
        const gL = Math.cos(((pan + 1) * Math.PI) / 4);
        const gR = Math.sin(((pan + 1) * Math.PI) / 4);
        addDrySFX(s0 + n, clean * gL * 0.85, clean * gR * 0.85);
        addSFX(s0 + n, clean * gL * 0.22, clean * gR * 0.22);
      }
    }
    addGlassPop(tEnd, fHigh * 1.12, amp * 0.85, 0.18, pan);
    addGlassPop(tEnd + 0.045, fHigh * 1.50, amp * 0.95, 0.34, -pan * 0.5);
  }

  // 9. Warm Subtle Ambient Pad Chord
  function addPadChord(tStart, tEnd, freqs, amp = 0.044) {
    const s0 = Math.floor(tStart * SR);
    const s1 = Math.min(N, Math.floor(tEnd * SR));
    const len = s1 - s0;
    for (let i = s0; i < s1; i++) {
      const t = i / SR;
      const p = (i - s0) / len;
      const env = Math.sin(Math.min(1, p * 4.5) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - p) * 3.5) * Math.PI * 0.5);
      let l = 0, r = 0;
      for (let k = 0; k < freqs.length; k++) {
        const f = freqs[k];
        l += Math.sin(2 * Math.PI * f * t);
        r += Math.sin(2 * Math.PI * f * (k % 2 === 0 ? 1.0022 : 0.9978) * t);
      }
      padL[i] += (l / freqs.length) * amp * env;
      padR[i] += (r / freqs.length) * amp * env;
    }
  }

  // Master & Render Stereo 48kHz 16-bit PCM WAV
  function renderToWav(outPath) {
    const wetL = new Float32Array(N);
    const wetR = new Float32Array(N);
    const tapsL = [[Math.floor(0.029 * SR), 0.20], [Math.floor(0.067 * SR), 0.14], [Math.floor(0.118 * SR), 0.09], [Math.floor(0.193 * SR), 0.06]];
    const tapsR = [[Math.floor(0.037 * SR), 0.20], [Math.floor(0.079 * SR), 0.14], [Math.floor(0.137 * SR), 0.09], [Math.floor(0.219 * SR), 0.06]];
    const revLpL = createSVF(), revLpR = createSVF();

    for (let i = 0; i < N; i++) {
      let rl = 0, rr = 0;
      for (const [d, g] of tapsL) if (i >= d) rl += (sfxL[i - d] * 0.75 + sfxR[i - d] * 0.25) * g;
      for (const [d, g] of tapsR) if (i >= d) rr += (sfxR[i - d] * 0.75 + sfxL[i - d] * 0.25) * g;
      wetL[i] = revLpL(rl, 1650, 0.72, 'lp');
      wetR[i] = revLpR(rr, 1650, 0.72, 'lp');
    }

    const masterLpL = createSVF(), masterLpR = createSVF();
    const tail = Math.floor(0.25 * SR);
    const dataBytes = N * 4;
    const out = Buffer.alloc(44 + dataBytes);
    out.write('RIFF', 0);
    out.writeUInt32LE(36 + dataBytes, 4);
    out.write('WAVE', 8);
    out.write('fmt ', 12);
    out.writeUInt32LE(16, 16);
    out.writeUInt16LE(1, 20);
    out.writeUInt16LE(2, 22);
    out.writeUInt32LE(SR, 24);
    out.writeUInt32LE(SR * 4, 28);
    out.writeUInt16LE(4, 32);
    out.writeUInt16LE(16, 34);
    out.write('data', 36);
    out.writeUInt32LE(dataBytes, 40);

    let off = 44;
    for (let i = 0; i < N; i++) {
      const cleanSfxL = masterLpL(sfxL[i] + wetL[i] * 0.70, 3600, 0.707, 'lp');
      const cleanSfxR = masterLpR(sfxR[i] + wetR[i] * 0.70, 3600, 0.707, 'lp');
      let l = voL[i] * 0.96 + padL[i] + cleanSfxL * 0.88 + dryL[i];
      let r = voR[i] * 0.96 + padR[i] + cleanSfxR * 0.88 + dryR[i];
      if (i > N - tail) { const g = (N - i) / tail; l *= g; r *= g; }
      const fl = Math.tanh(l * 1.05) * 0.95;
      const fr = Math.tanh(r * 1.05) * 0.95;
      out.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(fl * 32767))), off);
      out.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(fr * 32767))), off + 2);
      off += 4;
    }
    fs.writeFileSync(outPath, out);
    return outPath;
  }

  return {
    addAcousticWhoosh,
    addRiser,
    addCinemaImpact,
    addGlassPop,
    addCoinShimmer,
    addSparkleResolve,
    addDownlifter,
    addGameCounterTally,
    addPadChord,
    renderToWav
  };
}
