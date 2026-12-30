# Multi-platform presets — YouTube / TikTok / Facebook / Instagram

One master, every platform. Export with:
`node scripts/platform_export.mjs <master.mp4> <outdir> [platform...]`
(anti-blink encode everywhere: H.264 High, CRF16, GOP60, sc_threshold 0,
tune animation, AAC 48kHz, faststart; ffprobe-verified per export).

| Platform | Size | FPS | Duration | Safe zone (keep text/object inside) | Caption | Title/hashtags |
|---|---|---|---|---|---|---|
| YouTube Shorts | 1080×1920 | 60 | ≤180s (target 35–50s) | avoid bottom 320px (title/CTA) + right 140px (buttons) | karaoke, no bg, centre-lower third above safe zone | title ≤60 chars, 3–5 hashtags, #Shorts |
| YouTube Long | 1920×1080 | 60 | 3–6 min | 5% margin all sides | 1–3 bold words/beat, no bg | SEO title, description, chapters, tags |
| TikTok | 1080×1920 | 60 | ≤600s (target 35–50s) | avoid bottom 380px + right 160px | karaoke, no bg, higher than YouTube (bottom UI taller) | hook first line, 3–5 hashtags |
| Facebook Reels | 1080×1920 | 60 | ≤90s | avoid bottom 340px + right 140px | karaoke, no bg | short title, 3 hashtags |
| Instagram Reels | 1080×1920 | 60 | ≤180s | avoid top 220px (header) + bottom 320px + right 140px | karaoke, no bg | hook caption first line, 5 hashtags |

Rules: design the 9:16 master with the strictest safe zone (TikTok bottom)
so one render serves all vertical platforms; long 16:9 is its own render.
Thumbnail: YouTube custom thumbnail; TikTok/Reels cover = first frame
(thumbnail-level) or uploaded cover where supported. Never put skill/
GitHub/download links in descriptions (user rule) on any platform.
