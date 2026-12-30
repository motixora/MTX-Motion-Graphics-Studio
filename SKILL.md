---
name: mtx-master-motion-graphics-studio
description: >-
  MTX Master Motion Graphics Studio — merged master skill. Bespoke, studio-grade
  motion graphics videos (16:9 1920x1080 and 9:16 1080x1920, both 60fps) synced
  word-by-word to voiceover, in three rendering styles (A Luminous Glassmorphism,
  B Crisp 2.5D Vector, C Obsidian Kinetic) with anti-template creative direction,
  pro layered SFX, MTX Bangla locked voice, hook/thumbnail/topic system, and
  triple human-eye QC. No film grain, no blinking shadow, ever.
version: 1.2.0 MASTER
---

# MTX Master Motion Graphics Studio

**দুই স্কিলের সেরাটা একসাথে:** Insane Motion Graphics-এর bespoke scene direction,
style system আর pro SFX engine + MTX Motion Graphics Studio-র Bangla voice,
hook/thumbnail/topic, full-sync আর QC নিয়ম। যেটা video খারাপ করে, সেটা বাদ
(দেখো `MERGE-NOTES.md`)।

> **যেকোনো AI-এর জন্য:** এই ফাইল পেলে পুরোটা পড়ো, তারপর নিজে থেকে সব করো —
> topic, script, voice, scene, SFX, render, thumbnail, title, hashtags, QC।
> User "যেকোনো টপিকে বানাও / use this skill" বললে প্রশ্ন করে আটকে রেখো না;
> নিজে সেরা style/palette/topic বেছে বানিয়ে দাও। শুধু login/permission/
> payment-এ আটকালে বলো।

---

## 0. কখনো ভাঙা যাবে না (Hard Rules)

1. **No film grain. No blinking shadow. No twinkle.** Dark scene-এ grain,
   pulsing `shadowBlur` glow, alpha-oscillating sparkle/bokeh — সব নিষেধ।
   এগুলো ফোনে কালো শ্যাডো ব্লিংক দেখায় (user correction, 2026-12-30)।
   Glow হবে layered stroke/gradient/solid colour দিয়ে, স্থির।
2. **Caption/headline-এ shadow নয়, background box নয়।** বড় bold Bangla,
   পরিষ্কার, frame-এর ভেতরে।
3. **Full sync:** voice-এর প্রতিটা শব্দের সাথে text/visual/logo/number/SFX
   ঠিক সেই মুহূর্তে — আগে নয়, দেরিতেও নয়। আসল word timing
   (forced alignment / silence-map / Whisper), proportional অনুমান নয়।
4. **Speed 1x** — voice-ও 1x, video-ও 1x। Speed বাড়ানো নয়।
5. **60fps মানে প্রতি frame নতুন unique frame।** একই frame দুইবার লিখে
   stutter করা যাবে না। Smooth easing, high-frequency shake/wobble নয়।
6. **Dark মানে deep navy** (`#0A1633`→`#12234D`), pure black নয় — যাতে
   light↔dark cut কালো ব্লিংক মনে না হয়।
7. **বাস্তব জিনিসই দেখাতে হবে (Realistic Object Rule):** যে জিনিসের নাম
   বলা হবে, তার বাস্তব version থাকলে সেই জায়গায় আসল/realistic জিনিসটাই
   আসবে, ঠিক নাম বলার মুহূর্তে — মোবাইল বললে বাস্তব মোবাইল (bezel,
   punch-hole camera, status bar, আসল UI), NID বললে বাস্তব NID card-এর
   look (fake/sample, তথ্য masked), SIM বললে বাস্তব SIM (gold chip, cut
   corner, একটা একটা করে count sync), app/company বললে আসল logo + আসল
   UI। Cartoon/flat substitute একদম নয়। Logo না পেলে নাম হালকা blur।
   Personal data (NID/phone/OTP/password/bank) সবসময় blurred/masked।
   পুরো spec: `references/realistic_objects.md` — production-এর আগে পড়ো।
8. **Clean asset:** text-এর উপর stray line, gloss streak, arc, দাগ — কখনো নয়।
9. **Triple human-eye QC** ছাড়া delivery নয় (ধাপ ৮)। Flaw পেলে সেই version
   বাদ, ঠিক করে আবার render, আবার check। 100% claim শুধু verified হলে।
