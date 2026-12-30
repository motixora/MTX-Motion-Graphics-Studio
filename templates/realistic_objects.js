// MTX Master Motion Graphics Studio v1.3.0 — Realistic Object Library
// Ready canvas drawing functions for the Realistic Object Rule:
// নাম নিলেই বাস্তব version (mobile / NID / SIM / bank card / taka / YouTube buttons).
// Anti-blink safe: flat static shading only — no shadowBlur, no glow, no grain,
// no animated shine. Personal data is always masked/sample.
// Usage: <script src="realistic_objects.js"></script> then MTXReal.phone(ctx,...)
// All coordinates are top-left x,y + width w (+height h where needed).
(function (global) {
  'use strict';
  var FONT = '"Noto Sans Bengali","Hind Siliguri",sans-serif';
  var INK = '#1B4F9C', SKY = '#2FA8E0', RED = '#E63946';

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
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
  function fitSize(ctx, s, maxW, size) {
    ctx.font = '800 ' + size + 'px ' + FONT;
    while (ctx.measureText(s).width > maxW && size > 8) {
      size -= 1; ctx.font = '800 ' + size + 'px ' + FONT;
    }
    return size;
  }
  function chip(ctx, x, y, w, h) {
    // gold contact chip (SIM / card)
    ctx.fillStyle = '#E8B93C'; rr(ctx, x, y, w, h, h * 0.18); ctx.fill();
    ctx.strokeStyle = '#B8860B'; ctx.lineWidth = Math.max(1.5, h * 0.045);
    rr(ctx, x, y, w, h, h * 0.18); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.34); ctx.lineTo(x + w * 0.32, y + h * 0.34);
    ctx.lineTo(x + w * 0.32, y + h * 0.66); ctx.lineTo(x, y + h * 0.66);
    ctx.moveTo(x + w, y + h * 0.34); ctx.lineTo(x + w * 0.68, y + h * 0.34);
    ctx.lineTo(x + w * 0.68, y + h * 0.66); ctx.lineTo(x + w, y + h * 0.66);
    ctx.moveTo(x + w * 0.32, y + h * 0.5); ctx.lineTo(x + w * 0.68, y + h * 0.5);
    ctx.stroke();
  }

  // ---- Realistic mobile phone -------------------------------------------
  // opts: { time:'৯:৪১', ui:'home'|'dialer'|'sms'|'settings', title, accent }
  function phone(ctx, x, y, w, h, opts) {
    opts = opts || {};
    var accent = opts.accent || SKY;
    // side buttons
    ctx.fillStyle = '#3A4356';
    rr(ctx, x + w - 2, y + h * 0.20, 5, h * 0.09, 2); ctx.fill();
    rr(ctx, x + w - 2, y + h * 0.32, 5, h * 0.06, 2); ctx.fill();
    // body / bezel
    ctx.fillStyle = '#141A26'; rr(ctx, x, y, w, h, w * 0.11); ctx.fill();
    ctx.strokeStyle = '#4A5568'; ctx.lineWidth = 2; rr(ctx, x, y, w, h, w * 0.11); ctx.stroke();
    // screen
    var b = w * 0.035, sx = x + b, sy = y + b, sw = w - 2 * b, sh = h - 2 * b;
    ctx.save(); rr(ctx, sx, sy, sw, sh, w * 0.085); ctx.clip();
    ctx.fillStyle = '#F4F9FE'; ctx.fillRect(sx, sy, sw, sh);
    // status bar
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(sx, sy, sw, sh * 0.055);
    txt(ctx, opts.time || '৯:৪১', sx + sw * 0.07, sy + sh * 0.028, sw * 0.055, '#222', 700);
    // signal bars + battery
    ctx.fillStyle = '#222';
    for (var i = 0; i < 4; i++) ctx.fillRect(sx + sw * 0.74 + i * sw * 0.035, sy + sh * 0.04 - i * sh * 0.006, sw * 0.022, sh * 0.012 + i * sh * 0.006);
    ctx.strokeStyle = '#222'; ctx.lineWidth = 1.6;
    rr(ctx, sx + sw * 0.885, sy + sh * 0.017, sw * 0.075, sh * 0.024, 3); ctx.stroke();
    ctx.fillRect(sx + sw * 0.89, sy + sh * 0.021, sw * 0.05, sh * 0.016);
    // punch-hole camera
    ctx.fillStyle = '#141A26';
    ctx.beginPath(); ctx.arc(sx + sw / 2, sy + sh * 0.028, sw * 0.026, 0, 7); ctx.fill();
    ctx.fillStyle = '#2C4A73';
    ctx.beginPath(); ctx.arc(sx + sw / 2, sy + sh * 0.028, sw * 0.011, 0, 7); ctx.fill();

    var top = sy + sh * 0.055;
    if (opts.ui === 'dialer') {
      txt(ctx, opts.number || '017XX-XXXXXX', sx + sw / 2, top + sh * 0.10, sw * 0.085, INK, 800, 'center');
      var keys = ['১','২','৩','৪','৫','৬','৭','৮','৯','*','০','#'];
      for (var k = 0; k < 12; k++) {
        var kx = sx + sw * (0.22 + (k % 3) * 0.28), ky = top + sh * (0.24 + Math.floor(k / 3) * 0.135);
        ctx.fillStyle = '#EAF3FC'; ctx.beginPath(); ctx.arc(kx, ky, sw * 0.105, 0, 7); ctx.fill();
        txt(ctx, keys[k], kx, ky, sw * 0.085, INK, 800, 'center');
      }
      ctx.fillStyle = '#22A85C'; ctx.beginPath(); ctx.arc(sx + sw / 2, top + sh * 0.83, sw * 0.11, 0, 7); ctx.fill();
      txt(ctx, '☎', sx + sw / 2, top + sh * 0.835, sw * 0.1, '#fff', 700, 'center');
    } else if (opts.ui === 'sms') {
      ctx.fillStyle = accent; ctx.fillRect(sx, top, sw, sh * 0.085);
      txt(ctx, opts.title || 'Messages', sx + sw * 0.07, top + sh * 0.043, sw * 0.07, '#fff', 800);
      var msgs = opts.messages || ['আপনার OTP: ******', 'কারো সাথে শেয়ার করবেন না'];
      msgs.forEach(function (m, i) {
        var my = top + sh * (0.16 + i * 0.17), mw = sw * 0.78;
        ctx.fillStyle = i % 2 ? '#DFF2E4' : '#EAF3FC';
        rr(ctx, sx + sw * 0.06, my, mw, sh * 0.115, sw * 0.045); ctx.fill();
        txt(ctx, m, sx + sw * 0.11, my + sh * 0.058, sw * 0.058, '#223', 700);
      });
    } else if (opts.ui === 'settings') {
      txt(ctx, opts.title || 'Settings', sx + sw * 0.07, top + sh * 0.06, sw * 0.085, INK, 800);
      var rows = opts.rows || ['Wi-Fi', 'Mobile data', 'SIM cards', 'Battery'];
      rows.forEach(function (r, i) {
        var ry = top + sh * (0.15 + i * 0.16);
        ctx.fillStyle = '#fff'; rr(ctx, sx + sw * 0.05, ry, sw * 0.9, sh * 0.125, sw * 0.04); ctx.fill();
        ctx.fillStyle = [SKY, '#22A85C', '#F5A623', RED][i % 4];
        ctx.beginPath(); ctx.arc(sx + sw * 0.14, ry + sh * 0.062, sw * 0.05, 0, 7); ctx.fill();
        txt(ctx, r, sx + sw * 0.24, ry + sh * 0.063, sw * 0.062, '#223', 700);
        txt(ctx, '›', sx + sw * 0.9, ry + sh * 0.06, sw * 0.09, '#98A6B8', 700, 'center');
      });
    } else { // home screen
      var apps = opts.apps || [
        ['☎', '#22A85C', 'Phone'], ['✉', SKY, 'SMS'], ['▶', RED, 'YouTube'],
        ['◉', '#7B61C9', 'Camera'], ['⚙', '#5B6B82', 'Settings'], ['▣', '#F5A623', 'Gallery'],
        ['♫', '#E24E8A', 'Music'], ['◍', '#12A5A0', 'Browser'], ['✚', INK, 'Apps']];
      apps.forEach(function (a, i) {
        var ax = sx + sw * (0.08 + (i % 3) * 0.31), ay = top + sh * (0.07 + Math.floor(i / 3) * 0.21);
        ctx.fillStyle = a[1]; rr(ctx, ax, ay, sw * 0.21, sw * 0.21, sw * 0.055); ctx.fill();
        txt(ctx, a[0], ax + sw * 0.105, ay + sw * 0.108, sw * 0.1, '#fff', 700, 'center');
        txt(ctx, a[2], ax + sw * 0.105, ay + sw * 0.26, sw * 0.045, '#445', 700, 'center');
      });
    }
    // home indicator
    ctx.fillStyle = '#B9C9DA'; rr(ctx, sx + sw * 0.36, sy + sh * 0.972, sw * 0.28, sh * 0.008, 4); ctx.fill();
    ctx.restore();
    return { screen: { x: sx, y: sy, w: sw, h: sh } };
  }

  // ---- NID / smart card (fake sample, masked) ---------------------------
  function nidCard(ctx, x, y, w, opts) {
    opts = opts || {};
    var h = w * 0.63;
    ctx.fillStyle = '#F2F8F0'; rr(ctx, x, y, w, h, w * 0.045); ctx.fill();
    ctx.strokeStyle = '#9DBFA3'; ctx.lineWidth = 2.5; rr(ctx, x, y, w, h, w * 0.045); ctx.stroke();
    // header band
    ctx.save(); rr(ctx, x, y, w, h, w * 0.045); ctx.clip();
    ctx.fillStyle = '#1E7A46'; ctx.fillRect(x, y, w, h * 0.24);
    ctx.fillStyle = '#D9EEDD'; ctx.fillRect(x, y + h * 0.86, w, h * 0.14);
    ctx.restore();
    // emblem: red disc on green (sample, not official artwork)
    ctx.fillStyle = '#F42A41'; ctx.beginPath(); ctx.arc(x + w * 0.09, y + h * 0.12, w * 0.042, 0, 7); ctx.fill();
    txt(ctx, 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার', x + w * 0.16, y + h * 0.085, w * 0.045, '#fff', 800);
    txt(ctx, 'জাতীয় পরিচয়পত্র  •  National ID Card', x + w * 0.16, y + h * 0.175, w * 0.037, '#DFF2E4', 700);
    // photo placeholder
    var px = x + w * 0.05, py = y + h * 0.32, pw = w * 0.24, ph = h * 0.5;
    ctx.fillStyle = '#DCE9F5'; rr(ctx, px, py, pw, ph, w * 0.02); ctx.fill();
    ctx.fillStyle = '#8FA9C4';
    ctx.beginPath(); ctx.arc(px + pw / 2, py + ph * 0.36, pw * 0.24, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(px + pw / 2, py + ph * 0.98, pw * 0.42, Math.PI, 0); ctx.fill();
    // chip
    chip(ctx, x + w * 0.35, y + h * 0.34, w * 0.13, h * 0.15);
    // masked fields
    var fx = x + w * 0.35, fy = y + h * 0.56;
    txt(ctx, 'নাম / Name', fx, fy, w * 0.033, '#5B6B82', 700);
    txt(ctx, opts.name || 'XXXXXX XXXXXX', fx, fy + h * 0.085, w * 0.042, '#223', 800);
    txt(ctx, 'NID No.', fx + w * 0.36, fy, w * 0.033, '#5B6B82', 700);
    txt(ctx, opts.nid || '**********', fx + w * 0.36, fy + h * 0.085, w * 0.042, '#223', 800);
    txt(ctx, 'জন্ম তারিখ / DOB:  **/**/****', fx, fy + h * 0.21, fitSize(ctx, 'জন্ম তারিখ / DOB:  **/**/****', w * 0.6, w * 0.036), '#445', 700);
    txt(ctx, 'SAMPLE — নমুনা কার্ড', x + w / 2, y + h * 0.93, w * 0.036, '#1E7A46', 800, 'center');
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
    var h = w * 1.25, cut = w * 0.3;
    ctx.beginPath();
    ctx.moveTo(x + cut, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h); ctx.lineTo(x, y + cut); ctx.closePath();
    ctx.fillStyle = op.color; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 2; ctx.stroke();
    chip(ctx, x + w * 0.24, y + h * 0.30, w * 0.52, h * 0.34);
    txt(ctx, op.name, x + w / 2, y + h * 0.82, fitSize(ctx, op.name, w * 0.92, w * 0.13), op.text, 800, 'center');
    txt(ctx, opts.number || '017XX-XXXXXX', x + w / 2, y + h * 0.93, fitSize(ctx, opts.number || '017XX-XXXXXX', w * 0.92, w * 0.1), op.text, 700, 'center');
    return { h: h };
  }

  // ---- Bank card (masked) ------------------------------------------------
  function bankCard(ctx, x, y, w, opts) {
    opts = opts || {};
    var h = w * 0.63;
    ctx.fillStyle = opts.color || '#123E7C'; rr(ctx, x, y, w, h, w * 0.05); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.10)';
    ctx.beginPath(); ctx.arc(x + w * 0.92, y + h * 0.05, w * 0.34, 0, 7); ctx.fill();
    txt(ctx, opts.bank || 'BANK', x + w * 0.07, y + h * 0.16, w * 0.062, '#fff', 800);
    txt(ctx, 'DEBIT', x + w * 0.93, y + h * 0.16, w * 0.045, '#CFE4F7', 700, 'right');
    chip(ctx, x + w * 0.07, y + h * 0.32, w * 0.15, h * 0.2);
    // contactless arcs
    ctx.strokeStyle = '#CFE4F7'; ctx.lineWidth = w * 0.008;
    [0.035, 0.06, 0.085].forEach(function (r) {
      ctx.beginPath(); ctx.arc(x + w * 0.86, y + h * 0.42, w * r, -0.9, 0.9); ctx.stroke();
    });
    txt(ctx, opts.number || '****  ****  ****  1234', x + w * 0.07, y + h * 0.68, w * 0.058, '#fff', 700);
    txt(ctx, 'CARD HOLDER', x + w * 0.07, y + h * 0.83, w * 0.03, '#9FC3E8', 700);
    txt(ctx, opts.holder || 'XXXXXX XXXXXX', x + w * 0.07, y + h * 0.925, w * 0.042, '#fff', 700);
    txt(ctx, 'EXPIRES  **/**', x + w * 0.93, y + h * 0.885, w * 0.038, '#fff', 700, 'right');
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
    if (done) txt(ctx, '🔔', x + w * 0.88, y + h * 0.54, h * 0.5, '#F5A623', 700, 'center');
    return { h: h };
  }

  // ---- Realistic photo / ছবি -------------------------------------------
  // When a photo/picture (ছবি) is named, show a realistic photo print:
  // white border frame + real-photo-look scene inside, never a flat icon.
  // opts: { label, scene:'landscape'|'portrait'|'document' }
  function photoFrame(ctx, x, y, w, h, opts) {
    opts = opts || {};
    ctx.fillStyle = '#FFFFFF'; rr(ctx, x, y, w, h, w * 0.02); ctx.fill();
    ctx.strokeStyle = '#D5DEE8'; ctx.lineWidth = 2; rr(ctx, x, y, w, h, w * 0.02); ctx.stroke();
    var b = w * 0.045, ix = x + b, iy = y + b, iw = w - 2 * b, ih = h - b * 2.6;
    ctx.save(); rr(ctx, ix, iy, iw, ih, w * 0.012); ctx.clip();
    if (opts.scene === 'document') {
      ctx.fillStyle = '#FBFBF7'; ctx.fillRect(ix, iy, iw, ih);
      ctx.fillStyle = '#1E7A46'; ctx.fillRect(ix, iy, iw, ih * 0.16);
      txt(ctx, opts.docTitle || 'দলিল / Document', ix + iw / 2, iy + ih * 0.08, iw * 0.07, '#fff', 800, 'center');
      ctx.fillStyle = '#C9D2DC';
      for (var i = 0; i < 6; i++) ctx.fillRect(ix + iw * 0.08, iy + ih * (0.26 + i * 0.11), iw * (i % 3 === 2 ? 0.55 : 0.84), ih * 0.045);
      ctx.strokeStyle = RED; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(ix + iw * 0.8, iy + ih * 0.82, iw * 0.11, 0, 7); ctx.stroke();
      txt(ctx, 'সিল', ix + iw * 0.8, iy + ih * 0.82, iw * 0.06, RED, 800, 'center');
    } else if (opts.scene === 'portrait') {
      ctx.fillStyle = '#DCEBF7'; ctx.fillRect(ix, iy, iw, ih);
      ctx.fillStyle = '#8FA9C4';
      ctx.beginPath(); ctx.arc(ix + iw / 2, iy + ih * 0.4, iw * 0.2, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(ix + iw / 2, iy + ih * 1.02, iw * 0.36, Math.PI, 0); ctx.fill();
      txt(ctx, 'ছবি', ix + iw * 0.1, iy + ih * 0.1, iw * 0.07, INK, 800);
    } else { // landscape photo look
      ctx.fillStyle = '#BFE3F7'; ctx.fillRect(ix, iy, iw, ih * 0.62);
      ctx.fillStyle = '#FFD66B'; ctx.beginPath(); ctx.arc(ix + iw * 0.8, iy + ih * 0.22, iw * 0.09, 0, 7); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      [[0.22,0.2],[0.45,0.14]].forEach(function(c){
        ctx.beginPath(); ctx.arc(ix+iw*c[0], iy+ih*c[1], iw*0.07, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(ix+iw*(c[0]+0.07), iy+ih*c[1], iw*0.055, 0, 7); ctx.fill();
      });
      ctx.fillStyle = '#5FA85C';
      ctx.beginPath(); ctx.moveTo(ix, iy + ih * 0.62);
      ctx.quadraticCurveTo(ix + iw * 0.3, iy + ih * 0.42, ix + iw * 0.58, iy + ih * 0.62);
      ctx.quadraticCurveTo(ix + iw * 0.82, iy + ih * 0.5, ix + iw, iy + ih * 0.62);
      ctx.lineTo(ix + iw, iy + ih); ctx.lineTo(ix, iy + ih); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3E7D3A'; ctx.fillRect(ix, iy + ih * 0.8, iw, ih * 0.2);
    }
    ctx.restore();
    if (opts.label) txt(ctx, opts.label, x + w / 2, y + h - b * 0.85,
      fitSize(ctx, opts.label, w * 0.9, w * 0.055), '#445', 700, 'center');
    return { h: h };
  }

  global.MTXReal = {
    rr: rr, txt: txt, chip: chip, phone: phone, nidCard: nidCard,
    simCard: simCard, bankCard: bankCard, takaNote: takaNote,
    likeButton: likeButton, subscribeButton: subscribeButton, photoFrame: photoFrame,
    OPERATORS: OPERATORS
  };
})(typeof window !== 'undefined' ? window : globalThis);
