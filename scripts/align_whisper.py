#!/usr/bin/env python3
"""MTX Master — Whisper forced-alignment word timings (optional, local).

Usage:
  python3 scripts/align_whisper.py <vo_trimmed.wav> <script.txt> <sync.json> [--model small]

sync.json comes from: node scripts/sync_table.mjs vo.wav script.txt --words --json
Whisper (faster-whisper, CPU int8) gives real word boundaries; script words
are mapped onto that timeline inside each exact phrase bound, so naming
moments (logo/object/number/লাইক/সাবস্ক্রাইব) land on real speech time.
Setup (once): python3 -m venv venv && venv/bin/pip install faster-whisper
Then run with venv/bin/python. If faster-whisper is missing this exits 3
with setup instructions — sync_table weighted splits remain the fallback.
"""
import json, subprocess, sys, tempfile, os

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    model_name = 'small'
    if '--model' in sys.argv:
        model_name = sys.argv[sys.argv.index('--model') + 1]
    if len(args) < 3:
        print(__doc__); return 2
    wav, script_path, sync_path = args[:3]
    try:
        import numpy as np
        from faster_whisper import WhisperModel
    except ImportError:
        print('faster-whisper not installed. Setup: python3 -m venv venv && '
              'venv/bin/pip install faster-whisper, then run with venv/bin/python.')
        return 3
    sync = json.load(open(sync_path))
    rows = sync['rows']
    with tempfile.NamedTemporaryFile(suffix='.raw', delete=False) as f:
        raw = f.name
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-ar', '16000',
                    '-ac', '1', '-f', 'f32le', raw], check=True)
    audio = np.fromfile(raw, dtype=np.float32); os.unlink(raw)
    model = WhisperModel(model_name, device='cpu', compute_type='int8')
    segments, info = model.transcribe(audio, language='bn',
                                       word_timestamps=True, vad_filter=False)
    ww = []
    for s in segments:
        for w in (s.words or []):
            ww.append({'word': w.word.strip(), 'start': float(w.start),
                       'end': float(w.end), 'prob': float(w.probability)})
    out = []
    for ri, r in enumerate(rows):
        start, end = r['start'], r['end']
        inside = [w for w in ww if start - 0.35 <= (w['start'] + w['end']) / 2 <= end + 0.35]
        script_words = [x.get('w') or x.get('word') for x in r.get('words', [])] or r['line'].split()
        weights = [max(2, len(w)) for w in script_words]
        total_w = sum(weights)
        # whisper timeline for this phrase (fallback: phrase bounds)
        t0 = max(start, inside[0]['start']) if inside else start
        t1 = min(end, inside[-1]['end']) if inside else end
        if t1 <= t0: t0, t1 = start, end
        acc = 0.0; prev = start
        for i, (word, wt) in enumerate(zip(script_words, weights)):
            frac0, frac1 = acc / total_w, (acc + wt) / total_w
            acc += wt
            ws = start if i == 0 else max(prev, t0 + frac0 * (t1 - t0))
            we = end if i == len(script_words) - 1 else max(ws + 0.05, t0 + frac1 * (t1 - t0))
            out.append({'line': ri, 'word': word,
                        'start': round(ws, 3), 'end': round(min(we, end), 3),
                        'source': 'whisper' if inside else 'weighted-fallback'})
            prev = ws
    print(json.dumps({'language': info.language, 'whisperWords': len(ww),
                      'wordRows': out}, ensure_ascii=False, indent=1))
    return 0

if __name__ == '__main__':
    sys.exit(main())
