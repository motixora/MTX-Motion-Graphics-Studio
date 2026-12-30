# Sync Timing — exact phrases, estimated words, naming moments

Voice + caption highlight + logo/visual + SFX must land together. This is
how timings are produced and checked in this skill, honestly labelled.

## Method (current, no Whisper)

1. **Trim first**: `scripts/trim_vo.mjs <vo_raw> <workdir>` removes
   lead/tail silence, tightens mid-pauses, normalizes. All timings are
   measured on the trimmed WAV — never on the raw TTS file.
2. **Exact phrase timing**: `scripts/sync_table.mjs vo_trimmed.wav
   script.txt --words --json` runs ffmpeg `silencedetect`
   (noise=-38dB, d=0.14) and maps real speech segments, in order, to the
   script lines. Phrase start/end are **real measured bounds**, not
   estimates. One script line = one spoken phrase; keep lines short.
3. **Word-split estimate**: inside each exact phrase, `--words` splits
   words by Bangla-aware weights (base + grapheme/syllable-ish units,
   long words longer, digits heavier, punctuation pause bonus). Word
   times are monotonic, inside the phrase, and cover it exactly — but
   they are **weighted estimates, not forced alignment**. Typical error
   is a few tenths of a second mid-phrase; phrase edges are exact.

## Limits to respect

- A naming word in the **middle** of a long phrase carries the most
  estimate error. Put naming words (app/company/object, numbers,
  লাইক/সাবস্ক্রাইব) at a phrase start when writing the script, or split
  the line so the naming word starts a phrase.
- Fast speech, swallowed syllables, and English loanwords bend the
  weights. Numbers spoken as words (তিনটা) time differently from digits.
- Silence detection can merge phrases if the voice barely pauses, or
  split on a breath. If segment count looks wrong vs line count, check
  the trim timeline before trusting the table.

## Manual refine workflow (required before render)

1. Run `scripts/sync_qc.mjs <work>/sync.json --duration <video_sec>
   --naming "মোবাইল@3.35,এনআইডি@6.47,..."` — monotonic, overlap, gaps,
   coverage, and naming-moment starts within ±0.35s.
2. **Ear-check at 1x**: play the trimmed voice, watch each naming word.
   If the visual would land early/late, nudge that word's `start` in
   sync.json/words.js and shift neighbours to keep monotonic order and
   phrase bounds. Re-run sync_qc after every nudge.
3. Scene phase boundaries (`P` array / scene timing constants) use the
   **phrase/naming starts from the refined table**, never round guesses.
4. SFX presets are placed at the same naming starts (see
   `references/sfx_presets.md`).

## Whisper / forced alignment (optional, only if the user allows install)

Checked 2026-12-30: **Whisper is NOT available** in this environment
(no `whisper`, no `faster_whisper`, no `whisper.cpp`). Do not claim
word-level alignment exists. If the user later allows installing it:

- `pip install faster-whisper` (CPU, `small` model is a sane start;
  Bangla accuracy varies — verify against the script, never trust raw
  transcript text over the known script).
- Transcribe the **trimmed** WAV with `word_timestamps=True`, then align
  the known script words to the returned word times in order; replace
  the estimated word rows, keep phrase bounds from silencedetect if
  they disagree, and still ear-check naming moments.
- Heavier alternative: Montreal Forced Aligner with a Bangla acoustic
  model — more setup, better alignment. Only with user approval.

Until then: exact phrases + weighted words + ear-refined naming moments
is the honest method, and sync_qc numbers are the evidence.
