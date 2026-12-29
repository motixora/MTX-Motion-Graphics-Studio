# MTX Motion Graphics Studio — Style Guide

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

> **v3.0.0 final (2026-12-29):** Main voice LOCKED — শুধু MTX বাংলা ভয়েস
> premium treatment সহ (Shorts + long)। Voice-এর সাথে video, text,
> caption, logo, number সব full sync (একটা কথা = একটা text/visual ঠিক
> সেই মুহূর্তে)। Premium quality + frame-by-frame sync QC বাধ্যতামূলক।
- **Speed 1x (user 2026-12-29):** video speed আর voice speed দুটোই 1x, speed বাড়ানো যাবে না; শান্ত pacing, text পড়ার মতো hold, smooth motion।

## v3.0.0 (2026-12-29)
HyperFrames (Apache-2.0) optional HTML→MP4 render route: plan → scene →
lint → preview frame check → render; deterministic frame = sync মেলানো সহজ।
Six-question formula production-এর আগে: কার জন্য / hook / format / style /
exact text-number-logo / শেষে কী। Technique: plan (storyboard still আগে),
thread (এক visual thread scene জুড়ে), numbers (বড় number ঠিক বলার
মুহূর্তে land)। Highest effort, iterate করে premium। ভুল নয়: plan ছাড়া
বানানো, preview/QC ছাড়া render, copy/speed-up/caption box/ভুল voice।
আগের সব MTX নিয়ম অপরিবর্তিত: locked MTX বাংলা ভয়েস, full sync, 1x,
caption NONE, like/subscribe CTA, description-এ download link নয়।
- **নাম (user 2026-12-29):** skill-এর নাম **MTX Motion Graphics Studio**; GitHub repo link আগেরটাই (motixora/MTX-Studio-2.0) যাতে link না ভাঙে।

## v3.0.0 — YouTube CTA visuals + premium powerful engaging editing (user 2026-12-29)
- **CTA visual rule:** "লাইক" বলার ঠিক মুহূর্তে YouTube-এর আসল Like button-এর look (thumbs-up icon + Like, press/pop animation, নীল/ভরা অবস্থা) দেখাতে হবে; "সাবস্ক্রাইব" বলার ঠিক মুহূর্তে YouTube-এর আসল Subscribe button (লাল Subscribe → click → Subscribed + bell icon বাজবে) + channel card (logo + MTX Motion Bangla) দেখাতে হবে। শুধু text chip নয়।
- **Premium powerful engaging editing:** প্রথম 2 সেকেন্ডে stakes hook (বড় number/object + প্রশ্ন), প্রতি 2–3 সেকেন্ডে pattern interrupt/visual change, punch zoom, visual thread scene থেকে scene-এ, বড় number ঠিক বলা মুহূর্তে land, SFX voice-এর সাথে sync (pop/whoosh/stamp), dead/static scene একদম নয়, smooth premium motion, Shorts design long-video level-এ। Speed তবু 1x, full sync, caption background NONE, locked MTX বাংলা ভয়েস।

## v3.0.0 — Realistic objects + sequential animation + high-level VFX/SFX (user 2026-12-29)
- **GENERAL REALISTIC-OBJECT RULE (user 2026-12-29, সব video-তে সবসময়):** যে জিনিসের কথা বলা হবে, তার বাস্তব version থাকলে সেই জায়গায় **আসল/realistic জিনিসটাই** ব্যবহার করতে হবে — আসল NID card-এর look, আসল মোবাইল, আসল SIM, আসল logo/UI/card/object, সবকিছু realistic। Cartoon/flat substitute নয়। সাথে super highly engaging fan-level editing; video ভালো করতে যা যা লাগে যোগ করা যাবে (realistic dialer/SMS/UI, glow/VFX/SFX), তবে clutter নয় আর ব্যক্তিগত তথ্য সবসময় blurred/masked।
- **Realistic object rule:** মোবাইল দেখালে আসল বাস্তব মোবাইলের মতো হতে হবে — detailed bezel/frame, punch-hole camera, status bar, screen glass reflection/light sweep, realistic soft shadow, হালকা 3D tilt/parallax float, সব inner text/logo bezel-এর ভিতরে। Flat cartoon phone নয়।
- **Spoken noun = realistic visual:** যে জিনিসের নাম বলা হবে, ঠিক সেই মুহূর্তে সেই জিনিসের realistic visual আসবে — যেমন NID বললে অল্পক্ষণের জন্য NID/smart card (fake/sample card, photo placeholder, chip, নম্বর/ব্যক্তিগত তথ্য সবসময় blurred/masked), SIM বললে আসল SIM card (gold chip contacts, cut corner), ব্যাংক/app বললে আসল logo। নাম শেষ/পরের কথায় visual সুন্দরভাবে out।
- **Sequential object animation:** একাধিক জিনিস/সংখ্যা হলে একটা একটা করে আসবে, একটা একটা করে যাবে — count/শব্দের সাথে sync করে (যেমন ৫টা SIM একটা একটা pop-in + count ১-৫, অতিরিক্ত SIM এসে red X নিয়ে out, বন্ধ বললে SIM উড়ে out)। সব একসাথে dump নয়।
- **High-level VFX:** glow, particles/sparks, light sweep, depth/parallax background, punch zoom, flash ring, pattern interrupt প্রতি 2–3 সেকেন্ডে, hero reveal-এ energy burst — কিন্তু text পড়া যাবে, clutter নয়, speed 1x।
- **Powerful synced SFX:** pop/whoosh/stamp/ding/click প্রতিটা reveal/digit/object/CTA মুহূর্তে voice-এর সাথে sync, music ducked, voice পরিষ্কার loud, clipping নয়।
- **Fan-level engaging standard:** editing এমন হতে হবে যেন মানুষ fan হয়ে যায় — প্রথম 2 সেকেন্ডে stakes hook, এক scene এক idea, visual thread, বড় number land, dead scene নয়, frame-by-frame QC করে premium না হলে remake। আগের সব নিয়ম অপরিবর্তিত: locked MTX বাংলা ভয়েস, full sync, speed 1x, caption background NONE, YouTube Like/Subscribe button CTA, sky-blue+white।

