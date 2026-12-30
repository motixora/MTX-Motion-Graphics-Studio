# SFX Presets — `scripts/sfx_presets.mjs`

Named, gentle, voice-safe presets over the pro SFX engine
(`scripts/pro_sfx_engine.mjs`, unchanged — the user-praised engine).
Presets only call existing engine methods at soft amplitudes.
**No cinema impact in any preset** — an impact is a deliberate manual
choice for a rare beat, never a default.

```js
import { createAudioProject } from './pro_sfx_engine.mjs';
import { applyPreset, PRESETS } from './sfx_presets.mjs';

const audio = createAudioProject('vo_trimmed.wav', durationSec);
applyPreset(audio, 'hookPop', hookWordTime);
applyPreset(audio, 'whooshSlide', slideLandTime, { dir: 'left' });
applyPreset(audio, 'countTick', countStart, { end: countEnd }); // end required
applyPreset(audio, 'subscribeBell', subscribeWordTime);
audio.renderToWav('final_audio.wav');
```

`t` is always the exact spoken-word moment from the sync table
(`scripts/sync_table.mjs --words`): pops/dings land **on** `t`, a whoosh
**peaks on** `t` (starts just before, like the slide it follows), and
`countTick` / `riserSoft` span `t .. opts.end`.

## Preset table

| Preset | Moment (sync to this word) | Engine calls (gentle amps) | Amp guidance |
|--------|----------------------------|----------------------------|--------------|
| `hookPop` | Hook word / first big number (first 2s) | glass pop 880Hz 0.16 + 1318Hz 0.10 | Once, at the hook only |
| `whooshSlide` | Slide-in lands; `opts.dir` = side it slides **from** (`left`/`right`/`top`/`bottom`) | acoustic whoosh, peak on `t`, amp 0.22, pan follows travel | Every slide entrance; not for fades/pops |
| `countTick` | Number counts up; **`opts.end` required** = count finish | game counter tally amp 0.13 + soft resolve | Span exactly the visual count |
| `checkDing` | Checkmark / correct / done word | glass pop 1318Hz 0.13 + 1568Hz 0.11 | With `MTXVFX.checkmark` |
| `warningSoft` | Warning / careful / risk word | low pops 392→330Hz, 0.13/0.11 | Serious, never an alarm; max 2×/video |
| `subscribeBell` | "সাবস্ক্রাইব" word / bell appears | bell 1568Hz 0.13 + 2093Hz 0.06 shimmer | CTA only, once |
| `coinMoney` | টাকা / price / earning word | coin shimmer amp 0.18 | With taka note / money number |
| `errorSoft` | ভুল / বন্ধ / red X stamp | soft downlifter 0.55s, amp 0.14 | With `MTXVFX.redX`; no buzzer |
| `likePop` | "লাইক" word / Like button press | warm pops 740Hz 0.15 + 1109Hz 0.09 | CTA only, once |
| `riserSoft` | Build-up before a reveal; `opts.end` = reveal (default `t+1.2`) | harmonic riser amp 0.16, 125→520Hz | Ends on the reveal word; nothing after it |
| `resolveSoft` | Payoff / final answer resolves | sparkle resolve amp 0.17 | End of a scene arc / before CTA |
| `pageTurn` | দলিল/document page flips, next-step page | paper whoosh 0.30s amp 0.18 (peak on `t`) + settle pop 523Hz 0.05 | With `photoFrame` document / card flip |
| `cameraShutter` | ছবি/photo moment, photo lands | two dry clicks 2093Hz 0.10 + 1568Hz 0.12, 90ms apart | With `MTXReal.photoFrame`; once per photo |
| `cashRegisterSoft` | Payment done / টাকা received | drawer pop 523Hz 0.10 + coin shimmer amp 0.14 | Payoff of a money beat; not every টাকা mention (that's `coinMoney`) |
| `notificationPing` | SMS/notification arrives on phone UI | ping 1175Hz 0.12 + 1568Hz 0.07 | With phone SMS UI / OTP bubble landing |
| `swipeSoft` | In-phone swipe, card slides sideways; `opts.dir` as `whooshSlide` | whoosh 0.26s amp 0.17, peak on `t` | Softer/shorter than `whooshSlide`; inside phone UI only |

`opts.amp` scales any preset (default 1, capped 1.5). Under voice keep
it ≤ 1; raise only in a voice-free gap (e.g. a held payoff frame).

## Mix / ducking rules

- **Voice loud and clear, always in front** (~-14 to -16 LUFS final,
  peak ≤ -2.5dB, zero clipping). Every Bangla word — OTP included —
  must be understood over the SFX. If a word is masked, the SFX loses.
- **SFX under voice:** preset amps above are already gentle (0.09–0.22
  vs the engine's 0.24–0.46 defaults). Do not stack two presets on the
  same word; one sound per beat, on the beat.
- **Music/pad low:** warm pad bed (`addPadChord`, amp ~0.04) sits under
  everything; duck it further under dense speech. No pad swell over the
  hook word or the CTA words.
- **Spacing:** leave breathing room — a whoosh/pop on every word is
  noise. Typical Short: hookPop, 2–4 whooshSlides, 1 countTick,
  1 verdict (checkDing/errorSoft/warningSoft), likePop + subscribeBell.
- **Measure before render:** volumedetect/loudnorm on `final_audio.wav`
  — healthy mean, peak ≤ -2.5dB with voice (presets alone peak far
  lower), no clipping. Then listen once like a human.

## Do / don't

- DO sync every preset to its word in the sync table; DO pair visual +
  sound (`checkmark`+`checkDing`, `redX`+`errorSoft`, count+`countTick`,
  slide+`whooshSlide`, Like+`likePop`, Subscribe+`subscribeBell`).
- DO keep the same preset for the same kind of moment across a video.
- DON'T use cinema impact, harsh static whoosh, buzzer/alarm, or a
  riser that lands on nothing.
- DON'T put SFX over the first hook word's consonants — pop *with* the
  word's landing visual, riser *before* the reveal, never masking speech.
- DON'T raise `opts.amp` to make a weak scene feel exciting; fix the
  scene/hook instead.
