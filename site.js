// artemlabs.me · small extras. The page reads fine without this file.
(function () {
  document.getElementById('year').textContent = new Date().getFullYear();
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var C = { k: '#1d1b18', r: '#b3261e', y: '#c8902e', g: '#4f6b3a', b: '#7a4a2a', m: '#a59d8c', w: '#efe7d6' };

  // One cross-stitch: two diagonal strokes inside a cell
  function stitch(ctx, x, y, s, col, weight) {
    var p = s * 0.16;
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * (weight || 0.2)); ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + p, y + p); ctx.lineTo(x + s - p, y + s - p);
    ctx.moveTo(x + s - p, y + p); ctx.lineTo(x + p, y + s - p);
    ctx.stroke();
  }
  // Draw a list of cells over time, like a needle working through the cloth
  function sew(ctx, cells, s, ms, done) {
    if (reduce || !ms) { cells.forEach(function (c) { stitch(ctx, c[0] * s, c[1] * s, s, c[2], c[3]); }); if (done) done(); return; }
    var i = 0, t0 = null, n = cells.length;
    (function step(t) {
      if (t0 === null) t0 = t;
      var target = Math.min(n, Math.ceil(((t - t0) / ms) * n));
      for (; i < target; i++) { var c = cells[i]; stitch(ctx, c[0] * s, c[1] * s, s, c[2], c[3]); }
      if (i < n) requestAnimationFrame(step); else if (done) done();
    })(performance.now());
  }
  function sizeCanvas(cv, w, h) {
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); return ctx;
  }

  // ── Stitched portrait: the photo, re-sewn in red and black thread
  var me = document.getElementById('stitch-me'), meImg = document.querySelector('.portrait img');
  function drawPortrait() {
    var N = 60, W = me.clientWidth || 440, s = W / N, ctx = sizeCanvas(me, W, W);
    var off = document.createElement('canvas'); off.width = N; off.height = N;
    var o = off.getContext('2d'); o.drawImage(meImg, 0, 0, N, N);
    var d; try { d = o.getImageData(0, 0, N, N).data; } catch (e) { me.style.display = 'none'; meImg.style.opacity = 1; return; }
    var cells = [];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var i = (y * N + x) * 4, L = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      if (L < 0.07) continue;                       // studio black becomes empty cloth
      if (L < 0.27) cells.push([x, y, C.k, 0.24]);
      else if (L < 0.47) cells.push([x, y, C.r, 0.22]);
      else if (L < 0.62) cells.push([x, y, C.r, 0.12]);
    }
    cells.sort(function (a, b) { return (a[1] - b[1]) || (a[0] - b[0]); }); // row by row, like real stitching
    sew(ctx, cells, s, 2200);
  }
  if (me && meImg) { if (meImg.complete && meImg.naturalWidth) drawPortrait(); else meImg.addEventListener('load', drawPortrait); }

  // ── Ornament band: rhombus chain with a small star, the classic geometric vyshyvanka motif
  var band = document.getElementById('band');
  function drawBand() {
    var H = 64, W = band.clientWidth, rows = 11, s = H / rows, cols = Math.ceil(W / s), ctx = sizeCanvas(band, W, H), cells = [];
    for (var x = 0; x < cols; x++) for (var y = 0; y < rows; y++) {
      var tx = x % 22, dx = Math.abs(tx - 11), dy = Math.abs(y - 5), d = dx + dy;
      var dx2 = Math.min(tx, 22 - tx), d2 = dx2 + dy;
      var col = null, w = 0.2;
      if (d === 5) col = C.k;
      else if (d === 3) col = C.r;
      else if (d <= 1 && (dx === 0 || dy === 0)) col = C.r;
      else if (d2 === 2) col = C.r;
      else if (d2 === 0) col = C.k;
      else if ((y === 0 || y === rows - 1) && x % 2 === 0) { col = C.k; w = 0.14; }
      if (col) cells.push([x, y, col, w]);
    }
    cells.sort(function (a, b) { return a[0] - b[0]; });
    sew(ctx, cells, s, 1600);
  }

  // ── Dishes, one per city (16 × 16 patterns)
  var DISH = {
    chili: ['................', '...........gg...', '..........g.....', '.........ggg....', '........rrrrr...', '.......rrrrrr...', '......rrrrrr....', '.....rrrrrr.....', '....rrrrrr......', '...rrrrrr.......', '..rrrrr.........', '..rrrr..........', '.rrr............', '.rr.............', '.r..............', '................'],
    ramen: ['....m...m.......', '.....m...m...k..', '....m...m...k...', '.............k..', '............k...', '...........k....', '..yy.yy.yky.yy..', '.yyyyyyyyyyyyyy.', 'rrrrrrrrrrrrrrrr', '.rkrkrkrkrkrkrk.', '.rrrrrrrrrrrrrr.', '..rrrrrrrrrrrr..', '...rrrrrrrrrr...', '....rrrrrrrr....', '.....kkkkkk.....', '................']
  };
  function plate() {                                  // Kyiv: a plate with a bit of everything
    var g = [];
    for (var y = 0; y < 16; y++) {
      var row = '';
      for (var x = 0; x < 16; x++) {
        var dx = x - 8, dy = y - 7.5, r = Math.sqrt(dx * dx + dy * dy), ch = '.';
        if (r > 4.4 && r <= 5.5) ch = 'k';
        else if (r <= 3.6) ch = r < 1.3 ? 'y' : (Math.atan2(dy, dx) > 1 ? 'g' : (Math.atan2(dy, dx) > -1.2 ? 'r' : 'b'));
        if (x === 0 && y >= 2 && y <= 13) ch = 'k';
        if (x === 1 && y >= 2 && y <= 5 && y % 2 === 0) ch = 'k';
        if (x === 15 && y >= 2 && y <= 13) ch = 'k';
        if (x === 14 && y >= 2 && y <= 7) ch = 'm';
        row += ch;
      }
      g.push(row);
    }
    return g;
  }
  DISH.plate = plate();
  DISH.doner = (function () {                         // Berlin: the spit, wide at the top
    var g = [];
    for (var y = 0; y < 16; y++) {
      var row = '';
      for (var x = 0; x < 16; x++) {
        var ch = '.', half = 6 - (y - 2) * 0.42, dx = Math.abs(x - 7.5);
        if (y >= 2 && y <= 12 && dx <= half) ch = (y % 3 === 1) ? 'y' : 'b';
        if (y >= 2 && y <= 12 && dx <= half && dx > half - 1 && x > 7) ch = 'r';
        if ((y <= 1 || y === 13) && (x === 7 || x === 8)) ch = 'k';
        if (y === 14 && x >= 4 && x <= 11) ch = 'k';
        if (y >= 4 && y <= 9 && x === 14 && y !== 9) ch = 'm';
        if (y === 9 && (x === 13 || x === 14)) ch = 'k';
        row += ch;
      }
      g.push(row);
    }
    return g;
  })();
  function drawDish(cv) {
    var g = DISH[cv.dataset.dish]; if (!g) return;
    var W = cv.clientWidth || 112, pad = 10, s = (W - pad * 2) / 16, ctx = sizeCanvas(cv, W, W), cells = [];
    g.forEach(function (row, y) { row.split('').forEach(function (ch, x) { if (C[ch]) cells.push([x, y, C[ch], 0.22]); }); });
    ctx.translate(pad, pad);
    sew(ctx, cells, s, 900);
  }

  // ── The red thread through the four cities
  var route = document.querySelector('.route'), tp = document.getElementById('thread-path');
  function drawThread() {
    var dishes = route.querySelectorAll('.dish'), rb = route.getBoundingClientRect(), pts = [];
    dishes.forEach(function (d) { var b = d.getBoundingClientRect(); pts.push([b.left - rb.left + b.width / 2, b.top - rb.top + b.height / 2]); });
    if (pts.length < 2) return;
    var horizontal = Math.abs(pts[1][1] - pts[0][1]) < 20, p = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], wob = (i % 2 ? 1 : -1) * 46;
      p += horizontal
        ? ' C ' + (a[0] + (b[0] - a[0]) * .35) + ' ' + (a[1] + wob) + ', ' + (a[0] + (b[0] - a[0]) * .65) + ' ' + (b[1] + wob) + ', ' + b[0] + ' ' + b[1]
        : ' C ' + (a[0] + wob) + ' ' + (a[1] + (b[1] - a[1]) * .35) + ', ' + (b[0] + wob) + ' ' + (a[1] + (b[1] - a[1]) * .65) + ', ' + b[0] + ' ' + b[1];
    }
    tp.setAttribute('d', p);
    var len = tp.getTotalLength();
    tp.style.strokeDasharray = '7 6';
    if (!reduce) {
      tp.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 2600, easing: 'cubic-bezier(.2,.8,.2,1)' });
      tp.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    }
  }

  // Run the sewing when each piece scrolls into view
  function whenVisible(el, fn) {
    if (!el) return;
    if (reduce || !('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(el);
  }
  whenVisible(band, drawBand);
  document.querySelectorAll('.dish').forEach(function (cv) { whenVisible(cv, function () { drawDish(cv); }); });
  whenVisible(route, drawThread);
  var rt; addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      var old = reduce; reduce = true;
      if (band) drawBand(); document.querySelectorAll('.dish').forEach(drawDish); if (route) drawThread();
      if (me && meImg.naturalWidth) drawPortrait();
      reduce = old;
    }, 200);
  });

  // CV button only once the file exists
  var cv = document.querySelector('.cv-btn');
  if (cv && location.protocol.indexOf('http') === 0 && window.fetch) {
    fetch(cv.getAttribute('href'), { method: 'HEAD' }).then(function (r) { if (r.ok) cv.hidden = false; }).catch(function () {});
  }

  // Copy email
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(b.dataset.copy).then(function () {
        b.textContent = 'Copied';
        setTimeout(function () { b.textContent = 'Copy'; }, 1600);
      });
    });
  });

  // Gentle reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('pre'); e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  var n = 0;
  els.forEach(function (el) {
    if (el.classList.contains('card')) el.style.setProperty('--stagger', (n++ % 4) * 0.08 + 's');
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); } else el.classList.add('in');
  });
})();
