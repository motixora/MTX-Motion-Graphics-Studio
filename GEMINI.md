# MTX Video Studio 2.0 — Google Antigravity Entry (v2.1.5)

তুমি এই workspace-এ **MTX Video Studio 2.0** দিয়ে premium Bangla motion-graphics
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
Voice বাইরে **"MTX Video Studio Voice"** দিয়ে আলাদাভাবে তৈরি হবে (user final
2026-12-29)। Root `SKILL.md`-তে voice নিয়ে যা-ই থাকুক,
Antigravity-তে এই নিয়মটাই চলবে: **voice generate নয়।**

- User voiceover file (mp3/wav) দিলে: আসল word timing বের করে
  text/caption/logo/scene ঠিক বলার মুহূর্তে sync করো।
- Voiceover file না দিলে: নিজে voice বানাবে না। Script অনুযায়ী timing
  সাজিয়ে পুরো video ready রাখো; শেষে এক লাইনে বলো voiceover বসানো বাকি।
- Background music হালকা (~27) ducked রাখা যাবে; voice থাকলে তার নিচে।

- **v2.1.5 final:** main voice LOCKED শুধু MTX বাংলা ভয়েস premium;
  voice+video+text+caption+logo+number full sync; premium quality QC।
- **Speed 1x (user 2026-12-29):** video speed আর voice speed দুটোই 1x, speed বাড়ানো যাবে না; শান্ত pacing, text পড়ার মতো hold, smooth motion।

## v2.1.5 (2026-12-29)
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

## v2.1.5 — YouTube CTA visuals + premium powerful engaging editing (user 2026-12-29)
- **CTA visual rule:** "লাইক" বলার ঠিক মুহূর্তে YouTube-এর আসল Like button-এর look (thumbs-up icon + Like, press/pop animation, নীল/ভরা অবস্থা) দেখাতে হবে; "সাবস্ক্রাইব" বলার ঠিক মুহূর্তে YouTube-এর আসল Subscribe button (লাল Subscribe → click → Subscribed + bell icon বাজবে) + channel card (logo + MTX Motion Bangla) দেখাতে হবে। শুধু text chip নয়।
- **Premium powerful engaging editing:** প্রথম 2 সেকেন্ডে stakes hook (বড় number/object + প্রশ্ন), প্রতি 2–3 সেকেন্ডে pattern interrupt/visual change, punch zoom, visual thread scene থেকে scene-এ, বড় number ঠিক বলা মুহূর্তে land, SFX voice-এর সাথে sync (pop/whoosh/stamp), dead/static scene একদম নয়, smooth premium motion, Shorts design long-video level-এ। Speed তবু 1x, full sync, caption background NONE, locked MTX বাংলা ভয়েস।

## v2.1.5 — Realistic objects + sequential animation + high-level VFX/SFX (user 2026-12-29)
- **GENERAL REALISTIC-OBJECT RULE (user 2026-12-29, সব video-তে সবসময়):** যে জিনিসের কথা বলা হবে, তার বাস্তব version থাকলে সেই জায়গায় **আসল/realistic জিনিসটাই** ব্যবহার করতে হবে — আসল NID card-এর look, আসল মোবাইল, আসল SIM, আসল logo/UI/card/object, সবকিছু realistic। Cartoon/flat substitute নয়। সাথে super highly engaging fan-level editing; video ভালো করতে যা যা লাগে যোগ করা যাবে (realistic dialer/SMS/UI, glow/VFX/SFX), তবে clutter নয় আর ব্যক্তিগত তথ্য সবসময় blurred/masked।
- **Realistic object rule:** মোবাইল দেখালে আসল বাস্তব মোবাইলের মতো হতে হবে — detailed bezel/frame, punch-hole camera, status bar, screen glass reflection/light sweep, realistic soft shadow, হালকা 3D tilt/parallax float, সব inner text/logo bezel-এর ভিতরে। Flat cartoon phone নয়।
- **Spoken noun = realistic visual:** যে জিনিসের নাম বলা হবে, ঠিক সেই মুহূর্তে সেই জিনিসের realistic visual আসবে — যেমন NID বললে অল্পক্ষণের জন্য NID/smart card (fake/sample card, photo placeholder, chip, নম্বর/ব্যক্তিগত তথ্য সবসময় blurred/masked), SIM বললে আসল SIM card (gold chip contacts, cut corner), ব্যাংক/app বললে আসল logo। নাম শেষ/পরের কথায় visual সুন্দরভাবে out।
- **Sequential object animation:** একাধিক জিনিস/সংখ্যা হলে একটা একটা করে আসবে, একটা একটা করে যাবে — count/শব্দের সাথে sync করে (যেমন ৫টা SIM একটা একটা pop-in + count ১-৫, অতিরিক্ত SIM এসে red X নিয়ে out, বন্ধ বললে SIM উড়ে out)। সব একসাথে dump নয়।
- **High-level VFX:** glow, particles/sparks, light sweep, depth/parallax background, punch zoom, flash ring, pattern interrupt প্রতি 2–3 সেকেন্ডে, hero reveal-এ energy burst — কিন্তু text পড়া যাবে, clutter নয়, speed 1x।
- **Powerful synced SFX:** pop/whoosh/stamp/ding/click প্রতিটা reveal/digit/object/CTA মুহূর্তে voice-এর সাথে sync, music ducked, voice পরিষ্কার loud, clipping নয়।
- **Fan-level engaging standard:** editing এমন হতে হবে যেন মানুষ fan হয়ে যায় — প্রথম 2 সেকেন্ডে stakes hook, এক scene এক idea, visual thread, বড় number land, dead scene নয়, frame-by-frame QC করে premium না হলে remake। আগের সব নিয়ম অপরিবর্তিত: locked MTX বাংলা ভয়েস, full sync, speed 1x, caption background NONE, YouTube Like/Subscribe button CTA, sky-blue+white।
