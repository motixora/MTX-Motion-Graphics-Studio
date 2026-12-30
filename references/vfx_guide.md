# VFX Guide — `templates/vfx.js` (MTXVFX)

Premium motion helpers, deterministic and anti-blink-safe. Include once:

```html
<script src="vfx.js"></script>
```

Every helper is a pure function of time `t` (seconds) or progress `p`
(0..1): same `t` → same frame, at any fps, in any render order. No
`Math.random()`, no wall-clock, no accumulated state. Confetti is seeded.

## The two rules that govern everything

1. **Sync to the word.** Every effect starts exactly on its spoken word
   from the sync table (`scripts/sync_table.mjs --words`). Voice + caption
   highlight + visual/logo + SFX land at the same moment — never before,
   never late. An entrance that finishes on the word starts `dur` earlier
   only when the *landing* is the synced moment (slide/pop); a reveal
   (checkmark, red X, underline, count) *starts* on the word.
2. **Sequential, one-by-one.** Counted objects (SIMs, steps, list rows)
   appear one at a time with `staggerP`, each on its count word
   (১, ২, ৩…). Never dump everything on screen at once.

## Anti-blink bans (absolute — user, 2026-12-30)

- NO `shadowBlur`, glow stroke, drop shadow behind text/cards/captions
- NO film grain, sparkle twinkle, bokeh, alpha-oscillating anything
- NO gradient/glow-blob background that shimmers; flat solid background,
  identical every frame (Shorts/demo default: light sky-blue/white)
- NO harsh light↔dark cuts, white flash frames, freeze-then-jump
- NO high-frequency shake/wobble; overshoot stays soft (`easeOutBack`
  max ≈ 1.053, never above 1.08)
- Transitions are soft fade / slide / pop / wipe / flip only
- Keep a continuous gentle motion (e.g. `progressBar`) so the picture
  never fully freezes then jumps

All MTXVFX helpers already obey this (flat colours, `shadowBlur = 0`,
save/restore around every draw — no state leaks between helpers/frames).

## Timing defaults

| Motion | Default dur | Feel |
|--------|-------------|------|
| fadeIn | 0.35–0.5s | calm text/object arrival |
| slideIn | 0.4–0.55s, dist 120–180px | headline/object entrance |
| popIn | 0.45–0.6s | hero object / number / logo landing |
| countUp | exactly the spoken count span | number + `countTick` SFX together |
| checkmark / redX | p over 0.45–0.6s | verdict moment |
| underlineSweep | 0.4–0.5s | key word emphasis |
| wipeReveal | 0.5–0.8s | card/photo/logo reveal |
| cardFlip | 0.6–0.8s | NID/bank card front→back |
| confetti | life 1.7s (default) | payoff/CTA only, once |
| stagger step | 0.18–0.35s per item | one-by-one lists/SIMs |
| typing | 14–22 cps | phone SMS/search typing |
| speedLines | p over 0.4–0.6s | hero object zoom/land accent, once |
| spotlightSoft | p over 0.4s, then hold | hero object stage light (static) |
| numberFlip / countFlip | exactly the spoken count span | rolling counter, pair `countTick` |
| progressRing | scene/step span | percent, timer, step completion |
| pulseRingOnce | p over 0.5–0.7s, once | tap/landing echo on a button/object |
| shakeTiny | 0.35–0.5s, amp ≤4px | warning stamp settle only (optional) |

Shorter than 0.3s reads as a pop/cut (blink risk); longer than 0.8s
feels slow under fast Bangla narration. Hold each settled scene ≥ ~1.2s
before the next beat; visual change every 1.5–3s, never flicker.

## API — when to use each

### Math / easing
- `clamp01(v)` — clamp to 0..1 (NaN-safe).
- `easeOutCubic(p)` — default entrance ease (fast start, soft land).
- `easeInOutCubic(p)` — symmetric moves (pan, flip, bar fill).
- `easeOutBack(p)` — soft pop overshoot ≤1.08; hero objects only.
- `progress(t, start, dur)` — eased 0..1 for `t` in `[start, start+dur]`.
  The one call behind almost every beat: `var p = MTXVFX.progress(t, word.t, 0.5)`.
- `staggerP(t, index, start, step, dur)` — eased progress for item
  `index` of a sequence (item i starts at `start + i*step`).
- `zoomPunchP(p)` — gentle scale 1 → 1.06 → 1 for a hook number/word
  punch. Apply as `ctx.scale(s, s)` about the centre; once per beat max.

### Entrances (drawFn draws at its normal position; ctx is saved/restored)
- `fadeIn(ctx, t, start, dur, drawFn)` — calm arrival, captions-adjacent
  text, secondary objects.
- `slideIn(ctx, t, start, dur, {from:'left'|'right'|'top'|'bottom', dist}, drawFn)`
  — headline/object entrance; pair with `whooshSlide` SFX peaking on land.
  Alternate sides between scenes (anti-template), never same side 3×.
- `popIn(ctx, cx, cy, t, start, dur, drawFn)` — hero object/number/logo.
  `drawFn` receives ctx already transformed about `(cx,cy)`, so it draws
  at normal coordinates (e.g. `MTXReal.phone(ctx, x, y, w, h, {})`).
- `wipeReveal(ctx, x, y, w, h, p, drawFn)` — left→right clip reveal for
  cards, photo, logo, before/after. `p` from `progress(...)`.
- `cardFlip(ctx, cx, cy, w, h, p, drawFront, drawBack)` — scaleX flip,
  front while `p<0.5`, back after. NID/bank card front→back, SIM→phone.
  Draw functions get ctx transformed about the centre + `(cx,cy,w,h)`.

