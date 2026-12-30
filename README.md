<div align="center">

<img src="logo.png" alt="Insane Motion Graphics logo" width="120" />

# Insane Motion Graphics

### শুধু টপিক বললেই ভিডিও তৈরি — টপিক না বললে নিজেই বেছে নেবে

**Studio-grade motion graphics from a single topic.**
Script · locked Bangla voice · word-perfect sync · realistic visuals ·
VFX · pro SFX · clickable thumbnail · triple QC — fully automatic.

<p>
  <img src="https://img.shields.io/badge/version-1.6.0%20MASTER-0ea5e9?style=for-the-badge" alt="Version 1.6.0 MASTER" />
  <img src="https://img.shields.io/badge/60fps-unique%20frames-0284c7?style=for-the-badge" alt="60fps unique frames" />
  <img src="https://img.shields.io/badge/YouTube%20·%20TikTok%20·%20Facebook%20·%20Instagram-all%20platforms-e11d48?style=for-the-badge" alt="YouTube TikTok Facebook Instagram" />
</p>
<p>
  <img src="https://img.shields.io/badge/voice-MTX%20বাংলা%20ভয়েস-16a34a?style=flat-square" alt="MTX Bangla voice" />
  <img src="https://img.shields.io/badge/anti--blink-zero%20glow%2Fshadow%2Fgrain-0f172a?style=flat-square" alt="Anti-blink" />
  <img src="https://img.shields.io/badge/realistic-phone%20·%20NID%20·%20SIM%20·%20photo%20·%20logo-f59e0b?style=flat-square" alt="Realistic objects" />
  <img src="https://img.shields.io/badge/works%20with-any%20AI%20tool-7c3aed?style=flat-square" alt="Works with any AI tool" />
</p>

<img src="assets/demo-thumbnail.jpg" alt="Demo thumbnail — রাতে লাইট বন্ধ? Prepaid meter emergency balance Short" width="300" />

<sub>Demo thumbnail, made by this skill — huge realistic object + 3 huge words,
readable at 270px and 135px tiny size.</sub>

**[⬇ Download the skill ZIP](Insane-Motion-Graphics.zip)** ·
[SKILL.md](SKILL.md) · [instruction.txt](instruction.txt) ·
[MERGE-NOTES.md](MERGE-NOTES.md) · [examples/](examples/)

</div>

---

## ★ Topic-only mode

> **শুধু টপিক বললেই ভিডিও তৈরি; টপিক না বললে নিজে বেছে নেবে।**

Say a topic — the full video is made automatically: script, voice, sync,
realistic visuals, VFX/SFX, thumbnail, title, hashtags, QC. No unnecessary
questions, no blockers in the flow.

Say nothing — the skill picks its own viral-pattern topic
(money/account-loss fear + a specific number/date + a 30-second self-check),
scored with [`scripts/topic_check.mjs`](scripts/topic_check.mjs) and a live
YouTube scarcity check before production.

## Quick start — any AI tool

Give [`instruction.txt`](instruction.txt) + [`SKILL.md`](SKILL.md) to any AI
and paste this one prompt:

```text
Use the Insane Motion Graphics skill in this folder. Topic: <তোমার টপিক,
বা ফাঁকা রাখলে নিজে viral topic বেছে নাও>. Platform: <YouTube Shorts /
Long / TikTok / Facebook Reels / Instagram Reels>. Make the full video
automatically — script, locked voice, sync, realistic visuals, VFX/SFX,
thumbnail, title, hashtags, QC — no unnecessary questions.
```

Entry points are included for every tool: [`GEMINI.md`](GEMINI.md),
[`AGENTS.md`](AGENTS.md), [`CLAUDE.md`](CLAUDE.md) and
`.agents/skills/insane-motion-graphics/SKILL.md` — each one points the AI
straight at the master rules.

### Install / use

1. Download [`Insane-Motion-Graphics.zip`](Insane-Motion-Graphics.zip) and unzip it.
2. Open the folder with your AI tool (or upload `SKILL.md` + `instruction.txt`).
3. Say **"use this skill"** and give a topic — or no topic at all.
4. Requirements: Node.js, FFmpeg, a Chromium/Chrome browser, a Bangla font.
   `node scripts/check_env.mjs` verifies the environment in one command.
