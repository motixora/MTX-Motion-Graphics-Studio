# MTX Video Studio 2.0 — Style Guide

## Background
Sky blue + white + red **হালকা gradient**: মাঝখানে সাদা/হালকা, একদিকে হালকা
sky-blue glow, অন্যদিকে হালকা red glow, নরমভাবে মেশানো। Dark background নয়,
dark-neon শুধু explicitly বললে। Thumbnail-এও একই gradient।

## Caption
- Background **NONE** — কোনো pill/box নয়।
- বড় bold Bangla, dark outline/shadow দিয়ে পড়া যাবে।
- ১–৩ শব্দ করে, voice-এর সাথে karaoke highlight (বর্তমান শব্দ রঙে)।
- Frame-এর ভেতরে safe zone-এ, কখনো বাইরে নয়।

## Hook + Thumbnail
- প্রথম ২ সেকেন্ডেই hook: বড় headline + hero visual + সংখ্যা, intro নয়।
- প্রথম frame = clickable thumbnail। Title আর thumbnail একে অপরকে complete
  করবে, ছোট size-এ পড়া যাবে, fake clickbait নয়।

## Chapter system
বড় gradient 01/02/03 number card, প্রতি section-এ একটা accent colour
(caption highlight, chip, glow সব একই রঙ মানে), progress dots/bar উপরে।
Background-এ ghost number বা অদ্ভুত ধূসর box রাখা যাবে না।

## Visual
- প্রতি ১.৫–৩ সেকেন্ডে visual বদল, voice beat-এ।
- Card/mockup: rounded corner, shadow, হালকা tilt/parallax।
- Headline word-by-word pop-in, একটা শব্দে sky-blue underline।
- নাম বললেই আসল logo বড় করে; না দেখালে নাম হালকা blur।
- NID/phone/OTP/password/bank সবসময় blur (screen + thumbnail)।
- Mockup-এর সব লেখা bezel-এর ভেতরে। Watermark top-right ছোট করে।


## FULL SYNC (v2.0.1, বাধ্যতামূলক)
Voice-এর সাথে text, caption, headline, logo, number, scene, SFX — সব fully
sync। কথা যেই মুহূর্তে বলা হবে, সেই শব্দের text/logo ঠিক সেই মুহূর্তেই
আসবে, আগে নয় দেরিতেও নয়। App-এর নাম নিলে logo sync করে সেই মুহূর্তেই
আসবে। আসল word timing (timestamp/forced alignment, যেমন Whisper word
timestamps) ব্যবহার করতে হবে — proportional অনুমান চলবে না। Animation
শব্দের সামান্য আগে শুরু হয়ে শব্দের মুহূর্তে settle থাকতে পারে।
Headline/chip-এ মাঝে মাঝে English word ব্যবহার করা যাবে।

## শেষ
Cheat-sheet recap (সব point build হয়ে আসবে) + save/share/subscribe CTA,
তারপর hook frame-এ seamless loop।

## নিজস্ব style
অন্যের video থেকে শুধু technique শেখা যাবে। Footage/কথা/music/topic/exact
layout copy নয় — এমনভাবে remake যাতে copy বোঝা না যায়, নিজের identity
(background, colour, watermark, design) স্পষ্ট থাকে।

## QC checklist (deliver-এর আগে)
- [ ] Tofu box / ভুল যুক্তাক্ষর নেই
- [ ] লেখা কাটা, overflow, overlap নেই
- [ ] Caption highlight ঠিক শব্দে, background নেই
- [ ] FULL SYNC: voice শুনে check — প্রতিটা text/logo/number/scene ঠিক কথা বলার মুহূর্তে আসে, আগে/দেরিতে নয় (sync না মিললে re-render)
- [ ] আসল logo ঠিক মুহূর্তে, watermark ঠিক জায়গায়
- [ ] Gradient হালকা, background-এ অদ্ভুত box/ghost নেই
- [ ] Voice পরিষ্কার, music নিচে, শেষে CTA + recap আছে
- [ ] 1080×1920, 60fps, thumbnail + title + description + hashtags তৈরি

> **v2.1.4 final (2026-12-29):** Main voice LOCKED — শুধু MTX বাংলা ভয়েস
> premium treatment সহ (Shorts + long)। Voice-এর সাথে video, text,
> caption, logo, number সব full sync (একটা কথা = একটা text/visual ঠিক
> সেই মুহূর্তে)। Premium quality + frame-by-frame sync QC বাধ্যতামূলক।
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
