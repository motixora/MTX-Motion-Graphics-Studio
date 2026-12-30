// MTX Master Motion Graphics Studio — VFX Library (MTXVFX)
// Deterministic, anti-blink-safe premium motion helpers.
// Every helper is a pure function of time t (seconds) / progress p (0..1):
// same t in -> same frame out, at any fps, in any render order.
// HARD ANTI-BLINK RULES baked in: flat solid colours only — NO shadowBlur,
// NO glow, NO film grain, NO twinkle/bokeh, NO alpha oscillation, NO harsh
// light/dark cuts. Motion is soft fade / slide / pop / wipe only.
// Usage:
//   <script src="vfx.js"></script>
//   var p = MTXVFX.progress(t, wordStart, 0.45);          // eased 0..1
//   MTXVFX.slideIn(ctx, t, wordStart, 0.45, {from:'left', dist:140},
//     function (ctx) { /* draw headline at its normal position */ });
//   MTXVFX.popIn(ctx, 540, 800, t, wordStart, 0.5,
//     function (ctx) { MTXReal.phone(ctx, 370, 500, 340, 680, {}); });
// Sync rule: start every effect exactly on its spoken word (sync table),
// counted objects one-by-one with staggerP. See references/vfx_guide.md.
(function (global) {
  'use strict';

  var SKY = '#2FA8E0', INK = '#1B4F9C', RED = '#E63946', GREEN = '#22A85C';
  var TRACK = '#D6E6F2';
  var CONFETTI_COLORS = ['#2FA8E0', '#E63946', '#22A85C', '#F5A623', '#1B4F9C', '#FF7A90'];

  // ---- math / easing -----------------------------------------------------
  function clamp01(v) {
    v = Number(v);
    if (!isFinite(v)) return 0;
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }
  function easeOutCubic(p) {
    p = clamp01(p);
    return 1 - Math.pow(1 - p, 3);
  }
  function easeInOutCubic(p) {
    p = clamp01(p);
    return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  }
  // Soft back-ease: gentle overshoot, max ~1.053 (never above 1.08).
  function easeOutBack(p) {
    p = clamp01(p);
    var c1 = 1.2, c3 = c1 + 1, u = p - 1;
    return 1 + c3 * u * u * u + c1 * u * u;
  }
  // Raw (uneased) 0..1 progress of t inside [start, start+dur].
  function rawP(t, start, dur) {
    if (!(dur > 0)) return t >= start ? 1 : 0;
    return clamp01((t - start) / dur);
  }
  // Eased 0..1 progress (easeOutCubic) — the default for entrances.
  function progress(t, start, dur) {
    return easeOutCubic(rawP(t, start, dur));
  }
  // Eased progress for item `index` of a one-by-one sequence:
  // item i starts at start + i*step and animates for dur.
  function staggerP(t, index, start, step, dur) {
    return progress(t, start + Math.max(0, index) * step, dur);
  }
  // Gentle zoom punch scale for a progress p: 1 -> 1.06 -> 1 (smooth sine).
  function zoomPunchP(p) {
    return 1 + 0.06 * Math.sin(Math.PI * clamp01(p));
  }

  // ---- numbers / text ------------------------------------------------------
  // Count from `from` to `to` over [start, start+dur], easeOutCubic.
  // Integer endpoints -> integer result (ready to display).
  function countUp(t, start, dur, from, to) {
    var v = from + (to - from) * progress(t, start, dur);
    if (Number.isInteger(from) && Number.isInteger(to)) return Math.round(v);
    return v;
  }
  var BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  // 1234 -> '১২৩৪'. Keeps sign, decimal point, commas and other characters.
  function banglaNum(n) {
    return String(n).replace(/[0-9]/g, function (d) { return BN_DIGITS[+d]; });
  }
  // Typewriter substring: characters revealed at cps chars/sec from `start`.
  // Grapheme-aware (Bangla যুক্তাক্ষর never split mid-cluster).
  function typing(text, t, start, cps) {
    var s = String(text == null ? '' : text);
    var rate = cps > 0 ? cps : 18;
    var count = Math.floor(Math.max(0, t - start) * rate);
    if (count <= 0) return '';
    var parts;
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      parts = Array.from(new Intl.Segmenter('bn', { granularity: 'grapheme' }).segment(s),
        function (seg) { return seg.segment; });
    } else {
      parts = Array.from(s);
    }
    return parts.slice(0, count).join('');
  }

  // ---- entrance wrappers (drawFn draws at its normal position) ------------
  // All wrappers save/restore ctx: no transform/alpha/clip state ever leaks.
  function fadeIn(ctx, t, start, dur, drawFn) {
    var p = progress(t, start, dur);
    if (p <= 0 || typeof drawFn !== 'function') return p;
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.globalAlpha *= p;
    drawFn(ctx, p);
    ctx.restore();
    return p;
  }
  // opts: { from:'left'|'right'|'top'|'bottom' (default 'left'), dist:px }
  function slideIn(ctx, t, start, dur, opts, drawFn) {
    if (typeof opts === 'function') { drawFn = opts; opts = null; }
    opts = opts || {};
    var p = progress(t, start, dur);
    if (p <= 0 || typeof drawFn !== 'function') return p;
    var dist = opts.dist != null ? opts.dist : 140;
    var off = (1 - p) * dist, dx = 0, dy = 0;
    if (opts.from === 'right') dx = off;
    else if (opts.from === 'top') dy = -off;
    else if (opts.from === 'bottom') dy = off;
    else dx = -off; // 'left'
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.globalAlpha *= Math.min(1, p * 1.6);
    ctx.translate(dx, dy);
    drawFn(ctx, p);
    ctx.restore();
    return p;
  }
  // Soft pop about (cx,cy): drawFn receives ctx already transformed about
  // the centre, so it draws at normal coordinates.
  function popIn(ctx, cx, cy, t, start, dur, drawFn) {
    var raw = rawP(t, start, dur);
    if (raw <= 0 || typeof drawFn !== 'function') return 0;
    var s = Math.max(0.001, easeOutBack(raw));
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.globalAlpha *= clamp01(raw * 1.8);
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.translate(-cx, -cy);
    drawFn(ctx, easeOutCubic(raw));
    ctx.restore();
    return easeOutCubic(raw);
  }
  // Left-to-right clip reveal of the rect (x,y,w,h) by progress p.
  function wipeReveal(ctx, x, y, w, h, p, drawFn) {
    p = clamp01(p);
    if (p <= 0 || typeof drawFn !== 'function') return p;
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.rect(x, y, w * p, h);
    ctx.clip();
    drawFn(ctx, p);
    ctx.restore();
    return p;
  }
  // Card flip about (cx,cy) by progress p: front while p<0.5, back after.
  // drawFront/drawBack get ctx transformed about the centre (draw normally)
  // plus (cx, cy, w, h) arguments for convenience.
  function cardFlip(ctx, cx, cy, w, h, p, drawFront, drawBack) {
    p = clamp01(p);
    var sx = Math.max(0.001, Math.abs(Math.cos(p * Math.PI)));
    var fn = p < 0.5 ? drawFront : drawBack;
    if (typeof fn !== 'function') return p;
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.translate(cx, cy);
    ctx.scale(sx, 1);
    ctx.translate(-cx, -cy);
    fn(ctx, cx, cy, w, h);
    ctx.restore();
    return p;
  }

  // ---- flat UI pieces --------------------------------------------------------
  function rr(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  // opts: { color, track } — continuous bar, also the anti freeze-jump motion.
  function progressBar(ctx, x, y, w, h, p, opts) {
    opts = opts || {};
    p = clamp01(p);
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.fillStyle = opts.track || TRACK;
    rr(ctx, x, y, w, h, h / 2); ctx.fill();
    if (p > 0) {
      ctx.fillStyle = opts.color || SKY;
      rr(ctx, x, y, Math.max(h, w * p), h, h / 2); ctx.fill();
    }
    ctx.restore();
    return p;
  }
  // Row of step dots centred on cx. activeP is overall progress 0..1:
  // dots fill one-by-one, the current dot grows smoothly (no blink).
  // opts: { r, spacing (or gap), color, track }
  function progressDots(ctx, cx, y, count, activeP, opts) {
    opts = opts || {};
    count = Math.max(1, Math.floor(count) || 1);
    var r = opts.r || 11;
    var spacing = opts.spacing || opts.gap || r * 3.4;
    var fill = clamp01(activeP) * count;
    var x0 = cx - ((count - 1) * spacing) / 2;
    ctx.save();
    ctx.shadowBlur = 0;
    for (var i = 0; i < count; i++) {
      var f = clamp01(fill - i);
      ctx.fillStyle = opts.track || TRACK;
      ctx.beginPath(); ctx.arc(x0 + i * spacing, y, r, 0, Math.PI * 2); ctx.fill();
      if (f > 0) {
        ctx.globalAlpha = 0.35 + 0.65 * f;
        ctx.fillStyle = opts.color || SKY;
        ctx.beginPath();
        ctx.arc(x0 + i * spacing, y, r * (0.55 + 0.55 * f), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
  }
  // Sweeping underline under a headline word. opts: { color, height }
  function underlineSweep(ctx, x, y, w, p, opts) {
    opts = opts || {};
    p = clamp01(p);
    if (p <= 0) return p;
    var h = opts.height || 9;
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.fillStyle = opts.color || RED;
    rr(ctx, x, y, Math.max(h, w * p), h, h / 2); ctx.fill();
    ctx.restore();
    return p;
  }
  // Success check: ring draws round, then the tick strokes in. opts: { color }
  function checkmark(ctx, cx, cy, r, p, opts) {
    opts = opts || {};
    p = clamp01(p);
    if (p <= 0) return p;
    var color = opts.color || GREEN;
    ctx.save();
    ctx.shadowBlur = 0;
    // soft flat disc (static colour, alpha only from p — never oscillates)
    ctx.globalAlpha = 0.14 * p;
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(1, r), 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    // ring: sweeps in over p 0..0.65
    var ringP = clamp01(p / 0.65);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, r * 0.16);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(1, r * 0.92), -Math.PI / 2,
      -Math.PI / 2 + ringP * Math.PI * 2);
    ctx.stroke();
    // tick: strokes in over p 0.45..1, two segments by length share
    var tickP = clamp01((p - 0.45) / 0.55);
    if (tickP > 0) {
      var ax = cx - r * 0.46, ay = cy + r * 0.02;
      var bx = cx - r * 0.13, by = cy + r * 0.38;
      var ex = cx + r * 0.50, ey = cy - r * 0.36;
      var l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(ex - bx, ey - by);
      var drawn = tickP * (l1 + l2);
      ctx.lineWidth = Math.max(2, r * 0.20);
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      if (drawn <= l1) {
        ctx.lineTo(ax + (bx - ax) * (drawn / l1), ay + (by - ay) * (drawn / l1));
      } else {
        ctx.lineTo(bx, by);
        var q = (drawn - l1) / l2;
        ctx.lineTo(bx + (ex - bx) * q, by + (ey - by) * q);
      }
      ctx.stroke();
    }
    ctx.restore();
    return p;
  }
  // Stamp-in red X in a circle: starts slightly large, settles to r by p=1.
  function redX(ctx, cx, cy, r, p) {
    p = clamp01(p);
    if (p <= 0) return p;
    var s = 1.35 - 0.35 * easeOutCubic(p);
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = clamp01(p * 2.5);
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.translate(-cx, -cy);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(1, r), 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = RED;
    ctx.lineWidth = Math.max(2, r * 0.17);
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(1, r * 0.92), 0, Math.PI * 2); ctx.stroke();
    var d = r * 0.42;
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(2, r * 0.20);
    ctx.beginPath();
    ctx.moveTo(cx - d, cy - d); ctx.lineTo(cx + d, cy + d);
    ctx.moveTo(cx + d, cy - d); ctx.lineTo(cx - d, cy + d);
    ctx.stroke();
    ctx.restore();
    return p;
  }

  // ---- confetti (seeded, deterministic, flat — no glow/twinkle) ------------
  function mulberry32(seed) {
    var a = (seed == null ? 717171 : seed) >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // Burst from (cx,cy) at time `start`: flat rects/circles on gravity arcs,
  // fading out at the end of their life. opts: { seed, count, spread,
  // duration } — spread = horizontal speed scale in px/s (default 420;
  // a value <=3 is treated as a multiplier of 420).
  function confetti(ctx, cx, cy, t, start, opts) {
    opts = opts || {};
    var life = opts.duration > 0 ? opts.duration : 1.7;
    var age = t - start;
    if (age < 0 || age > life) return;
    var count = Math.max(1, Math.floor(opts.count || 90));
    var spread = opts.spread != null ? opts.spread : 420;
    if (spread > 0 && spread <= 3) spread *= 420;
    var rand = mulberry32(opts.seed);
    var fade = age > life * 0.62 ? clamp01((life - age) / (life * 0.38)) : 1;
    ctx.save();
    ctx.shadowBlur = 0;
    for (var i = 0; i < count; i++) {
      var vx = (rand() * 2 - 1) * spread;
      var vy = -(240 + rand() * 400);
      var size = 8 + rand() * 9;
      var rot0 = rand() * Math.PI * 2;
      var spin = (rand() * 2 - 1) * 7;
      var color = CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)];
      var circle = rand() < 0.35;
      var x = cx + vx * age;
      var y = cy + vy * age + 0.5 * 880 * age * age;
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.rotate(rot0 + spin * age);
      if (circle) {
        ctx.beginPath(); ctx.arc(0, 0, size * 0.42, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillRect(-size / 2, -size * 0.30, size, size * 0.60);
      }
      ctx.restore();
    }
    ctx.restore();
  }

  var MTXVFX = {
    clamp01: clamp01,
    easeOutCubic: easeOutCubic,
    easeInOutCubic: easeInOutCubic,
    easeOutBack: easeOutBack,
    progress: progress,
    fadeIn: fadeIn,
    slideIn: slideIn,
    popIn: popIn,
    countUp: countUp,
    banglaNum: banglaNum,
    progressBar: progressBar,
    progressDots: progressDots,
    wipeReveal: wipeReveal,
    staggerP: staggerP,
    confetti: confetti,
    checkmark: checkmark,
    redX: redX,
    underlineSweep: underlineSweep,
    zoomPunchP: zoomPunchP,
    cardFlip: cardFlip,
    typing: typing
  };

  global.MTXVFX = MTXVFX;
  if (typeof module !== 'undefined' && module.exports) module.exports = MTXVFX;
})(typeof window !== 'undefined' ? window : globalThis);
