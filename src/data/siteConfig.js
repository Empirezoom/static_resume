export const CURRENCY_RATES = {
  USD: { symbol: "$", code: "USD", discovery: "$25 / &#8358;10,000", rateFromUsd: 1 },
  NGN: { symbol: "\u20a6", code: "NGN", discovery: "\u20a610,000", rateFromUsd: 1600 },
  GBP: { symbol: "\u00a3", code: "GBP", discovery: "\u00a320", rateFromUsd: 0.78 },
  EUR: { symbol: "\u20ac", code: "EUR", discovery: "\u20ac23", rateFromUsd: 0.92 }
};

export const LENS_COPY = {
  all: "",
  cto: "<strong>Engineering Verification:</strong> B.Tech Mathematics (Operations Research, OAUSTECH) + 5+ yrs delivering production React Native suites (<code>downloads/empirecodes.apk</code>), high-concurrency FastAPI/Django APIs (<code>P95 38ms</code>), PostgreSQL <code>SELECT ... FOR UPDATE</code> locking, and EmpireSwitch multi-rail failover.",
  founder: "<strong>Product &amp; Launch Readiness:</strong> Need an Android APK, iOS roadmap, web platform, or multi-gateway checkout that won't drop transactions? Inspect the interactive phone simulator above, test our Sprint Estimator, or launch an instant RFQ below."
};

export const SIM_TAB_ORDER = ["store", "ops", "exec", "vid"];
export const SIM_TAB_LABELS = [
  "SCREEN 1 / 4 \u2022 STOREFRONT",
  "SCREEN 2 / 4 \u2022 STAFF OPS",
  "SCREEN 3 / 4 \u2022 CEO TELEMETRY",
  "SCREEN 4 / 4 \u2022 HD VIDEO"
];

export const SIM_UNIT_PRICE = 45000;
// order step tracked in engine 0;
export const ORDER_STATES = ["AWAITING PICKUP", "IN TRANSIT (IKEJA)", "ARRIVING AT GATE", "DELIVERED + SIGNED"];

export const TOPO_LAYERS = [
  { title: "[LAYER 01: CLIENT EDGE \u2014 REACT NATIVE (EXPO SDK 51) & REACT/VITE]", color: "var(--cyan)", desc: "Generates deterministic client UUIDv4 idempotency tokens before network requests, persists offline-first SQLite/AsyncStorage queues, and sustains 60fps UI responsiveness on 3G networks." },
  { title: "[LAYER 02: ZERO-TRUST GATE \u2014 TLS 1.3 + JWT RBAC + HMAC-SHA512]", color: "var(--gold-soft)", desc: "Enforces Cloudflare WAF edge rate-limiting, rotating short-lived JWT access tokens, and HMAC-SHA512 payload verification on incoming webhooks." },
  { title: "[LAYER 03: COMPUTE ENGINE \u2014 FASTAPI / DRF + OR SIMPLEX WORKER]", color: "#c084fc", desc: "Decoupled Python 3.12 workers paired with async queues executing LLM RAG pipelines, payment rail scoring, and Operations Research linear optimization." },
  { title: "[LAYER 04: ACID PERSISTENCE \u2014 POSTGRESQL + AWS RDS MULTI-AZ]", color: "var(--emerald-bright)", desc: "Wraps financial ledger mutations in atomic database transactions with select_for_update() row-level locks ensuring zero race conditions." }
];

export const ESTIMATOR_MODULES = {
  mobile: { label: "React Native Mobile App", weeksMin: 2, weeksMax: 3, usdMin: 600, usdMax: 1100 },
  backend: { label: "FastAPI / DRF Backend + PostgreSQL", weeksMin: 1, weeksMax: 2, usdMin: 400, usdMax: 800 },
  payments: { label: "Paystack / Switch Escrow Rail", weeksMin: 1, weeksMax: 1, usdMin: 200, usdMax: 500 },
  web: { label: "React / Vite Web Platform", weeksMin: 1, weeksMax: 2, usdMin: 350, usdMax: 750 },
  ai: { label: "AI Agent / Telegram Bot", weeksMin: 1, weeksMax: 2, usdMin: 450, usdMax: 900 },
  offline: { label: "Offline SQLite Sync", weeksMin: 1, weeksMax: 1, usdMin: 250, usdMax: 450 }
};

