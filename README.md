# Insane Motion Graphics — v1.6.0 MASTER

Formerly MTX Master Motion Graphics Studio.
Merged master skill: **Insane Motion Graphics** (bespoke scenes, Style A/B/C,
pro SFX engine) + **MTX Motion Graphics Studio** (locked Bangla voice, hook/
thumbnail/topic system, full sync, human-eye QC).

- 16:9 `1920×1080` + 9:16 `1080×1920`, both **60fps** unique frames
- Word-by-word voice sync, beat-synced SFX (whoosh/impact/tally/pop)
- **No film grain, no blinking shadow, no twinkle** — clean stable picture
- Triple QC before delivery (measured `qc_video.mjs` + hero frames + sync)
- Realistic version of anything named (mobile/NID/SIM/photo/logo), voice +
  caption + logo/visual in sync at the exact naming moment
- 1-second-click thumbnail: huge realistic object + max 3 words, readable
  at 270px tiny size

## Use
Give `instruction.txt` + `SKILL.md` to any AI and write **"use this skill"**.
Everything else is automatic. See `MERGE-NOTES.md` for what was taken from
each skill and what was deliberately left out.

## Files
- `SKILL.md` — master rules + workflow (v1.6.0)
- `instruction.txt` — auto-mode instruction
- `references/` — creative direction, style DNA, palettes, MTX rules,
  realistic objects, topic/viral guide + scarcity check, sync timing,
  thumbnail clickable, QC checklist, `vfx_guide.md`, `sfx_presets.md`
- `scripts/` — one-command pipeline (`make_video.mjs`), env check, voice
  trim, sync table (`--words`) + sync QC, pro SFX engine + presets,
  sound finish (loudnorm/ducking), topic score, thumbnail check,
  CDP renderer (PNG lossless, anti-blink encode), auto QC (`qc_video.mjs`)
- `templates/` — `harness.html` scene bootstrap, `realistic_objects.js`
  (phone/NID/SIM/bank/taka/photo/Like/Subscribe), `karaoke_captions.js`,
  `vfx.js` (MTXVFX anti-blink motion library), `thumbnail.html`
- `examples/` — demo Short script + sync table + how it was made
- `assets/mtx-logo.png` — MTX logo; `assets/real/` — realistic image assets
- `GEMINI.md` / `AGENTS.md` / `CLAUDE.md` / `.agents/skills/insane-motion-graphics/SKILL.md`
  — pointers so any AI tool finds this skill automatically