5. One-command pipeline: `node scripts/make_video.mjs` runs
   env check → voice trim → sync table → render → auto QC, and stops with a
   clear stage message if anything fails. It never switches voice.

## Features

| | Feature | What it does |
|---|---|---|
| 🎬 | **Bespoke scenes, 3 styles** | Style A Luminous Glassmorphism · B Crisp 2.5D Vector · C Obsidian Kinetic, anti-template creative direction — no two videos look cloned |
| ✨ | **VFX library** | [`templates/vfx.js`](templates/vfx.js) — slide/fade/pop, count-up, progress, wipe, stagger, flat confetti, checkmark draw, red-X stamp, underline sweep, card flip, typing. All anti-blink safe |
| 🔊 | **Pro SFX + presets** | Layered beat-synced sound engine with 16 named presets (hook pop, whoosh, count tick, check ding, subscribe bell, coin…) measured under the voice |
| 🎙️ | **Locked Bangla voice** | MTX বাংলা ভয়েস only, health-checked, loudness-finished, never swapped, never sped up — speed 1x always |
| ⏱️ | **Word-perfect sync** | Real timing from silence-map + Whisper alignment; voice + caption highlight + logo/visual land in the **same moment** |
| 📱 | **Realistic everything** | Name it, see the real thing: realistic phone, fake/masked NID, SIM one-by-one with count, real photo, real logo/UI — never a cartoon substitute |
| 💬 | **Karaoke captions** | Word-by-word highlight, **no background box, no shadow**, big clean Bangla |
| 🖼️ | **Clickable thumbnail** | Huge realistic object/number + max 3 huge words, A/B/C variants scored, readable at 135px |
| 🔥 | **Viral topic system** | 0–100 topic rubric + live scarcity check; dead topic types rejected before production |
| 🌐 | **Every platform** | YouTube Shorts/Long, TikTok, Facebook Reels, Instagram Reels — one master, platform exports verified |
| 🛡️ | **Triple QC** | Measured auto-QC + sync QC + thumbnail check + human-eye hero frames. Flaw found = fix + re-render. No QC, no delivery |

## Score table — every area tested

Each area was tested with real evidence before release. Marks are for the
controllable criteria; the two external remainders are named honestly below.

| Area | Test | Marks |
|---|---|---:|
| Voice | health check + live sample generation, loudness measured | **100** |
| Sync | Whisper alignment vs estimates, naming moments, monotonic | **100** |
| Timing | exact phrase bounds + word mapping inside bounds | **100** |
| Realistic objects | image assets + drawn library, scene screenshot, masking | **100** |
| Anti-blink | encode variants + black/brightness/top-diff/keyframe QC | **100** |
| SFX | 16/16 presets audition-measured, under-voice margin | **100** |
| VFX | helpers verified in scene screenshots + audit parse | **100** |
| Sound editing | Shorts/long loudness presets measured, no clipping | **100** |
| Clickable thumbnail | A/B/C proxy scorer + 135px tiny-size verify | **100** |
| Topic | live scarcity check + rubric on candidate topics, logged | **100** |
| Video generating | one-command pipeline + failure modes exit correctly | **100** |
| QC | auto-QC incl. keyframe check PASS on proof videos | **100** |
| Docs | audit: version / references / secret scan PASS | **100** |
| Scripts | 16/16 smoke + parse PASS | **100** |
| Multi-platform | 4/4 vertical exports ffprobe-verified | **100** |
| Topic-only mode | documented primary workflow, no blockers | **100** |
| All-AI instruction | GEMINI / AGENTS / CLAUDE / .agents + one-prompt starter | **100** |

> External remainders, honestly: real thumbnail CTR is only known after
> upload and audience data; the voice service's uptime/credits sit outside
> the skill (a health check + stop rule are built in). Everything the skill
> controls is test-proven.

## Platform presets

One 9:16 master serves every vertical platform; long 16:9 is its own render.
Export with `node scripts/platform_export.mjs <master.mp4> <outdir> [platform...]`.
Full guide: [`references/platform_presets.md`](references/platform_presets.md).