export const TRACE_SCENARIOS = {
  mobile: {
    label: "mobile_apk_atomic_checkout",
    totalMs: "72 ms",
    stages: [
      { title: "01. Client Stamp", ms: "8 ms", desc: "React Native attaches X-Idempotency-Key + Haptics trigger." },
      { title: "02. Edge Auth", ms: "11 ms", desc: "JWT Bearer check & Redis idempotency cache lookup." },
      { title: "03. Paystack HMAC", ms: "39 ms", desc: "Paystack charge initialized & SHA-512 HMAC digest verified." },
      { title: "04. ACID Commit", ms: "14 ms", desc: "PostgreSQL SELECT ... FOR UPDATE settles order ledger once." }
    ],
    payload: '{\n  "pipeline": "mobile_apk_atomic_checkout",\n  "http_status": 200,\n  "idempotency_key": "EC-MOB-908142",\n  "hmac_verified": true,\n  "row_lock": "SELECT ... FOR UPDATE (0 duplicates)",\n  "total_latency_ms": 72\n}'
  },
  failover: {
    label: "empireswitch_circuit_breaker",
    totalMs: "94 ms",
    stages: [
      { title: "01. Switch Ingress", ms: "9 ms", desc: "Merchant POST /checkout signed & schema-validated." },
      { title: "02. Vault Decrypt", ms: "12 ms", desc: "Per-tenant PBKDF2-HMAC-SHA256 merchant credentials unlocked." },
      { title: "03. Rail Trip (502)", ms: "38 ms", desc: "Paystack timeout detected; circuit opens -> Flutterwave selected." },
      { title: "04. Backup Commit", ms: "35 ms", desc: "Flutterwave settles directly to merchant account (0 custody)." }
    ],
    payload: '{\n  "pipeline": "empireswitch_circuit_breaker",\n  "http_status": 200,\n  "primary_rail": "paystack (502 tripped @ 38ms)",\n  "active_rail": "flutterwave",\n  "custody_held": "0.00 NGN (Direct Settlement)",\n  "failover_total_ms": 94\n}'
  },
  offline: {
    label: "rn_offline_3g_reconciliation",
    totalMs: "64 ms",
    stages: [
      { title: "01. Offline Persist", ms: "5 ms", desc: "NetInfo offline -> AsyncStorage + SQLite saves queued payload." },
      { title: "02. Link Restore", ms: "14 ms", desc: "Network state transitions online; backoff worker drains queue." },
      { title: "03. Replay Check", ms: "27 ms", desc: "DRF inspects deterministic X-Idempotency-Key header." },
      { title: "04. Clean Merge", ms: "18 ms", desc: "Staff dispatch status synchronized without duplicate writes." }
    ],
    payload: '{\n  "pipeline": "rn_offline_3g_reconciliation",\n  "http_status": 200,\n  "queued_mutations": 3,\n  "duplicates_dropped": 1,\n  "sync_state": "RECONCILED",\n  "sync_duration_ms": 64\n}'
  }
};

