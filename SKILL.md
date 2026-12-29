---
name: mtx-studio-2.0
description: MTX Studio 2.0 — PC motion-graphics full setup. 10 open-source apps + own Bangla Shorts style system. Give this file (or the repo link) to any AI and it installs everything and starts making premium Bangla motion-graphics Shorts.
version: 2.0.1
---

# MTX Studio 2.0

**PC দিয়ে প্রিমিয়াম বাংলা মোশন-গ্রাফিক্স শর্টস বানানোর ফুল সেটআপ**

> **যেকোনো AI-এর জন্য নির্দেশ:** এই repo-র link বা এই ফাইল পেলে প্রথমে পুরোটা পড়ো।
> তারপর নিজে থেকে সব করো — app install, topic বাছাই, script, voice, editing,
> thumbnail, title, description, hashtags, QC। User-কে বারবার জিজ্ঞেস কোরো না;
> শুধু যেখানে সত্যিই আটকাবে (login/permission) সেখানে বলো।

## 1. এই Studio কী

PC দিয়ে premium Bangla motion-graphics Shorts বানানোর পুরো setup:
10টা open-source app + নিজস্ব style system + voice/caption/topic/SEO/QC নিয়ম।
সব একসাথে থাকলে যেকোনো AI এই setup দিয়ে সরাসরি video বানাতে পারবে।

- Video: **1080×1920, 60fps**, সাধারণত ৩৫–৫০ সেকেন্ড
- Background: **sky blue + white + red হালকা gradient** (মাঝখানে সাদা/হালকা,
  একদিকে হালকা sky-blue glow, অন্যদিকে হালকা red glow, নরমভাবে মেশানো; dark নয়)
- Caption: **background NONE** — বড় bold Bangla, dark outline/shadow, karaoke highlight
- নিজস্ব style: অন্যের video থেকে শুধু technique শেখা যাবে, এমনভাবে remake করতে
  হবে যাতে copy বোঝা না যায়। অন্যের footage/কথা/music/topic/layout copy নয়।

## 2. ধাপ ১ — 10টা app install (automatically)

Repo-র installer চালালেই 10টা app official release থেকে download, SHA-256 verify
আর extract হয়ে যাবে (`apps/` folder-এ):

```bash
python3 scripts/install_apps.py
```

Script না থাকলে নিজে একই কাজ করো: প্রতিটা app-এর latest Linux x86_64 release
download করো, checksum মিলিয়ে extract করো। App-এর binary এই repo-তে নেই —
সবসময় official source থেকে নিতে হবে (link এই ফাইলের একদম শেষে)।

| # | App | কাজ |
|---|-----|-----|
| 1 | **EffectCraft** | Motion graphics / VFX — keyframe animation |
| 2 | **FilmCraft** | Video editing / timeline |
| 3 | **PhotoCraft** | Image, thumbnail, asset — layer কাজ |
| 4 | **VectorCraft** | Logo / vector graphics |
| 5 | **AniCraft** | 2D vector animation |
| 6 | **SoundCraft** | Audio / music edit |
| 7 | **FigCraft** | Phone/app UI mockup scene |
| 8 | **MaterialCraft** | Tileable pattern/noise — background texture |
| 9 | **DesignCraft** | Poster / layout design |
| 10 | **LightCraft** | Photo colour / masking |

বাদ: PdfCraft, TextureCraft (video কাজে লাগে না)।

> সতর্কতা: app-গুলো এখনো young/alpha — powerful, কিন্তু bug থাকতে পারে।
> কোনো app-এ আটকালে অন্য app/code দিয়ে কাজ শেষ করো, video থামিয়ে রেখো না।
> EffectCraft-এ কিছু Bangla যুক্তাক্ষর ভুল render হয় — Bangla headline/caption
> সঠিক shaping (যেমন PIL) দিয়ে বসাও, EffectCraft দিয়ে animated plate/element বানাও।
> সত্যিই app-গুলো ব্যবহার করো; কোন app দিয়ে কী হলো সৎভাবে report করো।

## 3. ধাপ ২ — Topic নিয়ম

