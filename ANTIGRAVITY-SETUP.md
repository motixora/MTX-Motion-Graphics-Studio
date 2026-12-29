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
