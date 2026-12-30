# Realistic image assets (assets/real/)

Transparent PNG samples, screenshot-verified: `phone.png`, `nid.png`
(fake/sample, data masked), `sim.png` (number masked), `photo.png`,
`bank.png` (number masked). User MTX logo: `../mtx-logo.png`.

Photographic upgrade path: replace any sample with a real photo PNG of the
same name (transparent background, clean edges, no personal data visible —
mask NID/phone/OTP/password/bank before use, or cover at render time with
`MTXImg.maskBar` / `MTXImg.blurRegion` from
`templates/realistic_image_assets.js`). Never use copyrighted logos except
the user's own MTX logo; a named app/company logo must be the real logo
supplied/fetched legitimately, otherwise lightly blur the name.
Drawn fallback: `templates/realistic_objects.js` (MTXReal.*).
