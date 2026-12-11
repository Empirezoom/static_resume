import pathlib
import shutil
import subprocess
import pypdf

BASE_DIR = pathlib.Path(r"C:\Users\PC\Downloads\empirecodes_edit_now\empirecodes\FILE")
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

COMMON_CSS = """
  @page {
    size: letter;
    margin: 7.8mm 10.5mm 7.8mm 10.5mm;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    background: #ffffff;
    margin: 0;
    padding: 0;
    font-size: 8.15pt;
    line-height: 1.27;
  }
  a { color: #0369a1; text-decoration: none; font-weight: 500; }
  a:hover { text-decoration: underline; }

  .header {
    text-align: center;
    border-bottom: 2px solid #0f172a;
    padding-bottom: 4.5px;
    margin-bottom: 5px;
  }
  .candidate-name {
    font-weight: 900;
    font-size: 18.5pt;
    letter-spacing: -0.35px;
    color: #0f172a;
    line-height: 1.05;
    margin: 0 0 2px 0;
    text-transform: uppercase;
  }
  .candidate-target {
    font-size: 9pt;
    font-weight: 700;
    color: #0284c7;
    margin: 0 0 2px 0;
  }
  .candidate-subtarget {
    display: inline-block;
    background: #f0f9ff;
    border: 1px solid #bae6fd;
    color: #0c4a6e;
    font-size: 7.75pt;
    font-weight: 700;
    padding: 1.5px 7px;
    border-radius: 4px;
    margin-bottom: 2.5px;
  }
  .contact-strip {
    font-size: 7.85pt;
    color: #334155;
    line-height: 1.3;
    margin: 0;
  }
  .contact-strip b { color: #0f172a; }
  .contact-sep { color: #94a3b8; margin: 0 3.5px; }

  .section-title {
    font-size: 9.15pt;
    font-weight: 900;
    color: #0f172a;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-bottom: 1.3px solid #0284c7;
    padding-bottom: 1.5px;
    margin-top: 5.5px;
    margin-bottom: 3.5px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .section-title span.sub-tag {
    font-size: 7pt;
    font-weight: 600;
    color: #64748b;
    letter-spacing: 0.1px;
    text-transform: none;
  }
  p.summary {
    margin: 0 0 4px 0;
    text-align: justify;
    line-height: 1.28;
    font-size: 8.15pt;
    color: #1e293b;
  }

  .skills-table {
    display: grid;
    grid-template-columns: 152px 1fr;
    gap: 2.2px 9px;
    margin-bottom: 4px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    padding: 4.5px 7px;
  }
  .skill-label { font-weight: 700; color: #0f172a; font-size: 7.95pt; }
  .skill-text { color: #334155; font-size: 7.9pt; line-height: 1.25; }

  .job-block { margin-bottom: 5px; }
  .job-header-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 0.5px;
  }
  .job-title { font-size: 8.85pt; font-weight: 700; color: #0f172a; }
  .job-date { font-size: 7.95pt; font-weight: 700; color: #0284c7; white-space: nowrap; }
  .job-company-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 7.8pt;
    color: #475569;
    font-style: italic;
    margin-bottom: 2px;
  }
  .job-company { font-weight: 700; color: #334155; font-style: normal; }

  ul.bullet-list {
    margin: 0;
    padding-left: 13px;
    list-style-type: square;
  }
  ul.bullet-list li {
    font-size: 8pt;
    line-height: 1.26;
    color: #1e293b;
    margin-bottom: 2.2px;
    text-align: justify;
  }
  ul.bullet-list li:last-child { margin-bottom: 0; }

  code {
    font-family: 'Consolas', 'Courier New', monospace;
    font-size: 7.55pt;
    background: #f1f5f9;
    padding: 0.3px 2.5px;
    border-radius: 2px;
    color: #0f172a;
    border: 0.5px solid #cbd5e1;
  }

  .incident-grid {
    display: flex;
    flex-direction: column;
    gap: 3.8px;
    margin-bottom: 5px;
  }
  .incident-card {
    border: 1px solid #cbd5e1;
    border-left: 3px solid #0284c7;
    border-radius: 4px;
    background: #f8fafc;
    padding: 4px 6.5px;
    page-break-inside: avoid;
  }
  .incident-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1px;
  }
  .incident-title {
    font-weight: 800;
    font-size: 8.2pt;
    color: #0f172a;
  }
  .incident-tag {
    font-size: 6.95pt;
    font-weight: 700;
    color: #0369a1;
    background: #e0f2fe;
    padding: 0.5px 4.5px;
    border-radius: 3px;
    white-space: nowrap;
  }
  .incident-body {
    font-size: 7.85pt;
    line-height: 1.24;
    color: #1e293b;
    text-align: justify;
  }

  .systems-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.5px 6px;
    margin-bottom: 4px;
  }
  .sys-card {
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    background: #ffffff;
    padding: 3.2px 5.5px;
    page-break-inside: avoid;
  }
  .sys-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 3px;
    margin-bottom: 1px;
  }
  .sys-name {
    font-weight: 800;
    font-size: 7.75pt;
    color: #0f172a;
  }
  .sys-badge {
    font-size: 6.5pt;
    font-weight: 700;
    color: #047857;
    background: #d1fae5;
    padding: 0.5px 3.5px;
    border-radius: 3px;
    white-space: nowrap;
  }
  .sys-desc {
    font-size: 7.35pt;
    line-height: 1.2;
    color: #334155;
    text-align: left;
  }
  .sys-stack {
    font-size: 6.95pt;
    font-weight: 700;
    color: #0369a1;
    margin-top: 1.5px;
  }

  .certs-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5px 8px;
    margin-bottom: 2px;
  }
  .cert-item {
    font-size: 7.45pt;
    line-height: 1.2;
    text-align: left;
    border-bottom: 0.5px dashed #e2e8f0;
    padding-bottom: 1.5px;
  }
  .cert-header-row { display: flex; justify-content: space-between; align-items: baseline; gap: 4px; }
  .cert-title { font-weight: 700; color: #0f172a; }
  .cert-date { font-weight: 700; color: #0284c7; white-space: nowrap; font-size: 7.2pt; }
  .cert-desc { color: #334155; font-size: 7.25pt; }
  .cert-issuer { color: #475569; font-style: italic; }

  .page-break { page-break-before: always; break-before: page; }
  .running-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 2px;
    margin-bottom: 4px;
    font-size: 7.3pt;
    color: #64748b;
    font-weight: 600;
  }
  .footer-note {
    border-top: 0.8px solid #cbd5e1;
    padding-top: 2px;
    margin-top: 3px;
    font-size: 6.95pt;
    color: #64748b;
    display: flex;
    justify-content: space-between;
  }
"""


