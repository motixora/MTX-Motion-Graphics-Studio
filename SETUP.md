# MTX Studio 2.0 — Full Setup (এক ফাইলেই পুরো সেটআপ)

> **যেকোনো AI-এর জন্য নির্দেশ:** এই repo-র link পেলে প্রথমে এই ফাইলটা পুরো পড়ো।
> তারপর নিচের ধাপগুলো নিজে থেকে করো — app download + install, style rules বোঝা,
> তারপর video বানানো শুরু। User-কে বারবার জিজ্ঞেস কোরো না; শুধু যেখানে সত্যিই
> আটকাবে (login/permission) সেখানে বলো।

## MTX Studio 2.0 কী

PC দিয়ে premium Bangla motion-graphics Shorts বানানোর পুরো setup।
10টা open-source ArtCraft app + নিজস্ব style system + voice/caption/SEO/QC নিয়ম।
সব একসাথে থাকলে যেকোনো AI এই setup দিয়ে সরাসরি video বানাতে পারবে।

- Video size: **1080×1920, 60fps**, সাধারণত ৩৫–৫০ সেকেন্ড
- Background: **sky blue + white + red হালকা gradient** (মাঝখানে সাদা/হালকা,
  একদিকে হালকা sky-blue glow, অন্যদিকে হালকা red glow, নরমভাবে মেশানো; dark নয়)
- Caption: **background NONE** — বড় bold Bangla, dark outline/shadow, karaoke highlight
- নিজস্ব style: অন্যের video থেকে শুধু technique শেখা যাবে, এমনভাবে remake করতে
  হবে যাতে copy বোঝা না যায়। অন্যের footage/কথা/music/topic/layout copy নয়।

## ধাপ ১ — 10টা app download + install (automatically)

নিচের script চালালেই 10টা app official release থেকে download, SHA-256 verify
আর extract হয়ে যাবে (`apps/` folder-এ):

```bash
python3 scripts/install_apps.py
```

Script না থাকলে নিজে একই কাজ করো: প্রতিটা app-এর latest Linux x86_64
`.tar.gz` release download করো, checksum মিলিয়ে extract করো।
App-এর binary এই repo-তে নেই — সবসময় official source থেকে নিতে হবে
(link এই ফাইলের একদম শেষে)।

| # | App | কাজ |
|---|-----|-----|
| 1 | **EffectCraft** | Motion graphics / VFX — After Effects-এর মতো keyframe animation |
| 2 | **FilmCraft** | Video editing / timeline — Premiere-এর মতো |
| 3 | **PhotoCraft** | Image, thumbnail, asset — Photoshop-এর মতো layer কাজ |
| 4 | **VectorCraft** | Logo / vector graphics — Illustrator-এর মতো |
| 5 | **AniCraft** | 2D vector animation |
| 6 | **SoundCraft** | Audio / music edit |
| 7 | **FigCraft** | Phone/app UI mockup scene |
| 8 | **MaterialCraft** | Tileable pattern/noise — background texture |
| 9 | **DesignCraft** | Poster / layout design |
| 10 | **LightCraft** | Photo colour / masking |

বাদ: PdfCraft, TextureCraft (video কাজে লাগে না)।

> সতর্কতা: ArtCraft app-গুলো এখনো alpha/young — powerful, কিন্তু bug থাকতে পারে।
> কোনো app-এ আটকালে অন্য app/code দিয়ে কাজ শেষ করো, video থামিয়ে রেখো না।
> EffectCraft-এ কিছু Bangla যুক্তাক্ষর ভুল render হয় — Bangla headline/caption
> PIL জাতীয় সঠিক shaping দিয়ে বসাও, EffectCraft দিয়ে animated plate/element বানাও।

## ধাপ ২ — Style rules (সব video-তে মানতে হবে)

1. **Strong hook প্রথম ২ সেকেন্ডে** — intro/logo sting নয়, প্রথম frame-এই promise:
   বড় headline + hero visual + সংখ্যা (যেমন "৩টা সেটিং")।
2. **Background:** sky blue + white + red হালকা gradient, সব video + thumbnail-এ একই।
3. **Caption background NONE** — বড় bold Bangla, ১–৩ শব্দ করে, voice-এর সাথে
   karaoke highlight, frame-এর ভেতরে safe zone-এ। কোনো pill/box নয়।
4. **Headline** word-by-word pop-in, একটা শব্দে sky-blue underline/highlight,
   headline auto-fit — কখনো frame-এর বাইরে যাবে না।
5. **Chapter system:** বড় 01/02/03 number card, প্রতি section-এ একটা accent colour,
   progress dots/bar। Ghost number/background-এ অদ্ভুত box রাখা যাবে না।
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
    fake clickbait নয়।

