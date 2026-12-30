// MTX Master Motion Graphics Studio — Realistic Object Library
// Ready canvas drawing functions for the Realistic Object Rule:
// নাম নিলেই বাস্তব version (mobile / NID / SIM / bank card / taka / YouTube buttons).
// Anti-blink safe: flat static shading only — no shadowBlur, no glow, no grain,
// no animated shine. Personal data is always masked/sample.
// Usage: <script src="realistic_objects.js"></script> then MTXReal.phone(ctx,...)
// All coordinates are top-left x,y + width w (+height h where needed).
// NOTE: drawn-realistic, not photographic — proportions, UI chrome, labels and
// masking read as the real object at video size; it is not a photo asset.
(function (global) {
  'use strict';
  var FONT = '"Noto Sans Bengali","Hind Siliguri",sans-serif';
  var INK = '#1B4F9C', SKY = '#2FA8E0', RED = '#E63946';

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
  function txt(ctx, s, x, y, size, color, weight, align) {
    ctx.fillStyle = color;
    ctx.font = (weight || 700) + ' ' + size + 'px ' + FONT;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(s, x, y);
  }
  function fitSize(ctx, s, maxW, size, weight) {
    ctx.font = (weight || 800) + ' ' + size + 'px ' + FONT;
    while (ctx.measureText(s).width > maxW && size > 8) {
      size -= 1; ctx.font = (weight || 800) + ' ' + size + 'px ' + FONT;
    }
    return size;
  }
  // Word-wrap (space based; Bangla words stay whole). Returns lines[].
  function wrap(ctx, s, maxW, size, weight) {
    ctx.font = (weight || 700) + ' ' + size + 'px ' + FONT;
    var words = String(s).split(/\s+/), lines = [], cur = '';
    words.forEach(function (wd) {
      var test = cur ? cur + ' ' + wd : wd;
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = wd; }
      else cur = test;
    });
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
  }
  function chip(ctx, x, y, w, h) {
    // gold contact chip (SIM / card) with contact pads
    ctx.fillStyle = '#E8B93C'; rr(ctx, x, y, w, h, h * 0.18); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.28)'; rr(ctx, x, y, w, h * 0.42, h * 0.18); ctx.fill();
    ctx.strokeStyle = '#A97A08'; ctx.lineWidth = Math.max(1.5, h * 0.045);
    rr(ctx, x, y, w, h, h * 0.18); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.34); ctx.lineTo(x + w * 0.30, y + h * 0.34);
    ctx.lineTo(x + w * 0.30, y + h * 0.66); ctx.lineTo(x, y + h * 0.66);
    ctx.moveTo(x + w, y + h * 0.34); ctx.lineTo(x + w * 0.70, y + h * 0.34);
    ctx.lineTo(x + w * 0.70, y + h * 0.66); ctx.lineTo(x + w, y + h * 0.66);
    ctx.moveTo(x + w * 0.30, y + h * 0.5); ctx.lineTo(x + w * 0.70, y + h * 0.5);
    ctx.moveTo(x + w * 0.5, y); ctx.lineTo(x + w * 0.5, y + h * 0.34);
    ctx.moveTo(x + w * 0.5, y + h * 0.66); ctx.lineTo(x + w * 0.5, y + h);
    ctx.stroke();
  }
  // Small vector glyphs so app/settings icons read as real UI, not emoji.
  function glyph(ctx, kind, cx, cy, s, color) {
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color;
    ctx.lineWidth = Math.max(1.6, s * 0.11);
    if (kind === 'gear') ctx.lineWidth = Math.max(2.4, s * 0.20); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var u = s / 2;
    if (kind === 'phone') { // classic handset: thick arc + angled earpieces
      ctx.translate(cx, cy); ctx.rotate(-0.62); ctx.translate(-cx, -cy);
      ctx.lineWidth = Math.max(2.2, s * 0.20);
      ctx.beginPath(); ctx.arc(cx, cy + u * 0.30, u * 0.68, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      [-1, 1].forEach(function (sgn) {
        ctx.save();
        ctx.translate(cx + sgn * u * 0.66, cy - u * 0.02);
        ctx.rotate(sgn * -0.55);
        rr(ctx, -u * 0.20, -u * 0.34, u * 0.40, u * 0.68, u * 0.15); ctx.fill();
        ctx.restore();
      });
    } else if (kind === 'sms') {
      rr(ctx, cx - u * 0.85, cy - u * 0.62, u * 1.7, u * 1.15, u * 0.3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - u * 0.4, cy + u * 0.5); ctx.lineTo(cx - u * 0.55, cy + u * 0.95); ctx.lineTo(cx + u * 0.05, cy + u * 0.52); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.18)';
      [-0.42, 0, 0.42].forEach(function (o) { ctx.beginPath(); ctx.arc(cx + u * o, cy - u * 0.05, u * 0.11, 0, 7); ctx.fill(); });
    } else if (kind === 'play') {
      ctx.beginPath(); ctx.moveTo(cx - u * 0.42, cy - u * 0.62); ctx.lineTo(cx + u * 0.68, cy); ctx.lineTo(cx - u * 0.42, cy + u * 0.62); ctx.closePath(); ctx.fill();
    } else if (kind === 'camera') {
      rr(ctx, cx - u * 0.9, cy - u * 0.55, u * 1.8, u * 1.2, u * 0.22); ctx.fill();
      rr(ctx, cx - u * 0.32, cy - u * 0.82, u * 0.64, u * 0.3, u * 0.1); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.arc(cx, cy + u * 0.05, u * 0.38, 0, 7); ctx.fill();
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(cx, cy + u * 0.05, u * 0.18, 0, 7); ctx.fill();
    } else if (kind === 'gear') {
      for (var i = 0; i < 8; i++) {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * Math.PI / 4);
        rr(ctx, -u * 0.16, -u * 0.92, u * 0.32, u * 0.42, u * 0.08); ctx.fill();
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.62, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.arc(cx, cy, u * 0.28, 0, 7); ctx.fill();
    } else if (kind === 'photo') {
      rr(ctx, cx - u * 0.85, cy - u * 0.7, u * 1.7, u * 1.4, u * 0.18); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + u * 0.38, cy - u * 0.3, u * 0.17, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - u * 0.7, cy + u * 0.55); ctx.lineTo(cx - u * 0.15, cy - u * 0.05);
      ctx.lineTo(cx + u * 0.25, cy + u * 0.3); ctx.lineTo(cx + u * 0.45, cy + u * 0.08); ctx.lineTo(cx + u * 0.7, cy + u * 0.55); ctx.closePath(); ctx.fill();
    } else if (kind === 'music') {
      ctx.beginPath(); ctx.moveTo(cx + u * 0.45, cy - u * 0.85); ctx.lineTo(cx + u * 0.45, cy + u * 0.45); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + u * 0.45, cy - u * 0.85); ctx.quadraticCurveTo(cx + u * 0.95, cy - u * 0.6, cx + u * 0.8, cy - u * 0.1); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + u * 0.12, cy + u * 0.55, u * 0.36, u * 0.26, -0.35, 0, 7); ctx.fill();
    } else if (kind === 'globe') {
      ctx.beginPath(); ctx.arc(cx, cy, u * 0.8, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx, cy, u * 0.36, u * 0.8, 0, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - u * 0.8, cy); ctx.lineTo(cx + u * 0.8, cy); ctx.stroke();
    } else if (kind === 'wifi') {
      [0.85, 0.58, 0.32].forEach(function (r) {
        ctx.beginPath(); ctx.arc(cx, cy + u * 0.55, u * r, Math.PI * 1.22, Math.PI * 1.78); ctx.stroke();
      });
      ctx.beginPath(); ctx.arc(cx, cy + u * 0.55, u * 0.12, 0, 7); ctx.fill();
    } else if (kind === 'sim') {
      ctx.beginPath();
      ctx.moveTo(cx - u * 0.35, cy - u * 0.85); ctx.lineTo(cx + u * 0.65, cy - u * 0.85);
      ctx.lineTo(cx + u * 0.65, cy + u * 0.85); ctx.lineTo(cx - u * 0.65, cy + u * 0.85);
      ctx.lineTo(cx - u * 0.65, cy - u * 0.5); ctx.closePath(); ctx.stroke();
      rr(ctx, cx - u * 0.32, cy - u * 0.25, u * 0.64, u * 0.55, u * 0.1); ctx.fill();
    } else if (kind === 'battery') {
      rr(ctx, cx - u * 0.9, cy - u * 0.45, u * 1.55, u * 0.9, u * 0.16); ctx.stroke();
      ctx.fillRect(cx + u * 0.7, cy - u * 0.2, u * 0.18, u * 0.4);
      ctx.fillRect(cx - u * 0.72, cy - u * 0.28, u * 0.95, u * 0.56);
    } else if (kind === 'bluetooth') {
      ctx.beginPath();
      ctx.moveTo(cx - u * 0.35, cy - u * 0.45); ctx.lineTo(cx + u * 0.4, cy + u * 0.3);
      ctx.lineTo(cx, cy + u * 0.68); ctx.lineTo(cx, cy - u * 0.68);
      ctx.lineTo(cx + u * 0.4, cy - u * 0.3); ctx.lineTo(cx - u * 0.35, cy + u * 0.45);
      ctx.stroke();
    } else if (kind === 'data') { // up/down arrows
      ctx.beginPath(); ctx.moveTo(cx - u * 0.4, cy + u * 0.7); ctx.lineTo(cx - u * 0.4, cy - u * 0.55);
      ctx.moveTo(cx - u * 0.75, cy - u * 0.2); ctx.lineTo(cx - u * 0.4, cy - u * 0.62); ctx.lineTo(cx - u * 0.05, cy - u * 0.2);
      ctx.moveTo(cx + u * 0.4, cy - u * 0.7); ctx.lineTo(cx + u * 0.4, cy + u * 0.55);
      ctx.moveTo(cx + u * 0.05, cy + u * 0.2); ctx.lineTo(cx + u * 0.4, cy + u * 0.62); ctx.lineTo(cx + u * 0.75, cy + u * 0.2); ctx.stroke();
    } else { // generic dot-grid (Apps)
      [-0.45, 0, 0.45].forEach(function (ox) {
        [-0.45, 0, 0.45].forEach(function (oy) {
          ctx.beginPath(); ctx.arc(cx + u * ox, cy + u * oy, u * 0.13, 0, 7); ctx.fill();
        });
      });
    }
    ctx.restore();
  }

  // ---- Realistic mobile phone -------------------------------------------
  // opts: { time:'৯:৪১', ui:'home'|'dialer'|'sms'|'settings', title, accent,
  //         number, messages[], rows[], apps[[glyph,color,label]...] }
  function phone(ctx, x, y, w, h, opts) {
    opts = opts || {};
    var accent = opts.accent || SKY;
    // side buttons (volume rocker + power), proud of the frame
    ctx.fillStyle = '#3A4356';
    rr(ctx, x + w - 1, y + h * 0.19, 5, h * 0.10, 2); ctx.fill();
    rr(ctx, x + w - 1, y + h * 0.315, 5, h * 0.065, 2); ctx.fill();
    rr(ctx, x - 4, y + h * 0.22, 5, h * 0.05, 2); ctx.fill();
    // body / bezel with a thin metal edge line
    ctx.fillStyle = '#141A26'; rr(ctx, x, y, w, h, w * 0.11); ctx.fill();
    ctx.strokeStyle = '#5A6B84'; ctx.lineWidth = 2; rr(ctx, x + 1, y + 1, w - 2, h - 2, w * 0.105); ctx.stroke();
    // screen
    var b = w * 0.033, sx = x + b, sy = y + b, sw = w - 2 * b, sh = h - 2 * b;
    ctx.save(); rr(ctx, sx, sy, sw, sh, w * 0.085); ctx.clip();
    ctx.fillStyle = '#F4F9FE'; ctx.fillRect(sx, sy, sw, sh);
    // status bar: time left; 4G + signal + wifi + battery right, baseline-aligned
    var sbH = sh * 0.052;
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(sx, sy, sw, sbH);
    var timeStr = opts.time || '৯:৪১';
    txt(ctx, timeStr, sx + sw * 0.055, sy + sbH * 0.54,
      fitSize(ctx, timeStr, sw * 0.24, sw * 0.052, 700), '#1A2433', 700);
    var baseY = sy + sbH * 0.72; // common baseline for right-side icons
    txt(ctx, '4G', sx + sw * 0.665, sy + sbH * 0.54, sw * 0.042, '#1A2433', 800, 'center');
    ctx.fillStyle = '#1A2433';
    for (var i = 0; i < 4; i++) {
      var bh = sbH * (0.22 + i * 0.16);
      ctx.fillRect(sx + sw * 0.705 + i * sw * 0.032, baseY - bh, sw * 0.021, bh);
    }
    glyph(ctx, 'wifi', sx + sw * 0.865, sy + sbH * 0.30, sw * 0.055, '#1A2433');
    // battery: shell + nub + 72% fill, clear of the screen edge
    var batW = sw * 0.085, batH = sbH * 0.44, batX = sx + sw * 0.895, batY = baseY - batH;
    ctx.strokeStyle = '#1A2433'; ctx.lineWidth = 1.6;
    rr(ctx, batX, batY, batW, batH, 3); ctx.stroke();
    ctx.fillStyle = '#1A2433';
    ctx.fillRect(batX + batW + 1.5, batY + batH * 0.3, 2.5, batH * 0.4);
    ctx.fillRect(batX + 2, batY + 2, (batW - 4) * 0.72, batH - 4);
    // punch-hole camera (centred, clear of status icons)
    ctx.fillStyle = '#141A26';
    ctx.beginPath(); ctx.arc(sx + sw / 2, sy + sbH * 0.52, sw * 0.024, 0, 7); ctx.fill();
    ctx.fillStyle = '#33587F';
    ctx.beginPath(); ctx.arc(sx + sw / 2, sy + sbH * 0.52, sw * 0.010, 0, 7); ctx.fill();

    var top = sy + sbH;
    if (opts.ui === 'dialer') {
      // contact header: avatar, masked number (auto-fit), caption
      ctx.fillStyle = '#DCEBF7'; ctx.beginPath(); ctx.arc(sx + sw / 2, top + sh * 0.065, sw * 0.075, 0, 7); ctx.fill();
      ctx.fillStyle = '#8FA9C4';
      ctx.beginPath(); ctx.arc(sx + sw / 2, top + sh * 0.052, sw * 0.032, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(sx + sw / 2, top + sh * 0.115, sw * 0.055, Math.PI, 0); ctx.fill();
      var num = opts.number || '017XX-XXXXXX';
      txt(ctx, num, sx + sw / 2, top + sh * 0.165, fitSize(ctx, num, sw * 0.88, sw * 0.082), INK, 800, 'center');
      txt(ctx, opts.title || 'মোবাইল নম্বর', sx + sw / 2, top + sh * 0.212, sw * 0.046, '#7A8CA3', 700, 'center');
      var keys = [['১',''],['২','ABC'],['৩','DEF'],['৪','GHI'],['৫','JKL'],['৬','MNO'],
                  ['৭','PQRS'],['৮','TUV'],['৯','WXYZ'],['*',''],['০','+'],['#','']];
      keys.forEach(function (k, idx) {
        var kx = sx + sw * (0.22 + (idx % 3) * 0.28), ky = top + sh * (0.305 + Math.floor(idx / 3) * 0.122);
        ctx.fillStyle = '#EAF3FC'; ctx.beginPath(); ctx.arc(kx, ky, sw * 0.102, 0, 7); ctx.fill();
        txt(ctx, k[0], kx, ky - (k[1] ? sh * 0.012 : 0), sw * 0.078, INK, 800, 'center');
        if (k[1]) txt(ctx, k[1], kx, ky + sh * 0.026, sw * 0.030, '#8AA2BC', 700, 'center');
      });
      // call button + backspace, same row
      ctx.fillStyle = '#22A85C'; ctx.beginPath(); ctx.arc(sx + sw / 2, top + sh * 0.845, sw * 0.105, 0, 7); ctx.fill();
      glyph(ctx, 'phone', sx + sw / 2, top + sh * 0.845, sw * 0.115, '#fff');
      (function () { // backspace key: pentagon outline + X (font glyph unreliable)
        var bx2 = sx + sw * 0.78, by2 = top + sh * 0.845, bs = sw * 0.052;
        ctx.strokeStyle = '#7A8CA3'; ctx.lineWidth = Math.max(2, sw * 0.008); ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(bx2 - bs * 1.25, by2); ctx.lineTo(bx2 - bs * 0.55, by2 - bs * 0.78);
        ctx.lineTo(bx2 + bs * 1.15, by2 - bs * 0.78); ctx.lineTo(bx2 + bs * 1.15, by2 + bs * 0.78);
        ctx.lineTo(bx2 - bs * 0.55, by2 + bs * 0.78); ctx.closePath(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(bx2 - bs * 0.05, by2 - bs * 0.38); ctx.lineTo(bx2 + bs * 0.65, by2 + bs * 0.38);
        ctx.moveTo(bx2 + bs * 0.65, by2 - bs * 0.38); ctx.lineTo(bx2 - bs * 0.05, by2 + bs * 0.38);
        ctx.stroke();
      })();
    } else if (opts.ui === 'sms') {
      // app bar: back chevron, avatar, title + subtitle
      ctx.fillStyle = accent; ctx.fillRect(sx, top, sw, sh * 0.088);
      txt(ctx, '‹', sx + sw * 0.055, top + sh * 0.045, sw * 0.09, '#fff', 700, 'center');
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.beginPath(); ctx.arc(sx + sw * 0.155, top + sh * 0.044, sw * 0.052, 0, 7); ctx.fill();
      glyph(ctx, 'sms', sx + sw * 0.155, top + sh * 0.044, sw * 0.062, accent);
      var ttl = opts.title || 'Messages';
      txt(ctx, ttl, sx + sw * 0.235, top + sh * 0.033, fitSize(ctx, ttl, sw * 0.62, sw * 0.062), '#fff', 800);
      txt(ctx, opts.subtitle || '017XX-XXXXXX', sx + sw * 0.235, top + sh * 0.066, sw * 0.042, 'rgba(255,255,255,.85)', 700);
      // bubbles: measured wrap, auto height, incoming left / reply right
      var msgs = opts.messages || ['আপনার OTP: ******', 'কারো সাথে শেয়ার করবেন না'];
      ctx.fillStyle = '#E1EAF3'; rr(ctx, sx + sw * 0.40, top + sh * 0.112, sw * 0.20, sh * 0.034, sh * 0.017); ctx.fill();
      txt(ctx, 'আজ', sx + sw * 0.50, top + sh * 0.130, sw * 0.042, '#7A8CA3', 700, 'center');
      var my = top + sh * 0.172, fSize = sw * 0.056, padX = sw * 0.045, lineH = fSize * 1.45;
      msgs.forEach(function (m, idx) {
        var mine = idx % 2 === 1 && msgs.length > 2 ? true : false;
        var lines = wrap(ctx, m, sw * 0.66, fSize, 700);
        var bw = 0;
        ctx.font = '700 ' + fSize + 'px ' + FONT;
        lines.forEach(function (ln) { bw = Math.max(bw, ctx.measureText(ln).width); });
        bw += padX * 2;
        var bh2 = lines.length * lineH + sh * 0.035;
        var bx = mine ? sx + sw * 0.94 - bw : sx + sw * 0.06;
        ctx.fillStyle = mine ? '#D8F0E0' : '#FFFFFF';
        rr(ctx, bx, my, bw, bh2, sw * 0.04); ctx.fill();
        ctx.strokeStyle = '#DCE6F0'; ctx.lineWidth = 1.4; rr(ctx, bx, my, bw, bh2, sw * 0.04); ctx.stroke();
        lines.forEach(function (ln, li) {
          txt(ctx, ln, bx + padX, my + sh * 0.0175 + lineH * (li + 0.5), fSize, '#22303F', 700);
        });
        txt(ctx, idx === 0 ? '৯:৪১ AM' : '৯:৪২ AM', bx + bw, my + bh2 + sh * 0.020, sw * 0.036, '#9DB0C4', 700, 'right');
        my += bh2 + sh * 0.055;
      });
      // input bar pinned above home indicator
      var iy = sy + sh * 0.885;
      ctx.fillStyle = '#FFFFFF'; rr(ctx, sx + sw * 0.05, iy, sw * 0.74, sh * 0.055, sh * 0.027); ctx.fill();
      ctx.strokeStyle = '#D5E1EE'; ctx.lineWidth = 1.5; rr(ctx, sx + sw * 0.05, iy, sw * 0.74, sh * 0.055, sh * 0.027); ctx.stroke();
      txt(ctx, 'মেসেজ লিখুন…', sx + sw * 0.11, iy + sh * 0.028, sw * 0.05, '#9DB0C4', 700);
      ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(sx + sw * 0.885, iy + sh * 0.0275, sw * 0.062, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.moveTo(sx + sw * 0.858, iy + sh * 0.0275); ctx.lineTo(sx + sw * 0.915, iy + sh * 0.012);
      ctx.lineTo(sx + sw * 0.898, iy + sh * 0.045); ctx.lineTo(sx + sw * 0.885, iy + sh * 0.032);
      ctx.closePath(); ctx.fill();
    } else if (opts.ui === 'settings') {
      txt(ctx, opts.title || 'Settings', sx + sw * 0.07, top + sh * 0.052, sw * 0.082, INK, 800);
      // search pill
      ctx.fillStyle = '#E9F1F9'; rr(ctx, sx + sw * 0.05, top + sh * 0.095, sw * 0.9, sh * 0.05, sh * 0.025); ctx.fill();
      ctx.strokeStyle = '#8AA2BC'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(sx + sw * 0.115, top + sh * 0.118, sw * 0.026, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx + sw * 0.135, top + sh * 0.132); ctx.lineTo(sx + sw * 0.155, top + sh * 0.145); ctx.stroke();
      txt(ctx, 'Search settings', sx + sw * 0.185, top + sh * 0.121, sw * 0.05, '#8AA2BC', 700);
      var meta = {
        'Wi-Fi': ['wifi', SKY, 'সংযুক্ত', true], 'Mobile data': ['data', '#22A85C', '4G চালু', true],
        'SIM cards': ['sim', '#F5A623', '017XX-XXXXXX', null], 'Battery': ['battery', RED, '৭২%', null],
        'Bluetooth': ['bluetooth', '#7B61C9', 'বন্ধ', false], 'Display': ['photo', '#12A5A0', 'উজ্জ্বলতা', null]
      };
      var rows = opts.rows || ['Wi-Fi', 'Mobile data', 'SIM cards', 'Battery', 'Bluetooth', 'Display'];
      rows.slice(0, 6).forEach(function (r, idx) {
        var m = meta[r] || ['apps', [SKY, '#22A85C', '#F5A623', RED][idx % 4], '', null];
        var ry = top + sh * (0.175 + idx * 0.122), rh = sh * 0.102;
        ctx.fillStyle = '#fff'; rr(ctx, sx + sw * 0.05, ry, sw * 0.9, rh, sw * 0.04); ctx.fill();
        ctx.strokeStyle = '#E1EAF3'; ctx.lineWidth = 1.3; rr(ctx, sx + sw * 0.05, ry, sw * 0.9, rh, sw * 0.04); ctx.stroke();
        ctx.fillStyle = m[1]; rr(ctx, sx + sw * 0.09, ry + rh * 0.18, sw * 0.13, rh * 0.64, sw * 0.035); ctx.fill();
        glyph(ctx, m[0], sx + sw * 0.155, ry + rh * 0.5, sw * 0.082, '#fff');
        txt(ctx, r, sx + sw * 0.26, ry + rh * (m[2] ? 0.36 : 0.52),
          fitSize(ctx, r, sw * 0.42, sw * 0.058, 700), '#22303F', 700);
        if (m[2]) txt(ctx, m[2], sx + sw * 0.26, ry + rh * 0.72, sw * 0.044, '#8AA2BC', 700);
        if (m[3] !== null) { // toggle switch
          var tw = sw * 0.13, th = rh * 0.34, tx = sx + sw * 0.79, ty = ry + rh * 0.33;
          ctx.fillStyle = m[3] ? '#22A85C' : '#C6D3E0'; rr(ctx, tx, ty, tw, th, th / 2); ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.arc(tx + (m[3] ? tw - th / 2 : th / 2), ty + th / 2, th * 0.38, 0, 7); ctx.fill();
        } else {
          txt(ctx, '›', sx + sw * 0.90, ry + rh * 0.5, sw * 0.085, '#B3C2D4', 700, 'center');
        }
      });
    } else { // home screen: clock widget + app grid + dock
      ctx.fillStyle = '#E3F0FB'; ctx.fillRect(sx, top, sw, sh * 0.90);
      // clock widget card
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      rr(ctx, sx + sw * 0.045, top + sh * 0.022, sw * 0.91, sh * 0.155, sw * 0.05); ctx.fill();
      txt(ctx, opts.time || '৯:৪১', sx + sw * 0.09, top + sh * 0.085, sw * 0.13, INK, 800);
      txt(ctx, opts.date || 'বুধবার, ৩০ ডিসেম্বর', sx + sw * 0.09, top + sh * 0.148, sw * 0.05, '#5B7FA3', 700);
      var apps = opts.apps || [
        ['phone', '#22A85C', 'Phone'], ['sms', SKY, 'SMS'], ['play', RED, 'YouTube'], ['camera', '#7B61C9', 'Camera'],
        ['gear', '#5B6B82', 'Settings'], ['photo', '#F5A623', 'Gallery'], ['music', '#E24E8A', 'Music'], ['globe', '#12A5A0', 'Browser'],
        ['wifi', INK, 'Wi-Fi'], ['sim', '#F26522', 'SIM'], ['battery', '#2E9E6B', 'Battery'], ['apps', '#44546A', 'Apps']];
      var cols = apps.length > 9 ? 4 : 3;
      var cellW = sw * 0.92 / cols, iconS = cellW * 0.66;
      apps.forEach(function (a, idx) {
        var cx = sx + sw * 0.04 + cellW * ((idx % cols) + 0.5);
        var ay = top + sh * (0.205 + Math.floor(idx / cols) * 0.165);
        ctx.fillStyle = a[1]; rr(ctx, cx - iconS / 2, ay, iconS, iconS, iconS * 0.26); ctx.fill();
        glyph(ctx, a[0], cx, ay + iconS / 2, iconS * 0.62, '#fff');
        if (a[2] === 'SMS') { // unread badge
          ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(cx + iconS * 0.42, ay + iconS * 0.06, iconS * 0.17, 0, 7); ctx.fill();
          txt(ctx, '২', cx + iconS * 0.42, ay + iconS * 0.07, iconS * 0.22, '#fff', 800, 'center');
        }
        txt(ctx, a[2], cx, ay + iconS + sh * 0.024,
          fitSize(ctx, a[2], cellW * 0.96, sw * 0.042, 700), '#33465E', 700, 'center');
      });
      // dock
      var dockY = sy + sh * 0.855;
      ctx.fillStyle = 'rgba(255,255,255,.88)'; rr(ctx, sx + sw * 0.045, dockY, sw * 0.91, sh * 0.088, sw * 0.055); ctx.fill();
      [['phone', '#22A85C'], ['sms', SKY], ['globe', '#12A5A0'], ['camera', '#7B61C9']].forEach(function (d, idx) {
        var cx = sx + sw * (0.165 + idx * 0.223), s2 = sw * 0.145;
        ctx.fillStyle = d[1]; rr(ctx, cx - s2 / 2, dockY + sh * 0.014, s2, s2, s2 * 0.26); ctx.fill();
        glyph(ctx, d[0], cx, dockY + sh * 0.014 + s2 / 2, s2 * 0.62, '#fff');
      });
    }
    // home indicator
    ctx.fillStyle = '#B9C9DA'; rr(ctx, sx + sw * 0.36, sy + sh * 0.972, sw * 0.28, Math.max(3, sh * 0.008), 4); ctx.fill();
    ctx.restore();
    return { screen: { x: sx, y: sy, w: sw, h: sh } };
  }

  // ---- NID / smart card (fake sample, masked) ---------------------------
  function nidCard(ctx, x, y, w, opts) {
    opts = opts || {};
    var h = w * 0.63;
    ctx.fillStyle = '#F2F8F0'; rr(ctx, x, y, w, h, w * 0.045); ctx.fill();
    ctx.save(); rr(ctx, x, y, w, h, w * 0.045); ctx.clip();
    ctx.fillStyle = '#1E7A46'; ctx.fillRect(x, y, w, h * 0.235);
    ctx.fillStyle = '#D9EEDD'; ctx.fillRect(x, y + h * 0.875, w, h * 0.125);
    ctx.restore();
    ctx.strokeStyle = '#9DBFA3'; ctx.lineWidth = 2.5; rr(ctx, x, y, w, h, w * 0.045); ctx.stroke();
    // emblem: gold ring + green field + red disc (sample, not official artwork)
    ctx.fillStyle = '#E8B93C'; ctx.beginPath(); ctx.arc(x + w * 0.085, y + h * 0.117, w * 0.048, 0, 7); ctx.fill();
    ctx.fillStyle = '#14663A'; ctx.beginPath(); ctx.arc(x + w * 0.085, y + h * 0.117, w * 0.041, 0, 7); ctx.fill();
    ctx.fillStyle = '#F42A41'; ctx.beginPath(); ctx.arc(x + w * 0.092, y + h * 0.117, w * 0.026, 0, 7); ctx.fill();
    var head1 = 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার';
    txt(ctx, head1, x + w * 0.155, y + h * 0.082, fitSize(ctx, head1, w * 0.80, w * 0.046), '#fff', 800);
    var head2 = 'জাতীয় পরিচয়পত্র  •  National ID Card';
    txt(ctx, head2, x + w * 0.155, y + h * 0.172, fitSize(ctx, head2, w * 0.80, w * 0.037, 700), '#DFF2E4', 700);
    // photo placeholder with backdrop + shoulders, clipped to its box
    var px = x + w * 0.045, py = y + h * 0.30, pw = w * 0.235, ph = h * 0.525;
    ctx.save(); rr(ctx, px, py, pw, ph, w * 0.018); ctx.clip();
    ctx.fillStyle = '#DCE9F5'; ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = '#C3D6EA'; ctx.fillRect(px, py, pw, ph * 0.34);
    ctx.fillStyle = '#7E9BB8';
    ctx.beginPath(); ctx.arc(px + pw / 2, py + ph * 0.38, pw * 0.23, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(px + pw / 2, py + ph * 1.04, pw * 0.44, ph * 0.34, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#5B7FA3';
    ctx.beginPath(); ctx.moveTo(px + pw * 0.38, py + ph * 0.78); ctx.lineTo(px + pw * 0.5, py + ph * 0.92);
    ctx.lineTo(px + pw * 0.62, py + ph * 0.78); ctx.lineTo(px + pw * 0.62, py + ph); ctx.lineTo(px + pw * 0.38, py + ph);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#B9CCDF'; ctx.lineWidth = 1.8; rr(ctx, px, py, pw, ph, w * 0.018); ctx.stroke();
    // chip + signature line on one row
    chip(ctx, x + w * 0.325, y + h * 0.315, w * 0.125, h * 0.145);
    ctx.strokeStyle = '#8FA9C4'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.72, y + h * 0.42);
    ctx.bezierCurveTo(x + w * 0.78, y + h * 0.33, x + w * 0.83, y + h * 0.47, x + w * 0.89, y + h * 0.38);
    ctx.bezierCurveTo(x + w * 0.92, y + h * 0.34, x + w * 0.94, y + h * 0.42, x + w * 0.955, y + h * 0.40);
    ctx.stroke();
    txt(ctx, 'স্বাক্ষর / Signature', x + w * 0.955, y + h * 0.485, w * 0.028, '#7A8CA3', 700, 'right');
    // masked fields: strict columns, every value auto-fit to its column
    var fx = x + w * 0.325, colR = x + w * 0.685;
    txt(ctx, 'নাম / Name', fx, y + h * 0.545, w * 0.031, '#5B6B82', 700);
    var name = opts.name || 'XXXXXX XXXXXX';
    txt(ctx, name, fx, y + h * 0.625, fitSize(ctx, name, w * 0.62, w * 0.044), '#22303F', 800);
    txt(ctx, 'NID No.', fx, y + h * 0.705, w * 0.031, '#5B6B82', 700);
    var nid = opts.nid || '**********';
    txt(ctx, nid, fx, y + h * 0.782, fitSize(ctx, nid, w * 0.32, w * 0.042), '#22303F', 800);
    txt(ctx, 'জন্ম তারিখ / DOB', colR, y + h * 0.705, w * 0.031, '#5B6B82', 700);
    txt(ctx, '**/**/****', colR, y + h * 0.782, fitSize(ctx, '**/**/****', w * 0.27, w * 0.042), '#22303F', 800);
    // footer: SAMPLE left, barcode-ish masked strip right
    txt(ctx, 'SAMPLE — নমুনা কার্ড', x + w * 0.045, y + h * 0.938, w * 0.034, '#1E7A46', 800);
    ctx.fillStyle = '#33523E';
    var bx = x + w * 0.76;
    [3, 1.5, 2.5, 1.5, 4, 1.5, 2, 3, 1.5, 2.5, 1.5, 3.5].forEach(function (bw2) {
      ctx.fillRect(bx, y + h * 0.905, bw2 * w * 0.004, h * 0.065);
      bx += (bw2 + 2.2) * w * 0.004;
    });
    return { h: h };
  }

  // ---- SIM card ----------------------------------------------------------
  var OPERATORS = {
    gp: { name: 'Grameenphone', color: '#0B3D91', text: '#fff' },
    banglalink: { name: 'banglalink', color: '#F26522', text: '#fff' },
    robi: { name: 'Robi', color: '#E4002B', text: '#fff' },
    teletalk: { name: 'Teletalk', color: '#009444', text: '#fff' },
    generic: { name: 'SIM', color: SKY, text: '#fff' }
  };
  function simCard(ctx, x, y, w, opts) {
    opts = opts || {};
    var op = OPERATORS[opts.operator] || OPERATORS.generic;
    var h = w * 1.25, cut = w * 0.30, r = w * 0.045;
    ctx.beginPath();
    ctx.moveTo(x + cut, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + cut); ctx.closePath();
    ctx.fillStyle = op.color; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.20)'; ctx.lineWidth = 2; ctx.stroke();
    // 4G pill clear of the cut corner
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    rr(ctx, x + w * 0.70, y + h * 0.045, w * 0.24, h * 0.085, h * 0.042); ctx.fill();
    txt(ctx, '4G', x + w * 0.82, y + h * 0.089, w * 0.085, op.color, 800, 'center');
    chip(ctx, x + w * 0.26, y + h * 0.27, w * 0.48, h * 0.30);
    txt(ctx, 'nano SIM', x + w / 2, y + h * 0.645, w * 0.062, 'rgba(255,255,255,.85)', 700, 'center');
    txt(ctx, op.name, x + w / 2, y + h * 0.795, fitSize(ctx, op.name, w * 0.86, w * 0.125), op.text, 800, 'center');
    var num = opts.number || '017XX-XXXXXX';
    txt(ctx, num, x + w / 2, y + h * 0.895, fitSize(ctx, num, w * 0.86, w * 0.095, 700), op.text, 700, 'center');
    return { h: h };
  }

  // ---- Bank card (masked) ------------------------------------------------
  function bankCard(ctx, x, y, w, opts) {
    opts = opts || {};
    var h = w * 0.63;
    ctx.save(); rr(ctx, x, y, w, h, w * 0.05); ctx.clip();
    ctx.fillStyle = opts.color || '#123E7C'; ctx.fillRect(x, y, w, h);
    // static flat bands, bottom-right only (never over text/contactless)
    ctx.fillStyle = 'rgba(255,255,255,.07)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.80, y + h); ctx.lineTo(x + w, y + h * 0.86);
    ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(47,168,224,.20)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.90, y + h); ctx.lineTo(x + w, y + h * 0.94);
    ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 2; rr(ctx, x, y, w, h, w * 0.05); ctx.stroke();
    var bank = opts.bank || 'BANK';
    txt(ctx, bank, x + w * 0.07, y + h * 0.155, fitSize(ctx, bank, w * 0.62, w * 0.06), '#fff', 800);
    // DEBIT pill top-right
    ctx.fillStyle = 'rgba(255,255,255,.16)'; rr(ctx, x + w * 0.795, y + h * 0.095, w * 0.14, h * 0.12, h * 0.06); ctx.fill();
    txt(ctx, 'DEBIT', x + w * 0.865, y + h * 0.158, w * 0.04, '#CFE4F7', 800, 'center');
    chip(ctx, x + w * 0.07, y + h * 0.30, w * 0.145, h * 0.19);
    // contactless: dot + three arcs, clear space around it
    ctx.fillStyle = '#CFE4F7';
    ctx.beginPath(); ctx.arc(x + w * 0.845, y + h * 0.395, w * 0.011, 0, 7); ctx.fill();
    ctx.strokeStyle = '#CFE4F7'; ctx.lineWidth = Math.max(2, w * 0.009); ctx.lineCap = 'round';
    [0.032, 0.056, 0.080].forEach(function (r) {
      ctx.beginPath(); ctx.arc(x + w * 0.845, y + h * 0.395, w * r, -0.85, 0.85); ctx.stroke();
    });
    // masked number: four evenly-spaced groups on one baseline
    var groups = (opts.number || '****  ****  ****  1234').split(/\s+/);
    if (groups.length !== 4) groups = ['****', '****', '****', groups[groups.length - 1] || '1234'];
    var gSize = w * 0.056;
    groups.forEach(function (g, idx) {
      txt(ctx, g, x + w * (0.07 + idx * 0.235), y + h * 0.655,
        fitSize(ctx, g, w * 0.21, gSize, 700), '#fff', 700);
    });
    // holder / expiry on a shared label+value grid
    txt(ctx, 'CARD HOLDER', x + w * 0.07, y + h * 0.80, w * 0.029, '#9FC3E8', 700);
    var holder = opts.holder || 'XXXXXX XXXXXX';
    txt(ctx, holder, x + w * 0.07, y + h * 0.885, fitSize(ctx, holder, w * 0.55, w * 0.042, 700), '#fff', 700);
    txt(ctx, 'VALID THRU', x + w * 0.93, y + h * 0.80, w * 0.029, '#9FC3E8', 700, 'right');
    txt(ctx, '**/**', x + w * 0.93, y + h * 0.885, w * 0.042, '#fff', 700, 'right');
    return { h: h };
  }

  // ---- Taka note (shape/colour only, no serial) --------------------------
  function takaNote(ctx, x, y, w, opts) {
    opts = opts || {};
    var h = w * 0.44, amt = opts.amount || '৫০০';
    ctx.fillStyle = opts.color || '#7FB3D9'; rr(ctx, x, y, w, h, w * 0.02); ctx.fill();
    ctx.strokeStyle = '#4A7CA5'; ctx.lineWidth = 2.5; rr(ctx, x + w * 0.02, y + h * 0.06, w * 0.96, h * 0.88, w * 0.015); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.36, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.27, 0, 7); ctx.stroke();
    txt(ctx, amt, x + w * 0.5, y + h * 0.5, h * 0.42, '#123E7C', 800, 'center');
    txt(ctx, 'টাকা', x + w * 0.5, y + h * 0.82, h * 0.16, '#123E7C', 800, 'center');
    txt(ctx, amt, x + w * 0.11, y + h * 0.2, h * 0.17, '#123E7C', 800, 'center');
    txt(ctx, amt, x + w * 0.89, y + h * 0.8, h * 0.17, '#123E7C', 800, 'center');
    return { h: h };
  }

  // ---- YouTube Like / Subscribe buttons ----------------------------------
  function likeButton(ctx, x, y, w, opts) {
    opts = opts || {};
    var h = w * 0.34, liked = !!opts.liked;
    ctx.fillStyle = liked ? '#DCEEFF' : '#F1F1F1'; rr(ctx, x, y, w, h, h / 2); ctx.fill();
    txt(ctx, '👍', x + w * 0.2, y + h * 0.54, h * 0.52, liked ? INK : '#555', 700, 'center');
    txt(ctx, opts.label || 'লাইক করো', x + w * 0.60, y + h * 0.52, fitSize(ctx, opts.label || 'লাইক করো', w * 0.62, h * 0.42), liked ? INK : '#333', 800, 'center');
    return { h: h };
  }
  function subscribeButton(ctx, x, y, w, opts) {
    opts = opts || {};
    var h = w * 0.34, done = !!opts.subscribed;
    ctx.fillStyle = done ? '#EDEDED' : '#FF0000'; rr(ctx, x, y, w, h, h / 2); ctx.fill();
    var slabel = done ? (opts.doneLabel || 'সাবস্ক্রাইব করা হয়েছে') : (opts.label || 'সাবস্ক্রাইব করো');
    txt(ctx, slabel, x + w * (done ? 0.42 : 0.5), y + h * 0.52,
      fitSize(ctx, slabel, w * (done ? 0.72 : 0.9), h * 0.4), done ? '#333' : '#fff', 800, 'center');
    if (done) txt(ctx, '🔔', x + w * 0.885, y + h * 0.54, h * 0.44, '#F5A623', 700, 'center');
    return { h: h };
  }

  // ---- Realistic photo / ছবি -------------------------------------------
  // When a photo/picture (ছবি) is named, show a realistic photo print:
  // white border frame + real-photo-look scene inside, never a flat icon.
  // opts: { label, scene:'landscape'|'portrait'|'document' }
  // Caption sits in a reserved white strip — never clipped by the frame.
  function photoFrame(ctx, x, y, w, h, opts) {
    opts = opts || {};
    ctx.fillStyle = '#FFFFFF'; rr(ctx, x, y, w, h, w * 0.02); ctx.fill();
    ctx.strokeStyle = '#D5DEE8'; ctx.lineWidth = 2; rr(ctx, x, y, w, h, w * 0.02); ctx.stroke();
    var b = w * 0.045;
    var capH = opts.label ? Math.max(b * 2.1, w * 0.095) : b;
    var ix = x + b, iy = y + b, iw = w - 2 * b, ih = h - b - capH;
    ctx.save(); rr(ctx, ix, iy, iw, ih, w * 0.012); ctx.clip();
    if (opts.scene === 'document') {
      ctx.fillStyle = '#FBFBF7'; ctx.fillRect(ix, iy, iw, ih);
      ctx.fillStyle = '#1E7A46'; ctx.fillRect(ix, iy, iw, ih * 0.16);
      var dt = opts.docTitle || 'দলিল / Document';
      txt(ctx, dt, ix + iw / 2, iy + ih * 0.08, fitSize(ctx, dt, iw * 0.9, iw * 0.07), '#fff', 800, 'center');
      ctx.fillStyle = '#C9D2DC';
      for (var i = 0; i < 6; i++) ctx.fillRect(ix + iw * 0.08, iy + ih * (0.26 + i * 0.11), iw * (i % 3 === 2 ? 0.55 : 0.84), ih * 0.045);
      ctx.strokeStyle = RED; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(ix + iw * 0.8, iy + ih * 0.82, iw * 0.11, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.arc(ix + iw * 0.8, iy + ih * 0.82, iw * 0.085, 0, 7); ctx.stroke();
      txt(ctx, 'সিল', ix + iw * 0.8, iy + ih * 0.82, iw * 0.055, RED, 800, 'center');
    } else if (opts.scene === 'portrait') {
      ctx.fillStyle = '#DCEBF7'; ctx.fillRect(ix, iy, iw, ih);
      ctx.fillStyle = '#C3D6EA'; ctx.fillRect(ix, iy, iw, ih * 0.4);
      ctx.fillStyle = 'rgba(47,168,224,.18)';
      ctx.beginPath(); ctx.arc(ix + iw * 0.88, iy + ih * 0.16, iw * 0.2, 0, 7); ctx.fill();
      ctx.fillStyle = '#7E9BB8';
      ctx.beginPath(); ctx.arc(ix + iw / 2, iy + ih * 0.42, iw * 0.185, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(ix + iw / 2, iy + ih * 1.06, iw * 0.34, ih * 0.42, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#5B7FA3';
      ctx.beginPath(); ctx.moveTo(ix + iw * 0.42, iy + ih * 0.72); ctx.lineTo(ix + iw * 0.5, iy + ih * 0.88);
      ctx.lineTo(ix + iw * 0.58, iy + ih * 0.72); ctx.lineTo(ix + iw * 0.58, iy + ih); ctx.lineTo(ix + iw * 0.42, iy + ih);
      ctx.closePath(); ctx.fill();
    } else { // landscape photo look: sky, sun, clouds, layered hills, field, trees
      ctx.fillStyle = '#BFE3F7'; ctx.fillRect(ix, iy, iw, ih * 0.62);
      ctx.fillStyle = '#A8D8F2'; ctx.fillRect(ix, iy + ih * 0.34, iw, ih * 0.28);
      ctx.fillStyle = '#FFD66B'; ctx.beginPath(); ctx.arc(ix + iw * 0.81, iy + ih * 0.21, iw * 0.075, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(245,166,35,.55)'; ctx.lineWidth = Math.max(2, iw * 0.008);
      ctx.beginPath(); ctx.arc(ix + iw * 0.81, iy + ih * 0.21, iw * 0.105, 0, 7); ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      [[0.20, 0.19], [0.46, 0.12]].forEach(function (c) {
        ctx.beginPath(); ctx.ellipse(ix + iw * c[0], iy + ih * c[1], iw * 0.085, ih * 0.055, 0, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.ellipse(ix + iw * (c[0] + 0.07), iy + ih * (c[1] + 0.015), iw * 0.06, ih * 0.045, 0, 0, 7); ctx.fill();
      });
      // distant birds (tiny static arcs)
      ctx.strokeStyle = '#5B7FA3'; ctx.lineWidth = Math.max(1.5, iw * 0.005); ctx.lineCap = 'round';
      [[0.58, 0.30], [0.65, 0.36]].forEach(function (bd) {
        ctx.beginPath();
        ctx.arc(ix + iw * (bd[0] - 0.018), iy + ih * bd[1], iw * 0.018, Math.PI * 1.15, Math.PI * 1.85);
        ctx.arc(ix + iw * (bd[0] + 0.018), iy + ih * bd[1], iw * 0.018, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      });
      ctx.fillStyle = '#7FBF73'; // far hill
      ctx.beginPath(); ctx.moveTo(ix, iy + ih * 0.64);
      ctx.quadraticCurveTo(ix + iw * 0.28, iy + ih * 0.44, ix + iw * 0.56, iy + ih * 0.62);
      ctx.quadraticCurveTo(ix + iw * 0.82, iy + ih * 0.50, ix + iw, iy + ih * 0.62);
      ctx.lineTo(ix + iw, iy + ih); ctx.lineTo(ix, iy + ih); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#4E9A4A'; // near field
      ctx.beginPath(); ctx.moveTo(ix, iy + ih * 0.78);
      ctx.quadraticCurveTo(ix + iw * 0.4, iy + ih * 0.68, ix + iw, iy + ih * 0.80);
      ctx.lineTo(ix + iw, iy + ih); ctx.lineTo(ix, iy + ih); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = Math.max(1.5, iw * 0.006);
      [0.86, 0.92].forEach(function (fy) {
        ctx.beginPath(); ctx.moveTo(ix, iy + ih * fy);
        ctx.quadraticCurveTo(ix + iw * 0.5, iy + ih * (fy - 0.05), ix + iw, iy + ih * (fy + 0.01)); ctx.stroke();
      });
      // trees: trunk + layered canopy
      [[0.14, 0.80, 1], [0.88, 0.84, 0.8]].forEach(function (tr) {
        var tx = ix + iw * tr[0], ty = iy + ih * tr[1], ts = iw * 0.055 * tr[2];
        ctx.fillStyle = '#7A5230'; ctx.fillRect(tx - ts * 0.14, ty - ts * 0.9, ts * 0.28, ts * 0.95);
        ctx.fillStyle = '#2E7D32';
        ctx.beginPath(); ctx.arc(tx, ty - ts * 1.55, ts * 0.95, 0, 7); ctx.fill();
        ctx.fillStyle = '#43A047';
        ctx.beginPath(); ctx.arc(tx - ts * 0.55, ty - ts * 1.05, ts * 0.62, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(tx + ts * 0.55, ty - ts * 1.05, ts * 0.62, 0, 7); ctx.fill();
      });
    }
    ctx.restore();
    ctx.strokeStyle = '#E2EAF2'; ctx.lineWidth = 1.5; rr(ctx, ix, iy, iw, ih, w * 0.012); ctx.stroke();
    if (opts.label) txt(ctx, opts.label, x + w / 2, y + h - capH / 2,
      fitSize(ctx, opts.label, w * 0.88, Math.min(w * 0.055, capH * 0.52), 700), '#44546A', 700, 'center');
    return { h: h };
  }

  global.MTXReal = {
    rr: rr, txt: txt, chip: chip, phone: phone, nidCard: nidCard,
    simCard: simCard, bankCard: bankCard, takaNote: takaNote,
    likeButton: likeButton, subscribeButton: subscribeButton, photoFrame: photoFrame,
    OPERATORS: OPERATORS
  };
})(typeof window !== 'undefined' ? window : globalThis);