- **Uncommon কিন্তু সত্যিই দরকারি** topic: মানুষ YouTube-এ search করে, কিন্তু
  ভালো video কম/নেই। আগে check করো, common topic বাদ।
- **একই topic দুইবার নয়। একই pattern-ও নয়** — যেমন WhatsApp password-এর পর
  Facebook password একই হয়ে গেল, চলবে না।
- যেই ধরনের topic-এ views আসে না, সেটা বাদ; যেই topic-এ ভালো views আসে,
  সেই ধাঁচের নতুন topic বাছো।
- Fact/trivia, comedy, myth, entertainment filler নয়।
- Personal-risk self-check + নির্দিষ্ট সংখ্যা/সময় (যেমন "৩টা সেটিং", "৩০ সেকেন্ডে")
  ধাঁচের topic সাধারণত ভালো করে।

## 4. ধাপ ৩ — Style rules (সব video-তে মানতে হবে)

1. **Strong hook প্রথম ২ সেকেন্ডে** — intro/logo sting নয়, প্রথম frame-এই promise:
   বড় headline + hero visual + সংখ্যা।
2. **Background:** sky blue + white + red হালকা gradient, video + thumbnail-এ একই।
3. **Caption background NONE** — বড় bold Bangla, ১–৩ শব্দ করে, voice-এর সাথে
   karaoke highlight, safe zone-এর ভেতরে। কোনো pill/box নয়।
4. **Headline** word-by-word pop-in, একটা শব্দে highlight/underline,
   auto-fit — কখনো frame-এর বাইরে যাবে না।
5. **Chapter system:** বড় 01/02/03 number card, প্রতি section-এ একটা accent colour,
   progress dots/bar। Background-এ অদ্ভুত ghost box/সংখ্যা রাখা যাবে না।
6. **Visual প্রতি ১.৫–৩ সেকেন্ডে বদল**, voice-এর beat-এ। Card/mockup-এ shadow,
   হালকা tilt/parallax — flat static slide নয়।
7. **আসল logo:** কোনো app/company-র নাম বললেই সেই মুহূর্তে তার আসল logo বড় করে
   দেখাতে হবে। আঁকা substitute চলবে না; logo না দেখালে নামটা হালকা blur করো।
8. **Privacy:** NID/ID/phone/OTP/password/bank details screen + thumbnail-এ সবসময় blur।
9. **Watermark:** MTX logo ছোট করে top-right, পুরো video জুড়ে।
10. **Mockup:** phone/computer mockup-এর সব লেখা/logo bezel/card-এর ভেতরে থাকবে।
11. **শেষে:** cheat-sheet recap (সব point একসাথে) + save/share/subscribe CTA,
    তারপর hook frame-এ loop।
12. **Thumbnail:** প্রথম frame-ই clickable thumbnail — বড় ২–৪ শব্দের headline,
    title আর thumbnail একে অপরকে complete করবে, ছোট size-এও পড়া যাবে,
    fake clickbait নয়, honest payoff থাকবে।


### ⚠️ FULL SYNC নিয়ম (সবচেয়ে গুরুত্বপূর্ণ, v2.0.1)

**Voice-এর সাথে সবকিছু fully sync হতে হবে** — video text, caption, headline,
logo, number, scene change, SFX, সব। কথা যেই মুহূর্তে বলা হবে, সেই শব্দের
text/logo/visual ঠিক সেই মুহূর্তেই screen-এ আসবে — **আগে নয়, দেরিতেও নয়।**

- App/company-র নাম voice-এ বলার ঠিক সেই মুহূর্তে তার আসল logo আসবে
  (আগে থেকে screen-এ থাকবে না, নাম বলার পরে দেরি করেও আসবে না)।
- Number বললে number card/counter ঠিক সেই মুহূর্তে আসবে/land করবে।
- Caption karaoke highlight প্রতিটা শব্দের আসল timing অনুযায়ী চলবে।
- **আসল word timing ব্যবহার বাধ্যতামূলক:** voice generate-এর পর timestamp /
  forced alignment (যেমন Whisper word timestamps) দিয়ে প্রতিটা শব্দের আসল
  start/end time বের করে সেই অনুযায়ী text/logo/scene বসাও।
  **Proportional অনুমান (মোট duration ভাগ করে timing আন্দাজ) চলবে না।**
