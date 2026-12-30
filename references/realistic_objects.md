# Realistic Object Rule — বাস্তব জিনিসই দেখাতে হবে

Source: MTX Motion Graphics Studio v3.0.0/v3.0.1 (user's own skill,
2026-12-29), imported into MTX Master Motion Graphics Studio at the user's
order on 2026-12-30. This is a hard rule for every video.

## মূল নিয়ম (General rule)

**যে জিনিসের নাম বলা হবে, তার বাস্তব version থাকলে সেই জায়গায় আসল/
realistic জিনিসটাই ব্যবহার করতে হবে।** Cartoon, flat icon বা আঁকা
substitute চলবে না।

- মোবাইল বললে → বাস্তব মোবাইল
- NID বললে → বাস্তব NID / smart card-এর look
- SIM বললে → বাস্তব SIM card
- App/company বললে → তার আসল logo + আসল UI look
- ব্যাংক/card বললে → বাস্তব bank card-এর look
- **ছবি/photo বললে → বাস্তব ছবি** (photo print-এর look: সাদা border frame,
  ভেতরে আসল ছবির মতো দৃশ্য/মানুষ/দলিল), flat image icon নয়
- টাকা, গাড়ি, ঘড়ি, চাবি, দরজা, ক্যামেরা — **সবকিছুর জন্য**: নাম দেওয়া
  যেকোনো জিনিসের বাস্তব version থাকলে সেটাই হবে, ব্যতিক্রম নেই

**Spoken noun = realistic visual, ঠিক সেই মুহূর্তে:** নামটা voice-এ বলার
ঠিক সেই মুহূর্তে জিনিসটা screen-এ আসবে — আগে নয়, দেরিতেও নয়। নাম শেষ/
পরের কথায় visual সুন্দরভাবে out হয়ে যাবে। Sync table-এ প্রতিটা named
object-এর entry থাকবে (time | spoken word | realistic visual | SFX)।

**Voice + caption + logo/visual — তিনটাই একসাথে sync (user, 2026-12-30):**
লোগোর নাম নিলে লোগো দেখাতেই হবে; আর সেই মুহূর্তে voice-এ নামটা, caption-এ
শব্দটা highlight, আর screen-এ লোগো/বাস্তব জিনিসটা — তিনটাই হুবহু একই
মুহূর্তে। একটা আগে, একটা পরে হলে sync ভাঙা = QC fail।

## প্রতিটা জিনিস কেমন হবে

### মোবাইল (Mobile phone)
- আসল বাস্তব মোবাইলের মতো: detailed bezel/frame, punch-hole camera,
  status bar (সময়, signal, battery), side button, screen-এর ভেতরে আসল
  app UI look (dialer, SMS, Settings, WhatsApp — যেটা বলা হচ্ছে)
- Normal size, tall modern shape; সব inner text/logo bezel-এর ভেতরে,
  বাইরে বেরোবে না
- হালকা 3D tilt / parallax float চলবে, কিন্তু **glow/shadow blink নয়**
  (anti-blink rule): soft static shading, glass reflection থাকলে স্থির,
  কাঁপা light sweep নয়
- Flat cartoon phone, শুধু rectangle + circle — একদম নয়

### NID / Smart card
- বাস্তব NID card-এর look: card shape, chip, photo placeholder, নাম/তথ্যের
  জায়গা, সরকারি card-এর রঙের ধাঁচ
- **Fake/sample card হতে হবে** — আসল কারো তথ্য নয়। NID number, জন্মতারিখ,
  ঠিকানা সবসময় **blurred/masked** (screen + thumbnail দুটোতেই)
- অল্পক্ষণের জন্য আসবে, নাম বলার মুহূর্তে; card flip/slide-in চলবে
- Card-এর পেছনে ভারী drop shadow নয়, text-এর উপর stray line নয়

