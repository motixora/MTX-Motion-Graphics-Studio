# Style DNA — Pure Rendering Grammar (Surface, Lighting, Type & Physics)

A **Style** defines *how* objects are shaded, lit, typeset, and moved — **never** *which* objects or layouts to use. Any bespoke visual metaphor from [creative_direction_engine.md](./creative_direction_engine.md) can be rendered in Style A, Style B, or Style C.

Apply the user's chosen **Brand Color Palette** tokens (`Light BG`, `Dark BG`, `Primary`, `Neon Glow`, `Deep Anchor`, `Light Ink`, `Dark Ink`) dynamically across whichever style they selected.

---

## Style A: Luminous Glassmorphism & Ethereal Depth

### Surface & Material Grammar
- **Backgrounds (Dual-Polarity Light <-> Dark):**
  - *Light Scenes:* Moving velvety ambient mesh — 2-3 oversized soft radial gradient orbs (`blur: 140-220px`) slowly drifting across a light tinted wash. Never a flat solid fill.
  - *Dark Scenes:* Deep tinted obsidian void + directional volumetric spotlight beam + subtle `1px` architectural gridlines (`4-6%` opacity) + slow-rising luminous bokeh dust + `3.5-4.5%` fine monochromatic anti-banding film grain.
- **Object Shading (Fresnel & Frosted Glass):**
  - Translucent frosted glass planes (`backdrop-filter: blur(20px)`, crisp `1.5px` specular top-left highlight edge, soft colored outer glow, subtle `rotateX/rotateY` 3D tilt).
  - Solid geometric forms & organic silhouettes carry a **bright white Fresnel rim glow** (`2px` edge + soft inner/outer halo) and **softly feather out at bottom edges** via CSS alpha gradients so they dissolve ethereally into space.
- **Optics & Camera:**
  - Authentic shallow Depth-of-Field (progressive blur `6-22px` on foreground/background depth planes).
  - Sweeping anamorphic cyan/accent-tinted optical lens flares on key dark reveals.
  - Smooth Z-dolly pushes, Dutch-roll horizon tilts (`-24deg`), radial iris washes, and diagonal split-screen slashes.

### Typography Voice
- **Lead-In / Context:** `Poppins` or `Inter` SemiBold (`50-62px`), sentence case, tight `-0.025em` tracking, per-word blur-snap reveal (`blur: 12px -> 0`, `translateY: 16px -> 0`).
- **Hero Impact Words:** `Anton` (fallback `Impact`, `Oswald Bold`), uppercase, massive commanding scale (`155-210px`), tight `-0.015em` tracking, soft drop glow.

---

## Style B: Crisp 2.5D Vector Precision

### Surface & Material Grammar
- **Backgrounds (Clean High-Contrast Light <-> Dark):**
  - *Light Scenes:* Ultra-clean soft tinted vertical studio wash with generous negative space and crisp contact shadows.
  - *Dark Scenes:* Deep obsidian (`#040712` or palette dark void) with 3 concentric soft radial spotlight rings centered behind the focal action.
- **Object Shading (Flat-3D Geometric Vector):**
  - Crisp, bold, unmistakable rounded vector geometry (capsule bars, bevelled geometric blocks, bold strokes, clean 2.5D isometric/tilted planes, smooth 2-stop vertical/diagonal gradients, metallic specular sheen when depicting physical objects).
  - High contrast, zero muddy translucency — silhouettes read cleanly even at thumbnail size.
  - Energetic micro-physics: elastic overshoot pops (`easeOutBack`), directional motion blur on fast slides (`12-16px`), crisp SVG stroke-draw paths (`stroke-dashoffset`), laser slice flashes, and bold neon accent outer bloom on hero focal points.
- **Optics & Camera:**
  - Punchy, rhythmic hard polarity cuts (Light <-> Dark) on musical/speech impacts.
  - Fast horizontal whip-pans, crisp scale punches, and bold geometric wipes.

### Typography Voice
- **Lead-In / Context:** `Poppins` Medium (`48-56px`), clean high-contrast charcoal on light, soft tinted ice on dark.
- **Hero Display Words:** `Poppins` ExtraBold (`115-205px`), uppercase, bold primary brand color on light frames OR vibrant neon accent with crisp outer glow (`0 0 26px`, `0 0 56px`) on hero moments.