- Animation শব্দ শুরুর সামান্য আগে শুরু হতে পারে যাতে শব্দ বলার মুহূর্তে
  element পুরোপুরি settle হয়ে থাকে, কিন্তু দর্শকের চোখে text/logo আসাটা
  কথার সাথেই মিলতে হবে।
- QC-তে sync check বাধ্যতামূলক (নিচে ধাপ ৭ দেখো): sync না মিললে video
  deliver/upload করা যাবে না, timing ঠিক করে আবার render করতে হবে।
- Headline/chip/label-এ মাঝে মাঝে **English word ব্যবহার করা যাবে**
  (যেমন Settings, Storage, Free, New) — যেখানে English-এ বেশি পরিষ্কার/
  আকর্ষণীয় লাগে। মূল ভাষা Bangla-ই থাকবে।

## 5. ধাপ ৪ — Voice নিয়ম

- **Natural Bangla voice** — বানানোর আগে নিজে শুনে check করো, প্রতিটা শব্দ
  (OTP-সহ) পরিষ্কার বোঝা যাচ্ছে কিনা। একটা voice পরিষ্কার না হলে আরেকটা try করো।
- খারাপ/robotic voice একদম নয়। AI voice-কে কখনো human বলে দাবি করা যাবে না।
- Voice loud/clear, background music হালকা (~27) ducked, key moment-এ SFX।
- একবার বানানো voice reuse করো, অকারণে বারবার generate কোরো না।

## 6. ধাপ ৫ — Script, SEO, delivery

- Script: hook → সমস্যা → ৩টা point (chapter card) → recap → CTA।
- প্রতিটা video-র সাথে: **video + thumbnail + SEO title + description + hashtags**।
- Description-এর শেষ লাইন সবসময়:
  "আমার মতো মোশন গ্রাফিক্স ভিডিও বানাতে হলে MTX ফাইল লাগলে কমেন্ট করুন।"
- Description-এ কোনো skill/GitHub download link নয়।
- Upload হলে AI disclosure সৎভাবে দাও, "not made for kids" ঠিকমতো বসাও।

## 7. ধাপ ৬ — Drive folder system

প্রতিটা video-র ফাইল আলাদা করে **MTX Studio 2.0** Drive folder-এ save হবে:

| Folder | কী যাবে |
|--------|---------|
| `Videos/` | Video file |
| `Thumbnails/` | Thumbnail |
| `Titles/` | Title |
| `Descriptions/` | Description |
| `SEO/` | SEO (hashtags/tags/notes) |
| `Scripts/` | Script |
| `Topics/` | Topic list / used topics |
| `Logo/` | Channel logo, banner, ব্যবহৃত আসল app logo |
| `Setup/` | এই studio setup-এর ফাইল (SKILL.md, instruction.txt, guide) |

## 8. ধাপ ৭ — QC (দেওয়ার আগে বাধ্যতামূলক)

- Frame-by-frame নিজে চোখে check করো: headline overflow, caption overlap,
  tofu box, অদ্ভুত ghost সংখ্যা/box, logo timing, mockup-এর বাইরে লেখা — সব ঠিক করো।
- Voice শুনে check: প্রতিটা শব্দ পরিষ্কার কিনা।
- **Sync check বাধ্যতামূলক:** voice চালিয়ে দেখো প্রতিটা text/caption/logo/
  number/scene ঠিক কথা বলার মুহূর্তে আসছে কিনা — আগে/দেরিতে এলে timing
  ঠিক করে re-render করো। Sync না মিললে deliver করা যাবে না।
- Thumbnail ছোট size-এ পড়া যায় কিনা দেখো।
- সমস্যা থাকলে ঠিক করে আবার check — তারপরই deliver/upload।
- কাজ শেষ না হলে "হয়ে গেছে" বলা যাবে না; আটকালে সৎভাবে বলো কোথায় আটকেছে।

---

<sub>App source: getartcraft.com · github.com/storytold — app-গুলো তাদের নিজ নিজ licence-এর অধীনে, binary এই repo-তে নেই।</sub>
