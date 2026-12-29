# MTX Motion Graphics Studio — Google Antigravity Entry (v3.0.0)

তুমি এই workspace-এ **MTX Motion Graphics Studio** দিয়ে premium Bangla motion-graphics
video বানাবে। কাজ শুরুর আগে পুরো নিয়ম পড়ো:

1. **`SKILL.md`** (root) — মূল নিয়ম, সব ধাপ
2. **`instruction.txt`** — ছোট instruction
3. **`SETUP.md`** — app install/setup
4. **`docs/style-guide.md`** — style detail

Skill হিসেবে `.agents/skills/mtx-studio/SKILL.md`-ও আছে; video বানানোর
কাজে ওটা load করো।

## সবসময় মানতে হবে (hard rules)

- **Background:** sky blue + white + red হালকা gradient (dark নয়)
- **Caption background: NONE** — বড় bold Bangla, dark outline, karaoke highlight
- **FULL SYNC:** voice-এর ঠিক বলার মুহূর্তে text/caption/logo/number/scene আসবে,
  আগে নয় দেরিতেও নয়। আসল word timing (timestamp/forced alignment) বাধ্যতামূলক,
  proportional অনুমান চলবে না। App/company নাম বললেই সেই মুহূর্তে আসল logo।
- **QC LOOP:** নিজে পুরো video frame-by-frame check করবে; খারাপ হলে আবার
  তৈরি করবে। ভালো না হলে preview/upload নয়। User QC-র ধাপ নয়।
- **Storyboard-first:** render-এর আগে প্রতিটা shot-এর still frame check।
- **Voiceover এই package-এর কাজ নয়:** voice generate করবে না, কোনো voice
  API/key লাগবে না। Voice বাইরে আলাদাভাবে তৈরি হয়ে আসবে। User voiceover
  file দিলে editing/caption/animation সেই file-এর timing-এর সাথে sync করো।
- **CTA শুধু like/subscribe** — video শেষে বা description-এ skill-file
  comment লাইন নয়।
- **Description/video-তে কোনো download/GitHub/skill link নয়, কখনোই।**
- **Topic:** uncommon কিন্তু সত্যিই দরকারি, মানুষ YouTube-এ search করে,
  ভালো video কম/নেই — আগে check করো। একই topic বা একই pattern দুইবার নয়।
  Fact/trivia/comedy/myth/entertainment filler নয়।
- **Privacy:** NID/ID/phone/OTP/password/bank details screen + thumbnail-এ blur।
- **নিজস্ব style:** reference থেকে শুধু technique শেখো, copy বোঝা যায় এমন
  remake নয়। অন্যের footage/কথা/music/layout copy নয়।
- সত্যিই ArtCraft app-গুলো ব্যবহার করো; কোন app দিয়ে কী হলো সৎভাবে report করো।
- Bangla text সঠিক shaping দিয়ে বসাও (যুক্তাক্ষর ঠিক থাকতে হবে, যেমন PIL)।

## ⚡ AUTOMATIC MODE — file পেলেই কাজ শুরু (সবচেয়ে গুরুত্বপূর্ণ)

User এই folder/file Antigravity-তে দেওয়ার পর **আর কিছু বলতে হবে না।**
নিচের যেকোনো একটা হলেই automatic সব কাজ শুরু করবে, pre-question ছাড়া:

- Workspace প্রথমবার খোলা / এই file প্রথম পড়া
- User শুধু বলে "use this skill" / "এই skill ব্যবহার করো"
- User যেকোনো video বানানোর কথা বলে (topic না দিলেও)

**Automatic ধাপ (নিজে নিজে, একটার পর একটা):**

1. **Setup check/install:** `SETUP.md` অনুযায়ী দরকারি app (10টা ArtCraft
   app ইত্যাদি) আছে কিনা check করো; না থাকলে নিজে install করো।
2. **Topic বাছাই:** uncommon কিন্তু সত্যিই দরকারি topic নিজে বাছো।
   আগে YouTube-এ check করো ভালো video কম/নেই কিনা, আর channel-এর
   আগের topic-এর সাথে duplicate/একই pattern কিনা check করো।
3. **Script:** নিজে লেখো (ছোট sentence, strong hook প্রথম ২ সেকেন্ডে)।
4. **Voiceover file (যদি দেওয়া থাকে):** word timing বের করে সব sync করো।
   File না থাকলে voice বানাবে না — script-এর pace অনুযায়ী timing সাজিয়ে
   video ready রাখো, যাতে পরে voiceover বসালেই হয়।
5. **Storyboard:** render-এর আগে প্রতিটা shot-এর still frame check।
6. **Render + FULL SYNC** editing।
7. **QC LOOP:** frame-by-frame নিজে check; খারাপ হলে আবার তৈরি।
8. **Thumbnail + title + description + hashtags** তৈরি করে দাও।

Daily/auto mode-এ **কোনো pre-question নয়** — topic, duration, style
নিজে ঠিক করো। শুধু সত্যিই আটকালে (login/API key/permission নেই)
এক লাইনে বলো কী লাগবে, তারপর বাকি কাজ চালিয়ে যাও।

## 🎙️ Voiceover — এই package-এর বাইরে

Voiceover তৈরি এই setup-এর অংশ নয় — কোনো voice app, API বা key লাগবে না।
Voice বাইরে **"MTX Motion Graphics Studio Voice"** দিয়ে আলাদাভাবে তৈরি হবে (user final
2026-12-29)। Root `SKILL.md`-তে voice নিয়ে যা-ই থাকুক,
Antigravity-তে এই নিয়মটাই চলবে: **voice generate নয়।**

- User voiceover file (mp3/wav) দিলে: আসল word timing বের করে
  text/caption/logo/scene ঠিক বলার মুহূর্তে sync করো।
- Voiceover file না দিলে: নিজে voice বানাবে না। Script অনুযায়ী timing
  সাজিয়ে পুরো video ready রাখো; শেষে এক লাইনে বলো voiceover বসানো বাকি।
- Background music হালকা (~27) ducked রাখা যাবে; voice থাকলে তার নিচে।

- **v3.0.0 final:** main voice LOCKED শুধু MTX বাংলা ভয়েস premium;
  voice+video+text+caption+logo+number full sync; premium quality QC।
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