## ধাপ ৩ — Voice নিয়ম

- **Natural Bangla voice** — একটুও খারাপ/robotic voice চলবে না।
- Voice বানানোর আগে নিজে শুনে check করো: প্রতিটা শব্দ (OTP সহ) পরিষ্কার বোঝা
  যাচ্ছে কিনা। একটা voice বোঝা না গেলে আরেকটা try করো, তারপর video বানাও।
- পছন্দের voice: Cartesia **Arindam** (Kian-ও চলবে)। Cartesia limit শেষ হলে
  একই মানের natural Bangla অন্য generator দিয়ে বানানো যাবে — নিজে check করে।
- AI voice-কে কখনো human বলে দাবি করা যাবে না; দরকার হলে "AI voiceover" লিখে দাও।
- একটা script-এর voice একবার বানিয়ে reuse করো, বারবার generate কোরো না।
- Voice loud/clear, background music অনেক নিচে ducked, pop/whoosh SFX হালকা।

## ধাপ ৪ — Script + topic নিয়ম

- Topic: **uncommon কিন্তু সত্যিই দরকারি** — মানুষ YouTube-এ search করে কিন্তু
  ভালো video কম পায়। Common topic বাদ। আগে channel-এ একই topic আছে কিনা check
  করো — **কখনো repeat নয়**।
- Fact/trivia, comedy, myth, entertainment filler নয়।
- Script গঠন: hook (সমস্যা/বিপদ) → ৩টা solution → payoff → save/subscribe CTA।
- তথ্য সঠিক হতে হবে, ভুয়া দাবি নয়।

## ধাপ ৫ — Video বানানোর workflow

1. Topic বাছো (উপরের নিয়মে) → script লেখো → voice বানিয়ে নিজে check করো।
2. EffectCraft দিয়ে animated background plate / keyframed element বানাও।
3. PhotoCraft/VectorCraft দিয়ে thumbnail + graphics asset বানাও।
4. FigCraft দিয়ে phone/app UI scene লাগলে বানাও; MaterialCraft দিয়ে background
   texture লাগলে বানাও।
5. Bangla headline/caption সঠিক shaping-এ বসাও (যুক্তাক্ষর ঠিক আছে কিনা দেখো)।
6. FilmCraft/FFmpeg দিয়ে timeline edit + render: 1080×1920, 60fps, H.264 + AAC।
7. **QC frame-by-frame নিজে চোখে check করো** — tofu box, লেখা কাটা/overflow,
   overlap, caption highlight, logo ঠিক জায়গায়, watermark, gradient হালকা —
   সমস্যা পেলে ঠিক করে আবার render করো। User-কে QC করতে দেবে না।
8. Deliver করো: **video + thumbnail + title + description + hashtags** একসাথে।

## ধাপ ৬ — YouTube SEO

- Title: hook + সংখ্যা + curiosity, শেষে `#Shorts`।
- Description: ২–৩ লাইনে video-র সারাংশ + save করার কথা।
  Description-এর শেষ লাইন সবসময়:
  **"আমার মতো মোশন গ্রাফিক্স ভিডিও বানাতে হলে MTX ফাইল লাগলে কমেন্ট করুন।"**
- Description-এ কখনো skill/GitHub download link দেওয়া যাবে না।
- Hashtags: ৪–৫টা, topic অনুযায়ী (যেমন #BanglaTech #Shorts)।

## যা কখনো করা যাবে না

- অন্য creator-এর footage, কথা, music, topic, exact layout copy করা।
- API key/secret/password repo বা video-তে দেওয়া। অন্যের account share করা।
- খারাপ/robotic voice, AI-looking logo/UI/caption দেওয়া।
- যাচাই না করে "হয়ে গেছে" বলা — render শেষে file check করে তবেই বলো।
- Dark-neon style (শুধু user explicitly বললে)।

## ফাইল তালিকা

- `SETUP.md` — এই ফাইল (পুরো setup এক ফাইলে)
- `instruction.txt` — AI-কে দেওয়ার ছোট instruction (copy করে যেকোনো AI-কে দাও)
- `scripts/install_apps.py` — 10টা app auto download + verify + install
- `assets/logo.png` / `assets/banner.jpg` — MTX YouTube channel logo/banner (use these)
- `docs/style-guide.md` — style rules বিস্তারিত
- `README.md` — repo-র প্রথম পেজ

---

<small>Official app source: https://getartcraft.com — app-গুলোর GitHub:
github.com/storytold (effectcraft, filmcraft, photocraft, vectorcraft, anicraft,
soundcraft, figcraft, materialcraft, designcraft, lightcraft)। App-গুলো তাদের
নিজ নিজ licence-এর অধীনে; এই repo-তে শুধু MTX Studio 2.0 setup/guide/script আছে।</small>
