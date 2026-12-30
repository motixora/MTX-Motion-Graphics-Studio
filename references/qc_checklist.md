# Triple Human-Eye QC Checklist (mandatory before delivery)

Check the video 2–3 times like a human, not once like a script.
Any flaw → fix → re-render → run all three passes again.

## Pass 1 — Hero frames (eyes)
- [ ] Every scene's full-res still inspected (preview frames from render)
- [ ] No text overlap, clipping, overflow, tofu box, broken যুক্তাক্ষর
- [ ] No stray lines / gloss streaks / ghost boxes over text or objects
- [ ] Headline fits, 1–3 bold words per beat (16:9) / caption no background (9:16)
- [ ] Real logo/object appears exactly when named; personal data blurred
- [ ] Thumbnail readable at 270px small size; first frame clickable
- [ ] No two consecutive scenes share the same layout (anti-template)

## Pass 2 — Motion / flicker / sync (eyes + measurement)
- [ ] **Blink test:** consecutive-frame diff on a static background area is
      near zero (mean |diff| well under 0.2). Grain/twinkle/pulsing shadow
      shows up here immediately — if it blinks, it fails.
- [ ] No shadowBlur pulsing, no sparkle/bokeh alpha oscillation, no camera
      drift that makes edges breathe
- [ ] No duplicate frames / stutter (60fps = 60 unique frames per second)
- [ ] Cut-edge frames checked: no white frame, half-entered text, pop-up
- [ ] Sync table verified: every text/logo/number/SFX lands on its spoken
      word, not before, not late
- [ ] Scene transitions are morph/match-cut/whip, not slide-deck fades

## Pass 1.5 — Realistic object check (mandatory, v1.2.0)
- [ ] Every named thing shows its realistic version at the naming moment
      (mobile / NID / SIM / logo / UI) — no flat/cartoon substitute anywhere
- [ ] Phone inner text/logo fully inside bezel; SIMs one-by-one with count
- [ ] NID/phone/OTP/password/bank blurred/masked, thumbnail included
- [ ] Real logo used; if unavailable, the name is lightly blurred instead

## Pass 2.5 — Anti-blink measurement (mandatory, v1.1.0)
- [ ] blackdetect: zero black frames in whole video
- [ ] Top-area consecutive frame diff ~0.000 (user saw blink on top)
- [ ] Frame-to-frame brightness jump small everywhere (no harsh flash)
- [ ] No long freeze then jump; continuous gentle motion present
- [ ] Flat solid background, zero glow/shadow/grain/twinkle in scene code
- [ ] PNG lossless capture + CRF16/GOP60/tune animation encode verified

## Pass 3 — Audio + file (ears + ffprobe)
- [ ] Voice clear front-and-centre; every word understood; SFX never covers voice
- [ ] Mean volume healthy, peak ≤ -2.5dB, zero clipping
- [ ] ffprobe: resolution, 60fps, H.264, AAC 48kHz stereo, exact duration
- [ ] Master + small-size version both play; thumbnail/title/hashtags ready
- [ ] Versioned filename (v2/v3), previous version not overwritten

## After delivery
- [ ] User correction → write it as a dated rule in SKILL.md/references
- [ ] Never say "done/100%" for unverified work; report blockers honestly
