# Topic Scarcity Check — pick topics that can actually travel

Run before scripting: `scripts/topic_check.mjs --topic "..."` prints the
score, verdict, and the exact YouTube queries to run. This page is the
rubric behind it. Pattern source: the channel's own analysis — personal-
risk self-check + specific number/time + 35–50s performed best; pure
procedure and vague warnings died.

## Rubric (100)

| Part | Max | What earns it |
|---|---:|---|
| Money / account-loss fear | 25 | Viewer's own টাকা/ভাতা/account/SIM/NID could be lost, বন্ধ, কেটে নেওয়া, বাতিল. Personal risk, not general news. |
| Specific number / date / deadline | 20 | A real number, date, or deadline in the topic itself (৩১ ডিসেম্বর, ৩টা সিম, ৫০০ টাকা). Vague "শীঘ্রই" earns ~0. |
| 30-second phone self-check | 20 | Viewer can check on their own phone in ~30s (dial code, app screen, settings path) and get a yes/no about themselves. |
| Scarcity evidence | 20 | Real YouTube counts (below). No counts = 0 and verdict PROVISIONAL. |
| Hook strength | 15 | First 2 seconds: question + personal stake ("আপনার … কি বন্ধ হয়ে যাবে?"). |

Sub-scores 0–5 each (scaled). Auto-estimates from title text are marked
`(auto)` — override with `--fear/--number/--selfcheck/--hook` after
real research; never present an auto score as researched.

## Scarcity evidence — how to count

Run the queries the script prints (Bangla exact, quoted core, Bangla +
year, English equivalent). In the first ~20 results count **exact-topic**
videos: same problem, same audience, would answer the same search.

- ≤2 exact → 20 · ≤5 → 16 · ≤10 → 11 · ≤20 → 6 · >20 → 2
- Total results >200 → −4 (crowded shelf even if exact angle is thin)
- Scarce = ≤5 exact **and** none already using your number/deadline angle.
- Crowded = >20 exact, or a big channel already answered it well.
- Record the counts with the topic. **Never invent search counts** —
  if YouTube wasn't checked, scarcity is 0 and the verdict provisional.
- Also check the channel's own published topics: never repeat a topic,
  even a scarce one already done.

## Dead-pattern penalties

- **Pure procedure** −20: "অফিসে আবেদন করার নিয়ম", form-filling walkthroughs
  with no personal-risk stake.
- **AI news** −20: "নতুন এআই এসেছে" — no viewer money/account at risk.
- **Income app** −25: "টাকা আয় করার অ্যাপ" — saturated, low trust.
- **Vague warning** −15: "সাবধান থাকুন" with no number, date, or check.

A dead pattern can only survive if fear + number + self-check are all
maxed and scarcity is proven — usually just reject and find the
personal-risk angle inside it, or drop it.

## Verdict

- **≥70 MAKE** — script it now.
- **50–69 RESERVE** — keep in the topic bank; make when a slot needs it
  or a deadline makes the number stronger.
- **<50 REJECT** — do not spend a slot.

Honest limit: this scores pattern fit + measured scarcity. It does not
guarantee views; thumbnail/title/hook execution still decides.
