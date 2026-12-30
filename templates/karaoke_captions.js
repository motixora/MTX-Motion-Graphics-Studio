// MTX Master Motion Graphics Studio v1.3.0 — Karaoke Captions (9:16 Shorts)
// Word-by-word highlight from REAL word timings. Hard rules:
//   NO background box, NO shadow/halo, Bangla font first, text inside frame.
// Usage:
//   <script src="karaoke_captions.js"></script>
//   MTXKaraoke.draw(ctx, words, t, {x:540, y:1500, maxWidth:920, fontSize:64});
// words = [{w:'প্রথম', start:0.00, end:0.32}, ...]  (seconds, from sync table)
// Colours: spoken = ink, current word = red (or sky), upcoming = soft grey-blue.
(function (global) {
  'use strict';
  var FONT = '"Noto Sans Bengali","Hind Siliguri",sans-serif';

  function layout(ctx, words, maxWidth, fontSize) {
    ctx.font = '800 ' + fontSize + 'px ' + FONT;
    var space = ctx.measureText(' ').width;
    var lines = [], line = [], lineW = 0;
    words.forEach(function (word) {
      var w = ctx.measureText(word.w).width;
      if (line.length && lineW + space + w > maxWidth) {
        lines.push({ items: line, width: lineW });
        line = []; lineW = 0;
      }
      line.push({ word: word, w: w });
      lineW += (line.length > 1 ? space : 0) + w;
    });
    if (line.length) lines.push({ items: line, width: lineW });
    return { lines: lines, space: space };
  }

  // Draws centred karaoke caption block; (x,y) = centre of first line.
  // Returns total block height in px.
  function draw(ctx, words, t, opts) {
    opts = opts || {};
    var fontSize = opts.fontSize || 64;
    var maxWidth = opts.maxWidth || 920;
    var lineH = fontSize * (opts.lineHeight || 1.35);
    var colSpoken = opts.spoken || '#1B4F9C';
    var colCurrent = opts.current || '#E63946';
    var colUpcoming = opts.upcoming || '#7E97B4';
    var laid = layout(ctx, words, maxWidth, fontSize);
    ctx.save();
    ctx.font = '800 ' + fontSize + 'px ' + FONT;
    ctx.textBaseline = 'middle';
    ctx.shadowBlur = 0; // hard rule: never a caption shadow
    laid.lines.forEach(function (line, li) {
      var cx = (opts.x || 540) - line.width / 2;
      var cy = (opts.y || 1500) + li * lineH;
      line.items.forEach(function (item) {
        var w = item.word;
        ctx.fillStyle = t >= w.end ? colSpoken : (t >= w.start ? colCurrent : colUpcoming);
        ctx.textAlign = 'left';
        ctx.fillText(w.w, cx, cy);
        cx += item.w + laid.space;
      });
    });
    ctx.restore();
    return laid.lines.length * lineH;
  }

  // Split a phrase + [start,end] into evenly timed words ONLY as a last resort;
  // real word timing (forced alignment / silence map) is the rule — see SKILL.md §4.
  function wordsFromPhrase(phrase, start, end) {
    var parts = phrase.trim().split(/\s+/);
    var step = (end - start) / parts.length;
    return parts.map(function (w, i) {
      return { w: w, start: start + i * step, end: start + (i + 1) * step };
    });
  }

  global.MTXKaraoke = { draw: draw, wordsFromPhrase: wordsFromPhrase };
})(typeof window !== 'undefined' ? window : globalThis);