### Numbers / text
- `countUp(t, start, dur, from, to)` — animated number; integer
  endpoints give integers. Always pair with `countTick` SFX spanning the
  same `[start, start+dur]`, and display via `banglaNum`.
- `banglaNum(n)` — `1234 → '১২৩৪'` (keeps sign/decimal/commas).
- `typing(text, t, start, cps)` — typewriter substring for phone
  SMS/search/UI typing; grapheme-aware, Bangla যুক্তাক্ষর never split.

### Flat UI pieces (`p` = eased progress from `progress(...)`)
- `progressBar(ctx, x, y, w, h, p, {color, track})` — step/video
  progress; also the continuous motion that prevents freeze-jump.
- `progressDots(ctx, cx, y, count, activeP, {r, spacing, color, track})`
  — step dots; `activeP` is overall 0..1, dots fill one-by-one.
- `underlineSweep(ctx, x, y, w, p, {color, height})` — red underline
  sweeping under the key headline word as it is spoken.
- `checkmark(ctx, cx, cy, r, p, {color})` — ring + tick draw-in for
  correct/done/safe. Pair with `checkDing`.
- `redX(ctx, cx, cy, r, p)` — stamp-in red X for ভুল/বন্ধ/risk. Pair
  with `errorSoft`. One stamp per beat; do not shake it.
- `confetti(ctx, cx, cy, t, start, {seed, count, spread})` — flat
  rects/circles on gravity arcs, fade out, no glow. Payoff/CTA moment
  only, once per video, behind/around (never over) the headline text.
  Same seed = same burst every render.

### Phase-3 additions (same anti-blink contract)
- `speedLines(ctx, cx, cy, r, p, {color, count, inner})` — flat radial
  lines around a hero object; grow in and fade by `p=1` in ONE swell
  (`sin(pi*p)` alpha). Deterministic long/short pattern, no twinkle.
  Use on the zoom/landing beat only; never as a looping background.
- `spotlightSoft(ctx, cx, cy, rx, ry, p, {color, alpha})` — static soft
  stage light: three flat concentric ellipses of decreasing alpha
  (layered flat colour, **not** a gradient/glow). Scales in once, then
  holds perfectly still — no pulsing. Draw it *behind* the hero object.
- `numberFlip(ctx, cx, cy, t, start, dur, from, to, {size, color, suffix,
  bangla, maxW})` (alias `countFlip`) — rolling counter: each integer
  rolls up into the next inside a clipped slot, Bangla digits by default,
  `maxW` auto-fits the final label. Pair with `countTick` SFX over the
  same span; the flip settles exactly on `to` at `start+dur`.
- `progressRing(ctx, cx, cy, r, p, {color, track, width, label, bangla})`
  — circular progress from the top over a flat track; `label:true` shows
  the Bangla percent in the centre. For percent/timer/step beats; the
  ring fill is continuous motion, so it also prevents freeze-jump.
- `pulseRingOnce(ctx, cx, cy, r, p, {color, width})` — ONE expanding ring
  that fades out (tap/landing echo on Like/Subscribe/object). Drive
  `p 0→1` once per beat; **never loop it** — a repeating pulse is blink.
- `shakeTiny(ctx, t, start, dur, {amp}, drawFn)` — very subtle decaying
  shake, hard-capped at 4px, zero by `start+dur`. Optional, warning
  stamp settle only; skip it if in doubt. Never on text/captions.

Anti-blink notes for the additions: no helper oscillates alpha, colour
or position in a loop; every alpha is a one-way function of `p`
(fade-in, single swell, or fade-out), backgrounds stay flat, and
`shadowBlur` is forced to 0 inside each helper like the rest of MTXVFX.

## Examples

Hook number pop + underline on the spoken word, count with SFX span:

```js
var hookT = 0.42; // sync-table time of the hook word
MTXVFX.popIn(ctx, 540, 760, t, hookT, 0.5, function (ctx) {
  ctx.fillStyle = '#1B4F9C';
  ctx.font = '800 220px "Noto Sans Bengali",sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(MTXVFX.banglaNum(MTXVFX.countUp(t, hookT, 0.9, 0, 500)), 540, 760);
});
MTXVFX.underlineSweep(ctx, 340, 900, 400, MTXVFX.progress(t, hookT + 0.15, 0.45), {});
```

SIMs one-by-one, each on its count word (sequential rule):

```js
for (var i = 0; i < 3; i++) {
  (function (i) {
    var p = MTXVFX.staggerP(t, i, simStart, 0.55, 0.45);
    if (p <= 0) return;
    MTXVFX.popIn(ctx, 300 + i * 240, 1000, t, simStart + i * 0.55, 0.45,
      function (ctx) { MTXReal.simCard(ctx, 200 + i * 240, 860, 200, {}); });
  })(i);
}
```

Verdict + payoff:

```js
MTXVFX.checkmark(ctx, 540, 820, 120, MTXVFX.progress(t, doneWordT, 0.55), {});
MTXVFX.confetti(ctx, 540, 700, t, doneWordT + 0.35, { seed: 42, count: 90, spread: 420 });
```

## Do / don't

- DO start from the sync table; DO hold settled scenes; DO alternate
  entrance sides/compositions scene to scene.
- DO keep text inside frame, headline auto-fit, caption box/shadow-free.
- DON'T stack pop + zoomPunch + confetti on the same beat (pick one hero).
- DON'T animate the background colour/brightness between scenes.
- DON'T use confetti/checkmark/redX as decoration — verdict/payoff only.
- DON'T re-implement these helpers inline in a scene; use MTXVFX so the
  anti-blink guarantees hold everywhere.