## v3.0.0 MASTER UPDATE — MTX Motion Graphics Studio (user 2026-12-29, FINAL)

**নাম:** skill-এর নাম এখন exactly **MTX Motion Graphics Studio** (আগের MTX Video Studio নয়)। ZIP: `MTX Motion Graphics Studio.zip`। GitHub repo link আগেরটাই (motixora/MTX-Studio-2.0) যাতে link না ভাঙে।
**MASTER RULE:** এখন থেকে প্রকাশিত প্রতিটা video-ই 100% এই master-update standard-এ হতে হবে — কোনো video-ই এর কমে release/upload নয়। Future uploads only with master update.

### সব নিয়ম একসাথে (consolidated)
1. **Locked voice:** শুধু **MTX বাংলা ভয়েস** (Fish Audio TAMIM VOICE ORGINAL, model s3-pro-free, premium treatment: natural pause, gentle EQ/compression, প্রায় -16 LUFS, music ducked)। অন্য কোনো voice নয়; Fish fail হলে থামো, জানাও — voice বদলাবে না। AI voice-কে human বলা যাবে না।
2. **Full sync:** voice-এর সাথে video, scene, headline/text, caption, logo, number, SFX — সব ঠিক বলার মুহূর্তে, আগে/পরে নয়। একটা spoken piece = একটা text/visual piece। Real word timing (forced alignment), অনুমান নয়।
3. **Speed 1x:** video speed আর voice speed দুটোই 1x, speed-up নয়; শান্ত pacing, text পড়ার মতো hold, smooth motion।
4. **Caption background NONE:** karaoke word-by-word, frame-এর ভিতরে, readable।
5. **Realistic objects:** যে জিনিসের বাস্তব version আছে, সেই জায়গায় আসল/realistic জিনিসটাই (আসল mobile, NID card, SIM, logo, UI) — cartoon/flat substitute নয়। Personal data (NID/phone/OTP/password/bank) সবসময় blurred/masked। Clean asset: text-এর উপর stray line/gloss streak/overlap কখনো নয়, text পুরো readable।
6. **Sequential animation:** SIM/object একটা একটা করে আসবে-যাবে, count/word-এর সাথে sync।
7. **Premium powerful engaging editing:** প্রথম 2s stakes hook, প্রতি 2–3s pattern interrupt/visual change, punch zoom, visual thread (plan/thread/numbers), বড় number ঠিক বলা সংখ্যায় land, high-level VFX (glow/particles/light sweep/parallax/flash ring), powerful synced SFX, dead scene নয়, long-video-level design Shorts-এও। Sky-blue+white stage, colour variety।
8. **YouTube CTA visuals:** "লাইক" বললেই YouTube-এর আসল Like button look (press/pop, blue liked), "সাবস্ক্রাইব" বললেই আসল Subscribe button (red → Subscribed + bell) + channel card। শুধু like/subscribe CTA, skill-file comment CTA নয়, description-এ download/GitHub link নয়।
9. **HyperFrames method:** HTML/CSS/JS scene → seekable deterministic render; loop: plan → scene → check → preview frame দেখা → ঠিক করা → render। **Six-question formula:** কার জন্য / hook কী / format কত / style কেমন / exact text-number-logo কী / শেষে কী — উত্তর পরিষ্কার না হলে production শুরু নয়। Plan (storyboard আগে), Thread (এক visual thread scene জুড়ে), Numbers (এক scene এক প্রধান number)।
10. **1-second-click THUMBNAIL:** একটা huge realistic object/number + সর্বোচ্চ ৩টা huge Bangla words, curiosity gap যা title-কে complete করে (title repeat নয়), high contrast, tiny size-এও readable — ছোট size-এ test করে দেখতে হবে। First frame = thumbnail-level।
11. **Attention HOOK:** প্রথম frame thumbnail-level, প্রথম 2s-এ stakes + question + big number, open loop যার payoff পরে আসবে; দর্শক মনোযোগ দিয়ে দেখতে বাধ্য হবে।
12. **Double human-eye QC:** user-কে দেওয়ার আগে video দুইবার ভালো করে মানুষের চোখে check (contact sheet + full-res stills: SIM/NID/phone/CTA/thumbnail ছোট size-এও)। Flaw/খারাপ জায়গা পেলে সেই version delete করে remake/fix, তারপর আবার check। Zero flaw ছাড়া delivery নয়।
13. **Topic rules:** uncommon কিন্তু সত্যিই দরকারি topic যা মানুষ YouTube-এ খোঁজে কিন্তু ভালো Bangla video কম; YouTube/channel আগে check, repeat topic/pattern নয়, fact/trivia/comedy/myth নয়; personal-risk/self-check + নির্দিষ্ট number/time angle সেরা।
14. **Format/schedule:** Shorts 1080×1920 60fps ~35–50s, long 1920×1080 60fps ~3–6min chapters সহ। Daily: analysis 07:30, Shorts publish প্রায় 12:30/17:30/19:30/21:00, long প্রায় 15:30 (Asia/Dhaka), সব public auto-upload thumbnail/title/description/hashtags/tags সহ, AI disclosure Yes, not made for kids, Done report link সহ; fail হলে সৎ blocker, Done বলা যাবে না। Thumbnail upload gate আটকালে Studio edit page থেকে add করতে হবে।
15. **Premium channel/homepage:** homepage-এ শুধু For you → Videos → Shorts; playlist শুধু Playlists tab-এ; logo/banner/name/handle বদলানো যাবে না (rename শুধু নির্ধারিত তারিখে); description premium Bangla hook + subscribe reason, download link নয়; contact email user পরে আলাদা খুললে বসবে।
16. **Files:** প্রতিটা video-র file আলাদা করে Drive-এর নিজের subfolder-এ (long/short আলাদা, thumbnail/title/description/SEO/script নিজ নিজ জায়গায়), Setup folder-এ শুধু একটাই নতুন ZIP।
17. **Quality/FPS (user 2026-12-29):** Shorts 1080×1920 **60fps**, long 1920×1080 **60fps**; high-quality encode — H.264 High profile, CRF 16–18 / high bitrate, AAC 192k+, কোনো quality drop নয়। Delivery-র আগে ffprobe দিয়ে resolution/fps/bitrate verify করতে হবে।