def build_resume_html(is_canada: bool) -> str:
    if is_canada:
        doc_title = "Anthony Oluwaseun Matthew — Canadian Standard Resume v7 (NOC 21231 / 21232 TEER 1)"
        subtarget_html = (
            '<div class="candidate-subtarget">'
            'Canadian Target NOC: 21231 / 21232 (TEER 1: Software Engineers &amp; Developers) • '
            'Relocation Ready (Canada PR / GTS / Ontario RCIP / Remote)'
            '</div>'
        )
        location_label = "Lagos, Nigeria (Relocation Ready — Canada / Global Remote)"
        edu_extra = "Conferred Nov 21, 2024 • GPA: 3.21 • 100% English Instruction (Registrar MOI Confirmed • ECA Ready)"
        page2_tag = "Anthony O. Matthew — NOC 21231 / 21232 (TEER 1) • Canada CV v7"
        page3_tag = "Anthony O. Matthew — Production Portfolio &amp; Credentials • Canada CV v7"
        footer_left = "Anthony O. Matthew — Canada CV v7 (NOC 21231 / 21232, TEER 1)"
        footer_right = "Global Talent Stream, Express Entry &amp; Provincial Technical Evaluation"
    else:
        doc_title = "Anthony Oluwaseun Matthew — Senior Full-Stack, Mobile &amp; FinTech Software Engineer CV v7"
        subtarget_html = ""
        location_label = "Somolu, Lagos, Nigeria (Remote &amp; International Relocation Ready)"
        edu_extra = "Conferred Nov 21, 2024 • GPA: 3.21 • Instruction Conducted 100% in English"
        page2_tag = "Anthony O. Matthew — Senior Software Engineer • CV v7"
        page3_tag = "Anthony O. Matthew — Production Portfolio &amp; Credentials • CV v7"
        footer_left = "Anthony O. Matthew — Curriculum Vitae v7"
        footer_right = "Verified Portfolio: https://empirecodes.com.ng • https://blog.empirecodes.com.ng"

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>{doc_title}</title>
<style>
{COMMON_CSS}
</style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <div class="header">
    <h1 class="candidate-name">Anthony Oluwaseun Matthew</h1>
    <div class="candidate-target">Founder &amp; Senior Full-Stack Web, Mobile App (Android &amp; iOS) &amp; FinTech Software Engineer | Applied Mathematician</div>
    {subtarget_html}
    <div class="contact-strip">
      {location_label}<span class="contact-sep">•</span>
      <b>Call:</b> +234 813 536 2561<span class="contact-sep">•</span>
      <b>WhatsApp:</b> +234 817 305 7810<span class="contact-sep">•</span>
      <b>Email:</b> <a href="mailto:matthew@empirecodes.com.ng">matthew@empirecodes.com.ng</a> / <a href="mailto:matthew123224@gmail.com">matthew123224@gmail.com</a>
    </div>
    <div class="contact-strip" style="margin-top: 1.5px;">
      <b>Portfolio:</b> <a href="https://empirecodes.com.ng">empirecodes.com.ng</a><span class="contact-sep">•</span>
      <b>Social/Live App:</b> <a href="https://blog.empirecodes.com.ng">blog.empirecodes.com.ng</a><span class="contact-sep">•</span>
      <b>Switch Gateway:</b> <a href="https://empirecodes.com.ng/empireswitchv2/">empirecodes.com.ng/empireswitchv2</a><span class="contact-sep">•</span>
      <b>GitHub:</b> <a href="https://github.com/Empirezoom">github.com/Empirezoom</a><span class="contact-sep">•</span>
      <b>LinkedIn:</b> <a href="https://linkedin.com/in/oluwaseun-anthony-3b9a71332">linkedin.com/in/oluwaseun-anthony-3b9a71332</a>
    </div>
  </div>

  <!-- EXECUTIVE SUMMARY -->
  <div class="section-title">
    Executive Engineering Profile
    <span class="sub-tag">5+ Years Commercial Experience • 15 Live Production Platforms • 38+ 5-Star Client Reviews</span>
  </div>
  <p class="summary">
    Founder of <b>EmpireCodes</b> and Senior Full-Stack Web, Mobile (Android &amp; iOS), and FinTech Systems Architect combining a <b>B.Tech in Mathematics (Operations Research)</b> with 5+ years of end-to-end production delivery across <b>15 live web, mobile, payment, escrow, and automation systems</b>. Creator of <b>EmpireSwitch 2.0</b> (multi-rail payment router achieving &lt;120ms failover and non-custodial PBKDF2-HMAC-SHA256 vaults), <b>EmpireBlog 2.0</b> (real-time FastAPI + React + WebRTC social/streaming platform with a 66.16 MB Expo SDK 51 Android APK at <code>blog.empirecodes.com.ng</code>), <b>P2PExc.online</b> (deterministic crypto escrow engine cutting settlement time by 40%), <b>Prairie Wealth Management</b>, <b>Montreux &amp; Co.</b> (1,200+ Paystack checkouts with 0 duplicate debits), and <b>BrokersHub</b>. Proven specialist in double-entry ACID ledgers, PostgreSQL <code>select_for_update()</code> mutex locks, HMAC-SHA512 webhook security, Linux <code>manylinux</code> deployments, and mentoring 100+ engineers.
  </p>

  <!-- TECHNICAL ARCHITECTURE MATRIX -->
  <div class="section-title">
    Technical Stack &amp; Architectural Competencies
    <span class="sub-tag">Production Verified Across Python, React/TypeScript, React Native, Java &amp; PostgreSQL</span>
  </div>
  <div class="skills-table">
    <div class="skill-label">Backend &amp; Real-Time Systems:</div>
    <div class="skill-text">Python (FastAPI, Django, Django REST Framework), Java, Asyncio, WebSockets (real-time chat, presence, typing, order books), WebRTC (live OnAir rooms &amp; 1:1 calls), Microservices, Celery, Redis Pub/Sub &amp; Read-Through Caching, ASGI-to-WSGI (<code>a2wsgi</code>) bridging, RESTful API design.</div>

    <div class="skill-label">FinTech, Payments &amp; Escrow:</div>
    <div class="skill-text">Multi-Gateway Orchestration (Paystack, Flutterwave, Monnify, Korapay, Interswitch, Remita, Squad, Stripe), &lt;120ms Circuit-Breaker Failover, PBKDF2-HMAC-SHA256 Zero-Custody Vaults, HMAC-SHA512 Webhook Signatures, <code>callback_url</code> Recovery, Deterministic Escrow State Machines (<code>LOCKED-&gt;PAID-&gt;RELEASED</code>), Double-Entry Ledgers.</div>

    <div class="skill-label">Mobile &amp; PWA Engineering:</div>
    <div class="skill-text">React Native, Expo SDK 51, React Navigation 6 (Tri-Tier Customer/Staff/CEO stacks), React Native WebView Deep-Linking &amp; Microphone/Camera Bridges, EAS Cloud APK Builds, OTA Updates, Offline SQLite/AsyncStorage Sync Queues, OS-Aware iOS Share-Sheet &amp; Android <code>beforeinstallprompt</code> PWAs.</div>

    <div class="skill-label">Frontend &amp; Design Systems:</div>
    <div class="skill-text">React 18, TypeScript, Vite, ES6+ JavaScript, Tailwind CSS, Bootstrap 5, Chart.js, Swiper 3D, Responsive Mobile-First UI/UX, Web Audio Synthesizer FX, Client WAV PCM Audio Encoding Fallbacks, Dynamic XML Sitemaps &amp; Structured JSON-LD SEO.</div>

    <div class="skill-label">Data Integrity &amp; Security:</div>
    <div class="skill-text">PostgreSQL (<code>select_for_update()</code> row locks, composite indexing, N+1 ORM tuning), SQLite WAL + online <code>sqlite3.backup()</code>, MySQL, Conditional Atomic SQL Locks (<code>WHERE status='pending'</code>), JWT, OAuth2, RBAC, Bcrypt, 4-Digit Transfer PINs, Email OTP &amp; Sumsub KYC Webhooks.</div>

    <div class="skill-label">DevOps, Linux &amp; Applied Math:</div>
    <div class="skill-text">Cross-Compiled Linux <code>manylinux2014_x86_64</code> Wheels (&lt;= GLIBC 2.17), CloudLinux cPanel/Passenger, Docker, Nginx, Git/GitHub CI/CD, AWS (EC2, RDS, S3 pre-signed URLs), Render, <code>python-telegram-bot v22+</code>, Operations Research, Linear Simplex Optimization &amp; Statistical Cost Modeling.</div>
  </div>

  <!-- WORK EXPERIENCE: ROLE 1 -->
  <div class="section-title">
    Professional Work Experience — Principal Architecture &amp; Product Delivery
    <span class="sub-tag">June 2021 – Present • Commercial Engineering Leadership</span>
  </div>

  <div class="job-block" style="margin-bottom: 0;">
    <div class="job-header-row">
      <span class="job-title">Founder &amp; Lead Full-Stack Web, Mobile (Android &amp; iOS) &amp; FinTech Engineer</span>
      <span class="job-date">2021 / May 2024 – Present</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">EmpireCodes Software Studio</span> • Lagos, Nigeria (Remote &amp; Global Client Delivery)</span>
      <span>15 Deployed Production Platforms • 38+ Verified 5-Star Client Reviews</span>
    </div>
    <ul class="bullet-list">
      <li><b>Architected EmpireBlog 2.0 Web &amp; Mobile Ecosystem (<a href="https://blog.empirecodes.com.ng">blog.empirecodes.com.ng</a>):</b> Built a full-scale real-time social publishing, live streaming, and creator economy platform powered by FastAPI Asyncio, SQLAlchemy async, React 18, WebSockets, and WebRTC OnAir/1:1 calls alongside a signed <b>Expo SDK 51 Android APK</b> (<code>ng.com.empirecodes.empireblog</code>, 66.16 MB, served via <code>/download/android</code>). Engineered 24h expiring Sparks, Contained Cinema, a 1,200+ autonomous content swarm, random-code Customer Care ticketing desk (<code>/care-desk</code>), IP Geo-FX localized EmpireCoins wallet with 4-digit Transfer PINs, and a SQLite-backed dynamic <code>/sitemap.xml</code> (508 indexed URLs).</li>
      <li><b>Architected EmpireSwitch 2.0 Orchestrator (<a href="https://empirecodes.com.ng/empireswitchv2/">empirecodes.com.ng/empireswitchv2</a>):</b> Designed a non-custodial multi-gateway payment router in FastAPI, PostgreSQL, and Redis delivering <b>&lt;120ms automatic circuit-breaker failover</b> across Paystack, Flutterwave, Monnify, Korapay, Interswitch, Remita, Squad, and Crypto. Implemented zero-custody PBKDF2-HMAC-SHA256 merchant credential vaults, per-merchant callback forwarding, signed HMAC-SHA512 webhook dispatches, idempotency UUIDs, and a <b>59.94 MB Companion Android APK</b>.</li>
      <li><b>Built EmpireCodes Studio Portal &amp; Tri-Tier Mobile Suite (<a href="https://empirecodes.com.ng">empirecodes.com.ng</a>):</b> Developed a 500+ user developer portal and a decoupled 3-in-1 React Native + Expo SDK 51 Android suite (<b>65.7 MB APK</b> combining Customer Storefront, Staff Barcode Logistics Dispatch, and Superuser Executive Telemetry) over DRF + PostgreSQL with offline AsyncStorage/SQLite 3G replay queues. Refactored the flagship studio UI into modular React 18 + Vite with a mobile-first swipe/Bento layout.</li>
      <li><b>Shipped FinTech Escrow, Wealth, Real Estate &amp; Commerce Engines:</b> Engineered <b>P2PExc.online</b> crypto escrow (<code>-40%</code> settlement latency), <b>Prairie Wealth Management</b> tax &amp; yield engine, <b>Skindia Bank</b> double-entry core ledger, <b>Montreux &amp; Co.</b> e-commerce (1,200+ Paystack transactions, <code>0</code> double debits), <b>BrokersHub</b> real estate portal (<code>-20%</code> load latency, <code>+30%</code> engagement), <b>BlueStick Trading</b>, <b>Oryx Crypto</b>, <b>Oregon Trucking Fleet OS</b>, <b>Alpi</b>, and <b>@empirecodes_bot</b> Telegram AI scoper.</li>
    </ul>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-break"></div>

  <div class="running-header">
    <span><b>{page2_tag}</b></span>
    <span>matthew@empirecodes.com.ng • https://empirecodes.com.ng • Page 2 of 3</span>
  </div>

  <!-- PRODUCTION INCIDENT ENGINEERING -->
  <div class="section-title" style="margin-top: 2px;">
    Production Incident Engineering &amp; Root-Cause Resolution
    <span class="sub-tag">Real Live Errors Encountered, Forensic Debugging &amp; Production Fixes Shipped</span>
  </div>
  <div class="incident-grid">
    <div class="incident-card">
      <div class="incident-head">
        <span class="incident-title">1. Live NGN 406.10 Payment Redirect Loss &amp; Uncredited Coins (EmpireSwitch 2.0 + EmpireBlog 2.0)</span>
        <span class="incident-tag">FinTech Concurrency &amp; Callback Recovery</span>
      </div>
      <div class="incident-body">
        <b>Error:</b> A live NGN 406.10 OPay/Paystack checkout succeeded on the gateway side without returning the user to EmpireBlog or crediting coins. <b>Root Cause:</b> EmpireSwitch's <code>ChargeRequest</code> model omitted per-merchant <code>callback_url</code> forwarding into Paystack/Flutterwave adapters, iOS browsers blocked deferred <code>window.open()</code> popups, and merchant webhooks were unconfigured on live checkout references. <b>Method Used to Fix:</b> Extended EmpireSwitch <code>ChargeRequest</code> and Paystack/Flutterwave adapters to propagate dynamic <code>callback_url</code>s; migrated web/React Native WebView checkout to same-tab redirects paired with <code>AppState</code>/<code>visibilitychange</code> automatic resume polling; wired &amp; live-tested HMAC-SHA512 signed webhooks (<code>HTTP 200</code>, <code>173.6ms</code>); and enforced <b>conditional atomic SQL updates</b> (<code>UPDATE wallet_transactions WHERE id=? AND status='pending'</code>) with gateway amount/currency validation to eliminate race conditions and duplicate credits.
      </div>
    </div>

    <div class="incident-card">
      <div class="incident-head">
        <span class="incident-title">2. Shared CloudLinux Passenger C-Extension Build Failures &amp; ASGI Crashes (HostCreed Production)</span>
        <span class="incident-tag">Linux GLIBC &amp; ASGI-WSGI Bridging</span>
      </div>
      <div class="incident-body">
        <b>Error:</b> cPanel's <code>Run Pip Install</code> failed with LVE memory exhaustion/Rust compiler errors on <code>pydantic-core</code>/<code>greenlet</code>/<code>bcrypt</code>, while FastAPI crashed under Phusion Passenger's synchronous WSGI worker model and threw SQLite database lock errors during bot swarm writes. <b>Method Used to Fix:</b> Built zero-compile cross-platform wheels by downloading/bundling <b>39 verified Linux <code>manylinux2014_x86_64</code> <code>cp310</code> wheels</b> (<code>&lt;= GLIBC_2.17</code>) inside <code>packages/</code>; introduced threaded <code>a2wsgi</code> ASGIMiddleware loop bridging; enabled SQLite WAL mode with busy timeouts and online <code>sqlite3.backup()</code> snapshot packaging so production updates deploy cleanly via restart without re-compiling on shared hosting.
      </div>
    </div>

    <div class="incident-card">
      <div class="incident-head">
        <span class="incident-title">3. Parallel Checkout Contention, Escrow Settlement Delays &amp; N+1 SQL Slowdowns (Montreux, P2PExc, BrokersHub)</span>
        <span class="incident-tag">ACID Row Locking &amp; Query Tuning</span>
      </div>
      <div class="incident-body">
        <b>Error:</b> Retry spikes under checkout load risked double inventory decrements (<b>Montreux</b>), slow escrow state verification delayed counterparty releases (<b>P2PExc.online</b>), and unindexed relational joins slowed property discovery (<b>BrokersHub</b>). <b>Method Used to Fix:</b> Wrapped critical mutations inside <code>transaction.atomic()</code> using PostgreSQL <code>select_for_update()</code> row mutexes and idempotency keys (<code>1,200+</code> live checkouts with <code>0</code> duplicate debits); enforced a deterministic <code>LOCKED -&gt; PAID -&gt; RELEASED</code> escrow state machine (cutting settlement latency by <code>40%</code>); and added composite PostgreSQL indexes with Redis read-through caching (cutting page load times by <code>20%</code> and lifting engagement by <code>+30%</code>).
      </div>
    </div>

    <div class="incident-card">
      <div class="incident-head">
        <span class="incident-title">4. Cross-Browser Silent Voice Notes (Opera Mini vs Edge), Bot DM Leaks &amp; iOS PWA Restrictions (EmpireBlog)</span>
        <span class="incident-tag">Audio Codecs &amp; Mobile Web APIs</span>
      </div>
      <div class="incident-body">
        <b>Error:</b> Voice notes recorded cleanly on Edge/Chrome (WebM) yet uploaded silent audio on Opera Mini due to incomplete MediaRecorder container support, and AI swarm bots appeared inside human Contact/DM search lists. <b>Method Used to Fix:</b> Built client-side Web Audio WAV PCM recording fallback paired with server-side magic-byte codec sniffing; filtered human-only contact queries while isolating channel bots to dedicated feeds; and addressed iOS Safari's lack of <code>beforeinstallprompt</code> by engineering an OS-aware bottom sheet triggered cleanly via <code>navigator.share()</code> to guide users through <code>Share -&gt; Add to Home Screen</code> while serving direct APK downloads to Android.
      </div>
    </div>
  </div>

  <!-- ADDITIONAL PROFESSIONAL EXPERIENCE -->
  <div class="section-title">
    Additional Engineering, Instruction &amp; Public-Sector Experience
    <span class="sub-tag">Verified Roles Across Backend APIs, Frontend Architecture, Mentoring &amp; Municipal Ops</span>
  </div>

  <div class="job-block">
    <div class="job-header-row">
      <span class="job-title">Frontend Developer Intern (Component Architecture &amp; TypeScript Systems)</span>
      <span class="job-date">Jan 2026 – May 2026</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">New Horizons Computer Learning Centers</span> • UNILAG, Akoka Branch, Lagos</span>
      <span>React.js • TypeScript • Tailwind CSS • REST APIs</span>
    </div>
    <ul class="bullet-list">
      <li>Built responsive, accessible production interfaces in React.js, TypeScript, Tailwind CSS, and ES6+ JavaScript, translating Figma designs into modular component libraries integrated with backend REST APIs, strict client validation, and Git PR workflows.</li>
    </ul>
  </div>

  <div class="job-block">
    <div class="job-header-row">
      <span class="job-title">Procurement &amp; Digital Systems Officer (Statutory NYSC National Service)</span>
      <span class="job-date">Sept 2025 – Sept 2026</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">Somolu Local Government Council</span> • Lagos State (State Code: LA/25B/9969)</span>
      <span>Tender Digitization • Operations Research Budgeting</span>
    </div>
    <ul class="bullet-list">
      <li>Drafted formal Letters of Award, Notifications of Award, and bid evaluation reports across multi-million Naira municipal tenders while digitizing contractor records across <b>50+ vendors</b> (cutting retrieval turnaround time by <b>40%</b>).</li>
      <li>Applied Operations Research Linear Simplex cost modeling to public infrastructure allocations; honored with an official <b>Certificate of Recognition</b> for volunteer STEM &amp; Mathematics coaching during the 2025 Somolu LG Summer Coaching program.</li>
    </ul>
  </div>

  <div class="job-block">
    <div class="job-header-row">
      <span class="job-title">Backend Software Engineer &amp; Technical Instructor</span>
      <span class="job-date">May 2022 – July 2024</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">AnchorSoft Academy</span> • Ikeja, Lagos, Nigeria</span>
      <span>API Systems • Database Optimization • 100+ Engineers Mentored</span>
    </div>
    <ul class="bullet-list">
      <li>Architected scalable RESTful backend APIs with Python, Django, Django REST Framework, PostgreSQL, Celery, and Redis supporting production web and mobile apps; eliminated N+1 query bottlenecks and optimized schemas to reduce median latency by <b>35%</b>.</li>
      <li>Implemented JWT/OAuth2 auth, granular RBAC permissions, automated Pytest suites, and trained/mentored <b>100+ developers</b> in ACID concurrency, Git collaboration, REST contracts, and Linux cloud deployments.</li>
    </ul>
  </div>

  <div class="job-block" style="margin-bottom: 0;">
    <div class="job-header-row">
      <span class="job-title">Full-Stack Web Developer</span>
      <span class="job-date">June 2021 – April 2022</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">AnchorSoft Academy &amp; Commercial Client Systems</span> • Lagos, Nigeria</span>
      <span>Web Applications • Paystack • AWS EC2 &amp; RDS</span>
    </div>
    <ul class="bullet-list">
      <li>Developed responsive e-commerce stores, booking platforms, and dashboards with React.js, JavaScript, Bootstrap 5, Django, and Paystack webhook settlement; managed production AWS EC2 servers, AWS RDS PostgreSQL databases, and SSL configurations.</li>
    </ul>
  </div>

  <!-- ==================== PAGE 3 ==================== -->
  <div class="page-break"></div>

  <div class="running-header">
    <span><b>{page3_tag}</b></span>
    <span>matthew@empirecodes.com.ng • https://github.com/Empirezoom • Page 3 of 3</span>
  </div>

  <!-- COMPLETE PRODUCTION PORTFOLIO MATRIX -->
  <div class="section-title" style="margin-top: 2px;">
    Complete Production Systems &amp; Live Platforms Portfolio (14 Verified Builds)
    <span class="sub-tag">Full-Stack Web • Android APKs • Payment Switching • Escrow • Wealth &amp; AI Microservices</span>
  </div>
  <div class="systems-grid">
    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">1. EmpireBlog 2.0 Web &amp; Mobile (<a href="https://blog.empirecodes.com.ng">blog.empirecodes.com.ng</a>)</span>
        <span class="sys-badge">WEB + 66.16 MB APK</span>
      </div>
      <div class="sys-desc">Real-time social network, 24h Sparks, Contained Cinema, WebRTC OnAir streams/calls, WebSocket chat &amp; voice notes, <code>/care-desk</code> ticketing, 1,200+ bot swarm, 508-URL dynamic XML sitemap, OS-aware PWA sheet &amp; EmpireCoins wallet.</div>
      <div class="sys-stack">FastAPI • SQLAlchemy Async • React 18 • Expo SDK 51 • WebSockets • WebRTC</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">2. EmpireSwitch 2.0 Gateway (<a href="https://empirecodes.com.ng/empireswitchv2/">empireswitchv2</a>)</span>
        <span class="sys-badge">&lt;120ms FAILOVER</span>
      </div>
      <div class="sys-desc">Non-custodial multi-gateway payment router switching Paystack, Flutterwave, Monnify, Korapay, Interswitch, Remita &amp; Crypto with PBKDF2 vaults, circuit breakers, HMAC-SHA512 webhooks &amp; 59.94 MB Android APK.</div>
      <div class="sys-stack">FastAPI • PostgreSQL • Redis • React Native • Cryptographic Vaults</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">3. EmpireCodes Platform &amp; 3-Tier Suite (<a href="https://empirecodes.com.ng">empirecodes.com.ng</a>)</span>
        <span class="sys-badge">500+ USERS • 65.7 MB APK</span>
      </div>
      <div class="sys-desc">Modular React 18/Vite studio portal &amp; decoupled 3-in-1 Android app suite uniting Consumer Storefront, Staff Barcode Courier Scanner, and Superuser Executive HUD over DRF + PostgreSQL offline sync queues.</div>
      <div class="sys-stack">React 18 • Vite • Expo SDK 51 • Django DRF • PostgreSQL ACID • AsyncStorage</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">4. P2PExc.online Crypto Escrow (<a href="https://p2pexc.online/">p2pexc.online</a>)</span>
        <span class="sys-badge">-40% SETTLEMENT</span>
      </div>
      <div class="sys-desc">Peer-to-peer crypto exchange &amp; deterministic escrow engine enforcing locked-order transitions (<code>LOCKED -&gt; PAID -&gt; RELEASED</code>), dispute auditing, immutable ledgers, and live trade updates over WebSockets.</div>
      <div class="sys-stack">Django REST Framework • WebSockets • Redis • ACID Audit Ledger</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">5. Prairie Wealth Management (<a href="https://prairie-il1h.onrender.com/">prairie-il1h.onrender.com</a>)</span>
        <span class="sys-badge">WEALTH &amp; TAX ENGINE</span>
      </div>
      <div class="sys-desc">Financial analytics and dynamic ledger engine computing asset yields, multi-tier tax assessment liabilities, dividend performance curves, and authenticated investor portfolio dashboards.</div>
      <div class="sys-stack">Python • Django • DRF • PostgreSQL • Chart.js Analytics</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">6. Montreux &amp; Co. Luxury Commerce (<a href="https://montreux.onrender.com/">montreux.onrender.com</a>)</span>
        <span class="sys-badge">1,200+ CHECKOUTS</span>
      </div>
      <div class="sys-desc">Decoupled React/Vite fashion storefront and DRF API processing 1,200+ Paystack transactions with atomic PostgreSQL <code>select_for_update()</code> inventory locks, HMAC webhooks, and AWS S3 uploads.</div>
      <div class="sys-stack">React (Vite) • Django DRF • PostgreSQL • Paystack HMAC • AWS S3</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">7. Brokerage Hub Real Estate (<a href="https://brokershub.onrender.com/">brokershub.onrender.com</a>)</span>
        <span class="sys-badge">-20% LOAD • +30% ENG</span>
      </div>
      <div class="sys-desc">High-traffic property discovery engine re-architected with composite PostgreSQL indexes, Django ORM N+1 query elimination, and Redis hot-listing caches for sub-second filter responsiveness.</div>
      <div class="sys-stack">Django • PostgreSQL Composite Indexes • Redis Cache</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">8. Skindia Bank Core Ledger (<a href="https://skindia-bank.onrender.com/">skindia-bank.onrender.com</a>)</span>
        <span class="sys-badge">DOUBLE-ENTRY ACID</span>
      </div>
      <div class="sys-desc">Core banking simulation enforcing zero-imbalance double-entry debit/credit accounting invariants, velocity fraud rules, administrative freeze controls, and tamper-evident transaction logs.</div>
      <div class="sys-stack">Python • Django • PostgreSQL Row Mutex • Fraud Guardrails</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">9. BlueStick Trading Portal (<a href="https://bluestick-trading.onrender.com/">bluestick-trading.onrender.com</a>)</span>
        <span class="sys-badge">REAL-TIME TICKER</span>
      </div>
      <div class="sys-desc">Live financial visualization and low-latency trade execution sandbox pairing WebSocket price streams with Redis volatile order-book caching.</div>
      <div class="sys-stack">Django DRF • JavaScript • WebSockets • Redis Order Book</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">10. Oryx Crypto Dashboard (<a href="https://oryx-crypto.onrender.com/">oryx-crypto.onrender.com</a>)</span>
        <span class="sys-badge">WEB3 ANALYTICS</span>
      </div>
      <div class="sys-desc">Encrypted digital asset portfolio watcher tracking cross-chain volatility indices, token flow streams, and curated market feed aggregators.</div>
      <div class="sys-stack">Python • Django • REST APIs • Multi-Source Aggregator</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">11. Oregon Trucking Fleet OS (<a href="https://oregon-trucking.onrender.com/">oregon-trucking.onrender.com</a>)</span>
        <span class="sys-badge">FLEET LOGISTICS</span>
      </div>
      <div class="sys-desc">Logistics operations platform managing dispatch manifests, vehicle safety inspection logs, driver assignments, and preventative maintenance scheduling under daily operational load.</div>
      <div class="sys-stack">Django • PostgreSQL Normalized Fleet Schema</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">12. Alpi Full-Stack Platform (<a href="https://alpi-5l6c.onrender.com/">alpi-5l6c.onrender.com</a>)</span>
        <span class="sys-badge">ENTERPRISE WEB</span>
      </div>
      <div class="sys-desc">Custom responsive enterprise web application backed by normalized relational migrations, modular DRF API serializers, and automated deployment pipelines.</div>
      <div class="sys-stack">Django • Django REST Framework • PostgreSQL</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">13. @empirecodes_bot AI Microservice (<a href="https://t.me/empirecodes_bot">t.me/empirecodes_bot</a>)</span>
        <span class="sys-badge">ASYNCIO BOT</span>
      </div>
      <div class="sys-desc">24/7 asynchronous Telegram assistant built on <code>python-telegram-bot v22+</code> implementing <code>ConversationHandler</code> scoping flows, latency diagnostics, and automated Paystack payment bridges.</div>
      <div class="sys-stack">Python 3 Asyncio • Telegram Bot API 7.2 • Paystack</div>
    </div>

    <div class="sys-card">
      <div class="sys-head">
        <span class="sys-name">14. Colony Engineering Hub (<a href="https://empirecodes.colonyapp.ai">empirecodes.colonyapp.ai</a>)</span>
        <span class="sys-badge">AGILE ROADMAP</span>
      </div>
      <div class="sys-desc">Structured architecture and milestone workspace decomposing complex multi-tier systems (including EmpireSwitch 2.0) from ERD schema design through production release gates.</div>
      <div class="sys-stack">ColonyApp.ai • Systems Decomposition • Release Governance</div>
    </div>
  </div>

  <!-- EDUCATION -->
  <div class="section-title" style="margin-top: 5px;">
    Education &amp; Mathematical Foundation
    <span class="sub-tag">Applied Mathematics • Operations Research &amp; Optimization Rigor</span>
  </div>
  <div class="job-block" style="margin-bottom: 4px;">
    <div class="job-header-row">
      <span class="job-title">Bachelor of Technology (B.Tech), Mathematics — Operations Research &amp; Computational Mathematics</span>
      <span class="job-date">2018 – Nov 2024</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">Olusegun Agagu University of Science and Technology (OAUSTECH)</span> • Okitipupa, Ondo State, Nigeria</span>
      <span>{edu_extra}</span>
    </div>
    <div style="font-size: 8.15pt; color: #334155; line-height: 1.28;">
      <b>Coursework &amp; Mathematical Toolkit:</b> Operations Research, Linear Simplex Optimization, Graph Theory, Computational Modeling, Algorithm Analysis, Probability &amp; Statistics, Numerical Methods, and Abstract Algebra.
    </div>
  </div>

  <!-- CERTIFICATIONS -->
  <div class="section-title" style="margin-top: 3px;">
    Verified Certifications, Global Benchmarks &amp; Honors (8 Credentials)
    <span class="sub-tag">Authenticated Technical Assessments &amp; National Service Standing</span>
  </div>
  <div class="certs-grid">
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">1. BairesDev Global Benchmark — Top-Tier Talent</span>
        <span class="cert-date">2026</span>
      </div>
      <div class="cert-desc"><span class="cert-issuer">BairesDev Platform</span> — Passed 15 verified tests (Python 3, React, Mobile Java, DSA &amp; Architecture).</div>
    </div>
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">2. Certificate of National Service (LA/25B/9969)</span>
        <span class="cert-date">Sept 2025 – Sept 2026</span>
      </div>
      <div class="cert-desc"><span class="cert-issuer">NYSC • Somolu LG, Lagos</span> — 24 Sept 2025 – 23 Sept 2026; 50+ vendor digitization &amp; OR modeling.</div>
    </div>
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">3. Full-Stack Web (Front-End Specialization)</span>
        <span class="cert-date">Jan – May 2026</span>
      </div>
      <div class="cert-desc"><span class="cert-issuer">New Horizons UNILAG Akoka</span> — Intensive React.js, TypeScript, ES6+ JS &amp; Tailwind architecture.</div>
    </div>
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">4. Java &amp; OOP Software Engineering Track</span>
        <span class="cert-date">2026 Cohort</span>
      </div>
      <div class="cert-desc"><span class="cert-issuer">New Horizons Ikeja, Lagos</span> — Java OOP design patterns, multithreading &amp; core algorithms.</div>
    </div>
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">5. Certificate of Recognition — Civic STEM Coaching</span>
        <span class="cert-date">Sept 2025</span>
      </div>
      <div class="cert-desc"><span class="cert-issuer">Somolu Local Government Council</span> — Commendation for 2025 Summer STEM &amp; Math volunteer teaching.</div>
    </div>
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">6. Completion — Python, Django &amp; DRF Engineering</span>
        <span class="cert-date">Sept 2022</span>
      </div>
      <div class="cert-desc"><span class="cert-issuer">AnchorSoft Academy, Ikeja</span> — Full-stack Python, Django, DRF, PostgreSQL &amp; cloud deployment.</div>
    </div>
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">7. Competence — Full-Stack &amp; RESTful API Systems</span>
        <span class="cert-date">June 2022</span>
      </div>
      <div class="cert-desc"><span class="cert-issuer">AnchorSoft Academy, Ikeja</span> — Practical exams across DB-backed APIs, SQL &amp; auth workflows.</div>
    </div>
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">8. Worker Leadership &amp; Stewardship (#8773045)</span>
        <span class="cert-date">2021 (Oct 2026)</span>
      </div>
      <div class="cert-desc"><span class="cert-issuer">RCCG Lagos Prov. 124 (RC 919)</span> — Certified leadership, accountability &amp; stewardship credential.</div>
    </div>
  </div>

  <div class="footer-note">
    <span>{footer_left}</span>
    <span>{footer_right}</span>
  </div>

