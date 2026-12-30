# Example — MTX Master Skill Demo Short (2026-12-30)

কেমন output চাই, তার বাস্তব উদাহরণ। এই demo-টাই এই skill দিয়ে বানানো,
user ফোনে দেখে blink-fix version (v2) "ঠিক আছে" বলেছেন।

- **Video:** `MTX-Master-Skill-Demo-Short-v2.mp4` — 1080×1920, 60fps, 27.4s,
  3.43 MB (package-এ MP4 রাখা হয়নি; user-এর files-এ আছে)
- **Script:** `demo-short-script.txt` (7 line, hook প্রথম লাইনেই)
- **Sync table:** `demo-short-sync-table.md` — `scripts/sync_table.mjs`
  দিয়ে তৈরি, আসল phrase timing-এর সাথে হুবহু মিলেছে
  (0.00–3.66 / 3.88–7.15 / 7.36–11.12 / 11.33–15.05 / 15.25–19.35 /
  19.52–22.54 / 22.73–26.91)

## কীভাবে বানানো হয়েছিল (ধাপে ধাপে)

1. **Topic/script:** meta demo — "একটা স্কিলেই পুরো ভিডিও তৈরি?" hook,
   এক scene এক idea, শেষে like/subscribe CTA।
2. **Voice:** locked MTX বাংলা ভয়েস (Fish Audio TAMIM, `s3-pro-free`),
   raw 31.95s → `trim_vo.mjs` → 26.91s।
3. **Sync:** silence-map থেকে phrase timing; প্রতিটা visual ঠিক সেই
   মুহূর্তে, voice + caption + visual একসাথে।
4. **Scene:** 7 scene — phone/play hook, বড় ২ + magnet, শব্দ/লেখা/ছবি
   chips, speaker/equalizer, নরম sun/check, দুইবার-check list,
   Like/Subscribe CTA। একটানা flat হালকা background, zero glow/shadow/
   grain, নিচে continuous progress bar (freeze-jump নেই)।
5. **SFX:** `pro_sfx_engine.mjs`, নরম whoosh/pop, voice-এর নিচে।
   Audio mean −18.9 dB, peak −5.9 dB।
6. **Render:** `render_cdp.mjs`, PNG lossless frame, CRF16/GOP60/
   sc_threshold 0/tune animation।
7. **QC:** hero frame চোখে + `qc_video.mjs` মেপে — সব PASS:
   black frame 0, brightness 231.8–244.7, max jump 5.49, dark pixel
   max 0.00%, top-area diff mean 0.002, freeze >2.5s নেই।

## এই example থেকে শেখার

- প্রথম frame thumbnail-level, প্রথম ২ সেকেন্ডে hook
- Background flat solid — gradient/glow মানেই blink ঝুঁকি
- Caption-এ background box/shadow নেই
- Delivery-র আগে মেপে প্রমাণ + চোখে check, দুটোই
