# Brand Color Palettes — Dual-Polarity Token System

## Palette 0: MTX Sky *(Default for MTX channel videos — from MTX Motion Graphics Studio)*
- **Mood:** Clean Bangla tech, sky-blue + white + red light gradient (user's channel identity)
- **Light BG (anti-blink):** flat solid `#EDF6FE` (sky-tinted white), প্রতি frame হুবহু একই — gradient wash/glow corner নয় (banding shimmer = blink)
- **Dark BG Void:** `#0A1633` / `#12234D` (deep navy, never pure black)
- **Primary Accent:** `#1F52E6` / sky `#26C6FF`
- **Neon / Optical Glow:** `#7CE4FF`
- **Deep Anchor:** `#0A2472`
- **Light Mode Ink:** `#0D1530`
- **Dark Mode Ink:** `#FFFFFF` (secondary `#B8D6FF`)
- **Contrast Pop:** red `#EF4444`, gold `#F5C451`


Auto mode: user style/palette না দিলে নিজে সেরাটা বেছে নাও (MTX channel = Palette 0), approval gate-এ আটকে রেখো না; delivery-তে বলে দাও কোনটা ব্যবহার হয়েছে। User custom brand hex দিলে tokens derive করো, contrast (WCAG AA+) দুই mode-এই রাখো। **Anti-blink:** palette যাই হোক, background flat solid, glow token শুধু flat accent colour হিসেবে — animated glow/bloom নয়।

---

## Palette 1: Cobalt & Ice *(Recommended for Style A & Style B)*
- **Mood:** Clean Fintech, High-Trust Tech, Apple/Stripe Editorial
- **Light BG Wash:** `#EEF3FF` -> `#C6D8FA`
- **Dark BG Void:** `#02040B` / `#050C1F`
- **Primary Accent:** `#1F52E6` (Style B royal: `#0A4BFF`)
- **Neon / Optical Glow:** `#26C6FF` / `#7CE4FF`
- **Deep Anchor:** `#0A2472`
- **Light Mode Ink:** `#0D1530`
- **Dark Mode Ink:** `#FFFFFF` (secondary `#B8D6FF`)
- **Contrast Pop (Gold/Alert):** `#F5C451` / `#EF4444`

---

## Palette 2: Obsidian & Royal Violet *(Recommended for Style C)*
- **Mood:** Modern Creator, AI Studio, Agency High-Bloom
- **Light BG Wash:** `#F5F0FF` -> `#DDD0FF`
- **Dark BG Void:** `#06030C` / `#0F0720`
- **Primary Accent:** `#6D28D9` / `#7C3AED`
- **Neon / Optical Glow:** `#C4A3FF` / `#E9D5FF`
- **Deep Anchor:** `#3B0F7A`
- **Light Mode Ink:** `#180B30`
- **Dark Mode Ink:** `#FFFFFF` (secondary `#D8C7FA`)
- **Contrast Pop:** `#F5C451` / `#F472B6`

---

## Palette 3: Emerald & Slate
- **Mood:** Wealth, Growth, Clean Analytics, Modern AI
- **Light BG Wash:** `#ECFDF5` -> `#C6F6E2`
- **Dark BG Void:** `#030D0A` / `#071D16`
- **Primary Accent:** `#059669` / `#10B981`
- **Neon / Optical Glow:** `#34D399` / `#6EE7B7`
- **Deep Anchor:** `#064E3B`
- **Light Mode Ink:** `#06241B`
- **Dark Mode Ink:** `#FFFFFF` (secondary `#A7F3D0`)
- **Contrast Pop:** `#FBBF24` / `#F87171`

---

## Palette 4: Crimson & Charcoal
- **Mood:** High-Retention Documentary, Bold Authority, Urgent Hooks
- **Light BG Wash:** `#F8FAFC` -> `#E2E8F0`
- **Dark BG Void:** `#080609` / `#160A0E`
- **Primary Accent:** `#DC2626` / `#EF4444`
- **Neon / Optical Glow:** `#FB7185` / `#FDA4AF`
- **Deep Anchor:** `#7F1D1D`
- **Light Mode Ink:** `#11131A`
- **Dark Mode Ink:** `#FFFFFF` (secondary `#FECDD3`)
- **Contrast Pop:** `#FACC15` / `#38BDF8`

---

## Palette 5: Champagne Gold & Midnight
- **Mood:** Executive Luxury, Premium Coaching, High-Ticket Brand
- **Light BG Wash:** `#FFFDF7` -> `#F5E9CC`
- **Dark BG Void:** `#060914` / `#0D1429`
- **Primary Accent:** `#D99B1E` / `#EAB308`
- **Neon / Optical Glow:** `#FDE047` / `#FEF08A`
- **Deep Anchor:** `#784F09`
- **Light Mode Ink:** `#14192B`
- **Dark Mode Ink:** `#FFFFFF` (secondary `#FDE68A`)
- **Contrast Pop:** `#FB7185` / `#60A5FA`

---

## Custom Brand Palette Mapping Rule

When a user supplies 1-3 custom colors (e.g., `"#FF6B00 and black"`):
1. Set **Primary Accent** to their main brand color.
2. Compute a lighter, luminous tint (+35% lightness) for **Neon / Optical Glow**.
3. Compute a deep tinted dark shade (3-6% lightness, matching hue) for **Dark BG Void** so dark scenes never look flat neutral gray.
4. Compute an ultra-light soft tint (94-97% lightness, matching hue) for **Light BG Wash**.
5. Keep body/headline text high-contrast (`#FFFFFF` on dark, deep tinted charcoal on light).
