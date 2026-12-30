// MTX Master Motion Graphics Studio — SFX Presets
// Named, gentle, voice-safe presets on top of scripts/pro_sfx_engine.mjs.
// The engine itself is unchanged (user-praised); presets only call its
// existing methods with soft amplitudes so SFX always sit UNDER the voice.
// No cinema impact in any preset — impacts are a deliberate manual choice,
// never a default. See references/sfx_presets.md for moment/amp guidance.
//
// Usage:
//   import { createAudioProject } from './pro_sfx_engine.mjs';
//   import { applyPreset, PRESETS } from './sfx_presets.mjs';
//   const audio = createAudioProject('vo_trimmed.wav', durationSec);
//   applyPreset(audio, 'hookPop', hookWordTime);
//   applyPreset(audio, 'whooshSlide', slideLandTime, { dir: 'left' });
//   applyPreset(audio, 'countTick', countStart, { end: countEnd });
//   applyPreset(audio, 'subscribeBell', subscribeWordTime);
//   audio.renderToWav('final_audio.wav');
//
// `t` is the exact spoken-word moment from the sync table: pops/dings land
// ON t, a whoosh PEAKS on t (it starts just before, like the slide), and
// countTick/riserSoft span t..opts.end. opts.amp (default 1, max 1.5)
// scales a preset's gentle default amplitude — keep it <= 1 under voice.

export const PRESETS = [
  { name: 'hookPop',       moment: 'Hook word / first big number lands (first 2s)',
    description: 'Two soft glass pops rising — attention without harshness.' },
  { name: 'whooshSlide',   moment: 'Headline/object slides in and lands (opts.dir = from side)',
    description: 'Acoustic whoosh peaking exactly on the landing moment, panned with the slide.' },
  { name: 'countTick',     moment: 'Number counts up (opts.end = count finish, required)',
    description: 'Game counter tally ticks under the count, soft resolve at the end.' },
  { name: 'checkDing',     moment: 'Checkmark / correct / done word',
    description: 'Two-note confirmation ding (E6 -> G6), gentle.' },
  { name: 'warningSoft',   moment: 'Warning / careful / risk word (not an alarm)',
    description: 'Two low soft notes falling — serious, never scary or harsh.' },
  { name: 'subscribeBell', moment: '"সাবস্ক্রাইব" word / bell appears',
    description: 'Bright bell ding with a soft high shimmer.' },
  { name: 'coinMoney',     moment: 'টাকা / price / earning word, taka note appears',
    description: 'Coin shimmer, low amplitude.' },
  { name: 'errorSoft',     moment: 'ভুল / বন্ধ / red X stamp moment',
    description: 'Short soft downlifter — "no" without a buzzer.' },
  { name: 'likePop',       moment: '"লাইক" word / Like button presses',
    description: 'Small warm pop pair, like a button press.' },
  { name: 'riserSoft',     moment: 'Build-up before a reveal (opts.end = reveal moment)',
    description: 'Soft harmonic riser swelling into the reveal; no impact after it.' },
  { name: 'resolveSoft',   moment: 'Payoff / final answer / scene resolves',
    description: 'Sparkle chord resolve, quiet and warm.' },
  { name: 'pageTurn',      moment: 'দলিল/document page flips, next step page',
    description: 'Short soft paper whoosh peaking on the flip, low and dry.' },
  { name: 'cameraShutter', moment: 'ছবি/photo moment, photoFrame lands',
    description: 'Two short dry shutter clicks (open/close), gentle.' },
  { name: 'cashRegisterSoft', moment: 'Payment done / টাকা received / balance added',
    description: 'Soft drawer pop + coin shimmer — a quiet register, no clang.' },
  { name: 'notificationPing', moment: 'SMS/notification arrives on the phone UI',
    description: 'Single friendly two-note ping (D6 -> G6), under voice.' },
  { name: 'swipeSoft',     moment: 'Phone screen swipe / card slides sideways (opts.dir)',
    description: 'Shorter, softer cousin of whooshSlide for in-phone swipes.' },
];

const NAMES = PRESETS.map(p => p.name);

