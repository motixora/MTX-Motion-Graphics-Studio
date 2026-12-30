# Clickable Thumbnail — 1-second test + title pair check

The thumbnail is the first frame's job too: huge object or number,
max 3 words, readable at 135px wide in a feed. Auto-check first:
`scripts/thumbnail_check.mjs <image> --title "..."` (proxy metrics:
aspect, brightness, contrast, edge density at 135px, dark %, saturated
colour %). PASS there means "not obviously broken" — the human-eye
checks below are still required, twice.

## Tiny test (human eye, required)

1. Downscale to 270px and 135px wide. Look for **1 second**, look away.
2. You must be able to say: what object/number, what danger/promise.
   If you need to squint or read small text — remake bigger.
3. No black shadow/glow, no film grain, no blinking-prone gradient
   (anti-blink rule applies to thumbnails too). Flat light background,
   sky-blue + white + red accent, one hero element.
4. Realistic object rule: mobile/NID/SIM/money shown realistically,
   personal numbers masked, real logo when a company is named.

## Title–thumbnail pair check

Thumbnail and title are one sentence split in two — they must
**complete** each other, never repeat each other.

- **No word repeat >1**: a content word on the thumbnail should not
  appear again in the title (script checks title-internal repeats;
  check thumbnail-vs-title by eye). Thumbnail "টাকা বন্ধ?" + title
  "৩১ ডিসেম্বরের আগে না তুললে ভাতার টাকা কী হবে" — each adds new info.
- **Curiosity gap**: together they pose a question neither answers
  alone. If the thumbnail already answers it, there is no click.
- **Honest payoff**: the video must actually answer what the pair
  promises, with the real number/date/check. No fake danger.
- **Specific beats vague**: a real number/date/object on the thumbnail
  outperforms "সাবধান!" every time (see topic_scarcity_check.md).

## A/B variants

Make 2–3 variants changing **one** thing each: hero object vs huge
number, question word, red accent placement. Pick by the 135px
1-second test, not by full-size beauty. Keep the losers in the project
folder; if a published video underperforms in the first hours, swapping
to a variant is a legitimate test — note which one ran in the topic log.

## Sizes

- Shorts: 1080×1920 (first frame designed as the thumbnail).
- Long: 1920×1080. Text inside safe margins, nothing important at edges
  where duration badges/titles overlay in feed.

## Template variants (`templates/thumbnail.html?v=…`)

The template ships three A/B layouts via query param — combine with
`#shorts` (1080×1920) or `#wide` (1280×720). No `?v=` keeps the
original centred layout.

| URL | Layout | Use when |
|-----|--------|----------|
| `thumbnail.html?v=a#shorts` | Realistic object right, max 3 words stacked left | Default A/B candidate; object is the hook |
| `thumbnail.html?v=b#shorts` | Number huge (auto-fit, red), words below, small object top-right | A specific number/date/limit is the hook |
| `thumbnail.html?v=c#shorts` | Object left, curiosity words right + red "জানেন কি?" pill | Question/curiosity-gap topics |

Pair-check guidance per variant: run the title–thumbnail pair check
above on **each** variant (the words are the same, but variant b's
huge number must not repeat a number already in the title, and
variant c's pill already asks the question, so the title should add
the stakes, not ask again). Screenshot all three, downscale each to
270px and 135px, and pick by the 1-second test — object/number and
danger/promise must be sayable at 135px without squinting. Words
auto-fit to their column in every variant; if a word shrinks far
below the others, shorten the word, do not accept tiny text.
