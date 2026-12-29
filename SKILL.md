---
name: mtx-motion-graphics-studio
description: MTX Motion Graphics Studio — PC motion-graphics full setup. 10 open-source apps + own Bangla Shorts style system. Give this file (or the repo link) to any AI and it installs everything and starts making premium Bangla motion-graphics Shorts.
version: 3.0.1
---

# MTX Motion Graphics Studio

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

### 🔒 Final update v3.0.0 (user, 2026-12-29) — Voice + Sync + Premium quality

- **Main voice LOCKED:** শুধু **MTX বাংলা ভয়েস** (MTX Motion Graphics Studio Voice =
  Fish Audio "TAMIM VOICE ORGINAL", id
  `f7f7027f9a1a472086c1d9dfe22e5aa7`, model `s3-pro-free` fixed)।
  Premium sample: `voice-mtx-bangla-premium-sample-2.mp3`। Shorts + long
  সব video-তে শুধু এই voice, অন্য কোনো voice নয়। Premium treatment:
  natural pause/punctuation, gentle highpass/light compression/loudness
  normalize, পরিষ্কার loud, clipping নয়, music voice-এর নিচে ducked।
- **FULL SYNC সবকিছুতে:** voice-এর সাথে video, text, caption, logo,
  number, scene, SFX — সব sync খাবে। একটা করে কথা বলবে, একটা করে
  text/visual আসবে ঠিক সেই মুহূর্তে; আগে নয়, দেরিতেও নয়। Caption
  word-by-word voice-এর সাথে মিলবে, background NONE। App/company-র
  নাম বললেই তার আসল logo ঠিক সেই মুহূর্তে আসবে। আসল word timing
  (forced alignment/Whisper) বাধ্যতামূলক, proportional অনুমান নয়।
- **Premium quality:** Shorts হোক বা long, আরও কাজ করে premium,
  human-made-feeling video বানাতে হবে — শক্ত hook, পরিষ্কার বড় text
  একটা করে, smooth motion, clickable thumbnail, frame-by-frame QC
  (sync সহ); ভুল থাকলে নিজে ঠিক করে আবার render, তারপর deliver/upload।

## 5. ধাপ ৪ — Voice নিয়ম

- **শুধু "MTX Motion Graphics Studio Voice" পুরো video জুড়ে** (Shorts + long দুটোতেই,
  user final 2026-12-29), মাঝখানে voice/provider বদলানো যাবে না।
  - MTX Motion Graphics Studio Voice = Fish Audio "TAMIM VOICE ORGINAL"
    (voice id `f7f7027f9a1a472086c1d9dfe22e5aa7`, model `s3-pro-free`
    fixed, paid model নয়; approved sample
    `~/workspace/your_files/voice-mtx-bangla-premium-sample-2.mp3`)।
    Cartesia/ElevenLabs credit লাগে না।
  - Fish fail হলে থামিয়ে user-কে জানাও — অন্য voice-এ switch নয়।
  - বাদ, কখনো নয়: Cartesia Arindam, ElevenLabs, Fish Romel, Narration,
    BanglaBox, Speechify, Murf, Sarvam, Smallest AI, bn-BD Pradeep,
    Piper, Kian, Rupam, Linux/self-hosted voice।
- বানানোর আগে নিজে শুনে check করো, প্রতিটা শব্দ (OTP-সহ) পরিষ্কার বোঝা
  যাচ্ছে কিনা। খারাপ/robotic voice একদম নয়।
  AI voice-কে কখনো human বলে দাবি করা যাবে না।
- Voice loud/clear, background music হালকা (~27) ducked, key moment-এ SFX।
- **Voice LOCKED (user 2026-12-29):** premium sample শুনে user এটাকেই
  main voice হিসেবে lock করেছেন। Premium treatment: natural pause/
  punctuation, gentle highpass/light compression/loudness normalize,
  পরিষ্কার loud, clipping নয়। Shorts + long সব video-তে শুধু এই voice।
- একবার বানানো voice reuse করো, অকারণে বারবার generate কোরো না।

### Voice timing + tighten (v3.0.0)

