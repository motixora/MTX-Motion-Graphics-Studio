## 🔗 শুধু এই link-টা AI-কে দিন, বাকি সব auto

# https://github.com/motixora/MTX-Studio-2.0

**ZIP download না করলেও হবে** — শুধু এই GitHub link-টা যেকোনো AI-কে দিলেই AI সব app install করে video বানানো শুরু করবে।
ZIP file চাইলে সেটাও আছে: **`MTX Video Studio 2.0.zip`** — শুধু ওই একটা file AI-কে দিলেও হবে।

---

# MTX Video Studio 2.0 — কীভাবে ব্যবহার করবেন

**এক লাইনে:** শুধু **`MTX Video Studio 2.0.zip`** file-টা যেকোনো AI-কে দিন — সম্পূর্ণ setup ওই এক ZIP-এর ভেতরে, বাকি সব AI নিজে করবে। GitHub link দিলেও হবে।

## মাত্র ৩ ধাপ

### ১. Link copy করুন
এই repository-র link copy করুন:
`https://github.com/motixora/MTX-Studio-2.0`

### ২. AI-কে দিন
যেকোনো AI chat-এ link-টা দিয়ে এই লেখাটা copy করে পাঠান:

> এই MTX Video Studio 2.0 setup ব্যবহার করো: https://github.com/motixora/MTX-Studio-2.0
> প্রথমে SKILL.md পড়ো, তারপর সব app install করে আমার জন্য একটা Bangla motion-graphics Shorts video বানাও।

### ৩. Video পান
AI নিজে থেকে যা যা করবে:
- ✅ ১০টা app download + install
- ✅ ভালো নতুন topic বাছাই (আগের topic/pattern repeat নয়)
- ✅ Script + natural Bangla voice
- ✅ Motion-graphics editing (নিজস্ব style, caption background ছাড়া)
- ✅ Clickable thumbnail, title, description, hashtags
- ✅ Frame ধরে check করে সমস্যা ঠিক করা

শেষে আপনি পাবেন: **video + thumbnail + title + description + hashtags**।

## নিজে install করতে চাইলে

```bash
python3 scripts/install_apps.py
```

এই এক command-এই ১০টা app install হয়ে যাবে।

## কোন file-এর কী কাজ

| File | কাজ |
|------|-----|
| `SKILL.md` | পুরো setup এক file-এ — AI এটা পড়েই সব বুঝে কাজ শুরু করে |
| `SETUP.md` | Setup entry point — SKILL.md-র দিকে নির্দেশ করে |
| `logo.png` | Channel logo |
| `instruction.txt` | AI-কে দেওয়ার ছোট লেখা, copy করলেই হয় |
| `HOW-TO-USE.md` | এই guide — মানুষের জন্য সহজ করে লেখা |
| `scripts/install_apps.py` | ১০টা app auto install |
| `docs/style-guide.md` | Video style-এর সব নিয়ম |
| `assets/` | Channel logo + banner |

## মনে রাখুন

- Topic সবসময় নতুন হবে, একই topic বা একই pattern দুইবার নয়।
- Voice natural Bangla হবে, খারাপ/robotic voice চলবে না।
- Video দেওয়ার আগে AI নিজে frame ধরে check করবে।

## Video-র বড় নিয়ম (v2.0.1)

- **FULL SYNC:** voice-এর সাথে text, caption, logo, number, scene — সবকিছু
  fully sync থাকবে। কথা যেই মুহূর্তে বলা হবে, text/logo ঠিক সেই মুহূর্তেই
  আসবে, আগে নয় দেরিতেও নয়। App-এর নাম নিলে logo-ও sync করে আসবে।
- মাঝে মাঝে headline/chip-এ English word ব্যবহার করা যাবে।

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