export function applyPreset(audio, name, t, opts = {}) {
  if (!audio || typeof t !== 'number' || !isFinite(t)) {
    throw new Error('applyPreset(audio, name, t, opts): audio and numeric t are required');
  }
  const k = Math.max(0, Math.min(1.5, opts.amp == null ? 1 : opts.amp));
  switch (name) {
    case 'hookPop':
      audio.addGlassPop(t, 880.0, 0.16 * k, 0.28, -0.08);
      audio.addGlassPop(t + 0.07, 1318.5, 0.10 * k, 0.32, 0.08);
      break;
    case 'whooshSlide': {
      // dir = side the visual slides FROM; pan follows its travel.
      const dir = opts.dir || 'left';
      const [panStart, panEnd] =
        dir === 'right' ? [0.55, -0.55] :
        dir === 'top' || dir === 'bottom' ? [-0.15, 0.15] : [-0.55, 0.55];
      // tPeak = t: the whoosh peaks exactly when the slide lands on the word.
      audio.addAcousticWhoosh(t, 0.38, 0.22 * k, 2000, panStart, panEnd);
      break;
    }
    case 'countTick': {
      if (!(opts.end > t)) {
        throw new Error("countTick requires opts.end (count finish time) > t");
      }
      audio.addGameCounterTally(t, opts.end, 0.13 * k);
      break;
    }
    case 'checkDing':
      audio.addGlassPop(t, 1318.5, 0.13 * k, 0.42, -0.06);
      audio.addGlassPop(t + 0.08, 1568.0, 0.11 * k, 0.52, 0.06);
      break;
    case 'warningSoft':
      audio.addGlassPop(t, 392.0, 0.13 * k, 0.38, 0);
      audio.addGlassPop(t + 0.17, 329.6, 0.11 * k, 0.44, 0);
      break;
    case 'subscribeBell':
      audio.addGlassPop(t, 1568.0, 0.13 * k, 0.65, 0.10);
      audio.addGlassPop(t + 0.09, 2093.0, 0.06 * k, 0.50, -0.10);
      break;
    case 'coinMoney':
      audio.addCoinShimmer(t, 0.18 * k, 0.12);
      break;
    case 'errorSoft':
      audio.addDownlifter(t, 0.55, 0.14 * k, 420, 110);
      break;
    case 'likePop':
      audio.addGlassPop(t, 740.0, 0.15 * k, 0.22, -0.10);
      audio.addGlassPop(t + 0.06, 1108.7, 0.09 * k, 0.26, 0.10);
      break;
    case 'riserSoft': {
      const end = opts.end > t ? opts.end : t + 1.2;
      audio.addRiser(t, end, 0.16 * k, 125, 520);
      break;
    }
    case 'resolveSoft':
      audio.addSparkleResolve(t, 0.17 * k);
      break;
    case 'pageTurn':
      // paper flip: low, short whoosh peaking on t + a faint settle pop
      audio.addAcousticWhoosh(t, 0.30, 0.18 * k, 900, -0.30, 0.30);
      audio.addGlassPop(t + 0.05, 523.25, 0.05 * k, 0.14, 0.15);
      break;
    case 'cameraShutter':
      // two dry clicks: short glass pops read as shutter open/close
      audio.addGlassPop(t, 2093.0, 0.10 * k, 0.07, -0.05);
      audio.addGlassPop(t + 0.09, 1568.0, 0.12 * k, 0.09, 0.05);
      break;
    case 'cashRegisterSoft':
      audio.addGlassPop(t, 523.25, 0.10 * k, 0.18, -0.08);
      audio.addCoinShimmer(t + 0.08, 0.14 * k, 0.10);
      break;
    case 'notificationPing':
      audio.addGlassPop(t, 1174.66, 0.12 * k, 0.35, 0.06);
      audio.addGlassPop(t + 0.11, 1568.0, 0.07 * k, 0.40, -0.06);
      break;
    case 'swipeSoft': {
      const dir = opts.dir || 'left';
      const [panStart, panEnd] =
        dir === 'right' ? [0.45, -0.45] :
        dir === 'top' || dir === 'bottom' ? [-0.12, 0.12] : [-0.45, 0.45];
      audio.addAcousticWhoosh(t, 0.26, 0.17 * k, 1400, panStart, panEnd);
      break;
    }
    default:
      throw new Error(`Unknown SFX preset "${name}". Available: ${NAMES.join(', ')}`);
  }
  return name;
}