10. **ঝাঁঝালো আলো / কালো ব্লিংক নয় (user, 2026-12-30):** light↔dark হঠাৎ cut,
    উপরে কালো shadow/grain/twinkle — এগুলো ফোনে ব্লিংক-ব্লিংক ঝাঁঝালো লাগে।
    Shorts/demo-তে default **একটানা হালকা background** (sky-blue+white+red
    gradient, প্রতি frame একই), scene বদল হবে নরম fade/slide-এ, background
    হঠাৎ কালো/গাঢ় হবে না। Dark scene শুধু user চাইলে, তাও deep navy + নরম
    transition।
11. **Copy নয়:** অন্যের video থেকে শুধু technique; footage/কথা/music/
    layout/branding হুবহু নয়।

---

## 0.1 ANTI-BLINK — কালো ব্লিংক / ঝাঁঝালো আলো সম্পূর্ণ বন্ধ (v1.1.0, user 2026-12-30)

User বারবার ফোনে কালো কালো ব্লিংক দেখেছেন — glow/shadow-এর মতো। কারণগুলো
সব একসাথে বন্ধ করতে হবে, একটা বাদ গেলেও ব্লিংক ফিরতে পারে:
1. **Lossless PNG frame capture** — JPEG frame নয়। JPEG ringing লেখার চারপাশে
   কালো shadow-এর মতো কাঁপে। Render script এখন PNG pipe ব্যবহার করে।
2. **Flat solid background** — gradient/glow blob/orb নয় (banding shimmer করে)।
   Shorts-এ একটানা হালকা solid রঙ, প্রতি frame হুবহু একই।
3. **Zero shadow/glow** — shadowBlur, glow stroke, card border glow, sparkle,
   bokeh, grain — সব বন্ধ। Flat shape, flat colour।
4. **No freeze-jump** — scene settle হয়ে পুরো স্থির তারপর হঠাৎ বদল নয়;
   progress bar / নরম continuous motion থাকবে, transition fade/slide।
5. **No light↔dark cut** — গাঢ়/কালো scene default নয়; dark শুধু user চাইলে।
6. **Anti-blink encode** — CRF 16, GOP 60 fixed (`-g 60 -keyint_min 60
   -sc_threshold 0`), `-tune animation`, H.264 High, yuv420p, faststart।
   Keyframe brightness pumping বন্ধ রাখতে এটা বাধ্যতামূলক।
7. **Delivery-র আগে মেপে প্রমাণ:** blackdetect-এ black frame শূন্য,
   frame-to-frame brightness jump ছোট, top-area diff প্রায় শূন্য,
   dark-pixel % কম। চোখের check-এর পাশাপাশি এই মাপ বাধ্যতামূলক।

## 1. Format

| Format | Size | কখন |
|--------|------|-----|
| Long / landscape | **1920×1080, 60fps** | মূল master format, explainer, demo |
| Shorts / vertical | **1080×1920, 60fps**, ~35–50s | MTX channel Shorts |

Encode: H.264 High, CRF 16–18 master (grain না থাকলে file ছোটই হবে),
AAC 192k+ stereo 48kHz, faststart। Delivery-র আগে ffprobe verify।

## 2. Environment check (প্রথমেই, চুপচাপ)

```bash
node ./scripts/check_env.mjs
```

দরকার: Node 18+, FFmpeg/FFprobe, Chrome/Chromium/Edge (script নিজে
standard path + Playwright cache + `CHROME_PATH` খোঁজে)।
কিছু missing হলে user-কে জানিয়ে জিজ্ঞেস করো install করবে কিনা;
সব থাকলে setup নিয়ে কথা না বাড়িয়ে সরাসরি কাজে যাও।

## 3. Topic + Script

- **Uncommon কিন্তু সত্যিই দরকারি** topic: মানুষ search করে, ভালো Bangla
  video কম। আগে YouTube/channel check, repeat topic/pattern নয়।
  Fact/trivia/comedy/myth filler নয়। Personal-risk self-check +
  নির্দিষ্ট number/time angle সবচেয়ে ভালো করে।
- User topic দিলে সেটাই; "যেকোনো টপিক" বললে নিজে বাছো, জিজ্ঞেস কোরো না।
- **Hook প্রথম ২ সেকেন্ডে:** stakes + প্রশ্ন + বড় number/object, open loop।
  Intro/logo sting নয়, প্রথম frame thumbnail-level।
