# MTX Video Studio 2.0 — Google Antigravity Setup (একদম সহজ)

**এক folder, এক prompt — আর কিছু লাগবে না।**
Voiceover এই setup-এর অংশ নয়; voice বাইরে আলাদাভাবে তৈরি হবে।
কোনো voice app, API বা key লাগবে না।

## ধাপ ১ — Folder নাও

GitHub থেকে download করো: **https://github.com/motixora/MTX-Studio-2.0**

- **Code → Download ZIP** চাপো (বা repo-র "MTX Video Studio 2.0.zip" file-টা নাও)।
- ZIP extract করো — একটা folder পাবে। ব্যস, এটাই সব।

## ধাপ ২ — Antigravity-তে folder খোলো

1. **Google Antigravity** খোলো।
2. **Open Folder** দিয়ে extract করা folder-টা খোলো।
3. Folder-এর `GEMINI.md` আর `.agents/skills/` Antigravity নিজে থেকে পড়ে নেবে।
   আলাদা config/install কিছু করতে হবে না।

## ধাপ ৩ — একটাই prompt দাও

Agent chat-এ শুধু এই এক লাইন দাও:

```
use this skill
```

এরপর আর কিছু বলতে হবে না। Automatic যা হবে:

1. দরকারি app আছে কিনা check, না থাকলে নিজে install
2. Uncommon কিন্তু দরকারি topic নিজে বাছাই (YouTube + channel duplicate check করে)
3. Script নিজে লেখা
4. Storyboard frame check
5. Editing/render — caption background NONE, sky blue+white+red style
6. নিজে QC check, খারাপ হলে আবার তৈরি
7. Thumbnail + title + description + hashtags তৈরি

নিজের topic চাইলে শুধু topic-টা লিখে দিলেই হবে, বাকি সব automatic।

## Voiceover কীভাবে হবে?

Voiceover এই package বানায় না — বাইরে আলাদাভাবে তৈরি হবে।

- Voiceover file (mp3/wav) থাকলে folder-এ রেখে দাও — editing, caption
  আর animation সেই voice-এর ঠিক বলার মুহূর্তের সাথে sync হয়ে যাবে।
- Voiceover না থাকলেও video পুরো ready হবে, পরে voice বসালেই চলবে।

## নিয়ম (automatic মানা হবে)

- Background: sky blue + white + red হালকা gradient
- Caption background: **NONE**
- Text/logo/scene voice-এর সাথে **full sync**
- নিজে QC check, খারাপ হলে আবার তৈরি
- শেষে শুধু like/subscribe CTA; description-এ download link নয়
- NID/ID/phone/OTP/password/bank details blur

## সমস্যা হলে

- **কাজ শুরু করছে না?** শুধু আবার লেখো: `use this skill`
- **নিয়ম মানছে না?** বলো: "GEMINI.md আবার পড়ো, তারপর কাজ করো।"

> **v2.1.5 final (2026-12-29):** Main voice LOCKED — শুধু MTX বাংলা ভয়েস
> premium treatment সহ (Shorts + long)। Voice-এর সাথে video, text,
> caption, logo, number সব full sync (একটা কথা = একটা text/visual ঠিক
> সেই মুহূর্তে)। Premium quality + frame-by-frame sync QC বাধ্যতামূলক।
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
