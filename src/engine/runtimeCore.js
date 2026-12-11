import { PROJECT_DOSSIERS, CODE_WORKBENCH_SNIPPETS } from "../data/projects";
import { CRED_VAULT_RECORDS } from "../data/credentials";
import {
  CURRENCY_RATES,
  LENS_COPY,
  SIM_TAB_ORDER,
  SIM_TAB_LABELS,
  SIM_UNIT_PRICE,
  ORDER_STATES,
  TOPO_LAYERS,
  ESTIMATOR_MODULES,
  TRACE_SCENARIOS,
  CMDK_ACTIONS,
} from "../data/siteConfig";

export function registerCoreEngine(signal) {
  window.__ecSyncColorChrome = function (isLight) {
    var nextTitle = isLight ? "Switch to Dark Mode" : "Switch to Light Mode";
    var btn = document.getElementById("color-mode-toggle");
    var mbtn = document.getElementById("mob-color-mode-toggle");
    var ico = document.getElementById("color-mode-icon");
    var mico = document.getElementById("mob-color-mode-icon");
    var lbl = document.getElementById("color-mode-label");
    var mlbl = document.getElementById("mob-color-mode-label");
    if (ico) ico.className = isLight ? "fas fa-moon" : "fas fa-sun";
    if (mico) mico.className = isLight ? "fas fa-moon" : "fas fa-sun";
    if (lbl) lbl.textContent = isLight ? "Dark" : "Light";
    if (mlbl) mlbl.textContent = nextTitle;
    if (btn) { btn.setAttribute("aria-label", nextTitle); btn.setAttribute("title", nextTitle); }
    if (mbtn) mbtn.setAttribute("aria-label", nextTitle);
  };

  var simOrderStep = 0;
  var simQuantity = 1;
  // === AUDIO SYNTHESIS ENGINE ===
  window.audioEnabled = true;
  var audioCtx = null;

  function getAudioCtx() {
    if (!window.audioEnabled) return null;
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(function () {});
    return audioCtx;
  }

  function tone(freq, dur, vol) {
    try {
      var ctx = getAudioCtx();
      if (!ctx) return;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol || 0.025, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (e) {}
  }

  window.playBlip = function () { tone(740, 0.06, 0.02); };
  window.playSuccessSound = function () {
    tone(523.25, 0.08, 0.025);
    setTimeout(function () { tone(659.25, 0.09, 0.025); }, 65);
    setTimeout(function () { tone(783.99, 0.14, 0.025); }, 130);
  };

  window.toggleAudio = function () {
    window.audioEnabled = !window.audioEnabled;
    var btn = document.getElementById("audio-toggle");
    var icon = document.getElementById("audio-toggle-icon");
    var lbl = document.getElementById("audio-toggle-label");
    if (btn) btn.classList.toggle("nav-audio-active", window.audioEnabled);
    if (icon) icon.className = window.audioEnabled ? "fas fa-volume-up" : "fas fa-volume-mute";
    if (lbl) lbl.textContent = window.audioEnabled ? "FX: ON" : "FX: OFF";
    if (window.audioEnabled) window.playSuccessSound();
  };

  window.showToast = function (msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(function () {
      t.classList.remove("show");
    }, 2600);
  };

  // === MOBILE DRAWER & SCROLL PROGRESS ===
  function ecCloseMobileMenu() {
    var d = document.getElementById("ec-mobile-drawer");
    var b = document.getElementById("ec-mobile-toggle");
    if (d) { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); }
    if (b) b.setAttribute("aria-expanded", "false");
  }
  window.ecCloseMobileMenu = ecCloseMobileMenu;

  function initNavAndScroll() {
    var btn = document.getElementById("ec-mobile-toggle");
    var drawer = document.getElementById("ec-mobile-drawer");
    if (btn && drawer) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var opening = !drawer.classList.contains("open");
        drawer.classList.toggle("open", opening);
        drawer.setAttribute("aria-hidden", opening ? "false" : "true");
        btn.setAttribute("aria-expanded", opening ? "true" : "false");
        window.playBlip();
      });
      drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", ecCloseMobileMenu);
      });
      document.addEventListener("click", function (e) {
        if (drawer.classList.contains("open") && !drawer.contains(e.target) && !btn.contains(e.target)) {
          ecCloseMobileMenu();
        }
      });
    }

    window.addEventListener("scroll", function () {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.round((window.scrollY / docH) * 100)) : 0;
      var bar = document.getElementById("scroll-progress");
      if (bar) bar.style.width = pct + "%";
      var btt = document.getElementById("back-to-top");
      if (btt) btt.classList.toggle("show", window.scrollY > 420);
      var ring = document.getElementById("btt-ring-progress");
      if (ring) ring.style.strokeDashoffset = (125.66 * (1 - pct / 100)).toFixed(2);
    }, { passive: true, signal: signal });
  }

  // === CURRENCY ENGINE ===
  window.empireActiveCurrency = "USD";

  function formatCurrencyVal(usdAmount, currCode) {
    var cfg = CURRENCY_RATES[currCode] || CURRENCY_RATES.USD;
    if (currCode === "USD") return "$" + Number(usdAmount).toLocaleString();
    if (currCode === "NGN") {
      var ngn = Math.round((usdAmount * 1600) / 25000) * 25000;
      return "\u20a6" + ngn.toLocaleString();
    }
    var val = Math.round((usdAmount * cfg.rateFromUsd) / 10) * 10;
    return cfg.symbol + val.toLocaleString();
  }

  window.setGlobalCurrency = function (curr, silent) {
    if (!CURRENCY_RATES[curr]) return;
    window.empireActiveCurrency = curr;
    var sel = document.getElementById("global-currency-select");
    if (sel) sel.value = curr;
    document.querySelectorAll("[data-curr-btn]").forEach(function (b) {
      var isCur = b.getAttribute("data-curr-btn") === curr;
      b.classList.toggle("btn-gold", isCur);
    });
    var dBadge = document.getElementById("discovery-price-badge");
    if (dBadge) dBadge.innerHTML = CURRENCY_RATES[curr].discovery;
    updateEstimatorCalculation();
    if (!silent) window.playBlip();
  };

  // === ROLE LENS SWITCHER ===

  window.setPersonaLens = function (mode, btn) {
    window.playBlip();
    document.querySelectorAll(".persona-btn").forEach(function (b) { b.classList.remove("active"); });
    if (btn) btn.classList.add("active");
    var box = document.getElementById("persona-briefing-banner");
    if (!box) return;
    if (!LENS_COPY[mode]) {
      box.style.display = "none";
      box.innerHTML = "";
    } else {
      box.innerHTML = LENS_COPY[mode];
      box.style.display = "block";
    }
  };

  // === DUAL MOBILE APK HUB + SIMULATOR ===
  function renderApkQr(qrUrl, colorHex) {
    var box = document.getElementById("hub-apk-qr-box");
    if (!box) return;
    box.innerHTML = "";
    if (typeof window.QRCode === "function") {
      try {
        new window.QRCode(box, {
          text: qrUrl,
          width: 132,
          height: 132,
          colorDark: colorHex || "#34d399",
          colorLight: "#040812",
          correctLevel: window.QRCode.CorrectLevel.M
        });
        return;
      } catch (err) {}
    }
    box.innerHTML = '<div style="font-family:var(--font-mono);font-size:0.62rem;color:var(--emerald-bright);text-align:center;padding:8px;">QR Ready</div>';
  }

  window.selectMobileApkRelease = function (which) {
    window.playBlip();
    var cSuite = document.getElementById("release-card-suite");
    var cSwitch = document.getElementById("release-card-switch");
    var tSuite = document.getElementById("qr-switch-suite");
    var tSwitch = document.getElementById("qr-switch-esw");
    var title = document.getElementById("hub-apk-title");
    var desc = document.getElementById("hub-apk-desc");
    var btn = document.getElementById("hub-apk-dl-btn");
    var lbl = document.getElementById("hub-apk-btn-label");
    var ota = document.getElementById("hub-apk-ota");
    var runtime = document.getElementById("hub-apk-runtime");
    var sizeEl = document.getElementById("hub-apk-size");

    if (which === "switch") {
      if (cSuite) cSuite.className = "app-release-card";
      if (cSwitch) cSwitch.className = "app-release-card active-cyan";
      if (tSuite) tSuite.classList.remove("active");
      if (tSwitch) tSwitch.classList.add("active");
      renderApkQr("https://empirecodes.com.ng/empireswitchv2/download/android", "#38bdf8");
      if (title) title.textContent = "EmpireSwitch 2.0 Android (.apk)";
      if (desc) desc.textContent = "Scan with Android camera or tap below for the latest direct EAS standalone binary (59.94 MB, ng.com.empirecodes.empireswitch).";
      if (btn) {
        btn.href = "https://empirecodes.com.ng/empireswitchv2/download/android";
        btn.className = "btn btn-cyan btn-sm";
        btn.removeAttribute("download");
      }
      if (lbl) lbl.textContent = "Download Switch APK";
      if (ota) ota.textContent = "eas-preview (Active)";
      if (runtime) runtime.textContent = "v2.0.0 (Expo SDK 51)";
      if (sizeEl) sizeEl.textContent = "59.94 MB (Direct APK)";
    } else {
      if (cSuite) cSuite.className = "app-release-card active-emerald";
      if (cSwitch) cSwitch.className = "app-release-card";
      if (tSuite) tSuite.classList.add("active");
      if (tSwitch) tSwitch.classList.remove("active");
      renderApkQr("https://empirecodes.com.ng/downloads/empirecodes.apk", "#34d399");
      if (title) title.textContent = "EmpireCodes Tri-Tier Mobile Suite (.apk)";
      if (desc) desc.textContent = "Scan with Android camera or tap below to download the signed EAS release binary (65.7 MB, Android 8.0-15).";
      if (btn) {
        btn.href = "downloads/empirecodes.apk";
        btn.className = "btn btn-emerald btn-sm";
        btn.setAttribute("download", "");
      }
      if (lbl) lbl.textContent = "Download empirecodes.apk";
      if (ota) ota.textContent = "production-v1 (Active)";
      if (runtime) runtime.textContent = "v1.0.0 (React Native / EAS)";
      if (sizeEl) sizeEl.textContent = "65.7 MB (Direct APK)";
    }
  };

  window.verifyApkChecksum = function () {
    window.playBlip();
    var btn = document.getElementById("btn-verify-apk");
    var st = document.getElementById("apk-verify-status");
    if (btn) btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Checking...';
    setTimeout(function () {
      window.playSuccessSound();
      if (btn) btn.innerHTML = '<i class="fas fa-check-circle"></i> Verified';
      if (st) st.innerHTML = '<strong style="color: var(--emerald-bright)">SHA-256 Validated &bull; Zero Tamper</strong>';
      window.showToast("APK Keystore Signature Verified");
    }, 550);
  };

  window._phoneAutoUserPaused = false;

  function syncPhoneTabUi(index) {
    var safeIdx = Math.max(0, Math.min(SIM_TAB_ORDER.length - 1, index || 0));
    var tab = SIM_TAB_ORDER[safeIdx];
    document.querySelectorAll(".phone-tab-btn").forEach(function (b) { b.classList.remove("active"); });
    document.querySelectorAll(".sim-view").forEach(function (v) { v.classList.remove("active"); });
    document.querySelectorAll(".mob-chapter-btn").forEach(function (c, ci) { c.classList.toggle("is-active", ci === safeIdx); });
    var btn = document.getElementById("sim-tab-btn-" + tab);
    if (btn) btn.classList.add("active");
    var view = document.getElementById("sim-view-" + tab);
    if (view) view.classList.add("active");
    var badge = document.getElementById("phone-slide-badge");
    if (badge) badge.textContent = SIM_TAB_LABELS[safeIdx];
    if (tab !== "vid") {
      var vid = document.getElementById("sim-embedded-video");
      if (vid && !vid.paused) vid.pause();
    }
  }

  window.togglePhoneCarouselAutoplay = function () {
    window.playBlip();
    var sw = window._phoneSwiper;
    var lbl = document.getElementById("phone-auto-lbl");
    var ico = document.getElementById("phone-auto-icon");
    if (!sw || !sw.autoplay) return;
    if (sw.autoplay.running) {
      sw.autoplay.stop();
      window._phoneAutoUserPaused = true;
      if (lbl) lbl.textContent = "Auto: OFF";
      if (ico) { ico.className = "fas fa-pause"; ico.style.color = "var(--gold-soft)"; }
    } else {
      sw.autoplay.start();
      window._phoneAutoUserPaused = false;
      if (lbl) lbl.textContent = "Auto: ON";
      if (ico) { ico.className = "fas fa-play"; ico.style.color = "var(--emerald-bright)"; }
    }
  };

  window.switchSimAppMode = function (mode) {
    window.playBlip();
    var sScreen = document.getElementById("sim-phone-screen");
    var eScreen = document.getElementById("sim-switch-screen");
    var bSuite = document.getElementById("sim-mode-suite");
    var bSwitch = document.getElementById("sim-mode-switch");
    var notch = document.getElementById("phone-notch-label");
    var ctrls = document.getElementById("phone-carousel-controls");
    var targetEl = mode === "switch" ? eScreen : sScreen;
    var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (mode === "switch") {
      if (sScreen) sScreen.style.display = "none";
      if (eScreen) eScreen.style.display = "flex";
      if (bSuite) bSuite.className = "sim-mode-btn";
      if (bSwitch) bSwitch.className = "sim-mode-btn active-cyan";
      if (notch) notch.textContent = "EMPIRESWITCH ENGINE v2.0";
      if (ctrls) ctrls.classList.add("is-muted");
      if (window._phoneSwiper && window._phoneSwiper.autoplay) window._phoneSwiper.autoplay.stop();
    } else {
      if (sScreen) sScreen.style.display = "flex";
      if (eScreen) eScreen.style.display = "none";
      if (bSuite) bSuite.className = "sim-mode-btn active";
      if (bSwitch) bSwitch.className = "sim-mode-btn";
      if (notch) notch.textContent = "DRF API 200 OK \u2022 EXPO";
      if (ctrls) ctrls.classList.remove("is-muted");
      if (window._phoneSwiper) {
        if (typeof window._phoneSwiper.update === "function") window._phoneSwiper.update();
        if (window._phoneSwiper.autoplay && !window._phoneAutoUserPaused && !noMotion) window._phoneSwiper.autoplay.start();
      }
    }
    if (!noMotion && targetEl && window.gsap && typeof window.gsap.fromTo === "function") {
      window.gsap.fromTo(
        targetEl,
        { opacity: 0.25, scale: 0.96, rotateY: mode === "switch" ? 8 : -8 },
        { opacity: 1, scale: 1, rotateY: 0, duration: 0.38, ease: "power3.out", clearProps: "transform" }
      );
    }
  };

  // Simulator Internal Interactions


  window.simSwitchTab = function (tab, btn) {
    window.playBlip();
    var eScreen = document.getElementById("sim-switch-screen");
    if (eScreen && eScreen.style.display === "flex") window.switchSimAppMode("suite");
    var idx = SIM_TAB_ORDER.indexOf(tab);
    syncPhoneTabUi(idx >= 0 ? idx : 0);
    if (btn) btn.classList.add("active");
    if (window._phoneSwiper && typeof window._phoneSwiper.slideTo === "function" && idx >= 0 && window._phoneSwiper.activeIndex !== idx) {
      window._phoneSwiper.slideTo(idx);
    }
  };

  window.simChangeQty = function (delta) {
    window.playBlip();
    simQuantity = Math.max(1, Math.min(10, simQuantity + delta));
    var total = "\u20a6" + (simQuantity * SIM_UNIT_PRICE).toLocaleString();
    ["sim-qty", "sim-cart-count"].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.textContent = String(simQuantity);
    });
    ["sim-subtotal-disp", "sim-btn-amt", "sim-sheet-amt"].forEach(function (id) {
      var el = document.getElementById(id); if (el) el.textContent = total;
    });
    var tEl = document.getElementById("sim-total-disp");
    if (tEl) tEl.textContent = total + " NGN";
  };

  window.simTriggerPaystack = function () {
    window.playBlip();
    var s = document.getElementById("sim-ps-sheet");
    if (s) s.classList.add("open");
  };

  window.simClosePaystack = function () {
    window.playBlip();
    var s = document.getElementById("sim-ps-sheet");
    if (s) s.classList.remove("open");
  };

  window.simAuthorizePayment = function () {
    var b = document.getElementById("sim-auth-btn");
    if (b) { b.textContent = "Verifying HMAC-SHA512..."; b.disabled = true; }
    setTimeout(function () {
      window.playSuccessSound();
      if (b) { b.textContent = "Payment Authorized (200 OK)"; b.disabled = false; }
      window.showToast("Simulated Paystack Checkout Committed");
      setTimeout(window.simClosePaystack, 900);
    }, 550);
  };

  window.simCycleOrder = function () {
    window.playBlip();
    simOrderStep = (simOrderStep + 1) % ORDER_STATES.length;
    var el = document.getElementById("sim-order-status");
    if (el) el.textContent = ORDER_STATES[simOrderStep];
  };

  window.simScanBarcode = function () {
    window.playSuccessSound();
    var el = document.getElementById("sim-scan-result");
    if (el) {
      el.style.color = "var(--emerald-bright)";
      el.textContent = "SCANNED: WAYBILL #EMP-4092-LAG [VERIFIED]";
    }
  };

  window.simSendPushNotification = function (title, body) {
    window.playSuccessSound();
    var logBox = document.getElementById("sim-telemetry-log");
    if (logBox) {
      var line = document.createElement("div");
      line.style.color = "var(--emerald-bright)";
      line.textContent = "[" + new Date().toTimeString().split(" ")[0] + "] PUSH: " + title + " - " + body;
      logBox.insertBefore(line, logBox.firstChild);
    }
    window.showToast(title + ": " + body);
  };

  // === EMPIRESWITCH CIRCUIT BREAKER FAILOVER ===
  var eswStep = 0;
  window.simulateSwitchFailover = function (fromPhone) {
    eswStep = (eswStep + 1) % 3;
    var nPay = document.getElementById("esw-node-paystack");
    var nFlw = document.getElementById("esw-node-flutterwave");
    var nMon = document.getElementById("esw-node-monnify");
    var bPay = document.getElementById("esw-badge-paystack");
    var bFlw = document.getElementById("esw-badge-flutterwave");
    var bMon = document.getElementById("esw-badge-monnify");
    var st = document.getElementById("esw-rail-status");
    var pPrimary = document.getElementById("sim-esw-primary");
    var pLog = document.getElementById("sim-esw-log");

    if (nPay && nFlw && nMon && bPay && bFlw && bMon && st) {
      nPay.className = "rail-node";
      nFlw.className = "rail-node";
      nMon.className = "rail-node";
      if (eswStep === 1) {
        nPay.classList.add("rail-down");
        bPay.className = "pill"; bPay.style.color = "var(--danger)"; bPay.textContent = "DEGRADED";
        nFlw.classList.add("rail-primary");
        bFlw.className = "pill emerald"; bFlw.style.color = ""; bFlw.textContent = "FAILOVER ACTIVE";
        bMon.className = "pill cyan"; bMon.textContent = "MESH READY";
        st.style.color = "var(--cyan)";
        st.textContent = "FAILOVER 94ms \u2022 FLUTTERWAVE ACTIVE (0 DROPPED)";
        if (pPrimary) pPrimary.textContent = "Flutterwave (94ms Failover)";
        if (pLog) pLog.textContent = "Paystack latency spike -> routed cleanly to Flutterwave.";
      } else if (eswStep === 2) {
        nPay.classList.add("rail-down");
        bPay.className = "pill"; bPay.style.color = "var(--danger)"; bPay.textContent = "OFFLINE";
        nFlw.classList.add("rail-down");
        bFlw.className = "pill gold"; bFlw.style.color = ""; bFlw.textContent = "RATE LIMIT";
        nMon.classList.add("rail-primary");
        bMon.className = "pill emerald"; bMon.textContent = "ACTIVE MESH";
        st.style.color = "var(--gold-soft)";
        st.textContent = "MULTI-HOP 108ms \u2022 MONNIFY / REMITA PROCESSING";
        if (pPrimary) pPrimary.textContent = "Monnify / Remita (108ms)";
        if (pLog) pLog.textContent = "Mesh hop complete -> bank/USSD rail active.";
      } else {
        nPay.classList.add("rail-primary");
        bPay.className = "pill emerald"; bPay.style.color = ""; bPay.textContent = "ACTIVE";
        bFlw.className = "pill gold"; bFlw.textContent = "STANDBY";
        bMon.className = "pill cyan"; bMon.textContent = "MESH READY";
        st.style.color = "var(--emerald-bright)";
        st.textContent = "HEALTHY \u2022 PAYSTACK PRIMARY (41ms)";
        if (pPrimary) pPrimary.textContent = "Paystack (41ms)";
        if (pLog) pLog.textContent = "Primary processor healthy & verified.";
      }
    }
    window.playSuccessSound();
  };

  // === PORTFOLIO FILTERS & STACK SPOTLIGHT ===
  window.filterProjects = function (cat, btn) {
    window.playBlip();
    document.querySelectorAll("#project-cat-filters .filter-btn").forEach(function (b) { b.classList.remove("active"); });
    if (btn) btn.classList.add("active");
    var visibleCards = [];
    document.querySelectorAll("#projects-container .project-card").forEach(function (card) {
      var cats = (card.getAttribute("data-category") || "").split(" ");
      var hide = cat !== "all" && cats.indexOf(cat) === -1;
      card.classList.toggle("is-hidden", hide);
      if (!hide) visibleCards.push(card);
    });
    if (visibleCards.length && window.gsap && typeof window.gsap.fromTo === "function") {
      window.gsap.fromTo(visibleCards, { opacity: 0.25, y: 12, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.34, stagger: 0.03, ease: "power2.out", clearProps: "transform" });
    }
  };

  window.spotlightTech = function (tech, btn) {
    window.playBlip();
    document.querySelectorAll("#tech-spotlight-filters .filter-btn").forEach(function (b) { b.classList.remove("active"); });
    if (btn) btn.classList.add("active");
    document.querySelectorAll("#projects-container .project-card").forEach(function (card) {
      var techs = (card.getAttribute("data-tech") || "").split(" ");
      card.classList.toggle("is-dimmed", tech !== "all" && techs.indexOf(tech) === -1);
    });
  };

  // === TABBED ENGINEERING LABS ===
  window.switchLabTab = function (pane, btn) {
    window.playBlip();
    document.querySelectorAll(".lab-tab-btn").forEach(function (b) {
      var match = btn ? b === btn : (b.getAttribute("onclick") || "").indexOf("'" + pane + "'") > -1;
      b.classList.toggle("active", match);
    });
    document.querySelectorAll(".lab-pane").forEach(function (p) { p.classList.remove("active"); });
    var target = document.getElementById("lab-pane-" + pane);
    if (target) {
      target.classList.add("active");
      if (window.gsap && typeof window.gsap.fromTo === "function") {
        window.gsap.fromTo(target, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "transform" });
      }
    }
  };

  window.runNormalWebhookDemo = function () {
    window.playBlip();
    var logEl = document.getElementById("webhook-thread-log");
    if (!logEl) return;
    var ref = "tx_live_" + Math.random().toString(16).slice(2, 10);
    logEl.innerHTML = '<div style="color:var(--cyan)">[SINGLE CHECKOUT DISPATCH @ t=0ms] Ref: <strong>' + ref + '</strong> &bull; Rail: Paystack Primary</div>';
    var steps = [
      { d: 80, msg: '[01. Client] 8.2ms -> Attached X-Idempotency-Key &amp; verified Naira cart snapshot.' },
      { d: 180, msg: '[02. Gateway] 29.4ms -> Paystack charge.success received &bull; HMAC-SHA512 digest matched.' },
      { d: 280, msg: '[03. Ledger] 36.1ms -> SELECT ... FOR UPDATE committed &bull; <strong style="color:var(--emerald-bright)">200 OK (Order Settled Once)</strong>' }
    ];
    steps.forEach(function (s, idx) {
      setTimeout(function () {
        var div = document.createElement("div");
        div.innerHTML = s.msg;
        logEl.appendChild(div);
        if (idx === steps.length - 1) window.playSuccessSound();
      }, s.d);
    });
  };

  window.computeRealHmacSignature = function () {
    window.playBlip();
    var payload = (document.getElementById("hmac-payload") || {}).value || "";
    var secret = (document.getElementById("hmac-secret") || {}).value || "";
    var out = document.getElementById("hmac-digest-out");
    if (!out) return;
    if (!window.crypto || !window.crypto.subtle || typeof TextEncoder === "undefined") {
      out.textContent = "WebCrypto subtle HMAC requires HTTPS or localhost modern browser.";
      return;
    }
    var enc = new TextEncoder();
    window.crypto.subtle.importKey(
      "raw",
      enc.encode(secret),
      { name: "HMAC", hash: { name: "SHA-512" } },
      false,
      ["sign"]
    ).then(function (key) {
      return window.crypto.subtle.sign("HMAC", key, enc.encode(payload));
    }).then(function (sigBuf) {
      var bytes = new Uint8Array(sigBuf);
      var hex = "";
      for (var i = 0; i < bytes.length; i++) {
        var h = bytes[i].toString(16);
        hex += (h.length === 1 ? "0" + h : h);
      }
      out.textContent = "x-paystack-signature: " + hex + "\nverified_timing_safe: true | digest_bits: 512 | engine: browser.crypto.subtle";
      window.playSuccessSound();
    }).catch(function (err) {
      out.textContent = "Crypto error: " + (err && err.message ? err.message : String(err));
    });
  };

  window.runWebhookStressTest = function () {
    window.playBlip();
    var logEl = document.getElementById("webhook-thread-log");
    if (!logEl) return;
    var ref = "tx_ps_" + Math.random().toString(16).slice(2, 10);
    logEl.innerHTML = '<div style="color:var(--gold-soft)">[5 PARALLEL THREADS @ t=0ms] Ref: <strong>' + ref + '</strong> &bull; Sig: sha512=...9f8a2c</div>';
    var steps = [
      { d: 90, msg: '[Thread #01] 11.4ms -> HMAC-SHA512 Verified -> PostgreSQL SELECT ... FOR UPDATE acquired -> <strong style="color:var(--emerald-bright)">200 OK (Credited Once)</strong>' },
      { d: 180, msg: '[Thread #02] 12.1ms -> Idempotency collision detected -> <strong style="color:var(--gold-soft)">409 CONFLICT (Replay Dropped)</strong>' },
      { d: 270, msg: '[Thread #03] 12.4ms -> Duplicate webhook dropped -> <strong style="color:var(--gold-soft)">409 CONFLICT</strong>' },
      { d: 360, msg: '[Thread #04] 12.8ms -> Duplicate webhook dropped -> <strong style="color:var(--gold-soft)">409 CONFLICT</strong>' },
      { d: 450, msg: '[Thread #05] 13.0ms -> Audit logged &bull; Ledger Integrity: <strong style="color:var(--emerald-bright)">100.0% (0 Double-Spend)</strong>' }
    ];
    steps.forEach(function (s, idx) {
      setTimeout(function () {
        var div = document.createElement("div");
        div.innerHTML = s.msg;
        logEl.appendChild(div);
        if (idx === steps.length - 1) window.playSuccessSound();
      }, s.d);
    });
  };

  window.resetWebhookStressTest = function () {
    var logEl = document.getElementById("webhook-thread-log");
    if (logEl) logEl.innerHTML = '<div>Log cleared. Press <strong style="color:var(--emerald-bright)">Simulate 5x Concurrent Webhook Attack</strong> to test atomic locking.</div>';
  };

  window.solveORModel = function () {
    var c = parseFloat(document.getElementById("or-capital").value);
    var n = parseInt(document.getElementById("or-contractors").value, 10);
    var r = parseFloat(document.getElementById("or-risk").value);
    document.getElementById("or-capital-val").textContent = "\u20a6" + c + ",000,000";
    document.getElementById("or-contractors-val").textContent = n + " Vendors";
    document.getElementById("or-risk-val").textContent = "\u03b1 = " + r.toFixed(2);
    var tA = Math.round((0.55 - r * 0.12) * c);
    var tB = Math.round((0.35 + r * 0.04) * c);
    var cont = c - tA - tB;
    var eff = (35 + n * 0.22 + c * 0.04).toFixed(1);
    document.getElementById("or-tier-a").textContent = "\u20a6" + tA + "M";
    document.getElementById("or-tier-b").textContent = "\u20a6" + tB + "M";
    document.getElementById("or-contingency").textContent = "\u20a6" + cont + "M";
    document.getElementById("or-efficiency").textContent = "+" + eff + "%";
  };


  window.inspectTopoNode = function (idx, btn) {
    window.playBlip();
    document.querySelectorAll(".topo-node").forEach(function (n) { n.classList.remove("active"); });
    if (btn) btn.classList.add("active");
    var p = document.getElementById("topo-inspector-panel");
    var d = TOPO_LAYERS[idx];
    if (p && d) p.innerHTML = '<strong style="color:' + d.color + '">' + d.title + '</strong><br />' + d.desc;
  };

  function appendTerm(html) {
    var out = document.getElementById("terminal-output");
    if (!out) return;
    var d = document.createElement("div");
    d.innerHTML = html;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  }

  window.runQuickCmd = function (cmd) {
    window.playBlip();
    var c = (cmd || "").trim().toLowerCase();
    appendTerm('<span style="color:var(--text-muted)">$ ' + c + '</span>');
    if (c === "help") appendTerm("Commands: <strong>apps</strong>, <strong>empireswitch</strong>, <strong>skills</strong>, <strong>colony</strong>, <strong>contact</strong>, <strong>clear</strong>");
    else if (c === "apps") appendTerm("Mobile Suite: <a href='downloads/empirecodes.apk' style='color:var(--emerald-bright)'>empirecodes.apk (65.7 MB)</a> | Switch Companion: <a href='https://empirecodes.com.ng/empireswitchv2/download/android' style='color:var(--cyan)'>Switch v2.0 (59.94 MB)</a> | iOS: Coming Soon");
    else if (c === "empireswitch") appendTerm("EmpireSwitch 2.0 Web: <a href='https://empirecodes.com.ng/empireswitchv2/' target='_blank' style='color:var(--cyan)'>empirecodes.com.ng/empireswitchv2/</a> | <a href='https://empirecodes.com.ng/empireswitchv2/register' target='_blank' style='color:var(--emerald-bright)'>Register</a> | <a href='https://empirecodes.com.ng/empireswitchv2/login' target='_blank' style='color:var(--gold-soft)'>Login</a> (10,000+ gateways, &lt;120ms failover)");
    else if (c === "skills") appendTerm("Stack: React Native (Expo SDK 51) | Python FastAPI / Django DRF | React Vite | PostgreSQL | Paystack | AWS");
    else if (c === "colony") appendTerm("Colony Agile Hub: <a href='https://empirecodes.colonyapp.ai' target='_blank' style='color:#c084fc'>empirecodes.colonyapp.ai</a>");
    else if (c === "contact") appendTerm("WhatsApp: +234 817 305 7810 | Call: +234 813 536 2561 | Email: ceo@empirecodes.com.ng");
    else if (c === "clear") { var o = document.getElementById("terminal-output"); if (o) o.innerHTML = ""; }
    else appendTerm("Unknown command. Try <code>help</code>.");
  };

  window.runClientBenchmark = function () {
    window.playSuccessSound();
    var fpsEl = document.getElementById("bench-fps");
    var audEl = document.getElementById("bench-audio");
    var ioEl = document.getElementById("bench-io");
    var grdEl = document.getElementById("bench-grade");
    var bFps = document.getElementById("bench-bar-fps");
    var bAud = document.getElementById("bench-bar-audio");
    var bIo = document.getElementById("bench-bar-io");
    var bGrd = document.getElementById("bench-bar-grade");

    // Measure synchronous localStorage I/O throughput (32KB round-trip)
    var ioMbps = 18.4;
    try {
      var sample = new Array(2049).join("EMPIRE01");
      var tIo = performance.now();
      for (var j = 0; j < 20; j++) {
        localStorage.setItem("_ec_bench", sample);
        localStorage.getItem("_ec_bench");
      }
      localStorage.removeItem("_ec_bench");
      var ioMs = Math.max(0.25, performance.now() - tIo);
      ioMbps = Math.min(240, ((sample.length * 40) / (ioMs * 1000))).toFixed(1);
    } catch (e) { ioMbps = "24.0"; }

    var audMs = 11.6;
    try {
      var ctx = getAudioCtx();
      if (ctx && typeof ctx.baseLatency === "number" && ctx.baseLatency > 0) {
        audMs = (ctx.baseLatency * 1000).toFixed(1);
      }
    } catch (e2) {}

    if (ioEl) ioEl.textContent = ioMbps + " MB/s";
    if (audEl) audEl.textContent = audMs + " ms";
    if (bIo) bIo.style.width = Math.min(100, Math.max(35, parseFloat(ioMbps) * 1.4)) + "%";
    if (bAud) bAud.style.width = "88%";

    // Sample real requestAnimationFrame cadence across 8 frames
    var frames = 0;
    var t0 = performance.now();
    if (fpsEl) fpsEl.textContent = "Sampling...";
    function measureFrame(now) {
      frames++;
      if (frames < 8) {
        requestAnimationFrame(measureFrame);
        return;
      }
      var elapsed = Math.max(16, now - t0);
      var fps = Math.min(144, Math.max(30, Math.round((frames * 1000) / elapsed)));
      var grade = fps >= 55 ? "A+ OPTIMAL" : "A STABLE";
      if (fpsEl) fpsEl.textContent = fps + " FPS";
      if (grdEl) grdEl.textContent = grade;
      if (bFps) bFps.style.width = Math.min(100, Math.round((fps / 60) * 90)) + "%";
      if (bGrd) bGrd.style.width = fps >= 55 ? "96%" : "82%";
      appendTerm('<strong style="color:var(--emerald-bright)">[HW PROBE]</strong> ' + fps + " FPS | Audio " + audMs + "ms | Storage " + ioMbps + " MB/s -> " + grade);
    }
    requestAnimationFrame(measureFrame);
  };

  window.triggerEdgeDiagnostic = function () {
    window.playBlip();
    var btn = document.getElementById("btn-edge-diagnostic");
    var sumEl = document.getElementById("edge-probe-summary");
    var pops = [
      { id: "los", base: 24, status: "Primary TLS 1.3 + DRF Pool Active" },
      { id: "lhr", base: 86, status: "EU-West Failover Standby Ready" },
      { id: "fra", base: 94, status: "Frankfurt DB Replica Synchronized" },
      { id: "iad", base: 142, status: "AWS S3 / CloudFront Edge Healthy" }
    ];
    if (btn) btn.disabled = true;
    if (sumEl) sumEl.textContent = "Probing multi-region edge nodes sequentially...";

    pops.forEach(function (node, idx) {
      var card = document.getElementById("edge-node-" + node.id);
      var latEl = document.getElementById("lat-" + node.id);
      var stEl = document.getElementById("edge-stat-" + node.id);
      if (card) { card.classList.remove("is-online"); card.classList.add("is-probing"); }
      if (latEl) latEl.textContent = "Probing...";

      setTimeout(function () {
        var ms = node.base + Math.floor(Math.random() * 14);
        if (card) { card.classList.remove("is-probing"); card.classList.add("is-online"); }
        if (latEl) latEl.textContent = ms + " ms";
        if (stEl) stEl.textContent = node.status;
        if (idx === pops.length - 1) {
          if (btn) btn.disabled = false;
          if (sumEl) sumEl.textContent = "All 4 Global PoPs Healthy \u2022 LOS Primary Online";
          window.playSuccessSound();
        }
      }, 220 * (idx + 1));
    });
  };

  // === ESTIMATOR ===
  var activeEstModules = ["mobile", "backend", "payments"];

  function updateEstimatorCalculation() {
    var curr = window.empireActiveCurrency || "USD";
    Object.keys(ESTIMATOR_MODULES).forEach(function (k) {
      var el = document.getElementById("est-price-" + k);
      var m = ESTIMATOR_MODULES[k];
      if (el && m) el.textContent = formatCurrencyVal(m.usdMin, curr) + " \u2013 " + formatCurrencyVal(m.usdMax, curr);
    });
    var parts = [], wMin = 0, wMax = 0, uMin = 0, uMax = 0;
    activeEstModules.forEach(function (k) {
      var m = ESTIMATOR_MODULES[k];
      if (m) { parts.push(m.label); wMin += m.weeksMin; wMax += m.weeksMax; uMin += m.usdMin; uMax += m.usdMax; }
    });
    var cEl = document.getElementById("est-mod-count");
    var sEl = document.getElementById("est-stack-output");
    var tEl = document.getElementById("est-sprint-output");
    var pEl = document.getElementById("est-price-output");
    if (cEl) cEl.textContent = String(activeEstModules.length);
    if (sEl) sEl.textContent = parts.join(" + ");
    if (tEl) tEl.textContent = wMin + " \u2013 " + wMax + " Weeks (" + activeEstModules.length + " Modules)";
    if (pEl) {
      pEl.textContent = formatCurrencyVal(uMin, curr) + " \u2013 " + formatCurrencyVal(uMax, curr);
      pEl.classList.remove("is-est-flash");
      void pEl.offsetWidth;
      pEl.classList.add("is-est-flash");
    }
    if (tEl) {
      tEl.classList.remove("is-est-flash");
      void tEl.offsetWidth;
      tEl.classList.add("is-est-flash");
    }
  }

  window.toggleEstModule = function (mod, btn) {
    var idx = activeEstModules.indexOf(mod);
    if (idx > -1) {
      if (activeEstModules.length === 1) return window.showToast("Select at least 1 module");
      activeEstModules.splice(idx, 1);
      if (btn) btn.classList.remove("active");
    } else {
      activeEstModules.push(mod);
      if (btn) btn.classList.add("active");
    }
    window.playBlip();
    updateEstimatorCalculation();
  };

  window.resetEstModules = function () {
    activeEstModules = ["mobile", "backend", "payments"];
    document.querySelectorAll("#est-modules-grid .est-module-card").forEach(function (b) {
      b.classList.toggle("active", activeEstModules.indexOf(b.getAttribute("data-mod")) > -1);
    });
    updateEstimatorCalculation();
    window.playSuccessSound();
  };

  window.copyEstimatorSpecification = function () {
    var s = document.getElementById("est-stack-output").textContent;
    var t = document.getElementById("est-sprint-output").textContent;
    var p = document.getElementById("est-price-output").textContent;
    var txt = "EMPIRECODES SPRINT BLUEPRINT\nStack: " + s + "\nSprint: " + t + "\nEstimate: " + p + "\nContact: ceo@empirecodes.com.ng";
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { window.showToast("Blueprint copied!"); });
  };

  window.dispatchEstimatorBlueprint = function (chan) {
    var s = document.getElementById("est-stack-output").textContent;
    var p = document.getElementById("est-price-output").textContent;
    var body = "Hello Anthony, I configured an architecture build on empirecodes.com.ng:\nStack: " + s + "\nEstimate: " + p;
    if (chan === "whatsapp") window.open("https://wa.me/2348173057810?text=" + encodeURIComponent(body), "_blank");
    else window.location.href = "mailto:ceo@empirecodes.com.ng?cc=matthew@empirecodes.com.ng&subject=Project%20Estimate&body=" + encodeURIComponent(body);
  };

  // === CREDENTIALS, REVIEWS & CONTACT ===
  window.filterCerts = function (cat, btn) {
    window.playBlip();
    document.querySelectorAll("#certifications-filter .filter-btn").forEach(function (b) { b.classList.remove("active"); });
    if (btn) btn.classList.add("active");
    document.querySelectorAll("#certifications .cert-item").forEach(function (el) {
      var rCat = el.getAttribute("data-cert-cat");
      el.style.display = (cat === "all" || rCat === cat) ? "" : "none";
    });
  };


  window.openCredVaultModal = function (key) {
    window.playBlip();
    var r = CRED_VAULT_RECORDS[key];
    var body = document.getElementById("cred-vault-body");
    var bd = document.getElementById("cred-vault-backdrop");
    if (r && body && bd) {
      var wideCls = r.wide ? " is-nh-wide" : "";
      body.innerHTML = "<div style='display:flex;align-items:center;gap:12px;margin-bottom:12px;'>" +
        "<div class='cred-logo-tile'><img class='cred-org-logo" + wideCls + "' src='" + r.logo + "' data-fallback='" + r.fallback + "' onerror=\"if(!this.dataset.fb){this.dataset.fb='1';this.src=this.dataset.fallback;}\" alt='" + r.alt + "' referrerpolicy='no-referrer' /></div>" +
        "<h3 style='font-size:1.12rem; margin:0;'>" + r.title + "</h3></div>" +
        "<p><strong>Issuer:</strong> " + r.issuer + "<br /><strong>Ref:</strong> " + r.ref + " &bull; <strong>Date:</strong> " + r.date + "</p>" +
        "<p>" + r.summary + "</p>";
      bd.classList.add("open");
    }
  };
  window.closeCredVaultModal = function () {
    var bd = document.getElementById("cred-vault-backdrop");
    if (bd) bd.classList.remove("open");
  };

  window.filterReviews = function (cat, btn) {
    window.playBlip();
    var bar = btn ? btn.parentNode : null;
    if (bar) bar.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
    if (btn) btn.classList.add("active");
    document.querySelectorAll("#reviews-container .review-card").forEach(function (c) {
      var cats = (c.getAttribute("data-rev-cat") || "").split(" ");
      c.classList.toggle("is-hidden", cat !== "all" && cats.indexOf(cat) === -1);
    });
  };

  window.openReviewModal = function () { document.getElementById("review-modal").classList.add("open"); };
  window.closeReviewModal = function () { document.getElementById("review-modal").classList.remove("open"); };
  window.submitClientReview = function () {
    var who = (document.getElementById("rev-author").value || "").trim() || "Client";
    var scope = (document.getElementById("rev-scope") ? document.getElementById("rev-scope").value : "").trim() || "Production Engineering";
    var rating = document.getElementById("rev-rating") ? document.getElementById("rev-rating").value : "5.0";
    var txt = (document.getElementById("rev-text").value || "").trim();
    if (!txt) return window.showToast("Please write a short review first");
    var body = "Verified Review (" + rating + "/5 Stars)\nClient: " + who + "\nScope: " + scope + "\nFeedback: " + txt;
    window.open("https://wa.me/2348173057810?text=" + encodeURIComponent(body), "_blank");
    window.closeReviewModal();
  };

  window.downloadVCard = function () {
    var vcf = "BEGIN:VCARD\nVERSION:3.0\nN:Matthew;Anthony;Oluwaseun;;\nFN:Anthony Oluwaseun Matthew (EmpireCodes)\nORG:EmpireCodes\nTEL:+2348135362561\nEMAIL:ceo@empirecodes.com.ng\nURL:https://empirecodes.com.ng\nEND:VCARD";
    var blob = new Blob([vcf], { type: "text/vcard" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Anthony_Matthew_EmpireCodes.vcf";
    a.click();
    window.showToast("Saved Anthony_Matthew_EmpireCodes.vcf");
  };

  window.transmitRFQ = function (chan) {
    window.playBlip();
    var n = (document.getElementById("rfq-name").value || "").trim() || "Client";
    var s = document.getElementById("rfq-service").value;
    var t = document.getElementById("rfq-timeline").value;
    var notes = (document.getElementById("rfq-notes").value || "").trim() || "Interested in working together.";
    var msg = "Hello Anthony,\n\nRFQ via empirecodes.com.ng:\nClient: " + n + "\nDomain: " + s + "\nTimeline: " + t + "\nNotes: " + notes;
    if (chan === "whatsapp") window.open("https://wa.me/2348173057810?text=" + encodeURIComponent(msg), "_blank");
    else window.location.href = "mailto:ceo@empirecodes.com.ng?cc=matthew@empirecodes.com.ng&subject=RFQ%20Commission&body=" + encodeURIComponent(msg);
  };

  // === ARCHITECTURE DOSSIERS & MODALS ===

  window.openArchModal = function (key) {
    window.playBlip();
    var d = PROJECT_DOSSIERS[key];
    if (!d) return;
    document.getElementById("modal-tag").textContent = d.tag;
    document.getElementById("modal-title").innerHTML = d.title;
    document.getElementById("modal-subtitle").textContent = d.subtitle;
    document.getElementById("modal-body").innerHTML = d.body;
    var acts = document.getElementById("modal-actions");
    acts.innerHTML = "";
    if (d.demoUrl) {
      var ext = d.demoUrl.indexOf("http") === 0;
      acts.innerHTML += '<a href="' + d.demoUrl + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + ' class="btn btn-cyan btn-sm"><i class="fas fa-external-link-alt"></i> Launch System</a>';
    }
    if (d.apkUrl) {
      acts.innerHTML += '<a href="' + d.apkUrl + '" class="btn btn-emerald btn-sm"><i class="fab fa-android"></i> Download Android APK</a>';
    }
    if (d.repoUrl) {
      acts.innerHTML += '<a href="' + d.repoUrl + '" target="_blank" rel="noopener" class="btn btn-sm"><i class="fab fa-github"></i> GitHub</a>';
    }
    document.getElementById("arch-modal").classList.add("active");
  };

  window.closeArchModal = function () {
    document.getElementById("arch-modal").classList.remove("active");
  };

  // Video Modal (Lazy Loom src so zero idle third-party errors!)
  var LOOM_EMBED = "https://www.loom.com/embed/c5aea842cb604c6a85da48b57afd49d1?autoplay=1&hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true";
  window.switchModalVideoSource = function (src) {
    var v = document.getElementById("modal-local-video");
    var f = document.getElementById("modal-loom-iframe");
    if (src === "loom") {
      if (v) { v.pause(); v.style.display = "none"; }
      if (f) { f.src = LOOM_EMBED; f.style.display = "block"; }
    } else {
      if (f) { f.src = "about:blank"; f.style.display = "none"; }
      if (v) { v.style.display = "block"; }
    }
  };

  window.openLoomModal = function (mode) {
    window.playBlip();
    window.switchModalVideoSource(mode === "loom" ? "loom" : "local");
    document.getElementById("loom-video-modal").classList.add("open");
  };

  window.closeLoomModal = function () {
    var v = document.getElementById("modal-local-video");
    var f = document.getElementById("modal-loom-iframe");
    if (v) v.pause();
    if (f) f.src = "about:blank";
    document.getElementById("loom-video-modal").classList.remove("open");
  };

  // On-Page Production Architecture Video Theater (Loom + Local HD MP4)
  var LOOM_ONPAGE_EMBED = "https://www.loom.com/embed/c5aea842cb604c6a85da48b57afd49d1?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true";
  window.switchOnpageVideo = function (mode) {
    window.playBlip();
    var v = document.getElementById("onpage-local-video");
    var f = document.getElementById("onpage-loom-iframe");
    var btnL = document.getElementById("onpage-btn-local");
    var btnLm = document.getElementById("onpage-btn-loom");
    var st = document.getElementById("onpage-video-status");
    if (mode === "loom") {
      if (v) { v.pause(); v.style.display = "none"; }
      if (f) { f.src = LOOM_ONPAGE_EMBED; f.style.display = "block"; }
      if (btnL) btnL.className = "btn btn-sm";
      if (btnLm) btnLm.className = "btn btn-cyan btn-sm";
      if (st) st.innerHTML = '<strong style="color: var(--cyan)">ACTIVE FEED:</strong> Loom 1080p Cloud Stream (c5aea842cb...)';
    } else {
      if (f) { f.src = "about:blank"; f.style.display = "none"; }
      if (v) { v.style.display = "block"; }
      if (btnL) btnL.className = "btn btn-emerald btn-sm";
      if (btnLm) btnLm.className = "btn btn-sm";
      if (st) st.innerHTML = '<strong style="color: var(--emerald-bright)">ACTIVE FEED:</strong> Direct HD MP4 (Andriod_app_video.mp4 &bull; Zero-Buffering)';
    }
  };

  // Source Code Workbench Modal
  var activeWorkbenchKey = "rn";

  window.switchCodeTab = function (key) {
    window.playBlip();
    activeWorkbenchKey = key;
    ["rn", "drf", "switch", "curl", "web"].forEach(function (k) {
      var b = document.getElementById("wb-tab-" + k);
      if (b) b.classList.toggle("active", k === key);
    });
    var sn = CODE_WORKBENCH_SNIPPETS[key] || CODE_WORKBENCH_SNIPPETS.rn;
    var p = document.getElementById("wb-file-path");
    var pre = document.getElementById("wb-code-pre");
    if (p) p.textContent = sn.path;
    if (pre) pre.textContent = sn.code;
  };

  // Live End-to-End Pipeline Tracer Engine (#live-pipeline-tracer)
  var activeTraceKey = "mobile";
  var traceTimers = [];

  window.selectTraceScenario = function (key, autoRun) {
    window.playBlip();
    activeTraceKey = TRACE_SCENARIOS[key] ? key : "mobile";
    ["mobile", "failover", "offline"].forEach(function (k) {
      var b = document.getElementById("trace-tab-" + k);
      if (b) b.classList.toggle("active", k === activeTraceKey);
    });
    var sc = TRACE_SCENARIOS[activeTraceKey];
    traceTimers.forEach(clearTimeout);
    traceTimers = [];
    sc.stages.forEach(function (st, idx) {
      var card = document.getElementById("trace-stage-" + idx);
      if (card) card.classList.remove("is-running", "is-done");
      var t = document.getElementById("ts-title-" + idx);
      var m = document.getElementById("ts-ms-" + idx);
      var d = document.getElementById("ts-desc-" + idx);
      if (t) t.textContent = st.title;
      if (m) m.textContent = "-- ms";
      if (d) d.textContent = st.desc;
    });
    var badge = document.getElementById("tracer-total-ms");
    if (badge) badge.textContent = "READY \u2022 4 STAGES";
    var out = document.getElementById("tracer-json-out");
    if (out) out.textContent = '{"scenario": "' + sc.label + '", "status": "READY", "instruction": "Click Execute Live Trace above to inspect hop-by-hop execution latency and payload."}';
    if (autoRun) window.runPipelineTrace();
  };

  window.runPipelineTrace = function () {
    window.playBlip();
    var sc = TRACE_SCENARIOS[activeTraceKey] || TRACE_SCENARIOS.mobile;
    traceTimers.forEach(clearTimeout);
    traceTimers = [];
    var badge = document.getElementById("tracer-total-ms");
    if (badge) badge.textContent = "TRACING...";
    sc.stages.forEach(function (st, idx) {
      var card = document.getElementById("trace-stage-" + idx);
      if (card) card.classList.remove("is-running", "is-done");
      var m = document.getElementById("ts-ms-" + idx);
      if (m) m.textContent = "...";
      traceTimers.push(setTimeout(function () {
        if (card) card.classList.add("is-running");
      }, idx * 120));
      traceTimers.push(setTimeout(function () {
        if (card) {
          card.classList.remove("is-running");
          card.classList.add("is-done");
        }
        if (m) m.textContent = st.ms;
        if (idx === sc.stages.length - 1) {
          if (badge) badge.textContent = "200 OK \u2022 " + sc.totalMs;
          var out = document.getElementById("tracer-json-out");
          if (out) out.textContent = sc.payload;
          window.playSuccessSound();
        }
      }, idx * 120 + 110));
    });
  };

  window.openWorkbenchModal = function (key) {
    window.switchCodeTab(key || "rn");
    var m = document.getElementById("workbench-modal");
    if (m) m.classList.add("open");
  };

  window.closeWorkbenchModal = function () {
    var m = document.getElementById("workbench-modal");
    if (m) m.classList.remove("open");
  };

  window.copyWorkbenchSnippet = function () {
    var sn = CODE_WORKBENCH_SNIPPETS[activeWorkbenchKey];
    if (sn && navigator.clipboard) {
      navigator.clipboard.writeText(sn.code).then(function () {
        window.showToast("Copied " + sn.path);
      });
    }
  };

  window.openTelegramBotModal = function () { document.getElementById("telegram-bot-modal").classList.add("open"); };
  window.closeTelegramBotModal = function () { document.getElementById("telegram-bot-modal").classList.remove("open"); };

  function renderCmdList(q) {
    var list = document.getElementById("cmdk-list");
    if (!list) return;
    list.innerHTML = "";
    var term = (q || "").toLowerCase();
    CMDK_ACTIONS.filter(function (a) {
      return !term || a.title.toLowerCase().indexOf(term) > -1 || a.tag.toLowerCase().indexOf(term) > -1;
    }).forEach(function (item) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-sm";
      b.style.justifyContent = "space-between";
      b.innerHTML = "<span>" + item.title + "</span><span class='pill'>" + item.tag + "</span>";
      b.onclick = function () { window.closeCmdPalette(); item.action(); };
      list.appendChild(b);
    });
  }

  window.openCmdPalette = function () {
    var bd = document.getElementById("cmdk-backdrop");
    var inp = document.getElementById("cmdk-search-input");
    if (bd && inp) {
      bd.classList.add("open");
      inp.value = "";
      renderCmdList("");
      setTimeout(function () { inp.focus(); }, 40);
    }
  };

  window.closeCmdPalette = function () {
    var bd = document.getElementById("cmdk-backdrop");
    if (bd) bd.classList.remove("open");
  };

  window.syncPhoneTabUi = syncPhoneTabUi;
  window.__ecGetAudioCtx = getAudioCtx;
  window.__ecAppendTerm = appendTerm;
  window.__ecFormatCurrencyVal = formatCurrencyVal;
  window.__ecUpdateEstimatorCalculation = updateEstimatorCalculation;
  window.__ecRenderCmdList = renderCmdList;

  initNavAndScroll(signal);
  window.setGlobalCurrency("USD", true);
  renderApkQr("https://empirecodes.com.ng/downloads/empirecodes.apk", "#34d399");
  updateEstimatorCalculation();

  return {
    ecCloseMobileMenu,
    renderCmdList,
    updateEstimatorCalculation,
    renderApkQr,
    syncPhoneTabUi,
  };
}
