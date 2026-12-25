/* Saudi Founding Day (22 February): a Najdi mud-brick skyline at the foot of the hero.
   Dates are set in content/site.js (site.foundingDay). Outside them this file does nothing.
   Preview at any time with ?season=founding
   The triangles above the wall are drawn as the silica sheet of clay minerals seen from above:
   SiO4 tetrahedra sharing their three basal oxygens, which closes rings of six. */
(function () {
  "use strict";
  var cfg = window.SITE && window.SITE.site && window.SITE.site.foundingDay, hero = document.getElementById("home"), root = document.documentElement;
  if (!cfg || !cfg.from || !cfg.to || !hero) return;
  var now = new Date(), md = ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
  if (!/[?&]season=founding(&|$)/.test(location.search) && !(md >= cfg.from && md <= cfg.to)) return;

  var TXT = {
    ar: ["يوم التأسيس", "22 فبراير 1727م", "المثلثات فوق السور رباعيات سيليكا كما تترابط في معادن الطين، ومن الطوب الطيني بُنيت الدرعية."],
    en: ["Saudi Founding Day", "22 February 1727", "The triangles above the wall are silica tetrahedra, linked as they are in clay minerals. Diriyah was built of mud brick."]
  };
  var copy = hero.querySelector(".hero__copy"), note = document.createElement("div"); note.className = "founding";
  note.innerHTML = '<p class="founding__title"><strong></strong><span></span></p><p class="founding__note"></p>';
  if (copy) copy.insertBefore(note, copy.firstChild);
  hero.classList.add("has-founding");
  function words() {
    var t = TXT[root.lang === "ar" ? "ar" : "en"];
    note.querySelector("strong").textContent = t[0]; note.querySelector("span").textContent = t[1]; note.querySelector(".founding__note").textContent = t[2];
  }
  words(); new MutationObserver(words).observe(root, { attributes: true, attributeFilter: ["lang"] });

  var box = document.createElement("div"); box.className = "founding__scene"; box.setAttribute("aria-hidden", "true"); hero.insertBefore(box, hero.firstChild);
  var W = 0, first = true;
  function n(v) { return Math.round(v * 10) / 10; }
  function seed(i) { var x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }

  /* The builder: a water molecule (oxygen body on two hydrogens, H–O–H angle 104.5°) in a shemagh and agal.
     It carries mud bricks one by one and lays a stepped Najdi merlon. Water makes the clay workable, then
     evaporates: each brick is laid dark and wet, and turns lighter as it dries. */
  var cv = document.createElement("canvas"), c = cv.getContext("2d"), TAU = Math.PI * 2, HALF = 104.5 / 2 * Math.PI / 180;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches, seen = true, raf = 0, last = 0, dark = false, toned = -1e9;
  var R = 19, CW = 0, CH = 0, PACE = 78, TOTAL = 10, me = { x: 0, go: 0, walk: 0, dir: 1, job: "fetch", t: 0, load: false, laid: [], fade: 1 };
  cv.className = "founding__builder";
  function bw() { return R * 1.36; }
  function bh() { return R * 0.64; }
  function slot(i) {                                        /* rows of 4, 3, 2 and 1 bricks */
    var row = 0, n = 4; while (i >= n) { i -= n; n--; row++; }
    return [R * 0.6 + (4 - n) * bw() / 2 + i * bw() + bw() / 2, CH - 6 - row * bh() - bh() / 2];
  }
  function stand() { return R * 0.6 + 4 * bw() + R * 1.75; }          /* where it stops beside the new merlon */
  function pile() { return CW - R * 3.4; }                            /* the wet clay */
  function mix(a, b, q) { return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * q); }).join(",") + ")"; }
  function brick(x, y, age, a) {
    var q = Math.min(1, age / 9), w = bw(), h = bh();
    c.save(); c.translate(x, y); c.rotate(a || 0); c.fillStyle = dark ? mix([64, 40, 24], [176, 130, 88], q) : mix([98, 62, 36], [222, 180, 130], q);
    c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = dark ? "#24160C" : "#5B3A20"; c.lineWidth = 1.1; c.strokeRect(-w / 2, -h / 2, w, h);
    c.globalAlpha *= 0.4; c.lineWidth = 1; c.beginPath(); [[-0.3, -0.12, 0.13], [0.08, 0.16, 0.16], [0.24, -0.2, 0.1]].forEach(function (s) { c.moveTo(s[0] * w, s[1] * h); c.lineTo((s[0] + s[2]) * w, (s[1] - 0.06) * h); }); c.stroke();   /* straw */
    c.restore();
  }
  function hands() { var L = 1.15 * R, r = 0.42 * R; return CH - 5 - (L * Math.cos(HALF) + r) - R * 1.62; }     /* height of a carried brick */

  function figure(t) {
    var moving = Math.min(1, Math.abs(me.go) / 45), L = 1.15 * R, r = 0.42 * R, joy = me.job === "joy", hop = joy ? Math.abs(Math.sin(me.t * 5)) * R * 0.34 : 0, dip = me.job === "lift" ? Math.sin(Math.min(1, me.t / 0.5) * Math.PI) * R * 0.18 : 0;
    var body = dark ? "#2F9FD6" : "#0084BD", line = dark ? "#CFE8F5" : "#00557C", up = me.load || joy || me.job === "toss";
    c.save(); c.lineCap = c.lineJoin = "round"; c.translate(me.x, CH - 5);
    c.globalAlpha = 0.28; c.fillStyle = "#1d0f05"; c.beginPath(); c.ellipse(0, 1, R * 1.4, R * 0.16, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
    c.translate(0, -Math.abs(Math.sin(me.walk)) * 2.2 * moving - hop + dip); c.rotate(Math.sin(me.walk) * 0.11 * moving); c.translate(0, -(L * Math.cos(HALF) + r));
    [-1, 1].forEach(function (k) { c.fillStyle = "#fff"; c.strokeStyle = line; c.lineWidth = 1.4; c.beginPath(); c.arc(k * L * Math.sin(HALF), L * Math.cos(HALF), r, 0, TAU); c.fill(); c.stroke(); });
    c.fillStyle = body; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill();
    /* shemagh: white cloth with a red check, falling on both sides of the face */
    var sw = -me.dir * moving * R * 0.14;
    var cloth = new Path2D(); cloth.moveTo(-1.2 * R + sw, 0.82 * R); cloth.quadraticCurveTo(-1.16 * R, 0, -0.98 * R, -0.5 * R); cloth.quadraticCurveTo(-0.62 * R, -1.24 * R, 0, -1.24 * R); cloth.quadraticCurveTo(0.62 * R, -1.24 * R, 0.98 * R, -0.5 * R); cloth.quadraticCurveTo(1.16 * R, 0, 1.2 * R + sw, 0.82 * R);
    cloth.quadraticCurveTo(0.96 * R + sw, 0.86 * R, 0.74 * R + sw, 0.7 * R); cloth.quadraticCurveTo(0.88 * R, 0.1 * R, 0.7 * R, -0.34 * R); cloth.quadraticCurveTo(0, -0.74 * R, -0.7 * R, -0.34 * R); cloth.quadraticCurveTo(-0.88 * R, 0.1 * R, -0.74 * R + sw, 0.7 * R); cloth.quadraticCurveTo(-0.96 * R + sw, 0.86 * R, -1.2 * R + sw, 0.82 * R); cloth.closePath();
    c.fillStyle = "#fff"; c.fill(cloth); c.save(); c.clip(cloth); c.strokeStyle = "#C2272D"; c.globalAlpha = 0.8; c.lineWidth = R * 0.06; c.beginPath();
    for (var g = -3; g <= 3; g += 0.3) { c.moveTo((g - 1.4) * R, -1.4 * R); c.lineTo((g + 1.4) * R, 1.4 * R); c.moveTo((g + 1.4) * R, -1.4 * R); c.lineTo((g - 1.4) * R, 1.4 * R); } c.stroke(); c.restore();
    c.strokeStyle = dark ? "#E9D9D9" : "#8E2A2E"; c.lineWidth = 0.9; c.stroke(cloth);
    c.strokeStyle = "#15110E"; c.lineWidth = R * 0.13; [0, 0.17].forEach(function (o) { c.beginPath(); c.moveTo((-0.95 + o * 0.45) * R, (-0.56 - o) * R); c.quadraticCurveTo(0, (-1.08 - o) * R, (0.95 - o * 0.45) * R, (-0.56 - o) * R); c.stroke(); });   /* agal */
    /* face */
    var e = me.dir * R * 0.12, shut = (t + 1) % 4.3 < 0.13; c.fillStyle = c.strokeStyle = "#fff"; c.lineWidth = R * 0.11;
    [-1, 1].forEach(function (k) { var ex = e + k * R * 0.32, ey = -R * 0.1; c.beginPath(); if (joy) { c.arc(ex, ey + R * 0.06, R * 0.14, Math.PI, TAU); c.stroke(); } else if (shut) { c.moveTo(ex - R * 0.12, ey); c.lineTo(ex + R * 0.12, ey); c.stroke(); } else { c.ellipse(ex, ey, R * 0.12, R * 0.17, 0, 0, TAU); c.fill(); } });
    c.beginPath(); c.arc(e, R * 0.17, R * 0.22, 0.25, Math.PI - 0.25); c.stroke();
    /* arms: raised with a brick or in celebration, otherwise relaxed */
    c.strokeStyle = body; c.lineWidth = R * 0.24;
    [-1, 1].forEach(function (k) { c.beginPath(); c.moveTo(k * R * 0.9, R * 0.12); if (up) c.quadraticCurveTo(k * R * 1.5, -R * 0.6, k * (joy ? R * 1.3 : bw() * 0.46), -R * (joy ? 1.35 : 1.42)); else c.quadraticCurveTo(k * R * 1.36, R * 0.24, k * R * (1.3 + 0.1 * Math.sin(me.walk) * k), R * 0.62); c.stroke(); });
    if (me.load) brick(0, -R * 1.62, 0);
    c.restore();
  }
  function paint(t) {
    var i, p; c.clearRect(0, 0, CW, CH);
    /* wet clay with a little water beside it */
    p = pile() + R * 1.9; c.fillStyle = dark ? "#2F86B0" : "#4FB0DC"; c.beginPath(); c.ellipse(p + R * 0.35, CH - 5, R * 1.1, R * 0.2, 0, 0, TAU); c.fill();
    c.fillStyle = dark ? "#40281A" : "#623E24"; c.beginPath(); c.moveTo(p - R * 1.05, CH - 4); c.quadraticCurveTo(p - R * 0.7, CH - 4 - R * 0.95, p - R * 0.1, CH - 4 - R * 0.9); c.quadraticCurveTo(p + R * 0.45, CH - 4 - R * 0.8, p + R * 0.75, CH - 4); c.closePath(); c.fill();
    c.globalAlpha = me.fade; me.laid.forEach(function (b, n) { var q = slot(n); if (b.fly < 1) {
      var k = b.fly, x0 = stand(), y0 = hands(); brick(x0 + (q[0] - x0) * k, y0 + (q[1] - y0) * k - Math.sin(k * Math.PI) * R * 0.55, 0); } else brick(q[0], q[1], b.age); });
    c.globalAlpha = 1; figure(t);
  }
  function walkTo(x, dt) {
    var d = x - me.x; me.go += (Math.max(-PACE, Math.min(PACE, d * 5)) - me.go) * Math.min(1, dt * 9); me.x += me.go * dt; me.walk += Math.abs(me.go) * dt / (R * 0.62);
    if (Math.abs(me.go) > 12) me.dir = me.go > 0 ? 1 : -1; if (Math.abs(d) < 1.5) { me.go = 0; return true; } return false;
  }
  function job(name) { me.job = name; me.t = 0; }
  function work(dt) {
    me.t += dt; me.laid.forEach(function (b) { if (b.fly < 1) b.fly = Math.min(1, b.fly + dt / 0.5); else b.age += dt; });
    if (me.job === "fetch") { if (walkTo(pile(), dt)) job("lift"); }
    else if (me.job === "lift") { if (me.t > 0.25) me.load = true; if (me.t > 0.55) job("carry"); }
    else if (me.job === "carry") { if (walkTo(stand(), dt)) { me.dir = -1; me.load = false; me.laid.push({ fly: 0, age: 0 }); job("toss"); } }
    else if (me.job === "toss") { if (me.t > 0.6) job(me.laid.length < TOTAL ? "fetch" : "joy"); }
    else if (me.job === "joy") { if (me.t > 7) job("clear"); }                                          /* long enough to see the last bricks dry */
    else { me.fade = Math.max(0, 1 - me.t / 1.4); if (!me.fade) { me.laid = []; me.fade = 1; job("fetch"); } }
  }
  function tone(t) {
    if (t - toned < 500) return; toned = t; var m = /(\d+)\D+(\d+)\D+(\d+)/.exec(getComputedStyle(document.body).backgroundColor); dark = !!m && +m[1] + +m[2] + +m[3] < 330;
  }
  function step(t) { raf = 0; var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t; tone(t); work(dt); paint(t / 1000); run(); }
  function run() { if (!raf && !still && seen && !document.hidden && CW) raf = requestAnimationFrame(step); }
  function place(w, k) {                                    /* called after every rebuild of the skyline */
    var wide = w > 760, dpr = Math.min(2, window.devicePixelRatio || 1), old = CW, from = old ? me.x / old : 0.75;
    R = wide ? 19 : 14; CW = Math.min(w - 16, wide ? 330 : 236); CH = Math.round(R * 5.2);
    cv.width = Math.round(CW * dpr); cv.height = Math.round(CH * dpr); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    cv.style.width = CW + "px"; cv.style.height = CH + "px"; cv.style.left = Math.round(wide ? w * 0.252 : w * 0.06) + "px"; box.appendChild(cv);
    me.x = from * CW; if (still && !me.laid.length) { me.x = pile() - R * 1.2; me.load = true; for (var i = 0; i < 7; i++) me.laid.push({ fly: 1, age: 9 }); }
    toned = -1e9; tone(0); paint(0); toned = -1e9; run();
  }
  function build() {
    var w = hero.clientWidth; if (!w || w === W) return; W = w;
    var pad = parseFloat(getComputedStyle(hero).paddingBottom) || 100, k = Math.max(0.62, Math.min(1, pad / 118)), H = 430 * k, s = "", i, j;
    function tri(x, y, a, c, d) { return '<path class="' + c + '"' + (d == null ? "" : ' data-d="' + n(d) + '"') + ' d="M' + n(x - a / 2) + " " + n(y) + "h" + n(a) + "l" + n(-a / 2) + " " + n(-a * 0.866) + 'z"/>'; }

    /* --- silica sheet: corner-sharing triangles, one Si under the middle of each, an O at each corner --- */
    var a = 25 * k, h = a * 0.866, top = H - 46 * k, rows = 6, net = "", si = "", ox = "";
    for (j = 0; j < rows; j++) for (i = -1; i * 2 * a < w + 2 * a; i++) {
      var x = i * 2 * a + (j % 2 ? a : 0), y = top - j * 2 * h, f = seed(i * 31 + j * 7), op = Math.pow(1 - j / rows, 1.3); if (f > op + 0.22) continue;
      var o = ' opacity="' + n(Math.max(0.1, op)) + '" data-d="' + n(0.5 + j * 0.22 + f * 0.5) + '"';
      net += '<g class="founding__in"' + o + '><path class="founding__net" d="M' + n(x) + " " + n(y) + "h" + n(a) + "l" + n(-a / 2) + " " + n(-h) + "zm" + n(a / 2) + " " + n(-h) + "l" + n(a / 2) + " " + n(-h) + "h" + n(-a) + 'z"/>' +
        '<g class="founding__si"><circle cx="' + n(x + a / 2) + '" cy="' + n(y - h / 3) + '" r="1.7"/><circle cx="' + n(x + a / 2) + '" cy="' + n(y - h * 5 / 3) + '" r="1.7"/></g>' +
        '<g class="founding__o"><circle cx="' + n(x) + '" cy="' + n(y) + '" r="2.1"/><circle cx="' + n(x + a) + '" cy="' + n(y) + '" r="2.1"/><circle cx="' + n(x + a / 2) + '" cy="' + n(y - h) + '" r="2.1"/><circle cx="' + n(x) + '" cy="' + n(y - 2 * h) + '" r="2.1"/><circle cx="' + n(x + a) + '" cy="' + n(y - 2 * h) + '" r="2.1"/></g></g>';
    }
    s += net;

    /* --- date palms, behind the wall --- */
    function palm(px, ph) {
      var y0 = H, y1 = H - ph * k, r = '<g class="founding__palm"><path d="M' + n(px - 2.6 * k) + " " + n(y0) + "Q" + n(px + 3 * k) + " " + n((y0 + y1) / 2) + " " + n(px - 1) + " " + n(y1) + "h" + n(2.6 * k) + "Q" + n(px + 7 * k) + " " + n((y0 + y1) / 2) + " " + n(px + 3 * k) + " " + n(y0) + 'z"/>';
      [-196, -178, -160, -141, -121, -101, -80, -60, -40, -21, -3, 15].forEach(function (g, q) {
        var t = g * Math.PI / 180, l = (25 + (q % 2) * 4) * k, ex = px + Math.cos(t) * l, ey = y1 + Math.sin(t) * l * 0.7 + 9 * k, cx = px + Math.cos(t) * l * 0.6, cy = y1 + Math.sin(t) * l * 0.95 - 5 * k;
        r += '<path d="M' + n(px) + " " + n(y1) + "Q" + n(cx) + " " + n(cy) + " " + n(ex) + " " + n(ey) + "Q" + n(cx) + " " + n(cy + 8.5 * k) + " " + n(px) + " " + n(y1 + 2) + 'z"/>';
      });
      return r + "</g>";
    }
    var wide = w > 760;
    (wide ? [[0.135, 88], [0.168, 70], [0.6, 84], [0.885, 88]] : [[0.3, 88], [0.8, 80]]).forEach(function (p) { s += palm(w * p[0], p[1]); });

    /* --- wall and towers: tapered mud brick with stepped merlons and rows of small triangular openings --- */
    function merlons(x0, x1, y) {                      /* a line of stepped merlons between x0 and x1 */
      var c = Math.max(2, Math.round((x1 - x0) / (15 * k))), st = (x1 - x0) / c, u = 3.4 * k, d = "";
      for (var q = 0; q < c; q++) { var m = x0 + q * st, g = st * 0.14, b = (st - 2 * g) / 5; d += "L" + n(m + g) + " " + n(y) + "v" + n(-u) + "h" + n(b) + "v" + n(-u) + "h" + n(b) + "v" + n(-u) + "h" + n(b) + "v" + n(u) + "h" + n(b) + "v" + n(u) + "h" + n(b) + "v" + n(u); }
      return d;
    }
    var lit = 0;
    function block(x0, bw, bh, cls, lines) {
      var t = bh * 0.045, y = H - bh, d = "M" + n(x0) + " " + n(H) + "L" + n(x0 + t) + " " + n(y) + merlons(x0 + t, x0 + bw - t, y) + "L" + n(x0 + bw - t) + " " + n(y) + "L" + n(x0 + bw) + " " + n(H) + "z", r = '<path class="' + cls + '" d="' + d + '"/>';
      r += '<path class="founding__band" d="M' + n(x0 + t) + " " + n(y + 5 * k) + "H" + n(x0 + bw - t) + '"/>';
      for (var q = 0; q < lines; q++) { var c = Math.max(2, Math.floor((bw - 14 * k) / (13 * k))) - (q % 2), sp = 13 * k, sx = x0 + bw / 2 - (c - 1) * sp / 2; for (var z = 0; z < c; z++) { lit++; r += tri(sx + z * sp, y + (19 + q * 14) * k, 6.6 * k, "founding__win" + (seed(lit * 3) < 0.4 ? " is-lit" : ""), seed(lit) * 6); } }
      return r;
    }
    s += block(-6, w + 12, 40 * k, "founding__wall", 0);
    var gate = w * (wide ? 0.4 : 0.52);
    (wide ? [[0.015, 78, 82, 2], [0.2, 64, 98, 3], [0.4, 118, 74, 2], [0.68, 58, 104, 3], [0.785, 84, 72, 2], [0.94, 66, 92, 3]] : [[-0.02, 72, 84, 2], [0.4, 104, 72, 2], [0.86, 70, 96, 3]]).forEach(function (b) { var bw = b[1] * k; if (b[1] > 100) gate = w * b[0] + bw / 2; s += block(w * b[0], bw, b[2] * k, "founding__tower", b[3]); });
    s += '<path class="founding__door" d="M' + n(gate - 9 * k) + " " + n(H) + "v" + n(-27 * k) + "h" + n(18 * k) + "v" + n(27 * k) + 'z"/>';

    box.style.height = H + "px";
    box.innerHTML = '<svg width="' + w + '" height="' + n(H) + '" viewBox="0 0 ' + w + " " + n(H) + '">' + s + "</svg>";
    box.querySelectorAll("[data-d]").forEach(function (e) { e.style.setProperty("--d", (first || e.classList.contains("founding__win") ? e.getAttribute("data-d") : 0) + "s"); });
    first = false; if (c) place(w, k);
  }
  /* the sheet fades where it passes behind the text, so the text stays easy to read */
  function clear() {
    var b = copy ? [].map.call(copy.children, function (e) { return e.getBoundingClientRect(); }) : [];
    box.querySelectorAll(".founding__in").forEach(function (g) {
      var r = g.getBoundingClientRect(), hit = b.some(function (c) { return r.right > c.left - 6 && r.left < c.right + 6 && r.bottom > c.top - 6 && r.top < c.bottom + 10; });
      g.style.opacity = hit ? Math.min(0.14, +g.getAttribute("opacity")) : "";
    });
  }
  function fit() { build(); clear(); }
  fit();
  if ("ResizeObserver" in window) { var ro = new ResizeObserver(fit); ro.observe(hero); if (copy) ro.observe(copy); } else window.addEventListener("resize", fit);
  new MutationObserver(function () { requestAnimationFrame(clear); }).observe(root, { attributes: true, attributeFilter: ["lang", "dir"] });
  setTimeout(clear, 2500);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; run(); }).observe(box);
  document.addEventListener("visibilitychange", run);
  new MutationObserver(function () { toned = -1e9; if (still) { tone(0); paint(0); } }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
})();