### SIM card
- বাস্তব SIM: gold chip contacts, cut corner, operator-এর রঙের ধাঁচ
  (Grameenphone/Banglalink/Robi/Teletalk বললে সেই operator-এর look)
- **Sequential animation:** একাধিক SIM হলে একটা একটা করে আসবে, count
  (১, ২, ৩...) শব্দের সাথে sync করে; অতিরিক্ত SIM red X নিয়ে out,
  "বন্ধ" বললে SIM উড়ে/slide হয়ে out — সব একসাথে dump নয়
- Phone number দেখালে masked (017XX-XXXXXX ধাঁচ)

### App / Company logo + UI
- নাম বললেই **আসল logo** বড় করে, ঠিক সেই মুহূর্তে। আঁকা substitute নয়।
  Logo না পাওয়া গেলে নামটা হালকা blur করে দাও — ভুয়া logo বানাবে না
- App-এর screen দেখালে আসল UI-এর look: আসল button, আসল menu ধাঁচ,
  আসল রঙ। Personal chat/number/balance থাকলে blurred/masked
- YouTube CTA-তে আসল Like button look (press → blue liked) আর আসল
  Subscribe button (red → Subscribed + bell), ঠিক "লাইক"/"সাবস্ক্রাইব"
  বলার মুহূর্তে

### ছবি / Photo
- বাস্তব ছবির print look: সাদা border frame, ভেতরে আসল ছবির মতো দৃশ্য
  (landscape), মানুষের ছবি (portrait placeholder) বা দলিলের ছবি (document)
- Ready function: `MTXReal.photoFrame()` (`templates/realistic_objects.js`)
- কারো আসল ব্যক্তিগত ছবি ব্যবহার নয়; sample/placeholder দৃশ্যই হবে

### Bank card / টাকা / অন্য object
- Bank card: chip, card number masked (**** **** **** 1234), bank-এর
  আসল logo/রঙ, expiry masked
- টাকা: বাংলাদেশি টাকার নোটের বাস্তব ধাঁচ (রঙ, আকার), serial number নয়
- যেকোনো object-এ আসল material-এর feel: metal হলে metal, glass হলে
  glass, plastic হলে plastic — কিন্তু anti-blink মেনে: স্থির shading,
  কাঁপা glow/shadow নয়

## বানানোর নিয়ম (production)

1. Script লেখার সময়ই প্রতিটা named noun-এর পাশে realistic visual লিখে
   ফেলো (line → visual plan)। পরে ভাবলে sync মিলবে না।
2. Asset বানানোর সময় full-res zoom-এ check: clean asset, zero stray
   line/gloss streak/arc, বিশেষ করে text-এর উপর কোনো দাগ নয়।
3. একসাথে একটার বেশি hero object ঢুকবে না; counted object একটা একটা করে।
4. Object-এর আকার বাস্তব অনুপাতে (SIM ছোট, মোবাইল বড়, NID card মাঝারি) —
   সব এক size-এর icon বানিয়ে ফেলবে না।
5. Thumbnail-এও একই নিয়ম: huge realistic object/number + সর্বোচ্চ ৩ শব্দ।

## QC (delivery-র আগে)

- [ ] প্রতিটা named জিনিসের realistic version এসেছে কি না, ঠিক বলার মুহূর্তে
- [ ] কোথাও flat/cartoon substitute রয়ে গেছে কি না
- [ ] মোবাইলের সব text/logo bezel-এর ভেতরে কি না
- [ ] NID/phone/OTP/password/bank সব blurred/masked কি না (thumbnail-সহ)
- [ ] SIM/object একটা একটা করে এসেছে কি না, count sync কি না
- [ ] Logo আসল কি না; না পেলে নাম blur করা হয়েছে কি না
- [ ] Voice + caption highlight + logo/visual তিনটাই একই মুহূর্তে কি না
- [ ] Realistic হলেও glow/shadow blink নেই কি না (anti-blink rule)