## v3.0.1 — Clean asset + no shadow + smooth anti-stutter (user 2026-12-29, FINAL)
- **Clean asset zero stray lines:** SIM/card/object-এ কোনো curved line, gloss streak, arc, scratch বা দাগ নয় — বিশেষ করে text-এর উপর। Asset বানানোর সময় decorative arc/gloss overlay বাদ; text পুরো readable কিনা full-res zoom-এ check।
- **No shadow taste:** caption-এর পেছনে shadow/background/stroke-halo নয় (caption background NONE, stroke 0); ID/NID card-এর পেছনে drop shadow নয়; card/hero-র পেছনেও ভারী shadow নয় — clean flat premium look।
- **Smooth anti-stutter motion:** 60fps মানে প্রতি frame-ই নতুন unique frame render করতে হবে — একই frame দুইবার লিখে 30fps unique করা যাবে না (এটাই লাফানো/stutter-এর মূল কারণ)। Smooth easing, ছোট amplitude bob/tilt, high-frequency shake/wobble (sin t*14/40) নয়, abrupt position jump নয় (intentional pattern interrupt ছাড়া)। QC-তে frame-by-frame motion check: duplicate frame, dropped frame, easing jump আছে কিনা।
- **95-100% every area:** voice sync 1x, realistic mobile/NID/SIM, animation, VFX, thumbnail 1-sec click, hook, skill file — প্রতিটা area আলাদা করে check; double human-eye QC-তে flawless verified না হলে 100% claim নয়, delivery নয়। তাড়াহুড়া নয়, দরকার হলে সময় নিয়ে ঠিক করে আবার render।
