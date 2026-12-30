# Topic live scarcity check log

Mandatory pre-production step: run live YouTube scarcity queries for the
candidate topic, feed real counts into `scripts/topic_check.mjs`, log the
result here with date. Counts from search results are approximate
(exact-topic videos among first results), never invented totals.

## 2026-12-30 (live search; vidIQ credits 0, search-based)

| Topic | Exact-topic Bangla videos (approx) | Score | Verdict |
|---|---:|---:|---|
| লেনদেন না করেও ব্যাংক থেকে টাকা কাটছে? SMS চার্জ চেক করুন | ~4 | 84/100 | **MAKE — next pick** |
| বিকাশ NID দিয়ে কয়টা অ্যাকাউন্ট (adjacent shelf ~8) | ~2–3 narrow / ~8 adjacent | 62/100 | RESERVE (angle change + official rule verify) |
| পাসপোর্ট status check | ~7 | 66/100 | RESERVE (not scarce) |
| ভোটার এলাকা বদল | ~7 of 9 | 26/100 | REJECT (procedure, deadline passed) |
| NID দিয়ে কয়টা SIM | 13 of 13 | pattern 86 but repeat+crowded | REJECT (repeat pattern) |

Next-topic notes (bank SMS charge): verify 2–3 big banks' official
SMS-alert tariff before putting any amount in the title (amounts seen in
social posts unverified; not one amount for all banks); "বন্ধ করা যায় কিনা"
differs by bank (some branch-only) — no universal claim; honest payoff must
warn that stopping SMS alerts also loses fraud alerts. Self-check angle:
find "SMS Alert Fee" line in app/statement (~30s).