export const CMDK_ACTIONS = [
  { title: "Mobile Apps Studio (Suite APK + Switch APK + Sim)", tag: "MOBILE", action: function () { location.hash = "#mobile-apps"; } },
  { title: "Watch Loom 1080p & HD App Walkthrough", tag: "VIDEO", action: function () { location.hash = "#production-architecture-demo"; } },
  { title: "Download EmpireCodes Tri-Tier Suite (.apk)", tag: "APK", action: function () { location.href = "downloads/empirecodes.apk"; } },
  { title: "Open EmpireSwitch 2.0 Web Orchestrator", tag: "SWITCH", action: function () { window.open("https://empirecodes.com.ng/empireswitchv2/", "_blank"); } },
  { title: "EmpireSwitch 2.0 — Create Merchant Account", tag: "REGISTER", action: function () { window.open("https://empirecodes.com.ng/empireswitchv2/register", "_blank"); } },
  { title: "EmpireSwitch 2.0 — Merchant Portal Sign In", tag: "LOGIN", action: function () { window.open("https://empirecodes.com.ng/empireswitchv2/login", "_blank"); } },
  { title: "Download EmpireSwitch 2.0 Android (.apk)", tag: "APK", action: function () { location.href = "https://empirecodes.com.ng/empireswitchv2/download/android"; } },
  { title: "Engineering Services & 4-Step Architect Workflow", tag: "SERVICES", action: function () { location.hash = "#services"; } },
  { title: "Chronological Experience Timeline & Tech Stack", tag: "CAREER", action: function () { location.hash = "#experience"; } },
  { title: "Senior Architecture Depth & Case Studies", tag: "ARCH", action: function () { location.hash = "#architecture-depth"; } },
  { title: "Open Production Source Code Workbench", tag: "CODE", action: function () { window.openWorkbenchModal("rn"); } },
  { title: "Run Live Cross-Platform Pipeline Tracer", tag: "TRACE", action: function () { location.hash = "#live-pipeline-tracer"; } },
  { title: "Test Hardware Benchmark & Edge Telemetry Probe", tag: "BENCH", action: function () { location.hash = "#labs"; window.switchLabTab("bench"); } },
  { title: "Compute Real WebCrypto HMAC-SHA512 Webhook Signature", tag: "CRYPTO", action: function () { location.hash = "#labs"; window.switchLabTab("webhook"); } },
  { title: "Inspect Signed Webhook cURL Kit", tag: "CURL", action: function () { window.openWorkbenchModal("curl"); } },
  { title: "Explore All 15 Deployed Systems (3D Coverflow)", tag: "PORTFOLIO", action: function () { location.hash = "#flagship-coverflow-wrap"; } },
  { title: "Open Architecture & Sprint Estimator", tag: "QUOTE", action: function () { location.hash = "#estimator"; } },
  { title: "Chat with AI Secretary (@empirecodes_bot)", tag: "TELEGRAM", action: function () { window.openTelegramBotModal(); } },
  { title: "Open GitHub (@Empirezoom Repositories)", tag: "GITHUB", action: function () { window.open("https://github.com/Empirezoom", "_blank"); } },
  { title: "Open LinkedIn Profile (Anthony Matthew)", tag: "LINKEDIN", action: function () { window.open("https://linkedin.com/in/anthony-oluwaseun-3b9a71332/", "_blank"); } },
  { title: "Open Facebook Profile", tag: "FACEBOOK", action: function () { window.open("https://www.facebook.com/profile.php?id=61595900098151", "_blank"); } },
  { title: "Open TikTok (@empirecodes.com.ng)", tag: "TIKTOK", action: function () { window.open("https://www.tiktok.com/@empirecodes.com.ng", "_blank"); } },
  { title: "Open Telegram Bot Direct (t.me/empirecodes_bot)", tag: "BOT", action: function () { window.open("https://t.me/empirecodes_bot", "_blank"); } },
  { title: "Toggle Light / Dark Mode Appearance", tag: "MODE", action: function () { window.toggleColorMode(); } },
  { title: "Follow Device / System Color Mode (Auto)", tag: "SYSTEM", action: function () { window.resetColorModeToSystem(); } },
  { title: "Switch Accent Color: Emerald / Cyber Blue / Gold", tag: "THEME", action: function () {
    var cur = document.documentElement.getAttribute("data-studio-theme") || "emerald";
    var nxt = cur === "emerald" ? "cyber" : (cur === "cyber" ? "sovereign" : "emerald");
    window.setStudioTheme(nxt);
  } },
  { title: "Replay Studio Boot Preloader Animation", tag: "MOTION", action: function () { window.replayPreloader(); } },
  { title: "Replay Navbar Code Compile Entrance", tag: "MOTION", action: function () { if (window.playNavScrollEntrance) window.playNavScrollEntrance(); } },
  { title: "Open EmpireBlog (blog.empirecodes.com.ng)", tag: "LIVE", action: function () { window.open("https://blog.empirecodes.com.ng/", "_blank"); } },
  { title: "Switch Estimator Currency: USD ($) / NGN (\u20a6)", tag: "CURRENCY", action: function () { window.setGlobalCurrency(window.empireActiveCurrency === "USD" ? "NGN" : "USD"); location.hash = "#estimator"; } }
];