</body>
</html>
"""


def render_pdf(html_path: pathlib.Path, pdf_path: pathlib.Path) -> int:
    cmd = [
        CHROME_PATH,
        "--headless=new",
        "--disable-gpu",
        "--run-all-compositor-stages-before-draw",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_path}",
        str(html_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Chrome failed: {res.stderr}")
    reader = pypdf.PdfReader(str(pdf_path))
    pages = len(reader.pages)
    print(f"GENERATED: {pdf_path.name} -> pages={pages}, bytes={pdf_path.stat().st_size}")
    return pages


if __name__ == "__main__":
    cv_v7_html = BASE_DIR / "cv_v7.html"
    cv_v7_pdf = BASE_DIR / "Anthony_Matthew_CV_v7.pdf"
    cv_v7_html.write_text(build_resume_html(is_canada=False), encoding="utf-8")
    p_std = render_pdf(cv_v7_html, cv_v7_pdf)

    ca_html = BASE_DIR / "v7_canada.html"
    ca_pdf_main = BASE_DIR / "Anthony_Matthew_v7_canada.pdf"
    ca_pdf_alias = BASE_DIR / "Anthony_Matthew_Canada_CV_v7.pdf"
    ca_html.write_text(build_resume_html(is_canada=True), encoding="utf-8")
    p_ca = render_pdf(ca_html, ca_pdf_main)
    shutil.copy2(ca_pdf_main, ca_pdf_alias)
    print(f"COPIED_ALIAS: {ca_pdf_alias.name} -> bytes={ca_pdf_alias.stat().st_size}")
    assert p_std == 3 and p_ca == 3, f"Expected exact 3-page PDFs, got std={p_std}, ca={p_ca}"
    print("ALL_V7_CVS_EXACT_3_PAGES_OK")
