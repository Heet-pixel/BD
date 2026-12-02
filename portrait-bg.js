/* Binary-particle portrait background (lightweight version)
   0 / 1 digits gather into a rotating sphere, then morph into the portrait.
   - small particle count, pre-built sprites (no per-frame allocation)
   - animation stops completely once the portrait has formed (0% CPU/GPU when idle)
   - touch / mouse wakes it up only while you interact
   Works on every screen size. */
(function () {
  "use strict";
  var SRC =
    "data:image/jpeg;base64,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";

  var cv = document.getElementById("pbg");
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext("2d");
  var reduce =
    window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IW = 360,
    IH = 450,
    TAU = Math.PI * 2,
    LEVELS = 16;
  var MORPH_START = 0.9,
    REVEAL = 2.4,
    SETTLE = MORPH_START + 3.4; /* seconds */
  var W = 0,
    H = 0,
    dpr = 1,
    N = 0,
    gs = 10,
    ready = false,
    imgData = null;
  var tx, ty, ci, gl, rnd, dly, dur, sgn, sth, syy, srr, scx, scy, ox, oy, dl2;
  var sprites = null,
    spSize = 16,
    under = null,
    ux = 0,
    uy = 0,
    uw = 0,
    uh = 0;
  var ptr = { x: -9999, y: -9999, on: false };
  var t = reduce ? 100 : 0,
    last = 0,
    running = false,
    revealed = false,
    root = document.documentElement;
  function reveal() {
    if (revealed) return;
    revealed = true;
    root.classList.remove("intro");
  }
  /* portrait stays alone on screen for HOLD ms after it has fully formed, then the front page appears */
  var HOLD = 4000,
    holdTimer = 0;
  function holdThenReveal() {
    if (holdTimer || revealed) return;
    holdTimer = setTimeout(reveal, HOLD);
  }

  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  function ease(k) {
    return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  }
  function easeOut(k) {
    return 1 - Math.pow(1 - k, 3);
  }

  /* only 2 glyphs x 16 brightness levels = 32 tiny sprites, all built once */
  function buildSprites() {
    sprites = [];
    for (var g = 0; g < 2; g++) {
      for (var l = 0; l < LEVELS; l++) {
        var s = document.createElement("canvas");
        s.width = s.height = spSize;
        var x = s.getContext("2d"),
          k = l / (LEVELS - 1);
        x.fillStyle =
          "rgb(" +
          Math.round(105 + 150 * k) +
          "," +
          Math.round(58 + 172 * Math.pow(k, 1.1)) +
          "," +
          Math.round(20 + 130 * Math.pow(k, 1.6)) +
          ")";
        x.font =
          "700 " +
          Math.round(spSize * 0.95) +
          'px "Courier New",Courier,monospace';
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.fillText(g ? "1" : "0", spSize / 2, spSize / 2 + spSize * 0.04);
        sprites[g * LEVELS + l] = s;
      }
    }
  }

  /* cleaned + sharpened gold-tone copy of the photo, drawn faintly under the digits so face / flower / clothes are true to the picture */
  function makeUnder() {
    var n = IW * IH,
      lum = new Float32Array(n),
      bl = new Float32Array(n),
      d = imgData,
      i,
      x,
      y,
      dx,
      dy;
    for (i = 0; i < n; i++)
      lum[i] =
        (d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114) / 255;
    function box(src, dst, r) {
      for (y = 0; y < IH; y++)
        for (x = 0; x < IW; x++) {
          var s = 0,
            c = 0;
          for (dy = -r; dy <= r; dy++) {
            var yy = y + dy;
            if (yy < 0 || yy >= IH) continue;
            for (dx = -r; dx <= r; dx++) {
              var xx = x + dx;
              if (xx < 0 || xx >= IW) continue;
              s += src[yy * IW + xx];
              c++;
            }
          }
          dst[y * IW + x] = s / c;
        }
    }
    var sm = new Float32Array(n);
    box(lum, sm, 1);
    box(sm, bl, 3);
    under = document.createElement("canvas");
    under.width = IW;
    under.height = IH;
    var u = under.getContext("2d"),
      im = u.createImageData(IW, IH),
      o = im.data;
    for (i = 0; i < n; i++) {
      var v = sm[i] + 1.0 * (sm[i] - bl[i]);
      var px = i % IW,
        py = (i / IW) | 0,
        fe = Math.min(px, IW - 1 - px, py, IH - 1 - py) / (IW * 0.07);
      var L = clamp((v - 0.08) / 0.42, 0, 1);
      L = Math.pow(L, 0.72) * clamp(fe, 0, 1);
      o[i * 4] = Math.round(255 * L);
      o[i * 4 + 1] = Math.round(205 * Math.pow(L, 1.15));
      o[i * 4 + 2] = Math.round(115 * Math.pow(L, 1.9));
      o[i * 4 + 3] = 255;
    }
    u.putImageData(im, 0, 0);
  }

  function build() {
    var mobile = Math.min(innerWidth, innerHeight) < 700;
    W = innerWidth;
    H = innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cv.style.width = W + "px";
    cv.style.height = H + "px";
    /* whole portrait always fits the screen */
    var sc = Math.min((W * 0.98) / IW, (H * 0.92) / IH);
    var cs = Math.max(
      3,
      Math.sqrt((IW * sc * IH * sc) / (mobile ? 14000 : 18000)),
    ); /* grid cell in screen px */
    gs = clamp(cs * 1.5, 4.5, 13);
    spSize = Math.ceil(gs * dpr * 1.5);
    buildSprites();
    ux = (W - IW * sc) / 2;
    uy = (H - IH * sc) / 2;
    uw = IW * sc;
    uh = IH * sc;
    var gw = Math.floor((IW * sc) / cs),
      gh = Math.floor((IH * sc) / cs),
      step = cs / sc;
    var gx0 = (W - gw * cs) / 2,
      gy0 = (H - gh * cs) / 2;
    var d = imgData,
      i,
      j,
      k,
      x,
      y,
      A = new Float32Array(gw * gh);
    /* 1. average the photo inside every cell (removes the grain) */
    for (j = 0; j < gh; j++)
      for (i = 0; i < gw; i++) {
        var x0 = Math.floor(i * step),
          x1 = Math.max(x0 + 1, Math.floor((i + 1) * step)),
          y0 = Math.floor(j * step),
          y1 = Math.max(y0 + 1, Math.floor((j + 1) * step)),
          s = 0,
          n = 0;
        for (y = y0; y < y1 && y < IH; y++)
          for (x = x0; x < x1 && x < IW; x++) {
            k = (y * IW + x) * 4;
            s += d[k] * 0.299 + d[k + 1] * 0.587 + d[k + 2] * 0.114;
            n++;
          }
        A[j * gw + i] = n ? s / n / 255 : 0;
      }
    /* 2. sharpen local detail (eyes, mouth, flower, clothing pattern) */
    var B = new Float32Array(gw * gh),
      V = new Float32Array(gw * gh),
      R2 = 2,
      vals = [];
    for (j = 0; j < gh; j++)
      for (i = 0; i < gw; i++) {
        var sm = 0,
          cn = 0;
        for (var dj = -R2; dj <= R2; dj++) {
          var jj = j + dj;
          if (jj < 0 || jj >= gh) continue;
          for (var di = -R2; di <= R2; di++) {
            var ii = i + di;
            if (ii < 0 || ii >= gw) continue;
            sm += A[jj * gw + ii];
            cn++;
          }
        }
        B[j * gw + i] = sm / cn;
        var v = A[j * gw + i] + 1.1 * (A[j * gw + i] - B[j * gw + i]);
        V[j * gw + i] = v;
        if (v > 0.05) vals.push(v);
      }
    vals.sort(function (a, b) {
      return a - b;
    });
    var hi = vals.length ? vals[Math.floor(vals.length * 0.985)] : 1;
    if (hi < 0.25) hi = 0.25;
    /* 3. one digit per bright cell */
    var list = [];
    for (j = 0; j < gh; j++)
      for (i = 0; i < gw; i++) {
        var L = clamp((V[j * gw + i] - 0.035) / (hi - 0.035), 0, 1);
        if (L < 0.04) continue;
        var bt =
          ([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][
            (j & 3) * 4 + (i & 3)
          ] +
            0.5) /
          16; /* ordered dither: dark areas get fewer digits */
        if (Math.min(1, L * 2.6) <= bt) continue;
        list.push(i, j, Math.pow(L, 0.8));
      }
    var cnt = list.length / 3,
      order = new Uint32Array(cnt);
    for (i = 0; i < cnt; i++) order[i] = i;
    for (i = cnt - 1; i > 0; i--) {
      var q = (Math.random() * (i + 1)) | 0,
        tmp = order[i];
      order[i] = order[q];
      order[q] = tmp;
    }
    N = cnt;
    tx = new Float32Array(N);
    ty = new Float32Array(N);
    ci = new Uint8Array(N);
    gl = new Uint8Array(N);
    rnd = new Float32Array(N);
    dly = new Float32Array(N);
    dur = new Float32Array(N);
    sgn = new Float32Array(N);
    sth = new Float32Array(N);
    syy = new Float32Array(N);
    srr = new Float32Array(N);
    scx = new Float32Array(N);
    scy = new Float32Array(N);
    ox = new Float32Array(N);
    oy = new Float32Array(N);
    dl2 = new Float32Array(N);
    var golden = Math.PI * (3 - Math.sqrt(5)),
      cx = W / 2,
      cy = H * 0.46,
      far = Math.max(W, H);
    for (i = 0; i < N; i++) {
      var o = order[i] * 3,
        gi = list[o],
        gj = list[o + 1],
        Lv = list[o + 2];
      tx[i] = gx0 + (gi + 0.5 + (Math.random() - 0.5) * 0.35) * cs;
      ty[i] = gy0 + (gj + 0.5 + (Math.random() - 0.5) * 0.35) * cs;
      ci[i] = clamp(
        Math.floor(Math.min(1, Math.pow(Lv, 0.75) * 1.05) * LEVELS),
        0,
        LEVELS - 1,
      );
      gl[i] = Math.random() < 0.5 ? 1 : 0;
      rnd[i] = Math.random();
      dly[i] = (ty[i] / H) * 0.7 + Math.random() * 0.5;
      dur[i] = 1.3 + Math.random() * 0.8;
      dl2[i] = Math.random() * 0.5;
      sgn[i] = Math.random() < 0.5 ? -1 : 1;
      var yy = 1 - (2 * (i + 0.5)) / N,
        rad = Math.sqrt(1 - yy * yy),
        shell = 0.78 + Math.random() * 0.22;
      sth[i] = i * golden;
      syy[i] = yy * shell;
      srr[i] = rad * shell;
      var a = Math.random() * TAU,
        dd = far * (0.55 + Math.random() * 0.7);
      scx[i] = cx + Math.cos(a) * dd;
      scy[i] = cy + Math.sin(a) * dd;
    }
    ready = true;
    kick();
  }

  function kick() {
    if (!ready || running || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(loop);
  }

  function loop(now) {
    if (document.hidden) {
      running = false;
      return;
    }
    var dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    t += dt;
    var settled = t > SETTLE;
    if (settled) holdThenReveal();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = 1;
    var ua = clamp((t - (MORPH_START + 1.8)) / 1.8, 0, 1);
    if (under && ua > 0) {
      ctx.globalAlpha = ua * 0.7;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(under, ux, uy, uw, uh);
      ctx.globalAlpha = 1;
    }
    var cx = W / 2,
      cy = H * 0.46,
      R = Math.min(W, H) * (W < H ? 0.36 : 0.3);
    var ang = t * 0.85,
      ca = Math.cos(ang),
      sa = Math.sin(ang),
      cb = Math.cos(0.35),
      sb = Math.sin(0.35);
    var breathe = 1 + Math.sin(t * 1.6) * 0.025,
      pa = 1,
      i,
      rp = ptr.on ? (Math.min(W, H) < 700 ? 55 : 80) : 0,
      rp2 = rp * rp,
      moving = 0;
    for (i = 0; i < N; i++) {
      var x,
        y,
        s = 1,
        al = 1;
      var m = clamp((t - MORPH_START - dly[i]) / dur[i], 0, 1);
      if (m >= 1) {
        x = tx[i] + ox[i];
        y = ty[i] + oy[i];
        if (rp) {
          var ddx = x - ptr.x,
            ddy = y - ptr.y,
            d2 = ddx * ddx + ddy * ddy;
          if (d2 < rp2 && d2 > 1) {
            var dd = Math.sqrt(d2),
              f = (1 - dd / rp) * 9;
            ox[i] += (ddx / dd) * f;
            oy[i] += (ddy / dd) * f;
          }
        }
        if (ox[i] !== 0 || oy[i] !== 0) {
          ox[i] *= 0.88;
          oy[i] *= 0.88;
          if (Math.abs(ox[i]) < 0.05 && Math.abs(oy[i]) < 0.05) {
            ox[i] = 0;
            oy[i] = 0;
          } else moving = 1;
        }
      } else {
        var th = sth[i],
          sx0 = Math.cos(th) * srr[i],
          sz0 = Math.sin(th) * srr[i],
          sy0 = syy[i];
        var x1 = sx0 * ca + sz0 * sa,
          z1 = -sx0 * sa + sz0 * ca;
        var y1 = sy0 * cb - z1 * sb,
          z2 = sy0 * sb + z1 * cb;
        var pp = 1 / (1 - z2 * 0.28),
          dep = (z2 + 1) / 2;
        var X = cx + R * breathe * x1 * pp,
          Y = cy + R * breathe * y1 * pp;
        s = (0.55 + 0.8 * dep) * pp;
        al = 0.3 + 0.7 * dep;
        var g = easeOut(clamp((t - dl2[i]) / 1.2, 0, 1));
        X = scx[i] + (X - scx[i]) * g;
        Y = scy[i] + (Y - scy[i]) * g;
        if (m > 0) {
          var e = ease(m),
            dx = tx[i] - X,
            dy = ty[i] - Y,
            sw = Math.sin(Math.PI * e) * 0.28 * sgn[i];
          x = X + dx * e - dy * sw;
          y = Y + dy * e + dx * sw;
          s = s + (1 - s) * e;
          al = al + (1 - al) * e;
        } else {
          x = X;
          y = Y;
        }
        al *= g;
      }
      if (Math.abs(al - pa) > 0.03) {
        ctx.globalAlpha = al;
        pa = al;
      }
      var z = gs * s;
      ctx.drawImage(
        sprites[gl[i] * LEVELS + ci[i]],
        x - z / 2,
        y - z / 2,
        z,
        z,
      );
    }
    ctx.globalAlpha = 1;
    /* keep animating only while something is moving; otherwise the finished portrait stays as a still image */
    if (!settled || ptr.on || moving) {
      requestAnimationFrame(loop);
    } else {
      running = false;
      holdThenReveal();
    }
  }

  /* pointer / touch makes the digits scatter a little */
  addEventListener(
    "pointermove",
    function (e) {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.on = true;
      if (t > SETTLE) kick();
    },
    { passive: true },
  );
  addEventListener(
    "pointerdown",
    function (e) {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.on = true;
      if (t > SETTLE) kick();
    },
    { passive: true },
  );
  function off() {
    ptr.on = false;
    ptr.x = ptr.y = -9999;
    kick();
  }
  addEventListener(
    "pointerup",
    function (e) {
      if (e.pointerType !== "mouse") off();
    },
    { passive: true },
  );
  addEventListener("pointercancel", off, { passive: true });
  document.addEventListener("mouseleave", off);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) kick();
  });

  var rt;
  addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      /* ignore tiny height changes caused by the mobile address bar */
      if (
        imgData &&
        (innerWidth !== W || innerHeight > H || innerHeight < H - 200)
      )
        build();
    }, 200);
  });
  addEventListener("orientationchange", function () {
    setTimeout(function () {
      if (imgData) build();
    }, 300);
  });

  var img = new Image();
  img.onload = function () {
    var c = document.createElement("canvas");
    c.width = IW;
    c.height = IH;
    var x = c.getContext("2d");
    x.drawImage(img, 0, 0, IW, IH);
    try {
      imgData = x.getImageData(0, 0, IW, IH).data;
    } catch (e) {
      reveal();
      return;
    }
    makeUnder();
    build();
  };
  img.onerror = reveal;
  img.src = SRC;
  setTimeout(
    reveal,
    15000,
  ); /* safety only: never keep the page hidden if something fails */
})();
