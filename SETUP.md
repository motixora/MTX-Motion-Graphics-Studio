# MTX Video Studio 2.0 — Setup

পুরো setup এখন এক ফাইলে: **[SKILL.md](SKILL.md)** — ওইটাই এই studio-র brain।

যেকোনো AI-কে এই repo-র link দিলে AI প্রথমে `SKILL.md` পড়বে, তারপর নিজে থেকে
সব app install করে video বানানো শুরু করবে।

- মানুষের জন্য সহজ guide: [HOW-TO-USE.md](HOW-TO-USE.md)
- AI-কে দেওয়ার ছোট instruction: [instruction.txt](instruction.txt)
- নিজে install: `python3 scripts/install_apps.py`
- বর্তমান version: **v2.1.2** (2026-12-29) — storyboard-first check,
  word-timing tighten, final render self-check যোগ হয়েছে (বিস্তারিত SKILL.md-তে)
- **Speed 1x (user 2026-12-29):** video speed আর voice speed দুটোই 1x, speed বাড়ানো যাবে না; শান্ত pacing, text পড়ার মতো hold, smooth motion।

## v2.1.4 (2026-12-29)
HyperFrames (Apache-2.0) optional HTML→MP4 render route: plan → scene →
lint → preview frame check → render; deterministic frame = sync মেলানো সহজ।
Six-question formula production-এর আগে: কার জন্য / hook / format / style /
exact text-number-logo / শেষে কী। Technique: plan (storyboard still আগে),
thread (এক visual thread scene জুড়ে), numbers (বড় number ঠিক বলার
মুহূর্তে land)। Highest effort, iterate করে premium। ভুল নয়: plan ছাড়া
বানানো, preview/QC ছাড়া render, copy/speed-up/caption box/ভুল voice।
আগের সব MTX নিয়ম অপরিবর্তিত: locked MTX বাংলা ভয়েস, full sync, 1x,
caption NONE, like/subscribe CTA, description-এ download link নয়।
- **নাম (user 2026-12-29):** skill-এর নাম **MTX Video Studio 2.0**; GitHub repo link আগেরটাই (motixora/MTX-Studio-2.0) যাতে link না ভাঙে।

## v2.1.4 — YouTube CTA visuals + premium powerful engaging editing (user 2026-12-29)
- **CTA visual rule:** "লাইক" বলার ঠিক মুহূর্তে YouTube-এর আসল Like button-এর look (thumbs-up icon + Like, press/pop animation, নীল/ভরা অবস্থা) দেখাতে হবে; "সাবস্ক্রাইব" বলার ঠিক মুহূর্তে YouTube-এর আসল Subscribe button (লাল Subscribe → click → Subscribed + bell icon বাজবে) + channel card (logo + MTX Motion Bangla) দেখাতে হবে। শুধু text chip নয়।
- **Premium powerful engaging editing:** প্রথম 2 সেকেন্ডে stakes hook (বড় number/object + প্রশ্ন), প্রতি 2–3 সেকেন্ডে pattern interrupt/visual change, punch zoom, visual thread scene থেকে scene-এ, বড় number ঠিক বলা মুহূর্তে land, SFX voice-এর সাথে sync (pop/whoosh/stamp), dead/static scene একদম নয়, smooth premium motion, Shorts design long-video level-এ। Speed তবু 1x, full sync, caption background NONE, locked MTX বাংলা ভয়েস।
