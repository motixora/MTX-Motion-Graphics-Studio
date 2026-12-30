// MTX Master — photographic/image realistic asset path.
// Use real PNG assets (transparent) when available: assets/real/*.png
// (phone, nid, sim, photo, bank samples included; replace with real photos
// of the same names for photographic grade — fake/masked data only).
// Usage: const img = await MTXImg.load('assets/real/phone.png');
//        MTXImg.drawContain(ctx, img, x, y, w, h);
//        MTXImg.maskBar(ctx, x, y, w, h);        // cover personal data
//        MTXImg.blurRegion(ctx, canvas, x, y, w, h); // pixelate-blur region
(function (global) {
  function load(src) {
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () { res(img); };
      img.onerror = rej;
      img.src = src;
    });
  }
  function drawContain(ctx, img, x, y, w, h) {
    var s = Math.min(w / img.width, h / img.height);
    var dw = img.width * s, dh = img.height * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    return { x: x + (w - dw) / 2, y: y + (h - dh) / 2, w: dw, h: dh };
  }
  function maskBar(ctx, x, y, w, h, label) {
    ctx.save();
    ctx.fillStyle = '#1B4F9C';
    ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(12, h / 3)); ctx.fill();
    if (label) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 ' + Math.round(h * 0.55) + 'px "Noto Sans Bengali", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, x + w / 2, y + h / 2 + 1);
    }
    ctx.restore();
  }
  function blurRegion(ctx, canvas, x, y, w, h, block) {
    block = block || 14;
    var tw = Math.max(1, Math.round(w / block)), th = Math.max(1, Math.round(h / block));
    var tmp = document.createElement('canvas'); tmp.width = tw; tmp.height = th;
    tmp.getContext('2d').drawImage(canvas, x, y, w, h, 0, 0, tw, th);
    ctx.save(); ctx.imageSmoothingEnabled = false;
    ctx.drawImage(tmp, 0, 0, tw, th, x, y, w, h);
    ctx.restore();
  }
  global.MTXImg = { load: load, drawContain: drawContain, maskBar: maskBar, blurRegion: blurRegion };
})(window);
