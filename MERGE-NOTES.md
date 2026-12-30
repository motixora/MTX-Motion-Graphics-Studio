# Merge Notes — কী নেওয়া হয়েছে, কী বাদ, কেন

User instruction (2026-12-30): merge Insane Motion Graphics skill with MTX
Motion Graphics Studio skill into one master skill; take from MTX whatever is
needed, but take nothing that makes the video worse; SFX etc. of the Insane
skill are beautiful; check video 2–3 times like a human; black blink must go.

## Insane Motion Graphics থেকে নেওয়া (kept)
- **Pro SFX engine** (`pro_sfx_engine.mjs`) — হুবহু, user-এর পছন্দের অংশ
- Anti-template creative direction (12 compositions, script-born metaphor)
- Style A/B/C rendering grammar + 5 brand palettes
- Silence trim + 100ms speech timeline (`trim_vo.mjs`)
- Deterministic HTML canvas render (`render_cdp.mjs`, harness) — browser
  detection improved (Playwright cache / CHROME_PATH), state-reset added
- 1–3 bold words per beat, zero clutter, exact word-level sync idea

## MTX Motion Graphics Studio থেকে নেওয়া (imported)
- Locked MTX বাংলা ভয়েস + fail হলে থামা, voice বদল নয়
- Topic নিয়ম, hook প্রথম ২ সেকেন্ড, 1-second-click thumbnail
- Full sync + আসল word timing, speed 1x, caption background NONE
- Sky-blue+white+red identity (Palette 0 MTX Sky)
- Realistic object/logo, privacy blur, clean asset, sequential animation
- Like/subscribe CTA নিয়ম, delivery pack (video+thumbnail+title+hashtags)
- Human-eye QC, correction তারিখসহ নিয়ম লেখা, সৎ report

## বাদ দেওয়া হয়েছে (left out, video খারাপ করত বলে)
From Insane:
- **Film grain** — কালো শ্যাডো ব্লিংকের মূল কারণ, সম্পূর্ণ বাদ
- Heavy bloom / pulsing shadowBlur, sparkle twinkle — blink করে, বাদ/স্থির
- Pure-black dark background — deep navy করা হয়েছে
- Mandatory approval gates (style/palette জিজ্ঞেস করে আটকে থাকা) —
  user "বানাও" বললে নিজে বেছে বানাবে, delivery-তে জানিয়ে দেবে
- Anton/Poppins-only typography — Bangla font আগে

From MTX:
- 10টা ArtCraft app install — ভারী, alpha, এই pipeline-এ লাগে না
- Drive folder system / daily schedule / homepage নিয়ম — channel
  operations, skill-এর core নয় (channel কাজে আগের নিয়মই চলবে)
- Chapter 01/02/03 card + progress dots + ghost number — template look আনে
- সব video-তে watermark — শুধু MTX channel video-তে, দরকার হলে
- Shorts-only ধারণা — master skill 16:9 + 9:16 দুটোই পারে
- Full karaoke caption সবসময় — 16:9-তে 1–3 শব্দের beat, 9:16-তে karaoke

## নতুন যোগ (neither skill had it clearly)
- Triple QC with measured **blink test** (frame-diff) + duplicate-frame test
- Canvas state reset per frame + negative-radius guard (scene ভাঙা রোধ)
- Browser auto-detection beyond standard Chrome paths

## v1.3.0 A-to-Z master update (2026-12-30, user: "100/100 না হলে আবার আপডেট করো")
- Realistic asset library, auto QC script, sync table helper, thumbnail +
  karaoke templates, demo example, topic/viral guide — সব test করে যোগ
- Harness-এর leftover grain line bug fix; style/palette লেখা anti-blink
  নিয়মের সাথে মেলানো (flat solid background, glow/bloom/bokeh বাতিল)
- ছবি/photo-র বাস্তব version + voice-caption-logo একসাথে sync নিয়ম যোগ
- Thumbnail: 1-second-click, 270px tiny-size readability test বাধ্যতামূলক

## v1.4.0 full master update phase 2 (2026-12-30)
VFX library + guide, SFX presets + guide (pro engine unchanged), sync_table
--words weighted word timing inside exact phrase bounds, QC Pass 2.7 VFX
anti-blink. Proof: demo Short "নাম নিলেই বাস্তব জিনিস!" (realistic phone/NID/
SIM one-by-one/ছবি/logo, karaoke captions, VFX+SFX presets) + thumbnail
readable at 270px/135px, qc_video.mjs PASS required before delivery.