- Voice তৈরি হলে **word-by-word timing** বের করো (forced alignment /
  Whisper word timestamps)। Transcript-এ বড় gap (>৪ সেকেন্ড) বা audio-র
  চেয়ে অনেক আগে transcript শেষ হলে সন্দেহ করো — ওই অংশ আলাদা করে আবার
  transcribe করে timestamp মিলিয়ে নাও, কোনো কথা বাদ যাবে না।
- লম্বা pause/breath কেটে ছোট করো (ইচ্ছাকৃত dramatic pause রাখা যাবে),
  cut-এ ছোট fade দাও যাতে click শব্দ না হয়, loudness সমান করো
  (YouTube-এর জন্য প্রায় **-14 LUFS**)। Timing বদলালে word timing আবার বের করো।
- Pace check: MTX Motion Graphics Studio Voice-এর স্বাভাবিক pace ধরে রাখো; জোর করে
  speed বাড়িয়ে voice খারাপ করা যাবে না।

## 6. ধাপ ৫ — Script, SEO, delivery

- Script: hook → সমস্যা → ৩টা point (chapter card) → recap → CTA।
  Script visual beat ধরে লেখো: ছোট sentence, এক breath-এ এক idea,
  প্রতিটা line-এর পাশে কী visual আসবে তা আগে ঠিক করো (line → visual plan)।
  On-screen text script-এর আসল শব্দই হবে, paraphrase নয়।
  সব section একই ছাঁচে নয় — pace/ধাঁচে variation রাখো, সবচেয়ে শক্ত
  point আগে, একটা শক্ত point শেষের জন্য রেখে আগেই hint দাও।
- প্রতিটা video-র সাথে: **video + thumbnail + SEO title + description + hashtags**।
- **CTA শুধু like/subscribe** — video শেষে বা description-এ skill file-এর
  জন্য "স্কিল লিখে comment করো" ধরনের লাইন নয়।
- Description/video-তে কোনো skill/GitHub/download link নয়।
- Caption export: দরকার হলে word timing থেকে **.srt + .ass** caption ফাইলও
  বানিয়ে রাখো (YouTube caption / অন্য editor-এর জন্য); video-র ভেতরের
  caption-এ তবু background NONE-ই থাকবে।
- Upload হলে AI disclosure সৎভাবে দাও, "not made for kids" ঠিকমতো বসাও।

### Storyboard-first workflow (v3.0.0)

Render-এর আগে প্রতিটা shot/scene-এর **একটা করে still frame (storyboard)**
বানিয়ে নিজে check করো: headline fit, logo জায়গা, overlap, safe zone,
প্রথম frame thumbnail হিসেবে clickable কিনা। Storyboard-এ সমস্যা থাকলে
render না করে আগে ঠিক করো — render-এর পর ভুল ধরা মানে সময় নষ্ট।
প্রতি ১.৫–৩ সেকেন্ডে নতুন visual, একই graphic/layout বারবার repeat নয়
(step/progress বোঝাতে দরকার হলে ছাড়া), একসাথে একটার বেশি element
ঢুকবে না, flashy spin/glitch transition নয়।

## 7. ধাপ ৬ — Drive folder system

প্রতিটা video-র ফাইল আলাদা করে **MTX Motion Graphics Studio** Drive folder-এ save হবে:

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
- **Final render self-check (v3.0.0):**
  - Scene detection দিয়ে দেখো plan-এর বাইরে কোনো cut ঢুকেছে কিনা।
  - প্রতিটা cut/scene বদলের ঠিক আগে-পরে frame ধরে দেখো — সাদা frame,
    pop-up, taskbar/browser chrome, অর্ধেক ঢোকা text আছে কিনা।
  - প্রতিটা boxed text/label/highlight-এর frame দেখো — overlap নেই,
    text box-এর ভেতরে fit, highlight ঠিক জায়গায়।
  - Render-এর নিজের audio আবার transcribe করে script-এর সাথে মেলাও —
    music/SFX কোনো শব্দ ঢেকে দিলে বা কথা বাদ গেলে ঠিক করে re-render।
    Loudness প্রায় -14 LUFS কিনা মাপো।
  - Render file overwrite নয় — নতুন version (v02, v03) হিসেবে রাখো।
