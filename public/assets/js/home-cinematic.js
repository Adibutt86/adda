/* ==========================================================================
   ADDA – Homepage cinematic direction (HOMEPAGE ONLY – loaded by index.html)
   Reference: approved Motion Lab. Plan and section map: homepage-cinematic.md.
   Engine: GSAP 3.15.1 + ScrollTrigger (assets/vendor/gsap/),
           GreenSock Standard "no charge" License – https://gsap.com/standard-license

   Principles
   - Native scrolling only. No smooth-scroll library, no scroll-jacking;
     `scrub` adds a short catch-up so scrubbed motion is steady.
   - Three pinned scenes on desktop (Value, How it works, Products), one on
     phones (Products). Everything else scrolls normally.
   - Transform, opacity and clip-path only (plus one bounded 8px blur on load).
   - Reduced motion / no `.cine`: GSAP never starts. The CSS static layout shows
     every element, and the 3D models are built and posed still.
   - The shared header, footer, calculator, gates and modules (main.js) are
     not touched; this file only adds homepage behaviour around them.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  window.__hcReady = true;

  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (root.classList.contains("cine") && !hasGsap) root.classList.remove("cine");
  var CINE = root.classList.contains("cine");

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // pathLength=1 lets every stroke draw with dashoffset 1 → 0 regardless of its size
  $$(".hc-draw").forEach(function (p) { if (!p.hasAttribute("stroke-dasharray")) p.setAttribute("pathLength", "1"); });

  /* =======================================================================
     CSS 3D MODELS – illustrative geometry only (not to scale, no specification).
     Every member is a box with six faces. Model units: the wall is 600 × 360.
     ======================================================================= */
  function el(cls, parent) {
    var d = document.createElement("div");
    d.className = cls;
    if (parent) parent.appendChild(d);
    return d;
  }
  function box(parent, w, h, d, o) {
    o = o || {};
    var b = el("bx" + (o.cls ? " " + o.cls : ""), parent);
    b.style.transform = "translate3d(" + (o.x || 0) + "px," + (o.y || 0) + "px," + (o.z || 0) + "px) rotateZ(" + (o.rz || 0) + "deg)";
    [
      ["f", w, h, "translateZ(" + d / 2 + "px)"],
      ["k", w, h, "rotateY(180deg) translateZ(" + d / 2 + "px)"],
      ["r", d, h, "rotateY(90deg) translateZ(" + w / 2 + "px)"],
      ["l", d, h, "rotateY(-90deg) translateZ(" + w / 2 + "px)"],
      ["t", w, d, "rotateX(90deg) translateZ(" + h / 2 + "px)"],
      ["b", w, d, "rotateX(-90deg) translateZ(" + h / 2 + "px)"]
    ].forEach(function (f) {
      var face = el("fc fc--" + f[0], b);
      face.style.width = f[1] + "px";
      face.style.height = f[2] + "px";
      face.style.transform = "translate(-50%,-50%) " + f[3];
    });
    return b;
  }
  function member(parent, x1, y1, x2, y2, h, d, cls) {
    var dx = x2 - x1, dy = y2 - y1;
    return box(parent, Math.sqrt(dx * dx + dy * dy), h, d, {
      x: (x1 + x2) / 2, y: (y1 + y2) / 2, rz: Math.atan2(dy, dx) * 180 / Math.PI, cls: cls
    });
  }

  function buildWall(host) {
    var rig = el("rig", host);
    var frame = el("grp", rig), plates = el("grp", rig), top = el("grp", plates), bot = el("grp", plates);
    var sheath = el("grp", rig), pane = el("grp", rig);
    var W = 600, H = 360, D = 36, M = 12, oW = 135;
    box(bot, W, M, D, { y: H / 2 - M / 2 });
    box(top, W, M, D, { y: -H / 2 + M / 2 });
    [-294, -220.5, -147, -73.5, 73.5, 147, 220.5, 294].forEach(function (x) { box(frame, M, H - 2 * M, D, { x: x }); });
    box(frame, oW, 24, D, { y: -112 });
    box(frame, oW, M, D, { y: 66 });
    [-33, 33].forEach(function (x) { box(frame, M, 44, D, { x: x, y: -146 }); box(frame, M, 96, D, { x: x, y: 120 }); });
    [-257.25, -183.75, -110.25, 110.25, 183.75, 257.25].forEach(function (x) { box(frame, 61.5, M, D, { x: x, y: 10 }); });
    var t = 4, zf = D / 2 + t / 2;
    box(sheath, 232.5, H, t, { x: -183.75, z: zf, cls: "bx--board" });
    box(sheath, 232.5, H, t, { x: 183.75, z: zf, cls: "bx--board" });
    box(sheath, oW, 80, t, { y: -140, z: zf, cls: "bx--board" });
    box(sheath, oW, 120, t, { y: 120, z: zf, cls: "bx--board" });
    var p = el("pane", pane);
    p.style.width = oW + "px"; p.style.height = "160px";
    p.style.transform = "translate(-50%,-50%) translate3d(0px,-20px,0px)";
    return {
      rig: rig, parts: { frame: frame, top: top, bot: bot, sheath: sheath, pane: pane }
    };
  }
  function buildTruss(host) {
    var rig = el("rig", host);
    var chords = el("grp", rig), bottom = el("grp", rig), webs = el("grp", rig), left = el("grp", chords), right = el("grp", chords);
    var D = 36, h = 16, ap = [0, -110];
    member(left, -300, 90, ap[0], ap[1], h, D);
    member(right, ap[0], ap[1], 300, 90, h, D);
    member(bottom, -300, 98, 300, 98, h, D);
    // W webs, as in the approved product drawing
    member(webs, -150, -10, -80, 90, 12, D - 6, "bx--pink");
    member(webs, -80, 90, ap[0], ap[1], 12, D - 6, "bx--pink");
    member(webs, ap[0], ap[1], 80, 90, 12, D - 6, "bx--pink");
    member(webs, 80, 90, 150, -10, 12, D - 6, "bx--pink");
    return {
      rig: rig, parts: { left: left, right: right, bottom: bottom, webs: webs }
    };
  }
  function buildJoist(host) {
    var rig = el("rig", host);
    var top = el("grp", rig), bot = el("grp", rig), webF = el("grp", rig), webB = el("grp", rig);
    var L = 640, FD = 44;
    box(top, L, 18, FD, { y: -66 });
    box(bot, L, 18, FD, { y: 66 });
    var n = 10, x0 = -L / 2 + 24, step = (L - 48) / n;
    for (var i = 0; i < n; i++) {
      var xa = x0 + i * step, xb = xa + step, up = i % 2 === 0;
      member(webF, xa, up ? -57 : 57, xb, up ? 57 : -57, 6, 3, "bx--pink");
      member(webB, xa, up ? -57 : 57, xb, up ? 57 : -57, 6, 3, "bx--pink");
    }
    webF.style.transform = "translate3d(0px,0px," + (FD / 2 - 2) + "px)";
    webB.style.transform = "translate3d(0px,0px," + (-FD / 2 + 2) + "px)";
    return {
      rig: rig, parts: { top: top, bot: bot, webF: webF, webB: webB }
    };
  }

  var models = {};
  if (root.classList.contains("js")) {
    $$("[data-hc-model]").forEach(function (host) {
      var k = host.getAttribute("data-hc-model");
      models[k] = k === "wall" ? buildWall(host) : k === "truss" ? buildTruss(host) : buildJoist(host);
      models[k].host = host;
    });
  }
  var EXPLODE = {
    wall: function (p) { return [[p.sheath, { z: 150 }], [p.pane, { z: 80 }], [p.top, { y: -44 }], [p.bot, { y: 44 }]]; },
    truss: function (p) { return [[p.left, { x: -26, y: -34 }], [p.right, { x: 26, y: -34 }], [p.bottom, { y: 44 }], [p.webs, { z: 90 }]]; },
    joist: function (p) { return [[p.top, { y: -46 }], [p.bot, { y: 46 }], [p.webF, { z: 92 }], [p.webB, { z: -92 }]]; }
  };
  var POSE = { rx: -16, ry: -32 };
  var viewport3d = $(".hc-products__viewport"), fitEl = $("[data-hc-fit]");
  function fitModels(row) {
    if (!viewport3d || !fitEl) return;
    var r = viewport3d.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var fit = row === "row" ? Math.min(r.width / 2300, r.height / 520)
      : row === "column" ? Math.min(r.width / 820, r.height / 1700)
      : Math.min(r.width / 860, r.height / 600);
    fitEl.style.setProperty("--fit", Math.max(0.18, fit).toFixed(3));
  }

  /* =======================================================================
     STATIC MODE – all content visible; models posed still in exploded view
     ======================================================================= */
  function t3(o) { return "translate3d(" + (o.x || 0) + "px," + (o.y || 0) + "px," + (o.z || 0) + "px)"; }
  function layoutJourneyRail() {
    var rail = $(".hc-journey__rail"), steps = $(".hc-journey__steps");
    if (!rail || !steps) return;
    if (CINE && window.matchMedia("(min-width: 960px)").matches) { rail.style.top = ""; rail.style.height = ""; return; }
    rail.style.top = steps.offsetTop + 20 + "px";
    rail.style.height = Math.max(0, steps.lastElementChild.offsetTop) + "px";
  }

  if (!CINE) {
    var wide = window.matchMedia("(min-width: 700px)").matches;
    ["wall", "truss", "joist"].forEach(function (k, i) {
      var m = models[k];
      if (!m) return;
      m.host.style.transform = t3(wide ? { x: (i - 1) * 760 } : { y: (i - 1) * 620 }) + " rotateX(" + POSE.rx + "deg)";
      m.rig.style.transform = "rotateY(" + POSE.ry + "deg)";
      EXPLODE[k](m.parts).forEach(function (pair) { pair[0].style.transform = t3(pair[1]) + " " + (pair[0].style.transform || ""); });
    });
    if (!wide && viewport3d) viewport3d.style.height = "min(150vw, 900px)";
    var refit = function () { fitModels(wide ? "row" : "column"); layoutJourneyRail(); };
    refit();
    window.addEventListener("resize", refit);
    window.addEventListener("load", refit);
    return;
  }

  /* =======================================================================
     CINEMATIC MODE
     ======================================================================= */
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power2.out" });

  var draws = function (scope) { return $$(".hc-draw", scope).filter(function (p) { return p.hasAttribute("pathLength"); }); };
  var dashed = function (scope) { return $$(".hc-draw[stroke-dasharray]", scope); };
  function primeDraw(scope) {
    var d = draws(scope), x = dashed(scope);
    if (d.length) gsap.set(d, { attr: { "stroke-dasharray": 1, "stroke-dashoffset": 1 } });
    if (x.length) gsap.set(x, { opacity: 0 });
  }
  function drawTween(scope) {
    var tl = gsap.timeline(), d = draws(scope), x = dashed(scope);
    if (d.length) tl.to(d, { attr: { "stroke-dashoffset": 0 }, ease: "power1.inOut", duration: 1, stagger: 0.08 }, 0);
    if (x.length) tl.to(x, { opacity: 1, duration: 0.4 }, 0.5);
    return tl;
  }

  /* ---------- 1. Header: brand hand-over and hide-on-scroll -------------- */
  var header = $("[data-header]");
  var heroLogo = $("[data-hc-logo]");
  (function () {
    if (!header) return;
    var lastY = window.scrollY, hidden = false;
    var keepVisible = function () {
      // keyboard focus only (:focus-visible) – after a tap or click, focus stays on the menu
      // button by design (shared module), which must not pin the header on screen
      var kbFocus = false;
      try { kbFocus = !!header.querySelector(":focus-visible"); } catch (e) { kbFocus = header.contains(document.activeElement); }
      return document.body.classList.contains("menu-open") || kbFocus || !!header.querySelector('[aria-expanded="true"]');
    };
    var setHidden = function (h) { if (h !== hidden) { hidden = h; header.classList.toggle("hc-hidden", h); } };
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY, dy = y - lastY;
        if (y < window.innerHeight * 0.6 || keepVisible()) setHidden(false);
        else if (dy > 6) setHidden(true);
        else if (dy < -6) setHidden(false);
        lastY = y;
        ticking = false;
      });
    }, { passive: true });
    header.addEventListener("focusin", function (e) {
      var kb = true;
      try { kb = e.target.matches(":focus-visible"); } catch (err) { /* older engines: always show */ }
      if (kb) setHidden(false);
    });
    // the mobile menu (shared module) toggles body.menu-open: the header must be on screen with it
    new MutationObserver(function () { if (keepVisible()) setHidden(false); })
      .observe(document.body, { attributes: true, attributeFilter: ["class"] });
    // the header logo appears once the hero logo has left the screen
    if (heroLogo && "IntersectionObserver" in window) {
      header.classList.add("hc-brand-off");
      new IntersectionObserver(function (entries) {
        header.classList.toggle("hc-brand-off", entries[0].isIntersecting);
      }, { rootMargin: "-" + (parseInt(getComputedStyle(root).getPropertyValue("--header-h"), 10) || 84) + "px 0px 0px 0px" }).observe(heroLogo);
    }
  })();

  /* ---------- 2. Hero entrance (load, plays once) ------------------------
     Lead: logo. Support: title lines (shrinking gaps), lead, CTAs, motto.
     Decoration: stage light, light sweep.                                   */
  var hero = {
    light: $("[data-hc-light]"), sweep: $("[data-hc-sweep]"),
    lines: $$("[data-hc-line]"), enter: $$(".hc-hero [data-hc-enter]")
  };
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .to(hero.light, { opacity: 1, duration: 1.8, ease: "power2.out" }, 0)
    .fromTo(heroLogo, { opacity: 0, scale: 1.06, y: 18, filter: "blur(8px)" },
      { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 1.5, clearProps: "filter" }, 0.1)
    .fromTo(hero.sweep, { "--sweep-x": "-110%" }, { "--sweep-x": "380%", duration: 1.7, ease: "power2.inOut" }, 0.95)
    .fromTo(hero.lines, { y: 0, yPercent: 110, rotationX: -55 },
      { y: 0, yPercent: 0, rotationX: 0, duration: 1.2, stagger: function (i) { return [0, 0.12, 0.21][i] || 0; } }, 0.45)
    .fromTo(hero.enter, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07 }, 0.75);

  /* ---------- Scroll scenes, created in page order ----------------------- */
  var mm = gsap.matchMedia();
  mm.add({ desk: "(min-width: 960px)", mob: "(max-width: 959.98px)" }, function (ctx) {
    var desk = ctx.conditions.desk;

    /* 2. Hero scroll-out (no pin): the camera pushes past the logo, title lines part */
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".hc-hero", start: "top top", end: "bottom top", scrub: 0.6 } })
      .to($("img", heroLogo), { yPercent: 26, scale: 1.16, opacity: 0.12 }, 0)
      .to($$(".hc-hero__title .hc-mask"), { xPercent: function (i) { return [-12, 10, -6][i]; }, opacity: 0, stagger: 0.04 }, 0.05)
      .to("[data-hc-after]", { y: -40, opacity: 0, duration: 0.5 }, 0)
      .to("[data-hc-light]", { scale: 1.5, duration: 1 }, 0);

    /* 3. Audiences: each card's photo settles inside its frame (independent `translate`
          property, so the shared hover zoom on `transform` keeps working) */
    $$("[data-hc-depth] .media img").forEach(function (img) {
      ScrollTrigger.create({
        trigger: img.parentNode, start: "top bottom", end: "bottom top",
        onUpdate: function (self) { img.style.translate = "0 " + ((0.5 - self.progress) * 12).toFixed(2) + "%"; }
      });
    });

    /* 4. Value proposition – Design it · Cost it · We Build it */
    var words = $$("[data-hc-word]"), copies = $$("[data-hc-copy]"), plates = $$("[data-hc-plate]");
    var media = plates.map(function (p) { return $("[data-hc-plate-media]", p); });
    var cards = plates.map(function (p) { return $("[data-hc-plate-card]", p); });
    var imgs = media.map(function (m) { return $("img", m); });
    if (desk) {
      gsap.set(words.slice(1), { yPercent: 135 });
      gsap.set(copies.slice(1), { opacity: 0, y: 24 });
      gsap.set(media.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(cards.slice(1), { opacity: 0, y: 70 });
      gsap.set(imgs.filter(Boolean).slice(1), { scale: 1.22 });
      primeDraw(cards[0]);
      var s2 = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: "#why", start: "top top", end: function () { return "+=" + window.innerHeight * 2.6; },
          pin: "[data-hc-value-stage]", scrub: 0.6, anticipatePin: 1
        }
      });
      s2.add(drawTween(cards[0]), 0);
      s2.to("[data-hc-value-rail]", { scaleX: 1, ease: "none", duration: 3.6 }, 0);
      var swap = function (i, j, t) {
        // one gesture: the new plate leads, words and copy cross in the same beat, the numeral rolls with it
        s2.to(media[i], { scale: 0.9, yPercent: -4, opacity: 0, duration: 0.8 }, t)
          .to(cards[i], { y: -90, opacity: 0, duration: 0.6 }, t)
          .to(media[j], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8 }, t + 0.05);
        if (imgs[j]) s2.to(imgs[j], { scale: 1, duration: 1 }, t + 0.05);
        s2.to(cards[j], { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, t + 0.3)
          .to(words[i], { yPercent: -135, duration: 0.5, ease: "power2.in" }, t)
          .to(words[j], { yPercent: 0, duration: 0.6, ease: "power3.out" }, t + 0.35)
          .to(copies[i], { opacity: 0, y: -16, duration: 0.35, ease: "power1.in" }, t)
          .to(copies[j], { opacity: 1, y: 0, duration: 0.5 }, t + 0.4)
          .to("[data-hc-digits]", { yPercent: -33.3333 * j, duration: 0.7, ease: "power3.inOut" }, t + 0.05);
      };
      swap(0, 1, 0.9);
      swap(1, 2, 2.2);
      s2.to({}, { duration: 0.5 }, 3.1);
    } else {
      plates.forEach(function (p, i) {
        var tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: p, start: "top 92%", end: "top 35%", scrub: 0.5 } });
        tl.fromTo(media[i], { clipPath: "inset(14% 6% 14% 6%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0);
        if (imgs[i]) tl.fromTo(imgs[i], { scale: 1.2 }, { scale: 1 }, 0);
        tl.fromTo(cards[i], { y: 48 }, { y: 0 }, 0);
        if ($(".hc-draw", cards[i])) { primeDraw(cards[i]); tl.add(drawTween(cards[i]), 0.2); }
      });
    }

    /* 4b. Image band – a cinema shutter opens, the promise lines rise with it */
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-hc-band]", start: "top 90%", end: "center 45%", scrub: 0.6 } })
      .fromTo("[data-hc-shutter]", { clipPath: "inset(42% 0% 42% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut" }, 0)
      .fromTo("[data-hc-shutter-img]", { scale: 1.3 }, { scale: 1 }, 0)
      .fromTo("[data-hc-promise]", { yPercent: 110 }, { yPercent: 0, stagger: 0.12, duration: 0.6, ease: "power3.out" }, 0.25);

    /* 5. How it works */
    var track = $("[data-hc-journey-track]"), jview = $("[data-hc-journey-viewport]");
    var jsteps = $$("[data-hc-jstep]"), jrail = $("[data-hc-journey-rail]");
    jsteps.forEach(function (s) { primeDraw(s); });
    var stepTimeline = function (s, st, slide) {
      var vis = $(".hc-journey__visual", s);
      var tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: "none" } });
      if ($(".hc-draw", vis)) tl.add(drawTween(vis), 0);
      var fields = $$(".hc-ghost i", vis);
      if (fields.length) tl.fromTo(fields, { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, stagger: 0.1, duration: 0.6, ease: "power2.out" }, 0);
      var front = $("[data-hc-jfront]", s);
      if (front) tl.fromTo(front, { x: slide }, { x: 0, duration: 1, ease: "power2.out" }, 0);
      var reveal = $("[data-hc-jreveal]", s);
      if (reveal) tl.fromTo(reveal, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, 0);
    };
    if (desk) {
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      var horiz = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: jview, start: "top top", end: function () { return "+=" + dist(); },
          pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1
        }
      });
      horiz.to(track, { x: function () { return -dist(); } }, 0);
      // the tip of the line stays at the middle of the screen while the track moves
      horiz.fromTo(jrail,
        { scaleX: function () { return (window.innerWidth / 2) / track.scrollWidth; } },
        { scaleX: function () { return (track.scrollWidth - window.innerWidth / 2) / track.scrollWidth; } }, 0);
      track.addEventListener("focusin", function (e) {
        jview.scrollLeft = 0;
        var st = horiz.scrollTrigger, d = dist();
        if (!st || !d) return;
        var left = e.target.getBoundingClientRect().left - track.getBoundingClientRect().left;
        var p = Math.min(1, Math.max(0, (left - window.innerWidth * 0.35) / d));
        window.scrollTo({ top: st.start + (st.end - st.start) * p, behavior: "instant" });
      });
      jsteps.forEach(function (s) {
        ScrollTrigger.create({
          trigger: s, containerAnimation: horiz, start: "left 50%",
          onEnter: function () { s.classList.add("is-lit"); }, onLeaveBack: function () { s.classList.remove("is-lit"); }
        });
        stepTimeline(s, { trigger: s, containerAnimation: horiz, start: "left 88%", end: "left 30%", scrub: true }, 90);
      });
    } else {
      layoutJourneyRail();
      gsap.fromTo(jrail, { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: ".hc-journey__steps", start: "top 60%", end: function () { return "+=" + (parseFloat(jrail.parentNode.style.height) || 600); }, scrub: 0.4 }
      });
      jsteps.forEach(function (s) {
        ScrollTrigger.create({
          trigger: s, start: "top 60%",
          onEnter: function () { s.classList.add("is-lit"); }, onLeaveBack: function () { s.classList.remove("is-lit"); }
        });
        stepTimeline(s, { trigger: $(".hc-journey__visual", s), start: "top 92%", end: "top 28%", scrub: 0.4 }, 24);
      });
    }

    /* 6. Products – one pinned 3D stage */
    var W = models.wall, T = models.truss, J = models.joist;
    if (W && T && J) {
      fitModels();
      var products = $$("[data-hc-product]"), ticks = $$("[data-hc-tick]");
      // opacity on a preserve-3d element flattens it, so models hand over by
      // travelling along the line and switching visibility
      gsap.set([T.host, J.host], { x: 1100, visibility: "hidden" });
      gsap.set(W.host, { rotationX: 0 });
      gsap.set(W.rig, { rotationY: 0 });
      gsap.set(products.slice(1), { opacity: 0, y: 24 });
      [W, T, J].forEach(function (m) {
        Object.keys(m.parts).forEach(function (k) {
          var g = m.parts[k];
          if (g.dataset.z === undefined) {
            var mt = /translate3d\(([-\d.]+)px,\s*([-\d.]+)px,\s*([-\d.]+)px\)/.exec(g.style.transform || "");
            g.dataset.z = mt ? mt[3] : "0";
            g.style.transform = "";
          }
          gsap.set(g, { x: 0, y: 0, z: parseFloat(g.dataset.z) });
        });
      });
      var tick = function (n) {
        ticks.forEach(function (t, i) { t.classList.toggle("is-on", i <= n); });
        products.forEach(function (p, i) { p.classList.toggle("is-active", i === n); });   // only the visible one takes the pointer
      };
      tick(0);
      var s4 = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: "[data-hc-products-stage]", start: "top top",
          end: function () { return "+=" + window.innerHeight * (desk ? 3.4 : 2.8); },
          pin: true, scrub: 0.7, anticipatePin: 1,
          onUpdate: function (self) { var p = self.progress; tick(p < 0.37 ? 0 : p < 0.7 ? 1 : 2); }
        }
      });
      var explode = function (m, kind, t) {
        EXPLODE[kind](m.parts).forEach(function (pair) {
          var to = { duration: 1 };
          Object.keys(pair[1]).forEach(function (axis) { to[axis] = "+=" + pair[1][axis]; });
          s4.to(pair[0], to, t);
        });
      };
      var swapProduct = function (i, j, t) {
        s4.to(products[i], { opacity: 0, y: -20, duration: 0.35, ease: "power1.in" }, t)
          .fromTo(products[j], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, immediateRender: false }, t + 0.3);
      };
      var handOver = function (from, to, t, rx, ry) {
        s4.to(from.rig, { rotationY: -70, duration: 0.9, ease: "power2.in" }, t)
          .to(from.host, { x: -1100, duration: 0.9, ease: "power2.in" }, t)
          .set(from.host, { visibility: "hidden" }, t + 0.9)
          .set(to.host, { visibility: "visible", rotationX: rx }, t + 0.35)
          .to(to.host, { x: 0, duration: 0.95, ease: "power3.out" }, t + 0.35)
          .fromTo(to.rig, { rotationY: 30 }, { rotationY: ry, duration: 0.95, ease: "power3.out", immediateRender: false }, t + 0.35);
      };
      s4.to(W.host, { rotationX: POSE.rx, duration: 1 }, 0).to(W.rig, { rotationY: POSE.ry, duration: 1 }, 0);
      explode(W, "wall", 1);
      handOver(W, T, 2.4, POSE.rx, -26);
      swapProduct(0, 1, 2.5);
      explode(T, "truss", 3.7);
      handOver(T, J, 5.0, -22, -30);
      swapProduct(1, 2, 5.1);
      explode(J, "joist", 6.3);
      s4.to(J.rig, { rotationY: -44, duration: 1.4, ease: "none" }, 6.3);
      s4.to({}, { duration: 0.4 }, 7.7);
      // keyboard: focusing a product (its link) scrolls the page to that product's moment
      var moments = [1.9, 4.4, 7.2];
      products.forEach(function (p, i) {
        p.addEventListener("focusin", function () {
          var st = s4.scrollTrigger;
          window.scrollTo({ top: st.start + (st.end - st.start) * (moments[i] / s4.duration()), behavior: "instant" });
        });
      });
    }

    /* 7. NOMICS – the panel opens once as it arrives; the calculator itself is untouched */
    gsap.fromTo("[data-hc-panel]", { clipPath: "inset(6% 3% 6% 3%)" }, {
      clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out",
      scrollTrigger: { trigger: "[data-hc-panel]", start: "top 92%", end: "top 55%", scrub: 0.5 }
    });

    /* 9. Trust – the vision lights word by word as you read down */
    var vision = $("[data-hc-vision]");
    if (vision && !vision.dataset.split) {
      vision.dataset.split = "1";
      var walk = document.createTreeWalker(vision, NodeFilter.SHOW_TEXT), texts = [];
      while (walk.nextNode()) if (walk.currentNode.data.trim()) texts.push(walk.currentNode);
      texts.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.data.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var w = document.createElement("span"); w.className = "hc-word"; w.textContent = part; frag.appendChild(w);
        });
        node.replaceWith(frag);
      });
    }
    gsap.fromTo($$(".hc-word", vision), { opacity: 0.18 }, {
      opacity: 1, ease: "none", stagger: 0.1,
      scrollTrigger: { trigger: vision, start: "top 82%", end: "bottom 45%", scrub: 0.4 }
    });

    /* 10. Innovation – drifting editorial type, cinema shutter, image at depth */
    $$("[data-hc-big]").forEach(function (line) {
      var dir = parseFloat(line.getAttribute("data-hc-big"));
      gsap.fromTo(line, { xPercent: 7 * -dir }, {
        xPercent: 7 * dir, ease: "none",
        scrollTrigger: { trigger: "#innovation", start: "top bottom", end: "center top", scrub: 0.5 }
      });
    });
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-hc-ice-shutter]", start: "top 92%", end: "center 45%", scrub: 0.6 } })
      .fromTo("[data-hc-ice-shutter]", { clipPath: "inset(40% 0% 40% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut" }, 0)
      .fromTo("[data-hc-ice-img]", { scale: 1.35 }, { scale: 1 }, 0);
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-hc-ice-depth]", start: "top bottom", end: "bottom top", scrub: 0.6 } })
      .fromTo("[data-hc-ice-depth]", { yPercent: 22 }, { yPercent: -14 }, 0)
      .fromTo("[data-hc-ice-depth]", { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power2.out" }, 0.05);

    /* 13. Final CTA – the punchline rises as the band arrives */
    gsap.fromTo("#start .punchline > .nowrap", { yPercent: 60, opacity: 0 }, {
      yPercent: 0, opacity: 1, stagger: 0.15, ease: "power3.out",
      scrollTrigger: { trigger: "[data-hc-punch]", start: "top 92%", end: "top 60%", scrub: 0.5 }
    });

    return function () { layoutJourneyRail(); };
  });

  /* ---------- 12. Sub-brands: a soft light follows the pointer ----------- */
  (function () {
    var grid = $("[data-hc-spot]"), section = $("#explore");
    if (!grid || !section || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var spot = document.createElement("span");
    spot.className = "hc-spot";
    spot.setAttribute("aria-hidden", "true");
    section.appendChild(spot);
    var mx = 0, my = 0, queued = false;
    grid.addEventListener("pointermove", function (e) {
      var r = section.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { spot.style.transform = "translate(" + mx + "px," + my + "px)"; queued = false; });
    });
    grid.addEventListener("pointerenter", function () { spot.classList.add("is-on"); });
    grid.addEventListener("pointerleave", function () { spot.classList.remove("is-on"); });
  })();

  /* ---------- refresh after layout-affecting loads ----------------------- */
  var refresh = function () { fitModels(); layoutJourneyRail(); ScrollTrigger.refresh(); };
  window.addEventListener("load", refresh);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  ScrollTrigger.addEventListener("refreshInit", function () { fitModels(); layoutJourneyRail(); });
  // content gates (main.js) may reveal sections after load – re-measure if they do
  new MutationObserver(function () { ScrollTrigger.refresh(); }).observe($("main"), { attributes: true, attributeFilter: ["hidden"], subtree: true });
})();