- Script visual beat ধরে: ছোট sentence, এক breath-এ এক idea, প্রতিটা
  line-এর পাশে visual plan। On-screen text = script-এর আসল শব্দ।
  এক scene এক idea, সবচেয়ে শক্ত point আগে, একটা শক্ত point শেষের জন্য।
- **Six-question plan** (শুরুর আগে নিজে উত্তর দাও): কার জন্য / hook কী /
  format কত / style কেমন / exact text-number-logo কী / শেষে কী।
- শেষে payoff + শুধু **like/subscribe CTA**। Skill-file comment CTA নয়,
  description-এ download/GitHub link নয়।

## 4. Voice (LOCKED)

- শুধু **MTX বাংলা ভয়েস** = Fish Audio "TAMIM VOICE ORGINAL"
  (id `f7f7027f9a1a472086c1d9dfe22e5aa7`, model `s3-pro-free` fixed)।
  Shorts + long সব video-তে একই voice, মাঝখানে বদল নয়।
  Fish fail হলে থামো, user-কে জানাও — অন্য voice-এ switch নয়।
- User নিজের voiceover দিলে সেটাই ব্যবহার করো; তখন script আগে দিয়ে
  recording নাও, তার audio-র সাথে sync করো।
- Premium treatment: natural pause/punctuation, gentle highpass/light
  compression, loudness প্রায় **-14 থেকে -16 LUFS**, clipping নয়,
  music/SFX voice-এর নিচে ducked। AI voice-কে human বলা যাবে না।
- বানানোর আগে শুনে check: প্রতিটা শব্দ (OTP-সহ) পরিষ্কার বোঝা যায় কিনা।
- Silence trim + timing map:
  ```bash
  node ./scripts/trim_vo.mjs "<voiceover>" "<work_dir>"
  ```
  `vo_trimmed.wav` + 100ms speech-energy timeline পাবে। Phrase/word
  boundary silence-detect / forced alignment দিয়ে মিলিয়ে sync table বানাও
  (time | spoken words | visual | SFX)।

## 5. Style + Palette বাছাই

তিন style (`references/style_dna.md` — master amendments সহ পড়ো):
- **Style A — Luminous Glassmorphism:** conceptual, emotional, light↔dark।
- **Style B — Crisp 2.5D Vector:** number, comparison, শিক্ষামূলক breakdown।
- **Style C — Obsidian Kinetic:** punchy hook, manifesto, বড় typography।

Palette (`references/brand_palettes.md`): MTX channel-এর জন্য default
**Palette 0 MTX Sky** (sky-blue + white + red light gradient)। অন্য brand/
topic হলে ৫টা curated palette থেকে মানানসইটা, বা user-এর brand colour।

User style/palette বেছে দিলে সেটাই। না দিলে নিজে সেরাটা বেছে নাও এবং
delivery-তে বলে দাও কোনটা ব্যবহার হয়েছে — approval gate-এ আটকে রেখো না।

## 6. Creative Direction (anti-template)

Render-এর আগে পড়ো:
- `references/creative_direction_engine.md` — 12 composition archetype,
  প্রতি scene-এ আলাদা composition, asymmetric split সর্বোচ্চ একবার,
  script-born metaphor, motion causality, match-cut/morph transition।
- `references/style_dna.md` — surface/light/type/motion grammar +
  master amendments (no grain, no blinking shadow, Bangla font first)।
- `references/mtx_rules.md` — MTX থেকে নেওয়া নিয়মের সারসংক্ষেপ।
- `references/realistic_objects.md` — বাস্তব mobile/NID/SIM/logo/UI-এর পুরো spec।

Storyboard-first: প্রতিটা scene-এর still frame আগে বানিয়ে human-eye check
(fit, overlap, safe zone, clean asset, প্রথম frame clickable কিনা)।
সমস্যা থাকলে render-এর আগে ঠিক করো।

Text নিয়ম: 16:9-তে প্রতি beat-এ **1–3 bold শব্দ**; 9:16 Shorts-এ karaoke
caption, **background NONE**। Headline auto-fit, frame-এর বাইরে কখনো নয়,
একটা শব্দে highlight চলবে। Sequential animation: counted object একটা
একটা করে আসবে-যাবে, count-এর সাথে sync। Visual প্রতি 1.5–3 সেকেন্ডে বদল,
dead/static scene নয়, কিন্তু flicker/twinkle-ও নয়।