- **QC LOOP:** সমস্যা থাকলে ঠিক করে আবার তৈরি + আবার check — ভালো না
  হওয়া পর্যন্ত preview/upload নয়। User-কে দিয়ে ভুল ধরানো যাবে না।
- User কোনো correction দিলে সেটা **তারিখসহ নিয়ম হিসেবে লিখে রাখো**
  (NOTES/style guide-এ), যাতে পরের video-তে একই ভুল না হয়।
- কাজ শেষ না হলে "হয়ে গেছে" বলা যাবে না; আটকালে সৎভাবে বলো কোথায় আটকেছে।

---

## Changelog

- **Voice final (2026-12-29):** সব Shorts + long video-তে শুধু
  **"MTX Motion Graphics Studio Voice"** (Fish Audio TAMIM VOICE ORGINAL,
  s3-pro-free)। Arindam/ElevenLabs/Romel/Narration/BanglaBox বাদ।
- **v3.0.0 (2026-12-29):** MTX বাংলা ভয়েস premium locked main voice,
  voice+video+text+caption+logo+number full sync (একটা কথা = একটা
  text/visual), premium quality + frame-by-frame sync QC বাধ্যতামূলক।
- **v3.0.0 (2026-12-29):** storyboard-first still check, word-timing gap
  check + pause tighten + -14 LUFS, caption .srt/.ass export, final render
  self-check (scene detection, cut-edge frames, re-transcribe মেলানো),
  correction তারিখসহ নিয়ম হিসেবে রাখা। Voice নিয়ম Arindam/Romel অনুযায়ী
  update, CTA শুধু like/subscribe (skill-comment লাইন বাদ)।
  Technique শেখা হয়েছে open-source edit workflow থেকে, নিজের style-এ
  remake করা — অন্যের branding/text/layout copy নয়।

---

<sub>App source: getartcraft.com · github.com/storytold — app-গুলো তাদের নিজ নিজ licence-এর অধীনে, binary এই repo-তে নেই।</sub>
- **Speed 1x (user 2026-12-29):** video speed আর voice speed দুটোই 1x, speed বাড়ানো যাবে না; শান্ত pacing, text পড়ার মতো hold, smooth motion।

## v3.0.0 update (2026-12-29) — HyperFrames route + prompt formula + plan/thread/number

Technique শেখা হয়েছে Bangla motion-graphics tutorial আর open-source
HyperFrames (HeyGen, Apache-2.0) থেকে; MTX-এর নিজের style-এ remake,
কারো কথা/branding/layout/asset copy নয়। আগের সব নিয়ম আগের মতোই:
locked MTX বাংলা ভয়েস premium, full sync, speed 1x, caption background
NONE, শুধু like/subscribe CTA, description-এ download link নয়,
sky-blue+white stage, thumbnail+title+hashtags, frame-by-frame QC,
Shorts-এর design long video-র level-এ।

### HyperFrames — optional motion render route
- HTML/CSS/JS দিয়ে scene বানিয়ে seekable animation থেকে deterministic
  MP4 render — একই frame বারবার ঠিক একইভাবে আসে, তাই voice sync
  frame ধরে মেলানো সহজ।
- দরকার Node.js 22+ আর FFmpeg; official source থেকে নিতে হবে
  (link ফাইলের একদম শেষে ছোট করে)। Licence Apache-2.0 — credit/licence
  মেনে ব্যবহার, অন্যের asset/template হুবহু নয়।
- Production loop: plan → scene code → lint/check → browser preview-তে
  frame ধরে দেখা → ঠিক করা → তারপরই final render। Preview না দেখে
  সরাসরি render নয়।
- Bangla যুক্তাক্ষর shaping preview-তে চোখে যাচাই বাধ্যতামূলক; ভাঙলে
  সঠিক shaping route (PIL/font) দিয়ে headline/caption বসাও।
- এই route optional — ArtCraft/code অন্য route-ও চলবে; route যেটাই হোক
  MTX নিয়ম (voice/sync/1x/caption NONE/QC) বদলাবে না।

