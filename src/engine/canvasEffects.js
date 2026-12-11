export function bootVisualEffects(signal) {
  function initConstellation() {
    var canvas = document.getElementById("constellation-canvas");
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ctx = canvas.getContext("2d");
    var w = 0, h = 0, rafId = 0;
    var mouse = { x: -9999, y: -9999 };
    var count = window.innerWidth < 768 ? 18 : 34;
    var nodes = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("mousemove", function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    for (var i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 0.9,
        c: i % 2 === 0 ? "52, 211, 153" : "56, 189, 248"
      });
    }

    function draw() {
      if (document.hidden) { rafId = requestAnimationFrame(draw); return; }
      var isLight = document.documentElement.getAttribute("data-color-mode") === "light";
      var c1 = isLight ? "4, 120, 87" : "52, 211, 153";
      var c2 = isLight ? "3, 105, 161" : "56, 189, 248";
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + (i % 2 === 0 ? c1 : c2) + ", " + (isLight ? "0.35)" : "0.45)");
        ctx.fill();

        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var dx = n.x - m.x, dy = n.y - m.y;
          var d = dx * dx + dy * dy;
          if (d < 19600) {
            var alpha = (1 - Math.sqrt(d) / 140) * (isLight ? 0.14 : 0.16);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = "rgba(" + c2 + ", " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        var mx = n.x - mouse.x, my = n.y - mouse.y;
        var md = mx * mx + my * my;
        if (md < 22500) {
          var ma = (1 - Math.sqrt(md) / 150) * (isLight ? 0.22 : 0.28);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = "rgba(" + c1 + ", " + ma.toFixed(3) + ")";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
      rafId = requestAnimationFrame(draw);
    }
    rafId = requestAnimationFrame(draw);
    window._ecConstellationRaf = rafId;
  }

  function initHeroScrambler() {
    var el = document.getElementById("hero-role-scrambler");
    if (!el) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var roles = [
      "React Native & Expo SDK 51 Mobile Fleet",
      "EmpireSwitch 2.0 Multi-Rail Payment Orchestrator",
      "Python FastAPI & Django DRF ACID Ledgers",
      "Operations Research & Full-Stack Web Platforms"
    ];
    var idx = 0;
    setInterval(function () {
      idx = (idx + 1) % roles.length;
      el.style.opacity = "0.35";
      setTimeout(function () {
        el.textContent = roles[idx];
        el.style.opacity = "1";
      }, 140);
    }, 3600);
  }
  // Senior Developer Motion Engine (GPU Reveal + Count-Up + Pointer Spotlight)
  function initSeniorAnimations() {
    var revealEls = Array.prototype.slice.call(document.querySelectorAll(".sr-reveal"));
    function revealVisible() {
      var vh = window.innerHeight || 900;
      revealEls.forEach(function (el) {
        if (!el.classList.contains("is-visible")) {
          var r = el.getBoundingClientRect();
          if (r.top < vh + 560) el.classList.add("is-visible");
        }
      });
    }
    window._ecRevealVisible = revealVisible;
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.01, rootMargin: "520px 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("scrollend", revealVisible, { passive: true });
    window.addEventListener("resize", revealVisible, { passive: true });
    revealVisible();
    setTimeout(revealVisible, 250);
    var srWatch = setInterval(function () {
      revealVisible();
      if (revealEls.every(function (el) { return el.classList.contains("is-visible"); })) {
        clearInterval(srWatch);
      }
    }, 160);

    // Eased integer count-up for tabular counters
    document.querySelectorAll(".count-up[data-target]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-target"), 10);
      var suf = el.getAttribute("data-suffix") || "";
      if (!target || isNaN(target)) return;
      var start = null;
      var dur = 700;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.max(1, Math.round(target * eased)) + suf;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target + suf;
      }
      requestAnimationFrame(step);
    });

    // Delegated pointer spotlight tracking on GPU-composited spatial bento cards
    var spotSelector = ".spotlight-surface, .ux-spotlight, .service-card, .project-card, .skill-group-card, .workflow-panel, .ecosystem-card, .review-card, .qr-keystore-card";
    document.querySelectorAll(".service-card, .project-card, .skill-group-card, .workflow-panel, .ecosystem-card, .review-card, .qr-keystore-card").forEach(function (el) {
      el.classList.add("ux-spotlight");
    });
    document.addEventListener("pointermove", function (e) {
      var card = e.target && e.target.closest ? e.target.closest(spotSelector) : null;
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", Math.round(e.clientX - rect.left) + "px");
      card.style.setProperty("--my", Math.round(e.clientY - rect.top) + "px");
    }, { passive: true });
  }

  window.setColorMode = function (mode, silent, persist) {
    var isLight = mode === "light";
    if (isLight) document.documentElement.setAttribute("data-color-mode", "light");
    else document.documentElement.removeAttribute("data-color-mode");
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isLight ? "#f4f6fb" : "#050810");
    if (window.__ecSyncColorChrome) window.__ecSyncColorChrome(isLight);
    if (persist !== false) {
      try { localStorage.setItem("_ec_color_mode", isLight ? "light" : "dark"); } catch (e) {}
    }
    if (!silent && window.playHeroLeadWrite) window.playHeroLeadWrite(isLight ? "water" : "fire");
    if (!silent && window.playBlip) window.playBlip();
    if (!silent && window.showToast) window.showToast(isLight ? "Light Mode Active" : "Dark Mode Active");
  };

  window.toggleColorMode = function () {
    var cur = document.documentElement.getAttribute("data-color-mode") === "light" ? "light" : "dark";
    window.setColorMode(cur === "light" ? "dark" : "light", false, true);
  };

  window.resetColorModeToSystem = function () {
    try { localStorage.removeItem("_ec_color_mode"); } catch (e) {}
    var sysLight = Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches);
    window.setColorMode(sysLight ? "light" : "dark", false, false);
  };

  function initHeroLeadElementalWriter() {
          var bioCheck = document.getElementById("hero-lead-bio");
          if (bioCheck && bioCheck.dataset.ecWrapped === "1" && window.playHeroLeadWrite) return;
    var stage = document.getElementById("hero-lead-stage");
    var bio = document.getElementById("hero-lead-bio");
    var canvas = document.getElementById("hero-lead-fx-canvas");
    if (!bio || !canvas) return;
    if (!bio.getAttribute("data-hw-built")) {
      bio.setAttribute("data-hw-built", "1");
      var wrapTextNode = function (node) {
        var txt = node.nodeValue || "";
        if (!txt) return;
        var frag = document.createDocumentFragment();
        var tokens = txt.split(/(\s+)/);
        tokens.forEach(function (tok) {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            frag.appendChild(document.createTextNode(tok));
            return;
          }
          var w = document.createElement("span");
          w.className = "hw-word";
          for (var i = 0; i < tok.length; i++) {
            var ch = document.createElement("span");
            ch.className = "hw-ch";
            ch.textContent = tok[i];
            w.appendChild(ch);
          }
          frag.appendChild(w);
        });
        node.parentNode.replaceChild(frag, node);
      };
      var walk = function (el) {
        Array.prototype.slice.call(el.childNodes).forEach(function (child) {
          if (child.nodeType === 3) wrapTextNode(child);
          else if (child.nodeType === 1) walk(child);
        });
      };
      walk(bio);
    }

    bio.dataset.ecWrapped = "1";
          var chars = Array.prototype.slice.call(bio.querySelectorAll(".hw-ch"));
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!noMotion) bio.classList.add("is-hw-primed");

    var ctx = canvas.getContext ? canvas.getContext("2d") : null;
    var runId = 0;
    var rafId = 0;
    var rewriteFadeTimer = 0;

    var writerState = window._ecHeroWriterState = {
      intervalMs: 12000,
      cycleCount: 0,
      lastRunAt: 0,
      hovering: false,
      timer: null
    };

    if (stage) {
      stage.addEventListener("mouseenter", function () { writerState.hovering = true; });
      stage.addEventListener("mouseleave", function () { writerState.hovering = false; });
    }

    function isHeroVisible() {
      var target = stage || bio;
      var r = target.getBoundingClientRect();
      var vh = window.innerHeight || 900;
      return r.width > 0 && r.height > 0 && r.bottom > 10 && r.top < vh - 10;
    }

    function sizeCanvas() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(canvas.clientWidth));
      var h = Math.max(1, Math.round(canvas.clientHeight));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: w, h: h };
    }

    function restartHeroWriterTimer() {
      if (writerState.timer) {
        clearInterval(writerState.timer);
        writerState.timer = null;
      }
      if (!noMotion) {
        writerState.timer = setInterval(function () {
          if (noMotion || document.hidden || writerState.hovering || !isHeroVisible()) return;
          var pre = document.getElementById("ec-preloader");
          if (pre && !pre.classList.contains("ec-pre-done")) return;
          window.playHeroLeadResetAndWrite();
        }, writerState.intervalMs);
      }
    }

    window.playHeroLeadResetAndWrite = function (forcedElement) {
      if (rewriteFadeTimer) { clearTimeout(rewriteFadeTimer); rewriteFadeTimer = 0; }
      if (writerState.timer) { clearInterval(writerState.timer); writerState.timer = null; }
      if (noMotion || !bio.classList.contains("is-hw-primed")) {
        if (window.playHeroLeadWrite) window.playHeroLeadWrite(forcedElement);
        return;
      }
      bio.classList.add("is-hw-resetting");
      rewriteFadeTimer = setTimeout(function () {
        rewriteFadeTimer = 0;
        bio.classList.remove("is-hw-resetting");
        if (window.playHeroLeadWrite) window.playHeroLeadWrite(forcedElement);
      }, 250);
    };

    window.playHeroLeadWrite = function (forcedElement) {
      runId += 1;
      var myRun = runId;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (rewriteFadeTimer) { clearTimeout(rewriteFadeTimer); rewriteFadeTimer = 0; }
      bio.classList.remove("is-hw-resetting");
      writerState.cycleCount += 1;
      writerState.lastRunAt = Date.now();
      var elMode = forcedElement || (document.documentElement.getAttribute("data-color-mode") === "light" ? "water" : "fire");
      bio.classList.remove("is-mode-fire", "is-mode-water");
      bio.classList.add(elMode === "water" ? "is-mode-water" : "is-mode-fire");

      restartHeroWriterTimer();

      if (noMotion || !ctx || !chars.length) {
        bio.classList.remove("is-hw-primed");
        chars.forEach(function (c) { c.classList.add("is-hw-shown"); c.classList.remove("is-hw-ignite"); });
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      bio.classList.add("is-hw-primed");
      chars.forEach(function (c) { c.classList.remove("is-hw-shown", "is-hw-ignite"); });

      var dims = sizeCanvas();
      var particles = [];
      var ripples = [];
      var trail = [];
      var prevNib = null;
      var cursor = 0;
      var startTs = performance.now();
      var totalWriteMs = Math.min(2650, Math.max(1950, chars.length * 11));
      var endTs = null;

      function spawnFire(px, py) {
        var count = 3 + Math.floor(Math.random() * 3);
        for (var i = 0; i < count; i++) {
          var ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 1.15;
          var spd = 0.55 + Math.random() * 1.65;
          particles.push({
            x: px + (Math.random() - 0.5) * 4,
            y: py + (Math.random() - 0.5) * 4,
            vx: Math.cos(ang) * spd * 0.65,
            vy: Math.sin(ang) * spd - 0.35,
            r: 1.6 + Math.random() * 3.1,
            life: 0,
            maxLife: 240 + Math.random() * 280,
            hue: 16 + Math.random() * 30,
            wobble: Math.random() * 6.28
          });
        }
      }

      function spawnWater(px, py, idx) {
        if (idx % 3 === 0) {
          ripples.push({
            x: px,
            y: py,
            r: 2.2,
            maxR: 13 + Math.random() * 11,
            life: 0,
            maxLife: 430 + Math.random() * 180
          });
        }
        var count = 2 + Math.floor(Math.random() * 3);
        for (var i = 0; i < count; i++) {
          var ang = (Math.random() - 0.5) * 2.2;
          var spd = 0.45 + Math.random() * 1.25;
          particles.push({
            x: px + (Math.random() - 0.5) * 4,
            y: py + (Math.random() - 0.5) * 3,
            vx: Math.sin(ang) * spd * 0.9,
            vy: -0.45 + Math.random() * 0.75,
            r: 1.4 + Math.random() * 2.2,
            life: 0,
            maxLife: 290 + Math.random() * 250
          });
        }
      }

      function tick(now) {
        if (myRun !== runId) return;
        dims = sizeCanvas();
        var stageRect = canvas.getBoundingClientRect();
        var elapsed = now - startTs;
        var targetCount = Math.min(chars.length, Math.floor((elapsed / totalWriteMs) * chars.length));
        var activeNib = null;

        while (cursor < targetCount) {
          var ch = chars[cursor];
          ch.classList.add("is-hw-shown", "is-hw-ignite");
          (function (el) {
            setTimeout(function () { el.classList.remove("is-hw-ignite"); }, 440);
          })(ch);
          var rect = ch.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            var nx = (rect.left - stageRect.left) + Math.min(rect.width, 9) * 0.65;
            var ny = (rect.top - stageRect.top) + rect.height * 0.55;
            var jumpedLine = prevNib && (Math.abs(ny - prevNib.y) > rect.height * 0.65 || nx < prevNib.x - 18);
            if (jumpedLine) trail.push({ breakSegment: true });
            trail.push({ x: nx, y: ny, t: now });
            if (trail.length > 26) trail.shift();
            prevNib = { x: nx, y: ny };
            activeNib = prevNib;
            if (elMode === "water") spawnWater(nx, ny, cursor);
            else spawnFire(nx, ny);
          }
          cursor += 1;
        }

        if (cursor >= chars.length && endTs === null) endTs = now;
        ctx.clearRect(0, 0, dims.w, dims.h);

        var ribbonPts = trail.filter(function (pt) { return pt.breakSegment || (now - pt.t) < 260; });
        if (ribbonPts.length > 1) {
          ctx.save();
          ctx.globalCompositeOperation = elMode === "water" ? "source-over" : "lighter";
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          for (var s = 1; s < ribbonPts.length; s++) {
            var a = ribbonPts[s - 1], b = ribbonPts[s];
            if (a.breakSegment || b.breakSegment) continue;
            var age = Math.max(0, 1 - (now - b.t) / 260);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.lineWidth = (elMode === "water" ? 3.2 : 4.2) * age;
            ctx.strokeStyle = elMode === "water"
              ? "rgba(14, 165, 233, " + (0.48 * age).toFixed(3) + ")"
              : "rgba(251, 146, 60, " + (0.58 * age).toFixed(3) + ")";
            ctx.stroke();
          }
          ctx.restore();
        }

        var nibNow = activeNib || (cursor < chars.length ? prevNib : null);
        if (nibNow && cursor < chars.length) {
          ctx.save();
          ctx.globalCompositeOperation = elMode === "water" ? "source-over" : "lighter";
          var rGlow = elMode === "water" ? 16 : 21;
          var grad = ctx.createRadialGradient(nibNow.x, nibNow.y, 1, nibNow.x, nibNow.y, rGlow);
          if (elMode === "water") {
            grad.addColorStop(0, "rgba(224, 242, 254, 0.96)");
            grad.addColorStop(0.35, "rgba(14, 165, 233, 0.72)");
            grad.addColorStop(1, "rgba(2, 132, 199, 0)");
          } else {
            grad.addColorStop(0, "rgba(255, 251, 235, 0.98)");
            grad.addColorStop(0.35, "rgba(251, 146, 60, 0.78)");
            grad.addColorStop(1, "rgba(220, 38, 38, 0)");
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(nibNow.x, nibNow.y, rGlow, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (elMode === "water" && ripples.length) {
          ctx.save();
          var nextRipples = [];
          for (var rIdx = 0; rIdx < ripples.length; rIdx++) {
            var rp = ripples[rIdx];
            rp.life += 16;
            var p = rp.life / rp.maxLife;
            if (p >= 1) continue;
            var curR = rp.r + (rp.maxR - rp.r) * (1 - Math.pow(1 - p, 2));
            var alpha = (1 - p) * 0.55;
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, curR, 0, Math.PI * 2);
            ctx.lineWidth = 1.35 * (1 - p * 0.5);
            ctx.strokeStyle = "rgba(2, 132, 199, " + alpha.toFixed(3) + ")";
            ctx.stroke();
            nextRipples.push(rp);
          }
          ripples = nextRipples;
          ctx.restore();
        }

        ctx.save();
        ctx.globalCompositeOperation = elMode === "water" ? "source-over" : "lighter";
        var nextParticles = [];
        for (var k = 0; k < particles.length; k++) {
          var pt = particles[k];
          pt.life += 16;
          var lp = pt.life / pt.maxLife;
          if (lp >= 1) continue;
          if (elMode === "water") {
            pt.vy += 0.055;
            pt.vx *= 0.985;
            pt.x += pt.vx;
            pt.y += pt.vy;
            var wa = (1 - lp) * 0.78;
            ctx.fillStyle = "rgba(14, 165, 233, " + wa.toFixed(3) + ")";
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, Math.max(0.6, pt.r * (1 - lp * 0.45)), 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "rgba(255, 255, 255, " + (wa * 0.75).toFixed(3) + ")";
            ctx.beginPath();
            ctx.arc(pt.x - 0.4, pt.y - 0.5, Math.max(0.35, pt.r * 0.35 * (1 - lp)), 0, Math.PI * 2);
            ctx.fill();
          } else {
            pt.vy -= 0.032;
            pt.vx += Math.sin(now * 0.015 + pt.wobble) * 0.035;
            pt.x += pt.vx;
            pt.y += pt.vy;
            var fa = (1 - lp) * 0.92;
            ctx.fillStyle = "hsla(" + Math.round(pt.hue - lp * 14) + ", 98%, " + Math.round(68 - lp * 24) + "%, " + fa.toFixed(3) + ")";
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, Math.max(0.5, pt.r * (1 - lp * 0.65)), 0, Math.PI * 2);
            ctx.fill();
          }
          nextParticles.push(pt);
        }
        particles = nextParticles;
        ctx.restore();

        var settleDone = endTs !== null && (now - endTs) > 650 && !particles.length && !ripples.length;
        if (!settleDone) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = 0;
          ctx.clearRect(0, 0, dims.w, dims.h);
        }
      }

      rafId = requestAnimationFrame(tick);
    };
  }

  // Imperial Architectural Scroll Unfurl Entrance + Continuous 13.5s Close/Reopen Cycle — scoped strictly to #ec-navbar
  function initNavScrollEntrance() {
    var nav = document.getElementById("ec-navbar");
    var fx = document.getElementById("ec-nav-scroll-fx");
    if (!nav || !fx) return;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var runSeq = 0;
    var timers = [];
    var navHovered = false;

    var scrollLoop = window._ecNavScrollLoop = {
      intervalMs: 12500,
      cycleCount: 0,
      lastRunAt: 0,
      timer: null
    };

    nav.addEventListener("mouseenter", function () { navHovered = true; });
    nav.addEventListener("mouseleave", function () { navHovered = false; });

    function clearNavTimers() {
      timers.forEach(function (t) { clearTimeout(t); });
      timers = [];
    }

    function syncFxGeometry() {
      var r = nav.getBoundingClientRect();
      var rad = getComputedStyle(nav).borderRadius || "16px";
      nav.style.setProperty("--nav-scroll-r", rad);
      fx.style.top = Math.round(r.top) + "px";
      fx.style.left = Math.round(r.left) + "px";
      fx.style.width = Math.max(240, Math.round(r.width)) + "px";
      fx.style.height = Math.max(48, Math.round(r.height)) + "px";
    }

    function resetClean() {
      nav.classList.remove("is-scroll-rolled", "is-scroll-closing", "is-scroll-unrolling");
      fx.classList.remove("is-active", "is-arriving", "is-open-handles", "is-rolling-shut", "is-unrolling", "is-settling");
    }

    function isNavBusy() {
      if (noMotion || document.hidden || navHovered) return true;
      try { if (nav.matches(":hover")) return true; } catch (e) {}
      if (document.activeElement && nav.contains(document.activeElement)) return true;
      if (document.querySelector("#ec-mobile-drawer.open, .modal-backdrop.active, .modal-backdrop.open")) return true;
      var pre = document.getElementById("ec-preloader");
      if (pre && !pre.classList.contains("ec-pre-done")) return true;
      return false;
    }

    function restartRecurringScrollLoop() {
      if (scrollLoop.timer) {
        clearInterval(scrollLoop.timer);
        scrollLoop.timer = null;
      }
      if (noMotion) return;
      scrollLoop.timer = setInterval(function () {
        if (isNavBusy()) return;
        window.playNavScrollCloseAndReopen();
      }, scrollLoop.intervalMs);
    }

    if (!noMotion) {
      syncFxGeometry();
      nav.classList.add("is-scroll-rolled");
    }

    var CODE_FX_SNIPPETS = [
      "async function bootEmpireCodes() { return hydrate(200); }",
      "const tx = await empireswitch.charge({ channel: 'card' });",
      "app.include_router(blog.router, prefix='/api/v1')",
      "<SparkViewer source='blog.empirecodes.com.ng' />",
      "SELECT * FROM wallet_ledger WHERE status = 'verified';"
    ];
    var fxTokenIdx = 0;

    function rotateCodeToken() {
      var tok = fx.querySelector(".ec-code-token");
      if (!tok) return;
      tok.textContent = CODE_FX_SNIPPETS[fxTokenIdx % CODE_FX_SNIPPETS.length];
      fxTokenIdx += 1;
    }

    window.playNavScrollEntrance = function () {
      runSeq += 1;
      var mySeq = runSeq;
      clearNavTimers();
      resetClean();
      restartRecurringScrollLoop();

      if (noMotion) return;

      rotateCodeToken();
      syncFxGeometry();
      nav.classList.add("is-scroll-rolled");
      fx.classList.add("is-active");
      void fx.offsetWidth;

      // Beat 1: Compiler container drops smoothly into top dock center
      fx.classList.add("is-arriving");

      // Beat 2-3: IDE syntax cursors (<nav> ... </nav>) expand #ec-navbar across the viewport
      timers.push(setTimeout(function () {
        if (mySeq !== runSeq) return;
        fx.classList.remove("is-arriving");
        fx.classList.add("is-unrolling");
        nav.classList.remove("is-scroll-rolled");
        nav.classList.add("is-scroll-unrolling");
      }, 410));

      // Beat 4: Fade syntax overlay after hydration settles
      timers.push(setTimeout(function () {
        if (mySeq !== runSeq) return;
        fx.classList.remove("is-unrolling");
        fx.classList.add("is-settling");
      }, 1300));

      // Cleanup overlay classes
      timers.push(setTimeout(function () {
        if (mySeq !== runSeq) return;
        resetClean();
      }, 1620));
    };

    window.playNavScrollCloseAndReopen = function () {
      runSeq += 1;
      var mySeq = runSeq;
      clearNavTimers();
      resetClean();
      restartRecurringScrollLoop();

      if (noMotion) return;

      scrollLoop.cycleCount += 1;
      scrollLoop.lastRunAt = Date.now();
      rotateCodeToken();
      syncFxGeometry();
      fx.classList.add("is-active", "is-open-handles");
      void fx.offsetWidth;

      // Beat 1: Collapse navbar into active compiler token
      timers.push(setTimeout(function () {
        if (mySeq !== runSeq) return;
        fx.classList.remove("is-open-handles");
        fx.classList.add("is-rolling-shut");
        nav.classList.add("is-scroll-closing");
      }, 35));

      // Beat 2: Syntax pulse -> re-expand full navigation bar
      timers.push(setTimeout(function () {
        if (mySeq !== runSeq) return;
        fx.classList.remove("is-rolling-shut");
        fx.classList.add("is-unrolling");
        nav.classList.remove("is-scroll-closing", "is-scroll-rolled");
        nav.classList.add("is-scroll-unrolling");
      }, 760));

      // Beat 3: Clear code beam overlays cleanly
      timers.push(setTimeout(function () {
        if (mySeq !== runSeq) return;
        fx.classList.remove("is-unrolling");
        fx.classList.add("is-settling");
      }, 1660));

      // Cleanup classes cleanly
      timers.push(setTimeout(function () {
        if (mySeq !== runSeq) return;
        resetClean();
      }, 1980));
    };
  }

  // Section Signature Entrance Effects (#empireswitch, #founder-spotlight, #credentials, .closing-editorial)
  function initSectionSpecialEffects() {
    var targets = [
      document.querySelector(".switch-section-card"),
      document.getElementById("founder-spotlight"),
      document.getElementById("credentials"),
      document.querySelector(".closing-editorial")
    ].filter(Boolean);

    document.querySelectorAll("#certifications .cert-item").forEach(function (item, idx) {
      item.style.setProperty("--cert-idx", String(idx));
    });

    if (!targets.length) return;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (noMotion) {
      targets.forEach(function (el) { el.classList.add("is-fx-entered"); });
      return;
    }

    function triggerVisibleTargets() {
      var vh = window.innerHeight || 900;
      targets.forEach(function (el) {
        if (el.classList.contains("is-fx-entered")) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 24) {
          el.classList.add("is-fx-entered");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      var fxIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-fx-entered");
            fxIo.unobserve(en.target);
          }
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });
      targets.forEach(function (el) { fxIo.observe(el); });
    }

    window.addEventListener("scroll", triggerVisibleTargets, { passive: true });
    window.addEventListener("scrollend", triggerVisibleTargets, { passive: true });
    window.addEventListener("resize", triggerVisibleTargets, { passive: true });
    window._ecTriggerSectionFx = triggerVisibleTargets;
    triggerVisibleTargets();
    var fxWatch = setInterval(function () {
      triggerVisibleTargets();
      if (targets.every(function (el) { return el.classList.contains("is-fx-entered"); })) {
        clearInterval(fxWatch);
      }
    }, 160);
  }

  // Continuous 12-Second Elemental Forge (Dark: Fire Streams) / Hydro-Resonance (Light: Liquid Streams) in Section 9 (#contact .closing-editorial)
  function initClosingContinuousCanvas() {
    var host = document.querySelector(".closing-editorial");
    var canvas = document.getElementById("closing-elemental-canvas");
    var wordEl = document.querySelector(".closing-unbreakable-word");
    if (!host || !canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var CYCLE_MS = 12000;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var inView = false;
    var running = false;
    var rafId = 0;
    var lastTs = performance.now();
    var simClock = 0;
    var manualPhaseMs = null;
    var particles = [];
    var ripples = [];
    var trailA = [];
    var trailB = [];
    var prevCycleIdx = -1;

    function syncCanvasSize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(host.clientWidth));
      var h = Math.max(1, Math.round(host.clientHeight));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: w, h: h };
    }

    function getFocalPoint(dims) {
      if (!wordEl) return { x: dims.w * 0.62, y: dims.h * 0.54 };
      var hr = host.getBoundingClientRect();
      var wr = wordEl.getBoundingClientRect();
      if (!hr.width || !wr.width) return { x: dims.w * 0.62, y: dims.h * 0.54 };
      return {
        x: (wr.left - hr.left) + wr.width * 0.5,
        y: (wr.top - hr.top) + wr.height * 0.55
      };
    }

    function pushParticle(p) {
      if (particles.length >= 165) particles.shift();
      particles.push(p);
    }

    function spawnStreamBurst(px, py, isLight, intense) {
      var count = intense ? 3 : 2;
      for (var i = 0; i < count; i++) {
        if (isLight) {
          var angW = -Math.PI * 0.5 + (Math.random() - 0.5) * 2.1;
          var spdW = (intense ? 0.85 : 0.45) + Math.random() * 1.1;
          pushParticle({
            kind: "water",
            x: px + (Math.random() - 0.5) * 10,
            y: py + (Math.random() - 0.5) * 8,
            vx: Math.cos(angW) * spdW,
            vy: Math.sin(angW) * spdW - 0.22,
            r: 1.5 + Math.random() * 2.6,
            life: 0,
            maxLife: 620 + Math.random() * 520,
            hue: 186 + Math.random() * 34
          });
        } else {
          var angF = -Math.PI * 0.5 + (Math.random() - 0.5) * 1.25;
          var spdF = (intense ? 0.95 : 0.52) + Math.random() * 1.35;
          pushParticle({
            kind: "fire",
            x: px + (Math.random() - 0.5) * 12,
            y: py + (Math.random() - 0.5) * 8,
            vx: Math.cos(angF) * spdF * 0.72,
            vy: Math.sin(angF) * spdF - 0.45,
            r: 1.8 + Math.random() * 3.1,
            life: 0,
            maxLife: 580 + Math.random() * 520,
            hue: 18 + Math.random() * 32,
            wobble: Math.random() * 6.28
          });
        }
      }
    }

    function stepFrame(dt, nowTs) {
      var dims = syncCanvasSize();
      var w = dims.w;
      var h = dims.h;
      var isLight = document.documentElement.getAttribute("data-color-mode") === "light";
      var focal = getFocalPoint(dims);

      var elapsed = manualPhaseMs !== null ? manualPhaseMs : simClock;
      var cycleIdx = Math.floor(elapsed / CYCLE_MS);
      if (cycleIdx !== prevCycleIdx) {
        prevCycleIdx = cycleIdx;
        trailA = [];
        trailB = [];
        if (ripples.length > 6) ripples.splice(0, ripples.length - 4);
      }
      var phase = (elapsed % CYCLE_MS) / CYCLE_MS; // 0..1 across 12.0s loop

      ctx.clearRect(0, 0, w, h);

      // Soft elliptical elemental aura breathing continuously around "Unbreakable." (never clips vertically)
      var apexPulse = phase < 0.36 ? Math.max(0.15, phase / 0.36) : (phase < 0.68 ? 1 : Math.max(0.18, 1 - (phase - 0.68) / 0.32));
      var auraRadY = Math.max(68, Math.min(focal.y, h - focal.y) * 0.94);
      ctx.save();
      ctx.translate(focal.x, focal.y);
      ctx.scale(Math.max(1.4, (w * 0.24) / auraRadY), 1);
      var auraGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, auraRadY);
      if (isLight) {
        auraGrad.addColorStop(0, "rgba(14, 165, 233, " + (0.14 * apexPulse).toFixed(3) + ")");
        auraGrad.addColorStop(0.55, "rgba(5, 150, 105, " + (0.06 * apexPulse).toFixed(3) + ")");
        auraGrad.addColorStop(1, "rgba(14, 165, 233, 0)");
      } else {
        auraGrad.addColorStop(0, "rgba(251, 146, 60, " + (0.20 * apexPulse).toFixed(3) + ")");
        auraGrad.addColorStop(0.55, "rgba(245, 158, 11, " + (0.07 * apexPulse).toFixed(3) + ")");
        auraGrad.addColorStop(1, "rgba(249, 115, 22, 0)");
      }
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(0, 0, auraRadY, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Act 1 (0.00 -> 0.36, 0s..4.3s): Dual counter-flowing streams converge on "Unbreakable."
      if (phase >= 0.02 && phase <= 0.38) {
        var u = Math.min(1, Math.max(0, (phase - 0.02) / 0.34));
        var ease = 1 - Math.pow(1 - u, 2.2);
        var leftX = (w * 0.05) + (focal.x - w * 0.05) * ease;
        var leftY = focal.y + Math.sin(u * Math.PI * 2.2) * (h * 0.22) * (1 - u * 0.55);
        var rightX = (w * 0.95) - (w * 0.95 - focal.x) * ease;
        var rightY = focal.y - Math.sin(u * Math.PI * 2.2) * (h * 0.22) * (1 - u * 0.55);

        trailA.push({ x: leftX, y: leftY, life: 0, maxLife: 920 });
        trailB.push({ x: rightX, y: rightY, life: 0, maxLife: 920 });
        if (trailA.length > 48) trailA.shift();
        if (trailB.length > 48) trailB.shift();

        if (Math.random() < 0.72) spawnStreamBurst(leftX, leftY, isLight, u > 0.78);
        if (Math.random() < 0.72) spawnStreamBurst(rightX, rightY, isLight, u > 0.78);
        if (isLight && Math.random() < 0.16) {
          ripples.push({ x: leftX, y: leftY + 4, r: 3, maxR: 28 + Math.random() * 16, life: 0, maxLife: 860 });
          ripples.push({ x: rightX, y: rightY + 4, r: 3, maxR: 28 + Math.random() * 16, life: 0, maxLife: 860 });
        }
      } else if (phase > 0.38 && phase < 0.62 && Math.random() < 0.48) {
        // Act 2 (4.3s..7.4s): Apex forge bloom & concentric water / spark crown around "Unbreakable."
        var angle = Math.random() * Math.PI * 2;
        var rx = (Math.random() * 0.5 + 0.25) * 115;
        var ry = (Math.random() - 0.5) * 34;
        spawnStreamBurst(focal.x + Math.cos(angle) * rx * 0.7, focal.y + ry, isLight, true);
        if (Math.random() < 0.14) {
          ripples.push({ x: focal.x, y: focal.y, r: 10, maxR: Math.max(120, Math.min(260, w * 0.22)), life: 0, maxLife: 1350 });
        }
      } else if (Math.random() < 0.12) {
        // Act 3-4 (7.4s..12.0s): Calm ambient ember float / hydro pearls until next 12s wave
        var ax = w * (0.15 + Math.random() * 0.7);
        var ay = h * (0.25 + Math.random() * 0.55);
        pushParticle({
          kind: isLight ? "water" : "fire",
          x: ax,
          y: ay,
          vx: (Math.random() - 0.5) * 0.24,
          vy: -0.18 - Math.random() * 0.22,
          r: 1.2 + Math.random() * 1.6,
          life: 0,
          maxLife: 1100 + Math.random() * 700,
          hue: isLight ? 195 + Math.random() * 25 : 26 + Math.random() * 24,
          wobble: Math.random() * 6.28
        });
      }

      // Draw dual glowing stream trails
      function drawTrail(list) {
        if (list.length < 2) return;
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (var i = 1; i < list.length; i++) {
          var p0 = list[i - 1], p1 = list[i];
          var a = Math.max(0, 1 - p1.life / p1.maxLife);
          if (a <= 0.01) continue;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          if (isLight) {
            ctx.strokeStyle = "rgba(2, 132, 199, " + (a * 0.42).toFixed(3) + ")";
            ctx.lineWidth = 4.5 * a;
          } else {
            ctx.globalCompositeOperation = "lighter";
            ctx.strokeStyle = "rgba(251, 146, 60, " + (a * 0.52).toFixed(3) + ")";
            ctx.lineWidth = 5 * a;
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      for (var ti = trailA.length - 1; ti >= 0; ti--) {
        trailA[ti].life += dt;
        if (trailA[ti].life >= trailA[ti].maxLife) trailA.splice(ti, 1);
      }
      for (var tj = trailB.length - 1; tj >= 0; tj--) {
        trailB[tj].life += dt;
        if (trailB[tj].life >= trailB[tj].maxLife) trailB.splice(tj, 1);
      }
      drawTrail(trailA);
      drawTrail(trailB);

      // Draw expanding concentric water ripples (Light Mode) or forge pulse rings (Dark Mode)
      for (var ri = ripples.length - 1; ri >= 0; ri--) {
        var rp = ripples[ri];
        rp.life += dt;
        if (rp.life >= rp.maxLife) { ripples.splice(ri, 1); continue; }
        var p = rp.life / rp.maxLife;
        var curR = rp.r + (rp.maxR - rp.r) * (1 - Math.pow(1 - p, 2));
        var al = Math.max(0, (1 - p) * (isLight ? 0.42 : 0.28));
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, curR, curR * 0.34, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isLight ? "rgba(14, 165, 233, " + al.toFixed(3) + ")" : "rgba(251, 191, 36, " + al.toFixed(3) + ")";
        ctx.lineWidth = isLight ? 1.5 : 1.25;
        ctx.stroke();
      }

      // Draw & advance active Fire embers / Water droplets
      ctx.save();
      if (!isLight) ctx.globalCompositeOperation = "lighter";
      for (var pi = particles.length - 1; pi >= 0; pi--) {
        var pt = particles[pi];
        pt.life += dt;
        if (pt.life >= pt.maxLife) { particles.splice(pi, 1); continue; }
        var t = pt.life / pt.maxLife;
        var alpha = t < 0.2 ? (t / 0.2) : Math.max(0, 1 - (t - 0.2) / 0.8);
        if (pt.kind === "fire") {
          pt.x += pt.vx + Math.sin(nowTs * 0.01 + pt.wobble) * 0.28;
          pt.y += pt.vy;
          pt.vy -= 0.016;
          var radF = Math.max(0.4, pt.r * (1 - t * 0.42));
          var gF = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, radF * 2.3);
          gF.addColorStop(0, "hsla(48, 100%, 84%, " + (alpha * 0.92).toFixed(3) + ")");
          gF.addColorStop(0.42, "hsla(" + pt.hue + ", 100%, 56%, " + (alpha * 0.72).toFixed(3) + ")");
          gF.addColorStop(1, "hsla(12, 95%, 45%, 0)");
          ctx.fillStyle = gF;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, radF * 2.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vy += 0.022;
          var radW = Math.max(0.5, pt.r * (1 - t * 0.28));
          var gW = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, radW * 2.1);
          gW.addColorStop(0, "hsla(192, 95%, 94%, " + (alpha * 0.85).toFixed(3) + ")");
          gW.addColorStop(0.5, "hsla(" + pt.hue + ", 88%, 50%, " + (alpha * 0.62).toFixed(3) + ")");
          gW.addColorStop(1, "hsla(185, 85%, 45%, 0)");
          ctx.fillStyle = gW;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, radW * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function loop(nowTs) {
      if (!running) { rafId = 0; return; }
      var dt = Math.min(48, Math.max(8, nowTs - lastTs));
      lastTs = nowTs;
      if (manualPhaseMs === null) simClock += dt;
      stepFrame(dt, nowTs);
      rafId = requestAnimationFrame(loop);
    }

    function updateLoopState() {
      if (noMotion || document.hidden || !inView) {
        running = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        return;
      }
      if (!running) {
        running = true;
        lastTs = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    }

    if ("IntersectionObserver" in window && !noMotion) {
      var canvasIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          inView = en.isIntersecting;
          updateLoopState();
        });
      }, { rootMargin: "180px 0px", threshold: 0.01 });
      canvasIo.observe(host);
    }

    document.addEventListener("visibilitychange", updateLoopState);
    window.addEventListener("resize", syncCanvasSize, { passive: true });
    if ("ResizeObserver" in window) {
      try { new ResizeObserver(syncCanvasSize).observe(host); } catch (e) {}
    }

    // Deterministic preview/audit API (12-second continuous loop inspection)
    window.setClosingPreviewPhase = function (ms) {
      if (typeof ms === "number" && !isNaN(ms)) {
        manualPhaseMs = Math.max(0, ms);
        particles = [];
        ripples = [];
        trailA = [];
        trailB = [];
        // Step multiple frames cleanly so trails, ripples, and particles populate immediately
        for (var s = 0; s < 14; s++) {
          manualPhaseMs = Math.max(0, ms - (13 - s) * 45);
          stepFrame(24, performance.now() + s * 24);
        }
      } else {
        manualPhaseMs = null;
      }
    };

    window._ecClosingLoop = {
      cycleMs: CYCLE_MS,
      getState: function () {
        var elapsed = manualPhaseMs !== null ? manualPhaseMs : simClock;
        return {
          running: running,
          inView: inView,
          cycleMs: CYCLE_MS,
          cycleCount: Math.floor(elapsed / CYCLE_MS),
          phase: Number(((elapsed % CYCLE_MS) / CYCLE_MS).toFixed(3)),
          mode: document.documentElement.getAttribute("data-color-mode") === "light" ? "water" : "fire",
          particleCount: particles.length
        };
      }
    };
  }

  // Shared viewport-aware high-DPI canvas animation controller for section FX
  function createViewportCanvasLoop(host, canvas, onDraw) {
    if (!host || !canvas || !canvas.getContext) return null;
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var inView = false;
    var running = false;
    var rafId = 0;
    var lastTs = performance.now();
    var simClock = 0;

    function syncSize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(host.clientWidth));
      var h = Math.max(1, Math.round(host.clientHeight));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: w, h: h };
    }

    function checkBounds() {
      var r = host.getBoundingClientRect();
      var vh = window.innerHeight || 900;
      return r.width > 0 && r.height > 0 && r.top < vh + 160 && r.bottom > -160;
    }

    function tick(nowTs) {
      if (!running) { rafId = 0; return; }
      var dt = Math.min(48, Math.max(8, nowTs - lastTs));
      lastTs = nowTs;
      simClock += dt;
      var dims = syncSize();
      var isLight = document.documentElement.getAttribute("data-color-mode") === "light";
      onDraw(ctx, dims, dt, simClock, nowTs, isLight);
      rafId = requestAnimationFrame(tick);
    }

    function syncLoop() {
      if (noMotion || document.hidden || !inView) {
        running = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        return;
      }
      if (!running) {
        running = true;
        lastTs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    if ("IntersectionObserver" in window && !noMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          inView = en.isIntersecting;
          syncLoop();
        });
      }, { rootMargin: "160px 0px", threshold: 0.01 });
      io.observe(host);
    }

    function refreshVisibility() {
      inView = checkBounds();
      syncLoop();
    }

    document.addEventListener("visibilitychange", syncLoop);
    window.addEventListener("scroll", refreshVisibility, { passive: true });
    window.addEventListener("resize", syncSize, { passive: true });
    if ("ResizeObserver" in window) {
      try { new ResizeObserver(syncSize).observe(host); } catch (e) {}
    }
    refreshVisibility();

    return {
      stepOnce: function (customMs) {
        var dims = syncSize();
        var isLight = document.documentElement.getAttribute("data-color-mode") === "light";
        onDraw(ctx, dims, 24, typeof customMs === "number" ? customMs : simClock + 24, performance.now(), isLight);
      },
      getState: function () {
        return { running: running, inView: inView, clockMs: Math.round(simClock) };
      }
    };
  }

  // Effect #1 + Video Integration: Founder Intro Speech Stage + Acoustic Resonance Canvas & 24-Bar Equalizer
  window.openSpeechModal = function () {
    if (window.playBlip) window.playBlip();
    var inlineVid = document.getElementById("founder-speech-video");
    if (inlineVid && !inlineVid.paused) inlineVid.pause();
    var modal = document.getElementById("speech-video-modal");
    var mv = document.getElementById("modal-speech-video");
    if (modal) modal.classList.add("open");
    if (mv) {
      mv.currentTime = inlineVid && inlineVid.currentTime > 0 ? inlineVid.currentTime : 0;
      mv.play().catch(function () {});
    }
  };

  window.closeSpeechModal = function () {
    var mv = document.getElementById("modal-speech-video");
    if (mv && !mv.paused) mv.pause();
    var modal = document.getElementById("speech-video-modal");
    if (modal) modal.classList.remove("open");
  };

  window.toggleFounderSpeechPlay = function () {
    if (window.playBlip) window.playBlip();
    var v = document.getElementById("founder-speech-video");
    if (!v) return;
    if (v.paused) v.play().catch(function () {});
    else v.pause();
  };

  window.scrollToFounderSpeech = function (autoPlay) {
    if (window.playBlip) window.playBlip();
    var wrap = document.getElementById("founder-speech-wrap");
    if (!wrap) return;
    if (window._ecLenis) window._ecLenis.scrollTo(wrap, { offset: -96 });
    else wrap.scrollIntoView({ behavior: "smooth", block: "center" });
    if (autoPlay) {
      setTimeout(function () {
        var v = document.getElementById("founder-speech-video");
        if (v && v.paused) v.play().catch(function () {});
      }, 480);
    }
  };

  function initSpeechVideoStage() {
    var wrap = document.getElementById("founder-speech-wrap");
    var canvas = document.getElementById("speech-resonance-canvas");
    var video = document.getElementById("founder-speech-video");
    var modalVid = document.getElementById("modal-speech-video");
    var toggleBtn = document.getElementById("speech-play-toggle");
    var bars = Array.prototype.slice.call(document.querySelectorAll("#speech-eq-bars i"));
    if (!wrap || !video) return;

    function primePreviewFrame(vidEl) {
      if (!vidEl) return;
      vidEl.addEventListener("loadedmetadata", function () {
        if (vidEl.currentTime === 0 && vidEl.duration > 1) {
          try { vidEl.currentTime = 0.25; } catch (e) {}
        }
      });
    }
    primePreviewFrame(video);
    primePreviewFrame(modalVid);

    function syncPlayButton() {
      if (!toggleBtn) return;
      toggleBtn.innerHTML = video.paused
        ? '<i class="fas fa-play"></i> Play Speech'
        : '<i class="fas fa-pause"></i> Pause Speech';
    }
    video.addEventListener("play", syncPlayButton);
    video.addEventListener("pause", syncPlayButton);
    video.addEventListener("ended", syncPlayButton);

    var ctl = createViewportCanvasLoop(wrap, canvas, function (ctx, dims, dt, clockMs, nowTs, isLight) {
      var w = dims.w, h = dims.h;
      var active = !video.paused && !video.ended;
      var tSec = clockMs * 0.001;
      ctx.clearRect(0, 0, w, h);

      // Concentric acoustic resonance rings around the cinema bezel
      var cx = w * 0.5, cy = h * 0.45;
      var ringCount = 3;
      for (var r = 0; r < ringCount; r++) {
        var ph = ((tSec * (active ? 0.65 : 0.24)) + r / ringCount) % 1;
        var radius = 34 + ph * Math.max(w, h) * 0.58;
        var alpha = (1 - ph) * (active ? 0.34 : 0.16);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = isLight
          ? (r % 2 === 0 ? "rgba(2, 132, 199, " : "rgba(5, 150, 105, ") + alpha.toFixed(3) + ")"
          : (r % 2 === 0 ? "rgba(52, 211, 153, " : "rgba(250, 204, 21, ") + alpha.toFixed(3) + ")";
        ctx.lineWidth = active ? 1.8 : 1.2;
        ctx.stroke();
      }

      // Update 24 equalizer bars smoothly synced to vocal cadence
      var count = bars.length || 24;
      for (var i = 0; i < bars.length; i++) {
        var norm = i / count;
        var wave = Math.sin(tSec * (active ? 8.2 : 2.1) + i * 0.52) * 0.5 + 0.5;
        var harm = Math.cos(tSec * (active ? 11.4 : 1.5) - norm * 5.2) * 0.5 + 0.5;
        var pct = active ? (22 + wave * harm * 76) : (18 + wave * 28);
        bars[i].style.height = Math.round(pct) + "%";
      }
    });
    if (ctl) window._ecSpeechLoop = ctl;
  }

  // Effect #2: EmpireSwitch 2.0 Continuous 12-Second Multi-Rail Optical Packet Routing Canvas
  function initSwitchPacketCanvas() {
    var host = document.querySelector(".switch-section-card");
    var canvas = document.getElementById("switch-telemetry-canvas");
    if (!host || !canvas) return;
    var packets = [];
    var spawnAcc = 0;
    var CYCLE_MS = 12000;

    function cubicBezierPt(p0, p1, p2, p3, t) {
      var u = 1 - t;
      return {
        x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
        y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
      };
    }

    var ctl = createViewportCanvasLoop(host, canvas, function (ctx, dims, dt, clockMs, nowTs, isLight) {
      var w = dims.w, h = dims.h;
      var phase = (clockMs % CYCLE_MS) / CYCLE_MS;
      var failoverActive = phase > 0.50 && phase < 0.68;
      ctx.clearRect(0, 0, w, h);

      var sx = w * 0.06;
      var tx = w * 0.88;
      var lanes = [
        { y0: h * 0.34, c1x: w * 0.36, c1y: h * 0.14, c2x: w * 0.64, c2y: h * 0.38, y1: h * 0.30, lane: 0 },
        { y0: h * 0.54, c1x: w * 0.35, c1y: h * 0.64, c2x: w * 0.65, c2y: h * 0.44, y1: h * 0.56, lane: 1 },
        { y0: h * 0.72, c1x: w * 0.38, c1y: h * 0.88, c2x: w * 0.66, c2y: h * 0.74, y1: h * 0.78, lane: 2 }
      ];

      // Draw glowing optical spline conduits
      ctx.save();
      ctx.lineWidth = 1.35;
      lanes.forEach(function (ln, idx) {
        ctx.beginPath();
        ctx.moveTo(sx, ln.y0);
        ctx.bezierCurveTo(ln.c1x, ln.c1y, ln.c2x, ln.c2y, tx, ln.y1);
        if (failoverActive && idx === 0) {
          ctx.strokeStyle = isLight ? "rgba(217, 119, 6, 0.24)" : "rgba(250, 204, 21, 0.24)";
        } else {
          ctx.strokeStyle = isLight
            ? (idx === 1 ? "rgba(2, 132, 199, 0.20)" : "rgba(5, 150, 105, 0.18)")
            : (idx === 1 ? "rgba(56, 189, 248, 0.20)" : "rgba(52, 211, 153, 0.18)");
        }
        ctx.stroke();
      });
      ctx.restore();

      // Spawn streaming telemetry packets continuously
      spawnAcc += dt;
      if (spawnAcc > 240 && packets.length < 22) {
        spawnAcc = 0;
        var activeLane = failoverActive ? (Math.random() < 0.55 ? 1 : 2) : Math.floor(Math.random() * 3);
        packets.push({ lane: activeLane, t: 0, speed: 0.00055 + Math.random() * 0.00035, alert: failoverActive });
      }

      ctx.save();
      if (!isLight) ctx.globalCompositeOperation = "lighter";
      for (var pi = packets.length - 1; pi >= 0; pi--) {
        var pk = packets[pi];
        pk.t += pk.speed * dt;
        if (pk.t >= 1) { packets.splice(pi, 1); continue; }
        var ln = lanes[pk.lane];
        var p0 = { x: sx, y: ln.y0 }, p1 = { x: ln.c1x, y: ln.c1y }, p2 = { x: ln.c2x, y: ln.c2y }, p3 = { x: tx, y: ln.y1 };
        var head = cubicBezierPt(p0, p1, p2, p3, pk.t);
        var tail = cubicBezierPt(p0, p1, p2, p3, Math.max(0, pk.t - 0.075));
        var col = pk.alert
          ? (isLight ? "rgba(217, 119, 6, 0.85)" : "rgba(250, 204, 21, 0.88)")
          : (pk.lane === 1
            ? (isLight ? "rgba(2, 132, 199, 0.82)" : "rgba(56, 189, 248, 0.88)")
            : (isLight ? "rgba(5, 150, 105, 0.82)" : "rgba(52, 211, 153, 0.88)"));

        var grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, "rgba(0,0,0,0)");
        grad.addColorStop(1, col);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();

        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 3.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    if (ctl) {
      ctl.stepOnce(6200);
      window._ecSwitchLoop = ctl;
    }
  }

  // Effect #3 JS companion: 3D Gyroscopic Pointer Tilt on Mobile Apps Simulator Panel
  function initMobileHardwareFx() {
    var panel = document.querySelector("#mobile-apps .sim-panel");
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = !window.matchMedia || window.matchMedia("(pointer: fine)").matches;
    if (!panel || noMotion || !finePointer) return;
    panel.style.transition = "transform 0.25s ease-out";
    panel.addEventListener("pointermove", function (e) {
      var r = panel.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      panel.style.transform = "perspective(1000px) rotateX(" + (-ny * 3.2).toFixed(2) + "deg) rotateY(" + (nx * 3.8).toFixed(2) + "deg)";
    });
    panel.addEventListener("pointerleave", function () {
      panel.style.transform = "";
    });
  }

  // Effect #5: Continuous 10-Second Sequential Kinetic Pipeline Pulse Across Workflow Steps 01 -> 04
  function initWorkflowPulseLoop() {
    var steps = Array.prototype.slice.call(document.querySelectorAll("#workflow .workflow-step"));
    var rail = document.getElementById("workflow-energy-rail");
    var panel = document.getElementById("workflow");
    if (!steps.length || !panel) return;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var idx = 0;
    var timer = null;
    var beamOffsets = ["2%", "26%", "50%", "74%"];

    function applyStep(i) {
      idx = i % steps.length;
      steps.forEach(function (st, si) {
        st.classList.toggle("is-pulse-active", si === idx);
      });
      if (rail) rail.style.left = beamOffsets[idx] || "2%";
    }

    if (noMotion) {
      applyStep(0);
      return;
    }

    function startPulse() {
      if (timer) return;
      applyStep(idx);
      timer = setInterval(function () {
        applyStep((idx + 1) % steps.length);
      }, 2500); // 4 steps * 2.5s = 10s continuous loop
    }

    function stopPulse() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) startPulse();
          else stopPulse();
        });
      }, { rootMargin: "120px 0px", threshold: 0.05 });
      io.observe(panel);
    }
    startPulse();
    window._ecWorkflowPulse = {
      setStep: applyStep,
      getActiveIndex: function () { return idx; }
    };
  }

  // Effect #6: Labs Cryptographic Cipher Matrix Stream Canvas
  function initLabsCipherCanvas() {
    var host = document.querySelector("#labs .labs-fx-card");
    var canvas = document.getElementById("labs-cipher-canvas");
    if (!host || !canvas) return;
    var glyphs = ["HMAC", "SHA512", "ACID", "LOCK", "0xA9", "TLS1.3", "PG_TX", "SIMPLEX", "ECDSA", "SYNC"];
    var drops = [];
    for (var i = 0; i < 24; i++) {
      drops.push({
        laneX: (i + 0.5) / 24,
        yFrac: Math.random(),
        speed: 0.000055 + Math.random() * 0.00006,
        glyphIdx: Math.floor(Math.random() * glyphs.length),
        bright: Math.random() < 0.35
      });
    }

    var ctl = createViewportCanvasLoop(host, canvas, function (ctx, dims, dt, clockMs, nowTs, isLight) {
      var w = dims.w, h = dims.h;
      ctx.clearRect(0, 0, w, h);
      ctx.font = "700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace";
      for (var d = 0; d < drops.length; d++) {
        var dp = drops[d];
        dp.yFrac += dp.speed * dt;
        if (dp.yFrac > 1.06) {
          dp.yFrac = -0.06;
          dp.glyphIdx = (dp.glyphIdx + 1) % glyphs.length;
        }
        var x = dp.laneX * w;
        var y = dp.yFrac * h;
        var streakLen = 42;
        var lg = ctx.createLinearGradient(x, y - streakLen, x, y);
        var trailCol = isLight
          ? (d % 2 === 0 ? "rgba(2, 132, 199, 0.16)" : "rgba(5, 150, 105, 0.14)")
          : (d % 2 === 0 ? "rgba(56, 189, 248, 0.22)" : "rgba(52, 211, 153, 0.22)");
        lg.addColorStop(0, "rgba(0,0,0,0)");
        lg.addColorStop(1, trailCol);
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(x + 12, Math.max(0, y - streakLen));
        ctx.lineTo(x + 12, y - 4);
        ctx.stroke();

        var alpha = dp.bright ? (isLight ? 0.22 : 0.28) : (isLight ? 0.12 : 0.16);
        ctx.fillStyle = isLight
          ? (d % 2 === 0 ? "rgba(2, 132, 199, " : "rgba(5, 150, 105, ") + alpha + ")"
          : (d % 2 === 0 ? "rgba(56, 189, 248, " : "rgba(52, 211, 153, ") + alpha + ")";
        ctx.fillText(glyphs[dp.glyphIdx], x, y);
      }
    });
    if (ctl) {
      ctl.stepOnce(1200);
      window._ecLabsLoop = ctl;
    }
  }

  // Effect #7: Credentials Continuous 12-Second Repeating Holographic Verified Seal Wave
  function initCredentialsWaveFx() {
    var sec = document.getElementById("credentials");
    var items = Array.prototype.slice.call(document.querySelectorAll("#credentials .cert-item"));
    if (!sec || !items.length) return;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (noMotion) return;
    var waveTimer = null;
    var inView = false;

    function triggerSealWave() {
      if (!inView) return;
      items.forEach(function (it, idx) {
        setTimeout(function () {
          it.classList.remove("is-seal-waving");
          void it.offsetWidth;
          it.classList.add("is-seal-waving");
          setTimeout(function () { it.classList.remove("is-seal-waving"); }, 1250);
        }, idx * 110);
      });
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          inView = en.isIntersecting;
          if (inView && !waveTimer) {
            triggerSealWave();
            waveTimer = setInterval(triggerSealWave, 12000);
          } else if (!inView && waveTimer) {
            clearInterval(waveTimer);
            waveTimer = null;
          }
        });
      }, { rootMargin: "120px 0px", threshold: 0.05 });
      io.observe(sec);
    }

    window._ecCredWave = {
      trigger: function () {
        inView = true;
        triggerSealWave();
      }
    };
  }

  function syncSocialTabUI(activeIdx) {
    var tabs = document.querySelectorAll(".social-tab-btn[data-soc-idx]");
    tabs.forEach(function (t) {
      var idx = parseInt(t.getAttribute("data-soc-idx") || "-1", 10);
      var on = idx === activeIdx;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  window.selectSocialEmbed = function (idx, btn) {
    var n = Math.max(0, Math.min(4, parseInt(idx, 10) || 0));
    syncSocialTabUI(n);
    if (window._socialSwiper && typeof window._socialSwiper.slideTo === "function") {
      window._socialSwiper.slideTo(n);
    }
    if (window.playBlip) window.playBlip();
  };

  // Effect #8: Embedded Social Viewport Radar & Constellation Halo Canvas
  function initSocialEmbedCanvas() {
    var host = document.querySelector("#social-embeds .social-stage-shell");
    var canvas = document.getElementById("social-constellation-canvas");
    if (!host || !canvas) return;
    var nodes = [];
    for (var i = 0; i < 16; i++) {
      nodes.push({
        ang: (Math.PI * 2 * i) / 16,
        spd: (i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 5) * 0.00007),
        rx: 0.24 + (i % 4) * 0.09,
        ry: 0.22 + ((i + 1) % 3) * 0.1,
        r: 1.8 + (i % 3) * 0.9,
        cyan: i % 2 === 0
      });
    }
    var ctl = createViewportCanvasLoop(host, canvas, function (ctx, dims, dt, clockMs, nowTs, isLight) {
      ctx.clearRect(0, 0, dims.w, dims.h);
      var cx = dims.w * 0.5;
      var cy = dims.h * 0.54;
      var c1 = isLight ? "rgba(2, 132, 199," : "rgba(56, 189, 248,";
      var c2 = isLight ? "rgba(5, 150, 105," : "rgba(52, 211, 153,";

      // Concentric radar sonar rings
      for (var ring = 0; ring < 3; ring++) {
        var prog = ((clockMs * 0.00022 + ring * 0.333) % 1);
        var radX = dims.w * (0.12 + prog * 0.44);
        var radY = dims.h * (0.14 + prog * 0.42);
        var al = (1 - prog) * (isLight ? 0.22 : 0.28);
        ctx.strokeStyle = (ring % 2 === 0 ? c2 : c1) + al.toFixed(3) + ")";
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.ellipse(cx, cy, radX, radY, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Orbiting platform constellation nodes + links
      var pts = [];
      for (var i = 0; i < nodes.length; i++) {
        var nd = nodes[i];
        nd.ang += nd.spd * dt;
        var px = cx + Math.cos(nd.ang) * (dims.w * nd.rx);
        var py = cy + Math.sin(nd.ang) * (dims.h * nd.ry);
        pts.push({ x: px, y: py, cyan: nd.cyan, r: nd.r });
      }
      ctx.lineWidth = 0.85;
      for (var a = 0; a < pts.length; a++) {
        for (var b = a + 1; b < pts.length; b++) {
          var dx = pts[a].x - pts[b].x;
          var dy = pts[a].y - pts[b].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 175) {
            var la = (1 - dist / 175) * (isLight ? 0.24 : 0.3);
            ctx.strokeStyle = (pts[a].cyan ? c1 : c2) + la.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(pts[a].x, pts[a].y);
            ctx.lineTo(pts[b].x, pts[b].y);
            ctx.stroke();
          }
        }
      }
      for (var k = 0; k < pts.length; k++) {
        var pt = pts[k];
        ctx.fillStyle = (pt.cyan ? c1 : c2) + (isLight ? "0.62)" : "0.78)");
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    if (ctl) {
      ctl.stepOnce(1200);
      window._ecSocialLoop = ctl;
    }
  }

  // Effect #9: Stack Marquee Kinetic Velocity Wave Pulse
  function initMarqueeWavePulse() {
    var mq = document.getElementById("stack-marquee");
    if (!mq) return;
    var chips = Array.prototype.slice.call(mq.querySelectorAll(".mq-chip"));
    if (!chips.length) return;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (noMotion) return;
    var ptr = 0;
    var timer = null;
    function tickChip() {
      chips.forEach(function (c, i) { c.classList.toggle("is-mq-glow", i === ptr || i === (ptr + 6) % chips.length); });
      ptr = (ptr + 1) % chips.length;
    }
    function startMq() { if (!timer) { tickChip(); timer = setInterval(tickChip, 900); } }
    function stopMq() { if (timer) { clearInterval(timer); timer = null; } }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) startMq(); else stopMq(); });
      }, { rootMargin: "100px 0px", threshold: 0.01 });
      io.observe(mq);
    } else startMq();
  }

  // Effect #10: 1080p Walkthrough Theater Ambient Projection Halo Canvas
  function initWalkthroughCinemaFx() {
    var host = document.querySelector("#production-architecture-demo .video-theater-card");
    var canvas = document.getElementById("walkthrough-cinema-canvas");
    var vid = document.getElementById("onpage-local-video");
    if (!host || !canvas) return;
    var orbs = [];
    for (var i = 0; i < 9; i++) {
      orbs.push({
        x: 0.1 + (i % 5) * 0.2,
        y: 0.18 + Math.floor(i / 5) * 0.62,
        ph: i * 1.15,
        r: 65 + (i % 4) * 32,
        cyan: i % 2 === 0
      });
    }
    var ctl = createViewportCanvasLoop(host, canvas, function (ctx, dims, dt, clockMs, nowTs, isLight) {
      ctx.clearRect(0, 0, dims.w, dims.h);
      var isPlaying = Boolean(vid && !vid.paused && !vid.ended);
      var spd = isPlaying ? 0.0021 : 0.00085;
      for (var i = 0; i < orbs.length; i++) {
        var ob = orbs[i];
        var ox = (ob.x + Math.sin(clockMs * spd + ob.ph) * 0.07) * dims.w;
        var oy = (ob.y + Math.cos(clockMs * spd * 0.8 + ob.ph) * 0.08) * dims.h;
        var grd = ctx.createRadialGradient(ox, oy, 2, ox, oy, ob.r * (isPlaying ? 1.25 : 1));
        var col = ob.cyan
          ? (isLight ? "rgba(2, 132, 199," : "rgba(56, 189, 248,")
          : (isLight ? "rgba(5, 150, 105," : "rgba(52, 211, 153,");
        var peak = isPlaying ? (isLight ? 0.14 : 0.22) : (isLight ? 0.08 : 0.13);
        grd.addColorStop(0, col + peak.toFixed(3) + ")");
        grd.addColorStop(1, col + "0)");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(ox, oy, ob.r * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      // Subtle projection sweep bar
      var sweepX = ((clockMs * 0.00018) % 1.4 - 0.2) * dims.w;
      var bar = ctx.createLinearGradient(sweepX - 90, 0, sweepX + 90, 0);
      var bc = isLight ? "rgba(2, 132, 199," : "rgba(52, 211, 153,";
      bar.addColorStop(0, bc + "0)");
      bar.addColorStop(0.5, bc + (isLight ? "0.09)" : "0.14)"));
      bar.addColorStop(1, bc + "0)");
      ctx.fillStyle = bar;
      ctx.fillRect(Math.max(0, sweepX - 90), 0, 180, dims.h);
    });
    if (ctl) {
      ctl.stepOnce(1500);
      window._ecCinemaLoop = ctl;
    }
  }

  // Effect #11: Parity Matrix Sequential Row Telemetry Laser Scanner
  function initParityMatrixWave() {
    var wrap = document.querySelector("#architecture-depth .parity-table-wrap");
    if (!wrap) return;
    var rows = Array.prototype.slice.call(wrap.querySelectorAll("tbody tr"));
    if (!rows.length) return;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (noMotion) return;
    var rowIdx = 0;
    var timer = null;
    function scanRow(idx) {
      rowIdx = idx % rows.length;
      rows.forEach(function (r, i) { r.classList.toggle("is-parity-scan", i === rowIdx); });
    }
    function startScan() { if (!timer) { scanRow(rowIdx); timer = setInterval(function () { scanRow(rowIdx + 1); }, 2400); } }
    function stopScan() { if (timer) { clearInterval(timer); timer = null; } }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) startScan(); else stopScan(); });
      }, { rootMargin: "100px 0px", threshold: 0.05 });
      io.observe(wrap);
    } else startScan();
    window._ecParityWave = { step: scanRow, getActiveRow: function () { return rowIdx; } };
  }

  // Effect #12: Sprint Estimator CAD Blueprint Oscilloscope Canvas
  function initEstimatorCadCanvas() {
    var host = document.querySelector("#estimator .card");
    var canvas = document.getElementById("estimator-cad-canvas");
    if (!host || !canvas) return;
    var ctl = createViewportCanvasLoop(host, canvas, function (ctx, dims, dt, clockMs, nowTs, isLight) {
      ctx.clearRect(0, 0, dims.w, dims.h);
      var gridCol = isLight ? "rgba(2, 132, 199, 0.055)" : "rgba(250, 204, 21, 0.045)";
      ctx.strokeStyle = gridCol;
      ctx.lineWidth = 1;
      var step = 48;
      for (var x = 0; x < dims.w; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, dims.h); ctx.stroke();
      }
      for (var y = 0; y < dims.h; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(dims.w, y); ctx.stroke();
      }
      // Precision Operations-Research spline curve
      for (var wv = 0; wv < 2; wv++) {
        ctx.beginPath();
        var strokeC = wv === 0
          ? (isLight ? "rgba(5, 150, 105, 0.2)" : "rgba(250, 204, 21, 0.19)")
          : (isLight ? "rgba(2, 132, 199, 0.16)" : "rgba(56, 189, 248, 0.15)");
        ctx.strokeStyle = strokeC;
        ctx.lineWidth = 1.4;
        var baseY = dims.h * (wv === 0 ? 0.34 : 0.72);
        for (var px = 0; px <= dims.w; px += 12) {
          var py = baseY + Math.sin(px * 0.011 + clockMs * (0.0012 + wv * 0.0004) + wv * 1.4) * (16 + wv * 6);
          if (px === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    });
    if (ctl) {
      ctl.stepOnce(1400);
      window._ecEstCadLoop = ctl;
    }
  }

  // Effect #13: Verified Reviews 3D Pointer Spotlight + 10.5s Trust Highlight Wave
  function initReviewsSpotlightWave() {
    var box = document.getElementById("reviews-container");
    if (!box) return;
    var cards = Array.prototype.slice.call(box.querySelectorAll(".review-card"));
    if (!cards.length) return;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cards.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--rmx", Math.round(e.clientX - r.left) + "px");
        card.style.setProperty("--rmy", Math.round(e.clientY - r.top) + "px");
      });
    });
    if (noMotion) return;
    var cur = 0;
    var timer = null;
    function lightCard(idx) {
      cur = idx % cards.length;
      cards.forEach(function (c, i) { c.classList.toggle("is-review-spotlight", i === cur); });
    }
    function startWave() { if (!timer) { lightCard(cur); timer = setInterval(function () { lightCard(cur + 1); }, 2100); } }
    function stopWave() { if (timer) { clearInterval(timer); timer = null; } }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) startWave(); else stopWave(); });
      }, { rootMargin: "100px 0px", threshold: 0.05 });
      io.observe(box);
    } else startWave();
    window._ecReviewWave = { step: lightCard, getActiveIndex: function () { return cur; } };
  }

  function runPreloaderSequence() {
    var pre = document.getElementById("ec-preloader");
    if (!pre) {
      if (window.playNavScrollEntrance) window.playNavScrollEntrance();
      if (window.playHeroLeadWrite) window.playHeroLeadWrite();
      return;
    }
    var finished = false;
    function finishPreloader() {
      if (finished) return;
      finished = true;
      clearInterval(window._ecPreTimer);
      clearTimeout(window._ecPreDoneTimer);
      clearTimeout(window._ecPreHardTimer);
      pre.classList.add("ec-pre-done");
      if (window.playNavScrollEntrance) window.playNavScrollEntrance();
      if (window.playHeroLeadWrite) window.playHeroLeadWrite();
    }
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (noMotion) {
      finishPreloader();
      return;
    }
    clearInterval(window._ecPreTimer);
    clearTimeout(window._ecPreDoneTimer);
    clearTimeout(window._ecPreHardTimer);
    pre.style.transition = "none";
    pre.classList.remove("ec-pre-done");
    void pre.offsetHeight;
    pre.style.transition = "";
    var fill = document.getElementById("ec-pre-fill");
    var pct = document.getElementById("ec-pre-pct");
    var p = 18;
    if (fill) fill.style.width = "18%";
    if (pct) pct.textContent = "18%";
    window._ecPreTimer = setInterval(function () {
      p = Math.min(100, p + Math.floor(Math.random() * 8 + 8));
      if (fill) fill.style.width = p + "%";
      if (pct) pct.textContent = (p < 10 ? "0" : "") + p + "%";
      if (p >= 100) {
        clearInterval(window._ecPreTimer);
        window._ecPreDoneTimer = setTimeout(finishPreloader, 120);
      }
    }, 60);
    window._ecPreHardTimer = setTimeout(function () {
      clearInterval(window._ecPreTimer);
      if (fill) fill.style.width = "100%";
      if (pct) pct.textContent = "100%";
      finishPreloader();
    }, 950);
  }

  window.replayPreloader = function () {
    if (window.playBlip) window.playBlip();
    runPreloaderSequence();
  };

  window.setStudioTheme = function (themeName, btn, silent) {
    var t = (themeName === "cyber" || themeName === "sovereign") ? themeName : "emerald";
    if (!silent && window.playBlip) window.playBlip();
    if (t === "emerald") document.documentElement.removeAttribute("data-studio-theme");
    else document.documentElement.setAttribute("data-studio-theme", t);
    document.querySelectorAll(".theme-dot").forEach(function (d) {
      d.classList.toggle("active", d.getAttribute("data-theme-opt") === t);
    });
    try { localStorage.setItem("_ec_studio_theme", t); } catch (e) {}
    if (!silent && window.showToast) {
      var labels = { emerald: "Emerald Accent", cyber: "Cyber Blue Accent", sovereign: "Gold Accent" };
      window.showToast("Color Theme: " + labels[t]);
    }
  };

  function initCarouselsAndGsap() {
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof window.Swiper === "function") {
      var phoneEl = document.getElementById("phone-swiper");
      if (phoneEl) {
        if (window._phoneSwiper && window._phoneSwiper.destroy) { try { window._phoneSwiper.destroy(true, true); } catch(e) {} }
          window._phoneSwiper = new window.Swiper("#phone-swiper", {
          effect: "creative",
          creativeEffect: {
            prev: {
              translate: ["-18%", 0, -90],
              rotate: [0, 0, -3],
              opacity: 0.2,
              scale: 0.9
            },
            next: {
              translate: ["105%", 0, 0],
              rotate: [0, 0, 3],
              opacity: 0.95,
              scale: 0.96
            }
          },
          speed: 520,
          grabCursor: true,
          observer: true,
          observeParents: true,
          noSwiping: true,
          noSwipingSelector: "button, a, input, video",
          autoplay: noMotion ? false : {
            delay: 4200,
            pauseOnMouseEnter: true,
            disableOnInteraction: false
          },
          pagination: {
            el: "#phone-swiper-pagination",
            clickable: true
          },
          navigation: {
            prevEl: "#phone-prev-btn",
            nextEl: "#phone-next-btn"
          },
          on: {
            slideChange: function (sw) {
              if (window.syncPhoneTabUi) window.syncPhoneTabUi(sw.activeIndex);
            }
          }
        });
      }

      var cfEl = document.getElementById("flagship-coverflow-swiper");
      if (cfEl) {
        if (window._coverflowSwiper && window._coverflowSwiper.destroy) { try { window._coverflowSwiper.destroy(true, true); } catch(e) {} }
          window._coverflowSwiper = new window.Swiper("#flagship-coverflow-swiper", {
          effect: "coverflow",
          grabCursor: true,
          centeredSlides: true,
          slidesPerView: "auto",
          loop: true,
          speed: 620,
          observer: true,
          observeParents: true,
          coverflowEffect: {
            rotate: 18,
            stretch: -6,
            depth: 140,
            modifier: 1.15,
            slideShadows: false
          },
          autoplay: noMotion ? false : {
            delay: 3200,
            pauseOnMouseEnter: true,
            disableOnInteraction: false
          },
          pagination: {
            el: "#cf-pagination",
            clickable: true
          },
          navigation: {
            prevEl: "#cf-prev-btn",
            nextEl: "#cf-next-btn"
          },
          noSwipingSelector: "button, a"
        });
      }

      var heroMonoEl = document.getElementById("hero-monolith-swiper");
      if (heroMonoEl) {
        if (window._heroMonolithSwiper && window._heroMonolithSwiper.destroy) { try { window._heroMonolithSwiper.destroy(true, true); } catch(e) {} }
          window._heroMonolithSwiper = new window.Swiper("#hero-monolith-swiper", {
          effect: "fade",
          fadeEffect: { crossFade: true },
          loop: true,
          speed: 700,
          grabCursor: true,
          observer: true,
          observeParents: true,
          autoplay: noMotion ? false : {
            delay: 4200,
            pauseOnMouseEnter: true,
            disableOnInteraction: false
          },
          pagination: {
            el: "#hero-mono-pagination",
            clickable: true
          },
          navigation: {
            prevEl: "#hero-mono-prev",
            nextEl: "#hero-mono-next"
          },
          on: {
            slideChange: function (sw) {
              var cnt = document.getElementById("hero-mono-counter");
              if (cnt) cnt.textContent = "0" + (sw.realIndex + 1) + " / 04";
            }
          }
        });
      }

      var socialSwiperEl = document.getElementById("social-embed-swiper");
      if (socialSwiperEl) {
        if (window._socialSwiper && window._socialSwiper.destroy) { try { window._socialSwiper.destroy(true, true); } catch(e) {} }
          window._socialSwiper = new window.Swiper("#social-embed-swiper", {
          effect: "coverflow",
          grabCursor: true,
          centeredSlides: true,
          slidesPerView: "auto",
          initialSlide: 1,
          speed: 580,
          observer: true,
          observeParents: true,
          coverflowEffect: {
            rotate: 12,
            stretch: 0,
            depth: 115,
            modifier: 1.35,
            slideShadows: false
          },
          autoplay: noMotion ? false : {
            delay: 5200,
            pauseOnMouseEnter: true,
            disableOnInteraction: false
          },
          pagination: {
            el: "#soc-pagination",
            clickable: true
          },
          navigation: {
            prevEl: "#soc-prev-btn",
            nextEl: "#soc-next-btn"
          },
          noSwipingSelector: "button, a",
          on: {
            slideChange: function (sw) {
              syncSocialTabUI(sw.realIndex);
            }
          }
        });
        syncSocialTabUI(window._socialSwiper.realIndex || 1);
      }
    }

    if (!noMotion && typeof window.Lenis === "function") {
      if (window._ecLenis && window._ecLenis.destroy) { try { window._ecLenis.destroy(); } catch(e) {} }
          window._ecLenis = new window.Lenis({
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 0.95
      });
      window._ecLenis.on("scroll", function () {
        if (window._ecRevealVisible) window._ecRevealVisible();
        if (window._ecTriggerSectionFx) window._ecTriggerSectionFx();
        if (typeof window.ScrollTrigger !== "undefined") window.ScrollTrigger.update();
      });
      document.addEventListener("click", function (e) {
        var link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!link || !window._ecLenis) return;
        var hash = link.getAttribute("href");
        if (!hash || hash === "#") return;
        var target = document.getElementById(hash.slice(1));
        if (!target) return;
        e.preventDefault();
        window._ecLenis.scrollTo(target, { offset: -74 });
      });
      if (window.gsap && window.gsap.ticker) {
        window.gsap.ticker.add(function (time) {
          if (window._ecLenis) window._ecLenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        (function rafLoop(ts) {
          if (window._ecLenis) window._ecLenis.raf(ts);
          requestAnimationFrame(rafLoop);
        })(0);
      }
    }
    if (!noMotion && window.gsap && typeof window.gsap.fromTo === "function") {
      if (typeof window.ScrollTrigger !== "undefined") {
        window.gsap.registerPlugin(window.ScrollTrigger);
      }
      window.gsap.fromTo(
        "#hero .hero-grid > div > *:not(#hero-lead-stage):not(.hero-lead), #hero-eco-deck",
        { y: 18, scale: 0.985 },
        { y: 0, scale: 1, duration: 0.55, stagger: 0.06, ease: "power3.out", clearProps: "transform" }
      );
      if (typeof window.ScrollTrigger !== "undefined") {
        window.gsap.to("#hero .hero-title", {
          y: -8,
          ease: "none",
          scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
        });
        window.gsap.fromTo("#mobile-apps .phone-bezel",
          { y: 18, rotateY: -4 },
          { y: -12, rotateY: 3, ease: "none", scrollTrigger: { trigger: "#mobile-apps", start: "top bottom", end: "bottom top", scrub: true } }
        );
        window.ScrollTrigger.batch(
          ".service-card, .workflow-step, .timeline-item, .project-card, .pillar-card, .case-card, .review-card, .cred-item, .section-title",
          {
            start: "top 98%",
            once: true,
            onEnter: function (batch) {
              window.gsap.fromTo(
                batch,
                { y: 20, scale: 0.985 },
                { y: 0, scale: 1, duration: 0.45, stagger: 0.045, ease: "power3.out", clearProps: "transform" }
              );
            }
          }
        );
        window.ScrollTrigger.refresh();
      }
    }
    setTimeout(function () {
      if (window._ecRevealVisible) window._ecRevealVisible();
      if (typeof window.ScrollTrigger !== "undefined") window.ScrollTrigger.refresh();
    }, 250);
  }

  function initAdvancedUiUx() {
    // Restore manual preference OR follow device OS color scheme automatically
    try {
      var savedMode = localStorage.getItem("_ec_color_mode");
      var hasSavedMode = savedMode === "light" || savedMode === "dark";
      var mqColor = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
      var initialMode = hasSavedMode ? savedMode : (mqColor && mqColor.matches ? "light" : "dark");
      window.setColorMode(initialMode, true, false);
      if (mqColor) {
        var onSysThemeChange = function (ev) {
          try {
            var manual = localStorage.getItem("_ec_color_mode");
            if (manual !== "light" && manual !== "dark") {
              window.setColorMode(ev.matches ? "light" : "dark", true, false);
            }
          } catch (e) {}
        };
        if (typeof mqColor.addEventListener === "function") mqColor.addEventListener("change", onSysThemeChange);
        else if (typeof mqColor.addListener === "function") mqColor.addListener(onSysThemeChange);
      }
      var saved = localStorage.getItem("_ec_studio_theme");
      if (saved && (saved === "cyber" || saved === "sovereign")) window.setStudioTheme(saved, null, true);
    } catch (e) {}

    // Magnetic spring cursor pull on desktop studio CTA buttons
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = !window.matchMedia || window.matchMedia("(pointer: fine)").matches;
    if (!noMotion && finePointer && window.gsap && typeof window.gsap.quickTo === "function") {
      document.querySelectorAll(".magnetic-btn").forEach(function (btn) {
        var qx = window.gsap.quickTo(btn, "x", { duration: 0.3, ease: "power3.out" });
        var qy = window.gsap.quickTo(btn, "y", { duration: 0.3, ease: "power3.out" });
        btn.addEventListener("pointermove", function (e) {
          var r = btn.getBoundingClientRect();
          qx(Math.max(-6, Math.min(6, (e.clientX - r.left - r.width / 2) * 0.24)));
          qy(Math.max(-5, Math.min(5, (e.clientY - r.top - r.height / 2) * 0.28)));
        });
        btn.addEventListener("pointerleave", function () { qx(0); qy(0); });
      });
    }

    // 3D perspective micro-tilt on desktop Ecosystem Command Deck
    var ecoDeck = document.getElementById("hero-eco-deck");
    if (ecoDeck && !noMotion && finePointer) {
      ecoDeck.addEventListener("pointermove", function (e) {
        var r = ecoDeck.getBoundingClientRect();
        var px = ((e.clientX - r.left) / r.width - 0.5) * 2;
        var py = ((e.clientY - r.top) / r.height - 0.5) * 2;
        ecoDeck.style.transform = "perspective(1100px) rotateX(" + (-py * 2.4).toFixed(2) + "deg) rotateY(" + (px * 2.6).toFixed(2) + "deg)";
      });
      ecoDeck.addEventListener("pointerleave", function () {
        ecoDeck.style.transform = "";
      });
    }

    // Active ScrollSpy for navbar links + live HUD section indicator
    var spyMap = [
      { id: "hero", label: "01 // STUDIO OVERVIEW" },
      { id: "social-embeds", label: "01B // LIVE SOCIAL PREVIEWS" },
      { id: "mobile-apps", label: "02 // MOBILE APPS (2 APKS)" },
      { id: "empireswitch", label: "03 // EMPIRESWITCH 2.0" },
      { id: "projects", label: "04 // 15 DEPLOYED SYSTEMS" },
      { id: "services", label: "05 // CAPABILITIES & WORKFLOW" },
      { id: "labs", label: "06 // ENGINEERING LABS" },
      { id: "experience", label: "07 // WORK EXPERIENCE & STACK" },
      { id: "credentials", label: "08 // CREDENTIALS & CERTS" },
      { id: "contact", label: "09 // CONTACT & HIRE" }
    ];
    var hudLbl = document.getElementById("hud-section-label");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll("#ec-navbar .ec-nav-link"));

    function setActiveSpy(id) {
      var meta = spyMap.filter(function (s) { return s.id === id; })[0];
      if (hudLbl && meta) hudLbl.textContent = meta.label;
      navLinks.forEach(function (a) {
        var href = a.getAttribute("href") || "";
        a.classList.toggle("is-spy-active", href === "#" + id);
      });
    }

    if ("IntersectionObserver" in window) {
      var spyIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) setActiveSpy(en.target.id);
        });
      }, { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 });
      spyMap.forEach(function (s) {
        var sec = document.getElementById(s.id);
        if (sec) spyIo.observe(sec);
      });
    }
  }

  initNavScrollEntrance();
  initSectionSpecialEffects();
  initClosingContinuousCanvas();
  initSpeechVideoStage();
  initSwitchPacketCanvas();
  initMobileHardwareFx();
  initWorkflowPulseLoop();
  initLabsCipherCanvas();
  initCredentialsWaveFx();
  initSocialEmbedCanvas();
  initMarqueeWavePulse();
  initWalkthroughCinemaFx();
  initParityMatrixWave();
  initEstimatorCadCanvas();
  initReviewsSpotlightWave();
  initSeniorAnimations();
  initAdvancedUiUx();
  initHeroLeadElementalWriter();
  runPreloaderSequence();
  initCarouselsAndGsap();
  initConstellation();
  initHeroScrambler();

  return function cleanupVisualEffects() {
    clearInterval(window._ecPreTimer);
    clearTimeout(window._ecPreDoneTimer);
    clearTimeout(window._ecPreHardTimer);
    if (window._ecConstellationRaf) cancelAnimationFrame(window._ecConstellationRaf);
    ["_phoneSwiper", "_coverflowSwiper", "_heroMonolithSwiper", "_socialSwiper"].forEach(function (k) {
      if (window[k] && window[k].destroy) {
        try { window[k].destroy(true, true); } catch (e) {}
        window[k] = null;
      }
    });
    if (window._ecLenis && window._ecLenis.destroy) {
      try { window._ecLenis.destroy(); } catch (e) {}
      window._ecLenis = null;
    }
  };
}
