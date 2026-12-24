/* Winter touch: ice crystals falling behind the hero text.
   Dates are set in content/site.js (site.winterSnow). Outside them this file does nothing.
   The large crystals are patches of ordinary ice (ice Ih) seen down the c axis: rings of six oxygen
   atoms, with one hydrogen on every O–O line, covalently bonded to one oxygen (solid line) and
   hydrogen-bonded to the other (dotted line).
   A small water molecule walks along the foot of the hero and collects the crystals in a beaker. */
(function () {
  "use strict";
  var cfg = window.SITE && window.SITE.site && window.SITE.site.winterSnow, hero = document.getElementById("home");
  if (!cfg || !cfg.from || !cfg.to || !hero || /[?&]season=founding(&|$)/.test(location.search)) return;
  var now = new Date(), md = ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
  if (!(cfg.from <= cfg.to ? md >= cfg.from && md <= cfg.to : md >= cfg.from || md <= cfg.to)) return;   /* the range may cross the new year */

  var cv = document.createElement("canvas"), c = cv.getContext("2d"); if (!c) return;
  cv.className = "hero__snow"; cv.setAttribute("aria-hidden", "true"); hero.insertBefore(cv, hero.firstChild); hero.classList.add("has-snow");
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, flakes = [], raf = 0, last = 0, seen = true, col = "", dark = false, TAU = Math.PI * 2;
  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* Seven fused rings: 24 oxygen atoms and 30 O–O lines, bond length 1 */
  var O = [], B = [];
  (function () {
    var centres = [[0, 0]], i, j, k, s3 = Math.sqrt(3);
    for (i = 0; i < 6; i++) centres.push([s3 * Math.cos(i * TAU / 6), s3 * Math.sin(i * TAU / 6)]);
    centres.forEach(function (q) { for (k = 0; k < 6; k++) { var a = TAU / 12 + k * TAU / 6, x = q[0] + Math.cos(a), y = q[1] + Math.sin(a); if (!O.some(function (o) { return Math.hypot(o[0] - x, o[1] - y) < 0.1; })) O.push([x, y]); } });
    for (i = 0; i < O.length; i++) for (j = i + 1; j < O.length; j++) if (Math.abs(Math.hypot(O[i][0] - O[j][0], O[i][1] - O[j][1]) - 1) < 0.05) B.push([i, j]);
  })();
  /* Ice rules: an oxygen has two hydrogens of its own. With three neighbours in the plane it gives one or two
     of them there (the fourth neighbour lies along the c axis); it never gives more than two. */
  function protons() {
    for (var t = 0; t < 3000; t++) {
      var give = O.map(function () { return 0; }), deg = give.slice();
      var d = B.map(function (b) { var r = Math.random() < 0.5 ? 0 : 1; give[b[r]]++; deg[b[0]]++; deg[b[1]]++; return r; });
      if (give.every(function (g, i) { return g <= 2 && (deg[i] < 3 || g >= 1); })) return d;
    }
    return null;
  }

  function make(anywhere) {
    var z = Math.random(), k = z < 0.5 ? 0 : z < 0.8 ? 1 : 2, r = k === 0 ? rnd(2.5, 5) : k === 1 ? rnd(8, 14) : rnd(20, 34);
    return { k: k, r: r, o: 1, g: 1, x: rnd(0, W), y: anywhere ? rnd(-20, H) : -r - 10, v: k === 0 ? rnd(12, 20) : k === 1 ? rnd(16, 26) : rnd(15, 22), a: rnd(0, TAU), w: rnd(-0.14, 0.14), s: rnd(6, 18), p: rnd(0, TAU), f: rnd(0.25, 0.5), d: k === 2 ? protons() : null, arm: rnd(0.45, 0.62) };
  }
  function hexPath(r) { c.beginPath(); for (var i = 0; i < 6; i++) c.lineTo(r * Math.cos(i * TAU / 6), r * Math.sin(i * TAU / 6)); c.closePath(); }

  function draw(f, t) {
    var i, j, r = f.r, edge = f.g < 1 ? 1 : Math.min(1, (H - f.y) / 120);
    c.save(); c.translate(f.x + Math.sin(t * f.f + f.p) * f.s, f.y); c.rotate(f.a); c.scale(f.g, f.g); c.strokeStyle = c.fillStyle = col; c.lineCap = "round";
    c.globalAlpha = Math.max(0, edge) * f.o * (f.k === 0 ? 0.42 : f.k === 1 ? 0.45 : 0.55) * (dark ? 1 : 0.8);
    if (f.k === 0) { c.lineWidth = 1; hexPath(r); c.stroke(); }
    else if (f.k === 1) {                                   /* six-armed crystal: branches leave each arm at 60° */
      c.lineWidth = 1.1; c.beginPath();
      for (i = 0; i < 6; i++) { var a = i * TAU / 6, x = Math.cos(a), y = Math.sin(a); c.moveTo(0, 0); c.lineTo(r * x, r * y);
        for (j = 0; j < 2; j++) { var u = r * (f.arm + j * 0.24), l = r * (0.32 - j * 0.12); [-1, 1].forEach(function (g) { c.moveTo(u * x, u * y); c.lineTo(u * x + l * Math.cos(a + g * TAU / 6), u * y + l * Math.sin(a + g * TAU / 6)); }); } }
      c.stroke();
    } else {
      var m = r / 2.65, solid = new Path2D(), dots = new Path2D(), hy = new Path2D(), ox = new Path2D();
      B.forEach(function (b, n) { var g = f.d ? f.d[n] : 0, p = O[b[g]], q = O[b[1 - g]], hx = p[0] + (q[0] - p[0]) * 0.36, hz = p[1] + (q[1] - p[1]) * 0.36;   /* O–H 1.0 Å of O···O 2.76 Å */
        solid.moveTo(p[0] * m, p[1] * m); solid.lineTo(hx * m, hz * m); dots.moveTo(hx * m, hz * m); dots.lineTo(q[0] * m, q[1] * m); hy.moveTo(hx * m + 1, hz * m); hy.arc(hx * m, hz * m, 1, 0, TAU); });
      O.forEach(function (o) { ox.moveTo(o[0] * m + 2, o[1] * m); ox.arc(o[0] * m, o[1] * m, 2, 0, TAU); });
      c.lineWidth = 1.2; c.stroke(solid); c.fill(hy); c.fill(ox); c.lineWidth = 0.9; c.setLineDash([0.5, 2.2]); c.stroke(dots);
    }
    c.restore();
  }
  /* Crystals fade while they pass behind the text, so it stays easy to read */
  var boxes = [], checked = -1e9;
  function measure(t) {
    if (t - checked < 700) return; checked = t; var h = hero.getBoundingClientRect();
    boxes = [].map.call(hero.querySelectorAll(".hero__copy > *"), function (e) { var b = e.getBoundingClientRect(); return [b.left - h.left, b.top - h.top, b.right - h.left, b.bottom - h.top]; });
  }
  function clearOf(f, t) {
    var x = f.x + Math.sin(t * f.f + f.p) * f.s, r = f.r;
    return boxes.some(function (b) { return x + r > b[0] && x - r < b[2] && f.y + r > b[1] && f.y - r < b[3]; }) ? 0.3 : 1;
  }
  function theme() {
    var m = /(\d+)\D+(\d+)\D+(\d+)/.exec(getComputedStyle(document.body).backgroundColor); dark = !!m && +m[1] + +m[2] + +m[3] < 330;
    col = dark ? "#CFE8F5" : "#0084BD";
  }

  /* The collector: one oxygen (body) standing on its two hydrogens, H–O–H angle 104.5° */
  var FULL = 8, HALF = 104.5 / 2 * Math.PI / 180, me = { x: -1, n: 0, mode: 0, m: 0, walk: 0, dir: 1, go: 0, hop: 0, to: null };
  function big() { return W < 760 ? 15 : 19; }
  function rim() { var R = big(); return H - 5 - R * 3.62; }                 /* height of the beaker mouth */
  function at(f, t) { return f.x + Math.sin(t * f.f + f.p) * f.s; }
  function star(x, y, r, a) { c.beginPath(); for (var i = 0; i < 3; i++) { var q = a + i * TAU / 6; c.moveTo(x - r * Math.cos(q), y - r * Math.sin(q)); c.lineTo(x + r * Math.cos(q), y + r * Math.sin(q)); } c.stroke(); }

  function collect(t, dt) {
    var R = big(), top = rim(), pace = 62, best = 1e9, lost = me.to && (flakes.indexOf(me.to) < 0 || me.to.y > top + 14); if (lost) me.to = null;
    me.hop = Math.max(0, me.hop - dt * 2.4);
    if (me.mode === 1) { me.m = Math.min(1, me.m + dt / 3.5); if (me.m === 1) { me.mode = 2; me.hop = 1; } }           /* the snow melts */
    else if (me.mode === 2) { me.n = Math.max(0, me.n - dt * 3); if (!me.n) { me.mode = 0; me.m = 0; } }                  /* and the beaker empties */
    else if (!me.to) flakes.forEach(function (f) {
      var T = (top - f.y) / f.v, x = at(f, t + T); if (T < 0.4 || f.y < 0 || x < R * 2 || x > W - R * 2 || Math.abs(x - me.x) > pace * T) return;
      if (T < best) { best = T; me.to = f; }
    });
    var goal = me.to && me.mode === 0 ? at(me.to, me.to.y > top - 90 ? t : t + (top - me.to.y) / me.to.v) : me.x, d = goal - me.x, want = Math.max(-pace, Math.min(pace, d * 4));
    me.go += (want - me.go) * Math.min(1, dt * 7); if (Math.abs(me.go) > 3) { me.walk += Math.abs(me.go) * dt / (R * 0.62); if (Math.abs(me.go) > 12) me.dir = me.go > 0 ? 1 : -1; }
    me.x = Math.max(R * 2, Math.min(W - R * 2, me.x + me.go * dt));
    var f = me.to; if (f && me.mode === 0 && Math.abs(at(f, t) - me.x) < R * 1.3 && f.y > top - 60) {
      f.g = Math.min(f.g, Math.max(0.12, Math.min(1, R * 0.62 / f.r + (top - f.y) / 60))); f.x += (me.x - at(f, t)) * Math.min(1, dt * 6);
      if (f.y > top + 4) { flakes[flakes.indexOf(f)] = make(false); me.to = null; me.hop = 1; if (++me.n >= FULL) me.mode = 1; }
    }
  }
  function drawMe(t) {
    var R = big(), moving = Math.min(1, Math.abs(me.go) / 40), sway = Math.sin(me.walk) * 0.13 * moving, L = 1.15 * R, r = 0.42 * R, i, g;
    var body = dark ? "#2F9FD6" : "#0084BD", line = dark ? "#CFE8F5" : "#00618C", hy = dark ? "#EAF6FC" : "#FFFFFF";
    c.save(); c.lineCap = c.lineJoin = "round"; c.translate(me.x, H - 5);
    c.globalAlpha = dark ? 0.35 : 0.13; c.fillStyle = dark ? "#000" : "#00445F"; c.beginPath(); c.ellipse(0, 1, R * 1.45, R * 0.17, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    c.translate(0, -Math.abs(Math.sin(me.walk)) * 2.2 * moving - Math.sin(me.hop * Math.PI) * R * 0.22); c.rotate(sway); c.translate(0, -(L * Math.cos(HALF) + r));
    /* beaker, held above the head */
    var w = R * 0.92, h = R * 1.42, by = -R * 1.08, u = Math.min(1, me.n / FULL), lv = u * h * 0.8;
    c.strokeStyle = body; c.lineWidth = R * 0.24; [-1, 1].forEach(function (k) { c.beginPath(); c.moveTo(k * R * 0.86, -R * 0.35); c.quadraticCurveTo(k * R * 1.42, -R * 0.9, k * w, by - h * 0.3); c.stroke(); });
    c.fillStyle = dark ? "rgba(207,232,245,.10)" : "rgba(255,255,255,.65)"; c.fillRect(-w, by - h, 2 * w, h);
    if (lv > 0.5) {
      var hill = (1 - me.m) * R * 0.2, lw = lv * (1 - 0.3 * me.m);                                  /* loose snow holds air, so the water stands lower */
      c.beginPath(); c.moveTo(-w, by); c.lineTo(-w, by - lw); c.quadraticCurveTo(0, by - lw - hill * 2, w, by - lw); c.lineTo(w, by); c.closePath();
      c.globalAlpha = 1 - me.m; c.fillStyle = dark ? "#F2FAFE" : "#DDF0F9"; c.fill(); c.globalAlpha = me.m * 0.75; c.fillStyle = "#3FB1E3"; c.fill();
      c.globalAlpha = (1 - me.m) * 0.9; c.strokeStyle = dark ? "#2F9FD6" : "#0084BD"; c.lineWidth = 1;
      for (i = 0; i < Math.min(FULL, Math.floor(me.n)); i++) star(((i % 3) - 1) * w * 0.58 + (Math.floor(i / 3) % 2 ? w * 0.16 : 0), by - R * 0.24 - Math.floor(i / 3) * h * 0.27, R * 0.17, i);
      c.globalAlpha = 1;
    }
    c.strokeStyle = line; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-w - R * 0.14, by - h - 1); c.lineTo(-w, by - h + R * 0.12); c.lineTo(-w, by); c.lineTo(w, by); c.lineTo(w, by - h + R * 0.12); c.lineTo(w + R * 0.14, by - h - 1);
    for (i = 1; i < 4; i++) { c.moveTo(w, by - h * i * 0.23); c.lineTo(w - R * 0.24, by - h * i * 0.23); } c.stroke();
    /* hydrogens, then oxygen */
    [-1, 1].forEach(function (k) { c.fillStyle = hy; c.strokeStyle = line; c.lineWidth = 1.4; c.beginPath(); c.arc(k * L * Math.sin(HALF), L * Math.cos(HALF), r, 0, TAU); c.fill(); c.stroke(); });
    c.fillStyle = body; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
    c.globalAlpha = 0.22; c.fillStyle = "#fff"; c.beginPath(); c.ellipse(-R * 0.4, -R * 0.56, R * 0.28, R * 0.15, -0.6, 0, TAU); c.fill(); c.globalAlpha = 1;
    /* scarf */
    c.strokeStyle = "#E0A83C"; c.lineWidth = R * 0.26; c.beginPath(); c.moveTo(-R * 0.84, R * 0.42); c.quadraticCurveTo(0, R * 0.98, R * 0.84, R * 0.42); c.stroke();
    c.beginPath(); c.moveTo(-me.dir * R * 0.5, R * 0.66); c.lineTo(-me.dir * (R * 0.72 + moving * R * 0.3), R * (1.12 - moving * 0.15) + Math.sin(t * 5) * moving * 1.5); c.stroke();
    /* face, looking where it walks */
    g = me.dir * R * 0.14; var up = me.to && me.mode === 0 ? -R * 0.07 : 0, joy = me.hop > 0.05 || me.mode > 0, shut = !joy && (t + 1) % 4.3 < 0.13;
    c.fillStyle = c.strokeStyle = "#fff"; c.lineWidth = R * 0.11;
    [-1, 1].forEach(function (k) { var ex = g + k * R * 0.34, ey = -R * 0.16 + up; c.beginPath(); if (joy) { c.arc(ex, ey + R * 0.06, R * 0.14, Math.PI, TAU); c.stroke(); } else if (shut) { c.moveTo(ex - R * 0.12, ey); c.lineTo(ex + R * 0.12, ey); c.stroke(); } else { c.ellipse(ex, ey, R * 0.12, R * 0.17, 0, 0, TAU); c.fill(); } });
    c.beginPath(); c.arc(g, R * 0.1, R * 0.2, 0.25, Math.PI - 0.25); c.stroke();
    c.restore();
  }
  function paint(t) { c.clearRect(0, 0, W, H); flakes.forEach(function (f) { draw(f, t); }); drawMe(t); }
  function size() {
    var w = hero.clientWidth, h = hero.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); if (!w || w === W && h === H) return;
    var fresh = w !== W; W = w; H = h; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (fresh) { flakes = []; for (var i = 0, n = Math.max(12, Math.min(30, Math.round(w / 42))); i < n; i++) flakes.push(make(true)); }
    if (me.x < 0) { me.x = W * 0.3; if (still) me.n = 5; } me.x = Math.max(40, Math.min(W - 40, me.x));
    checked = -1e9; measure(last); flakes.forEach(function (f) { f.o = clearOf(f, last / 1000); }); theme(); paint(last / 1000);
  }
  function step(t) {
    raf = 0; var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; measure(t);
    flakes.forEach(function (f, i) { f.y += f.v * dt; f.a += f.w * dt; f.o += (clearOf(f, t / 1000) - f.o) * Math.min(1, dt * 2.5); if (f.y > H + 5) flakes[i] = make(false); });
    collect(t / 1000, dt); paint(t / 1000); go();
  }
  function go() { if (!raf && !still && seen && !document.hidden) raf = requestAnimationFrame(step); }

  size();
  if ("ResizeObserver" in window) new ResizeObserver(size).observe(hero); else window.addEventListener("resize", size);
  new MutationObserver(function () { theme(); paint(last / 1000); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (window.matchMedia) { var mq = window.matchMedia("(prefers-color-scheme: dark)"); if (mq.addEventListener) mq.addEventListener("change", function () { theme(); paint(last / 1000); }); }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; go(); }).observe(hero);   /* no work when the hero is off screen */
  document.addEventListener("visibilitychange", go);
  go();
})();