### Six-question prompt formula (production শুরুর আগে নিজে উত্তর দাও)
1. কার জন্য? (দর্শক কে, তার সমস্যা কী)
2. Hook কী? (প্রথম ২ সেকেন্ডে কোন প্রশ্ন/ঝুঁকি/সংখ্যা)
3. Format কত? (Shorts 1080×1920 নাকি long 1920×1080, কত সেকেন্ড)
4. Style কেমন? (sky-blue+white, কোন accent colour কোন scene-এ)
5. Exact কী কী আসবে? (কোন text, কোন number, কোন আসল logo, কখন)
6. শেষে কী? (payoff + like/subscribe, পরের video-র দিকে ইশারা)
ছয়টার উত্তর পরিষ্কার না হলে script/render শুরু নয়।

### তিন technique
- **Plan:** storyboard/beat map আগে — প্রতিটা scene-এর still frame
  বানিয়ে নিজে check, তারপর motion। Plan ছাড়া render নয়।
- **Thread:** একটা visual thread (একটা line/object/colour/character)
  scene থেকে scene-এ বয়ে যাবে, যাতে video একটানা মনে হয়, ছেঁড়া
  slide-এর মতো নয়।
- **Numbers:** বড় পরিষ্কার number, counter ঠিক বলা সংখ্যায় এসে থামবে
  ঠিক সেই মুহূর্তে; এক scene-এ একটাই প্রধান number।

### Effort / quality
- সবসময় highest effort/quality setting-এ কাজ; একবারে render দিয়ে
  শেষ নয় — preview frame দেখে iterate করো, premium না হলে আবার।
- Name intro/reels ধরনের scene-এও একই নিয়ম: এক scene এক idea,
  text পড়ার মতো hold, smooth motion, speed 1x।

### সাবধানতা — ৩টা ভুল করা যাবে না
1. Vague prompt/plan ছাড়া বানানো — ছয় প্রশ্নের উত্তর আগে।
2. Preview/QC ছাড়া render/upload — frame ধরে sync+design check বাধ্যতামূলক।
3. অন্যের style/layout/asset copy, speed বাড়ানো, caption-এ background
   box, বা ভুল voice — MTX নিয়ম ভাঙা যাবে না।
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

