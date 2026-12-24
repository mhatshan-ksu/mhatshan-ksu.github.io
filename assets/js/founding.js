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
    first = false;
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
})();