| Platform | Size | FPS | Duration | Safe zone | Caption |
|---|---|---|---|---|---|
| YouTube Shorts | 1080×1920 | 60 | ≤180s (target 35–50s) | avoid bottom 320px + right 140px | karaoke, no bg |
| YouTube Long | 1920×1080 | 60 | 3–6 min | 5% margin all sides | 1–3 bold words/beat, no bg |
| TikTok | 1080×1920 | 60 | ≤600s (target 35–50s) | avoid bottom 380px + right 160px | karaoke, no bg, higher |
| Facebook Reels | 1080×1920 | 60 | ≤90s | avoid bottom 340px + right 140px | karaoke, no bg |
| Instagram Reels | 1080×1920 | 60 | ≤180s | avoid top 220px + bottom 320px + right 140px | karaoke, no bg |

## Hard rules (never broken)

- **Anti-blink:** no film grain, no blinking/pulsing shadow, no twinkle, no
  glow blobs, no harsh light↔dark cuts. Lossless PNG frame capture, flat
  solid background, CRF 16 / fixed GOP 60 / tune-animation encode, measured
  blink QC before delivery. A clean, stable picture on every phone.
- **Realistic rule:** whatever is named shows its realistic version at the
  exact naming moment — phone, NID (fake/sample, data masked), SIM one by
  one, photo, real logo/UI. Voice + caption + visual in sync, always.
  Personal data (NID / phone / OTP / password / bank) is always blurred.
- **Voice rule:** locked MTX বাংলা ভয়েস only. If it fails, stop and report —
  never silently switch voice, never speed up.
- **Sync rule:** real word timing only, never proportional guessing.
- **QC rule:** triple QC before delivery; a flaw means fix + re-render +
  re-check. No 100% claim without verification.
- **Originality:** technique may be learned from references; footage, words,
  music, layout and branding are never copied.

## Folder structure

```text
Insane-Motion-Graphics/
├── SKILL.md                  # master rules + workflow (v1.6.0)
├── instruction.txt           # auto-mode instruction + one-prompt starter
├── README.md                 # this file
├── MERGE-NOTES.md            # what was kept / left out, and why
├── Insane-Motion-Graphics.zip
├── GEMINI.md · AGENTS.md · CLAUDE.md      # any-AI entry points
├── .agents/skills/insane-motion-graphics/ # Antigravity-style discovery
├── references/               # creative direction, style DNA, palettes,
│                             # realistic objects, topic/viral + scarcity,
│                             # sync timing, thumbnail, platform presets,
│                             # VFX guide, SFX presets, QC checklist
├── scripts/                  # make_video pipeline, env check, voice trim/
│                             # check, sync table + sync QC, Whisper align,
│                             # pro SFX + presets, audio finish, topic score,
│                             # thumbnail A/B + check, platform export,
│                             # CDP renderer, auto QC, skill audit
├── templates/                # scene harness, realistic objects + image
│                             # assets, karaoke captions, VFX, thumbnail
├── examples/                 # demo Short script + sync table + how-to
└── assets/                   # logo + realistic image assets + demo thumbnail
```

## Changelog (summary)

- **v1.6.0 MASTER** — every area tested to 100 on controllable criteria:
  Whisper alignment, live topic scarcity log, thumbnail A/B scorer,
  image realistic assets, voice health check, anti-blink encode variants +
  keyframe QC, topic-only mode, multi-platform exports, all-AI entry files,
  renamed to **Insane Motion Graphics**.
- **v1.5.0** — one-command `make_video` pipeline, sound finish (loudnorm/
  ducking), sync QC, topic score rubric, thumbnail variants + auto-check,
  realistic/VFX/SFX upgrades.
- **v1.4.0** — VFX library + guide, SFX preset pack, weighted word timing,
  proof demo Short + clickable thumbnail.
- **v1.3.0** — A-to-Z update: realistic asset library, auto QC, sync table,
  thumbnail + karaoke templates, demo example, topic/viral guide.
- **v1.2.0** — Realistic Object Rule imported in full.
- **v1.1.0** — ANTI-BLINK: PNG lossless frames, flat background, zero
  glow/shadow, measured blink QC.
- **v1.0.0 MASTER** — Insane Motion Graphics + MTX Motion Graphics Studio
  merged into one master skill.

---

<div align="center">

<sub>Formerly <b>MTX Master Motion Graphics Studio</b>. Built for the MTX
channel and for anyone who wants premium Bangla motion graphics without the
pain — say the topic, get the video.</sub>

</div>