---

## Style C: Obsidian High-Bloom Kinetic

### Surface & Material Grammar
- **Backgrounds (Persistent Moody Dark Aura):**
  - Deep obsidian void base with 3 large, slow-orbiting vibrant brand-colored aura blobs drifting organically across corners/edges.
  - Ultra-faint centered `1px` architectural square grid fading smoothly at the edges + `3.5%` dark anti-banding film grain + subtle edge vignette.
- **Object Shading (Neon Wireframe, High-Bloom White & Liquid Glow):**
  - Pure radiant white `#FFFFFF` and soft glowing brand-tinted solids with **heavy optical bloom** (`0 0 24px white`, `0 0 58px accent`).
  - Sleek minimal white/tinted floating geometric forms, crisp 3D projected glowing wireframes, undulating Fourier liquid neon rings, delicate 4-point diamond micro-sparkles, and subtle low-opacity ghost echoes (`10%` opacity, blurred).
- **Optics & Camera:**
  - Signature **Z-Axis Fly-Through transitions** (scaling a hero word or glowing ring `1.0 -> 8.0` straight past the lens into soft Gaussian bloom `26px`).
  - Continuous silky breathing drift (`0.96 -> 1.05`) and parallax sparkle motion.

### Typography Voice
- **Kinetic Sans:** `Poppins` Medium / SemiBold / Bold (`56-184px`), sentence case, tight `-0.025em` tracking.
- **Word Contrast:** Bright optical-bloom `#FFFFFF` on active punch words paired with softly dimmed tinted context words (`dim`), blinking minimal `_` cursor on opening hooks, and **per-word scale-blur-snap** (`scale(1.6) + blur(20px) -> crisp 1.0`).

---

## Universal Animation Physics (All Styles)

- `easeOutExpo`: Explosive snap entry (~88% After Effects speed graph influence) settling into silky 2-4% living camera drift.
- `easeInExpo`: Fast whip/dive exit acceleration with shutter-angle blur (`12-24px`).
- `easeOutBack`: Crisp tactile bounce for key icon/badge locks.
- `easeInOutCubic`: Smooth tracking pans, curve draws, and seamless object morphs.
- **Zero Static Holds:** Visual state, motion, or focal emphasis evolves every `0.6s - 1.8s` locked tightly to stressed voiceover syllables.


---

## MASTER AMENDMENTS (MTX merge, 2026-12-30 — these override anything above)

1. **NO film grain, ever.** Grain reads as blinking black shadow on the user's phone. The 3.5–4.5% grain rules above are cancelled in all styles.
2. **NO blinking shadow.** `shadowBlur` glow is banned as a moving/pulsing effect: use layered strokes, gradients and solid colour for glow. If a soft shadow is unavoidable it must be static, small, and identical every frame. Caption/headline text: no shadow, no background box.
3. **No twinkle.** Sparkles/bokeh must not oscillate in alpha; keep them steady or remove them. Background orbs drift very slowly or stay static; camera drift is optional and must be near-imperceptible.
4. **Dark means deep navy, not pure black** (e.g. `#0A1633` → `#12234D`), so light↔dark polarity cuts do not feel like a black blink.
5. **Bangla type first:** `Noto Sans Bengali` / `Hind Siliguri` for Bangla headlines; Anton/Poppins only for Latin/numbers. Verify যুক্তাক্ষর shaping in preview frames.
6. **Default palette for MTX channel work** is Palette 0 — MTX Sky (see brand_palettes.md): sky-blue + white + red. The 5 curated palettes remain for other brands/styles.
7. **ANTI-BLINK override (v1.1.0+, cancels style text above):** flat solid
   background default (Shorts/demo) — no gradient wash, no drifting mesh
   orbs, no bokeh dust, no bloom/halo, no sparkles, no gridlines, no
   vignette. Zero shadow/glow; flat shapes, flat colour, static shading.
   No freeze-jump (continuous gentle motion/progress), no light↔dark cut.
   PNG lossless frame capture + CRF16/GOP60 encode. See SKILL.md §0.1.
