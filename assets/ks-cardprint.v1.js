/* Print-ready fronts for the ₹99 memory cards (Card HQ → print files).
   Each card: the design's artwork at its trim size with a 3 mm bleed (mirrored from the edge), and the card's own QR
   on the design's paper area, in the design's colours: modules and corner squares in its dark ink colour (always
   at least 9:1 on the tile), a small heart and the frame in its accent colour, on a cream tile that gives the scanner a clean quiet zone.
   The QR holds HTTPS://GETKEEPSAKE.IN/K/<CODE> in capital letters: that uses the QR's compact alphanumeric mode,
   so the code stays small (29 × 29) and easy to scan even on a small card.
   Needs qrcode-generator (window.qrcode). Files in /assets are cached for a year: rename to v2 when editing. */
(function () {
  const SIZES = { small: { w: 63.5, h: 112.9, name: "Small · 63.5 × 113 mm" }, standard: { w: 70, h: 124.4, name: "Standard · 70 × 124 mm" }, large: { w: 89, h: 158.2, name: "Large · 89 × 158 mm" } };
  const BLEED = 3, PAPER = "#FFFBF2";
  const mm = (v, dpi) => v / 25.4 * dpi;
  const url = code => "HTTPS://GETKEEPSAKE.IN/K/" + String(code).toUpperCase();
  const imgs = {};
  function load(src) {
    if (!imgs[src]) imgs[src] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("Could not load " + src)); i.src = src; });
    return imgs[src];
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function heart(g, cx, cy, s) {
    g.beginPath(); g.moveTo(cx, cy + s * .42);
    g.bezierCurveTo(cx - s * .62, cy - s * .02, cx - s * .42, cy - s * .58, cx, cy - s * .2);
    g.bezierCurveTo(cx + s * .42, cy - s * .58, cx + s * .62, cy - s * .02, cx, cy + s * .42); g.closePath(); g.fill();
  }
  // Size of the QR tile on a card, in mm, and whether the caption and code fit under it.
  function layout(design, size, opt) {
    const s = SIZES[size] || SIZES.standard, [l, t, r, b] = design.qr;
    const bw = (r - l) * s.w, bh = (b - t) * s.h;
    let S = Math.min(bw * .74, bh * .8, 38);
    const capH = opt.caption ? S * .17 : 0, codeH = opt.code ? Math.max(1.9, S * .07) : 0, gap = (capH || codeH) ? S * .05 : 0;
    const total = S + gap + capH + codeH;
    if (total > bh * .96) S = S * (bh * .96) / total;
    return { s, bw, bh, S, capH: opt.caption ? S * .17 : 0, codeH: opt.code ? Math.max(1.9, S * .07) : 0, gap: (opt.caption || opt.code) ? S * .05 : 0, cx: (l + r) / 2 * s.w, cy: (t + b) / 2 * s.h };
  }
  function drawQR(g, code, x, y, S, design) {
    const q = qrcode(0, "Q"); q.addData(url(code), "Alphanumeric"); q.make();
    const n = q.getModuleCount(), m = S * .8 / n, ox = x + (S - n * m) / 2, oy = y + (S - n * m) / 2;
    g.fillStyle = PAPER; rr(g, x, y, S, S, S * .08); g.fill();
    g.strokeStyle = design.accent; g.globalAlpha = .55; g.lineWidth = Math.max(1, S * .007); rr(g, x + S * .018, y + S * .018, S * .964, S * .964, S * .068); g.stroke(); g.globalAlpha = 1;
    const fz = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    const mid = (n - 1) / 2, hole = (r, c) => Math.abs(r - mid) <= 2 && Math.abs(c - mid) <= 2;
    g.fillStyle = design.ink;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (!q.isDark(r, c) || fz(r, c) || hole(r, c)) continue;
      // solid modules with softened corners: neighbours join up, so phones read it as easily as a plain QR
      rr(g, ox + c * m - .25, oy + r * m - .25, m + .5, m + .5, m * .18); g.fill();
    }
    for (const [r, c] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
      const fx = ox + c * m, fy = oy + r * m;
      g.fillStyle = design.ink; rr(g, fx, fy, 7 * m, 7 * m, 1.6 * m); g.fill();
      g.fillStyle = PAPER; rr(g, fx + m, fy + m, 5 * m, 5 * m, 1 * m); g.fill();
      g.fillStyle = design.ink; rr(g, fx + 2 * m, fy + 2 * m, 3 * m, 3 * m, .7 * m); g.fill();
    }
    g.fillStyle = design.accent; heart(g, ox + (mid + .5) * m, oy + (mid + .55) * m, m * 3.6);
    return n;
  }
  // One card front as a canvas: trim size + bleed, at the given dots per inch.
  async function card(design, c, o) {
    const dpi = o.dpi || 300, L = layout(design, o.size, o), b = mm(BLEED, dpi), tw = mm(L.s.w, dpi), th = mm(L.s.h, dpi);
    const cv = document.createElement("canvas"); cv.width = Math.round(tw + 2 * b); cv.height = Math.round(th + 2 * b);
    const g = cv.getContext("2d"), im = await load(design.img);
    g.imageSmoothingQuality = "high";
    // artwork at trim size; the bleed is the artwork mirrored past each edge, so nothing important is cut
    for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) {
      g.save(); g.translate(b + dx * tw, b + dy * th);
      if (dx) { g.translate(tw, 0); g.scale(-1, 1); }
      if (dy) { g.translate(0, th); g.scale(1, -1); }
      g.drawImage(im, 0, 0, tw, th); g.restore();
    }
    const px = v => mm(v, dpi), S = px(L.S), gap = px(L.gap), capH = px(L.capH), codeH = px(L.codeH);
    const total = S + gap + capH + codeH, x = b + px(L.cx) - S / 2, y = b + px(L.cy) - total / 2;
    g.save(); g.shadowColor = "rgba(40,10,15,.22)"; g.shadowBlur = S * .05; g.shadowOffsetY = S * .015; g.fillStyle = PAPER; rr(g, x, y, S, S, S * .08); g.fill(); g.restore();
    drawQR(g, c.code, x, y, S, design);
    g.textAlign = "center"; g.textBaseline = "middle";
    let ty = y + S + gap;
    if (capH) { g.fillStyle = design.dark ? design.title : design.accent; g.font = `400 ${capH * .95}px Parisienne, "Snell Roundhand", cursive`; g.fillText("scan to open", b + px(L.cx), ty + capH * .5); ty += capH; }
    if (codeH) { g.fillStyle = design.dark ? design.title : design.ink; g.globalAlpha = .62; g.font = `600 ${codeH * .78}px "DM Sans", system-ui, sans-serif`; g.fillText(c.n + " · " + c.code, b + px(L.cx), ty + codeH * .55); g.globalAlpha = 1; }
    return cv;
  }
  const blob = (cv, type, q) => new Promise(ok => cv.toBlob(ok, type, q));
  window.KSCardPrint = { SIZES, BLEED, layout, card, blob, url, mm };
})();