## SELF-CONTAINED END-TO-END WORKFLOW (যেকোনো AI-এর জন্য, v3.0.0)
এই file + SKILL.md পড়লেই পুরো কাজ করা যাবে, বাইরের কিছু জানার দরকার নেই।
ধাপে ধাপে, কোনো ধাপ বাদ নয়:
0. **Setup:** ZIP/repo থেকে SKILL.md + instruction.txt পুরো পড়ো। দরকার: FFmpeg, Python/PIL বা HyperFrames (Node 22+), Bangla font (Noto Sans Bengali), Fish Audio access (locked voice-এর জন্য; নিজের account/key ব্যবহার করো, অন্যের key নয়)। App install script থাকলে আগে পড়ে যাচাই করে চালাও।
1. **Topic:** uncommon+দরকারি topic বাছো; YouTube-এ search করে দেখো ভালো Bangla video কম কিনা; channel-এর আগের topic list-এর সাথে মিলিয়ে repeat বাদ দাও। Personal-risk/self-check + number/time angle নাও।
2. **Six-question plan:** কার জন্য/hook/format/style/exact text-number-logo/শেষে কী — লিখে ফেলো।
3. **Script:** hook প্রথম লাইনে (stakes+question+big number, open loop), এক scene এক idea, visual beat ধরে লেখো, on-screen text = script-এর আসল শব্দ, শেষে payoff + like/subscribe CTA। Shorts ~90-120 শব্দ (35-50s), long ~700-1000 শব্দ (3-6min, chapter সহ)।
4. **Thumbnail আগে:** huge realistic object/number + max ৩ huge Bangla words, curiosity gap, high contrast; 270px ছোট size-এ test — পড়া না গেলে remake। First frame এই thumbnail-level হবে।
5. **Voice:** শুধু MTX বাংলা ভয়েস (Fish TAMIM id f7f7027f9a1a472086c1d9dfe22e5aa7, s3-pro-free), natural pause/punctuation, premium treatment (highpass ~70Hz, হালকা EQ/compression, loudnorm প্রায় -16 LUFS, TP -1.5, clipping নয়), music ducked নিচে। শুনে প্রতিটা শব্দ check; fail হলে থামো, অন্য voice নয়।
6. **Sync map:** forced alignment/Whisper word timestamps দিয়ে প্রতিটা শব্দের আসল সময় বের করো; sync table বানাও (time | spoken word | visual | SFX)। অনুমান চলবে না।
7. **Storyboard:** প্রতিটা shot-এর still আগে বানিয়ে human-eye check (fit/overlap/logo/safe zone/clean asset, text-এর উপর দাগ নয়); flaw থাকলে render-এর আগে ঠিক করো।
8. **Assets:** realistic object/logo/UI (আসল জিনিসের look), personal data blurred/masked, clean asset যাচাই। Logo না পেলে নাম lightly blur।
9. **Edit/render:** sky-blue+white stage, visual thread, sequential one-by-one animation, pattern interrupt 2-3s, punch zoom, VFX/SFX sync, caption NONE karaoke, speed 1x, YouTube Like/Subscribe button CTA ঠিক বলার মুহূর্তে। Encode: Shorts 1080×1920 60fps / long 1920×1080 60fps, H.264 High CRF 16-18, AAC 192k+।
10. **Double QC:** contact sheet + full-res stills (hook/SIM/NID/phone/number/CTA/thumbnail ছোট size) দুইবার human-eye check; sync table মিলিয়ে দেখো; loudness/ffprobe (resolution/fps/bitrate) verify; audio re-transcribe করে script মেলাও। Flaw পেলে version delete করে remake, আবার QC। Zero flaw ছাড়া deliver নয়।
11. **Packaging:** title (curiosity+number, thumbnail-এর সাথে complete), description (hook, chapters long হলে, like/subscribe, hashtags, download link নয়), tags, thumbnail file।
12. **Upload/schedule:** public, AI disclosure Yes, not made for kids, custom thumbnail (gate আটকালে Studio edit page থেকে), live verify, Done report (সময় Asia/Dhaka, title, link, thumbnail)। Schedule: analysis 07:30, Shorts ~12:30/17:30/19:30/21:00, long ~15:30। Fail হলে সৎ blocker।
13. **Save:** Drive-এর নিজের subfolder-এ প্রতিটা file আলাদা (long/short আলাদা), topic log update যাতে repeat না হয়।
**কখনো নয়:** অন্য voice, speed-up, caption box, copy করা style/text, ভুয়া তথ্য, personal data unblurred, QC ছাড়া upload, master standard-এর কমে release।

## v3.0.1 — Clean asset + no shadow + smooth anti-stutter (user 2026-12-29, FINAL)
- **Clean asset zero stray lines:** SIM/card/object-এ কোনো curved line, gloss streak, arc, scratch বা দাগ নয় — বিশেষ করে text-এর উপর। Asset বানানোর সময় decorative arc/gloss overlay বাদ; text পুরো readable কিনা full-res zoom-এ check।
- **No shadow taste:** caption-এর পেছনে shadow/background/stroke-halo নয় (caption background NONE, stroke 0); ID/NID card-এর পেছনে drop shadow নয়; card/hero-র পেছনেও ভারী shadow নয় — clean flat premium look।
- **Smooth anti-stutter motion:** 60fps মানে প্রতি frame-ই নতুন unique frame render করতে হবে — একই frame দুইবার লিখে 30fps unique করা যাবে না (এটাই লাফানো/stutter-এর মূল কারণ)। Smooth easing, ছোট amplitude bob/tilt, high-frequency shake/wobble (sin t*14/40) নয়, abrupt position jump নয় (intentional pattern interrupt ছাড়া)। QC-তে frame-by-frame motion check: duplicate frame, dropped frame, easing jump আছে কিনা।
- **95-100% every area:** voice sync 1x, realistic mobile/NID/SIM, animation, VFX, thumbnail 1-sec click, hook, skill file — প্রতিটা area আলাদা করে check; double human-eye QC-তে flawless verified না হলে 100% claim নয়, delivery নয়। তাড়াহুড়া নয়, দরকার হলে সময় নিয়ে ঠিক করে আবার render।