## 7. SFX + Render

**SFX (Insane engine, user-এর পছন্দের অংশ — হুবহু রাখা):**
`scripts/pro_sfx_engine.mjs` দিয়ে `vo_trimmed.wav`-এর সাথে beat-synced
SFX মিশিয়ে `final_audio.wav` বানাও:
- `addAcousticWhoosh()` (flat Butterworth pink-noise, harsh static নয়)
- tension riser, multi-layer cinema impact, glass pop, coin shimmer
- number count-up হলে `addGameCounterTally()`
- downlifter drop-এ, warm ambient pad bed নিচে
- Voice সবসময় সামনে পরিষ্কার (mean ~-16.5dB, peak ≤ -2.5dB, clipping নয়)
- Render-এর আগে final audio শুনে/মেপে check (mean/peak volume)

**Scene code:** `templates/harness.html` থেকে শুরু করো (আগের video-র
scene/layout clone নয়)। Deterministic `window.renderAt(t)`; প্রতি frame-এ
state reset (transform/alpha/shadow) যাতে leak না হয়; arc radius কখনো
negative নয় (`Math.max(1, r)` — negative radius exception পুরো scene
ভেঙে দেয়)। Bangla font: Noto Sans Bengali / Hind Siliguri, যুক্তাক্ষর
preview-তে যাচাই।

**Render:**
```bash
node ./scripts/render_cdp.mjs "<scene.html>" "<final_audio.wav>" "<output.mp4>" <duration_sec> "<preview_frames_csv>"
```
Preview frame প্রতিটা hero scene-এ একটা করে নাও।

## 8. Triple QC (2–3 বার মানুষের মতো check — বাধ্যতামূলক)

`references/qc_checklist.md` ধরে তিন pass:
1. **Pass 1 — Hero frames:** প্রতিটা scene-এর full-res still চোখে দেখো:
   overlap, clipping, stray line, text fit, logo timing, thumbnail ছোট
   size-এ (270px) পড়া যায় কিনা।
2. **Pass 2 — Motion/flicker:** consecutive frame diff মাপো — static
   background-এ frame-to-frame বদল প্রায় শূন্য হতে হবে (grain/blink test);
   duplicate frame/stutter আছে কিনা; cut-এর আগে-পরে frame-এ সাদা frame/
   অর্ধেক text আছে কিনা; sync table মিলিয়ে প্রতিটা reveal ঠিক শব্দে কিনা।
3. **Pass 3 — Audio + file:** loudness/peak, SFX voice ঢেকেছে কিনা,
   ffprobe দিয়ে resolution/fps/codec/duration verify।

Flaw পেলে fix → re-render → আবার তিন pass। User-কে দিয়ে ভুল ধরানো যাবে না।
Correction পেলে তারিখসহ নিয়ম হিসেবে লিখে রাখো।

## 9. Delivery

প্রতিটা video-র সাথে: **video (master + ছোট size) + thumbnail + title +
description + hashtags**। Title আর thumbnail একে অপরকে complete করবে,
fake clickbait নয়, honest payoff। File আলাদা folder-এ, version নামে
(v2, v3 — overwrite নয়)। Upload হলে AI disclosure সৎভাবে, not made for
kids ঠিকমতো। কাজ শেষ না হলে "হয়ে গেছে" নয়; আটকালে সৎ blocker।

---

## Changelog
- **v1.2.0 (2026-12-30):** Realistic Object Rule পুরোপুরি imported —
  নাম নিলেই বাস্তব version (mobile/NID/SIM/logo/UI), spec
  `references/realistic_objects.md`, QC-তে realistic check বাধ্যতামূলক।
- **v1.1.0 (2026-12-30):** ANTI-BLINK update — PNG lossless frame capture
  (JPEG ringing বন্ধ), flat solid background, zero glow/shadow/border,
  no freeze-jump, GOP-60 anti-pumping encode, measured blink QC।
- **v1.0.0 MASTER (2026-12-30):** Insane Motion Graphics + MTX Motion
  Graphics Studio v3.0.1 merge। SFX engine/anti-template/style system
  Insane থেকে; voice/topic/hook/thumbnail/sync/QC MTX থেকে। Film grain,
  blinking shadow, twinkle, approval-gate stall, ArtCraft install,
  chapter-card template বাদ (কারণ `MERGE-NOTES.md`-তে)।
