import os
import subprocess
import pypdf

HTML_PATH = r"C:\Users\PC\Downloads\empirecodes_edit_now\empirecodes\FILE\v7_canada.html"
PDF_PATH = r"C:\Users\PC\Downloads\empirecodes_edit_now\empirecodes\FILE\Anthony_Matthew_v7_canada.pdf"
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Anthony Oluwaseun Matthew — Canadian Standard Resume (NOC 21231 / 21232 TEER 1)</title>
<style>
  @page {
    size: letter;
    margin: 8.5mm 11mm 8.5mm 11mm;
  }

  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    color: #1e293b;
    background-color: #ffffff;
    margin: 0;
    padding: 0;
    font-size: 8.5pt;
    line-height: 1.33;
  }

  a {
    color: #0284c7;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }

  .header {
    text-align: center;
    border-bottom: 2px solid #0f172a;
    padding-bottom: 5px;
    margin-bottom: 5px;
  }

  .candidate-name {
    font-family: 'Segoe UI', sans-serif;
    font-weight: 900;
    font-size: 19.5pt;
    letter-spacing: -0.3px;
    color: #0f172a;
    line-height: 1.1;
    margin: 0 0 2px 0;
    text-transform: uppercase;
  }

  .candidate-target {
    font-size: 9.3pt;
    font-weight: 700;
    color: #0284c7;
    margin: 0 0 3px 0;
    letter-spacing: 0.1px;
  }

  .candidate-subtarget {
    font-size: 8.4pt;
    color: #0f172a;
    font-weight: 700;
    margin-bottom: 3px;
  }

  .contact-strip {
    font-size: 8.15pt;
    color: #334155;
    line-height: 1.35;
    margin: 0;
  }

  .contact-strip b {
    color: #0f172a;
  }

  .contact-separator {
    color: #94a3b8;
    margin: 0 4px;
  }

  .section-title {
    font-family: 'Segoe UI', sans-serif;
    font-size: 9.5pt;
    font-weight: 900;
    color: #0f172a;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    border-bottom: 1.2px solid #0284c7;
    padding-bottom: 1.5px;
    margin-top: 5.5px;
    margin-bottom: 3.5px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }

  .section-title span.sub-tag {
    font-size: 7.2pt;
    font-weight: 600;
    color: #64748b;
    letter-spacing: 0.2px;
    text-transform: none;
  }

  p.summary {
    margin: 0 0 4px 0;
    text-align: justify;
    line-height: 1.32;
    font-size: 8.45pt;
    color: #1e293b;
  }

  /* Skills Grid */
  .skills-container {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-bottom: 4px;
  }

  .skill-row {
    font-size: 8.35pt;
    line-height: 1.3;
  }

  .skill-label {
    font-weight: 700;
    color: #0f172a;
  }

  .skill-text {
    color: #334155;
  }

  /* Experience Entries */
  .job-block {
    margin-bottom: 4.5px;
  }

  .job-header-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1px;
  }

  .job-title {
    font-size: 9.05pt;
    font-weight: 700;
    color: #0f172a;
  }

  .job-date {
    font-size: 8.25pt;
    font-weight: 700;
    color: #0284c7;
    white-space: nowrap;
  }

  .job-company-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 8.25pt;
    color: #475569;
    font-style: italic;
    margin-bottom: 2px;
  }

  .job-company {
    font-weight: 600;
    color: #334155;
    font-style: normal;
  }

  ul.bullet-list {
    margin: 0;
    padding-left: 14px;
    list-style-type: square;
  }

  ul.bullet-list li {
    font-size: 8.4pt;
    line-height: 1.3;
    color: #1e293b;
    margin-bottom: 2px;
    text-align: justify;
  }

  ul.bullet-list li:last-child {
    margin-bottom: 0;
  }

  code {
    font-family: 'Consolas', 'Courier New', monospace;
    font-size: 8.1pt;
    background: #f1f5f9;
    padding: 0.5px 3.5px;
    border-radius: 2px;
    color: #0f172a;
    border: 0.5px solid #cbd5e1;
  }

  /* Page break control */
  .page-break {
    page-break-before: always;
    break-before: page;
  }

  .page2-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 2.5px;
    margin-bottom: 4.5px;
    font-size: 7.7pt;
    color: #64748b;
    font-weight: 600;
  }

  /* Systems list */
  .system-item {
    margin-bottom: 2.5px;
    font-size: 8.4pt;
    line-height: 1.3;
    text-align: justify;
  }

  .system-title {
    font-weight: 700;
    color: #0f172a;
  }

  .cert-item {
    margin-bottom: 2.6px;
    font-size: 8.35pt;
    line-height: 1.28;
    text-align: justify;
  }

  .cert-header-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }

  .cert-title {
    font-weight: 700;
    color: #0f172a;
  }

  .cert-date {
    font-weight: 700;
    color: #0284c7;
    white-space: nowrap;
    font-size: 8.15pt;
  }

  .cert-desc {
    color: #334155;
    font-size: 8.25pt;
  }

  .cert-issuer {
    color: #475569;
    font-style: italic;
  }

  .footer-note {
    border-top: 0.8px solid #cbd5e1;
    padding-top: 3px;
    margin-top: 4.5px;
    font-size: 7.3pt;
    color: #64748b;
    display: flex;
    justify-content: space-between;
  }
</style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <div class="header">
    <h1 class="candidate-name">Anthony Oluwaseun Matthew</h1>
    <div class="candidate-target">Senior Web, Mobile App (Android &amp; iOS) &amp; FinTech Software Engineer | Applied Mathematician</div>
    <div class="candidate-subtarget">
      Canadian Target NOC: 21231 / 21232 (TEER 1: Software Engineers &amp; Designers / Developers) • Relocation Ready (Canada PR / GTS / Remote)
    </div>
    <div class="contact-strip">
      Lagos, Nigeria<span class="contact-separator">•</span>
      <b>Call:</b> +234 813 536 2561<span class="contact-separator">•</span>
      <b>WhatsApp:</b> +234 817 305 7810<span class="contact-separator">•</span>
      <b>Email:</b> <a href="mailto:matthew@empirecodes.com.ng">matthew@empirecodes.com.ng</a> / <a href="mailto:matthew123224@gmail.com">matthew123224@gmail.com</a>
    </div>
    <div class="contact-strip" style="margin-top: 1px;">
      <b>Portfolio:</b> <a href="https://empirecodes.com.ng">empirecodes.com.ng</a><span class="contact-separator">•</span>
      <b>GitHub:</b> <a href="https://github.com/Empirezoom">github.com/Empirezoom</a><span class="contact-separator">•</span>
      <b>LinkedIn:</b> <a href="https://linkedin.com/in/anthony-oluwaseun-3b9a71332">linkedin.com/in/anthony-oluwaseun-3b9a71332</a>
    </div>
  </div>

  <!-- PROFESSIONAL SUMMARY -->
  <div class="section-title">
    Professional Summary
    <span class="sub-tag">5+ Years Production Experience • Distributed Systems &amp; Concurrency Architect</span>
  </div>
  <p class="summary">
    Senior Full-Stack Web, Mobile (Android &amp; iOS), and FinTech Software Engineer with 5+ years of verified production experience designing distributed Python microservices (FastAPI, Django REST Framework), cross-platform React Native (Expo SDK 51) mobile suites, and fault-tolerant financial transaction infrastructure. Delivered sub-120ms multi-gateway failover orchestration (EmpireSwitch 2.0), double-entry ACID financial ledgers, cryptographic HMAC-SHA512 webhook security, and PostgreSQL row-level mutex locking (<code>select_for_update</code>) to guarantee zero race-condition vulnerabilities on AWS and cloud infrastructure. Holds a Bachelor of Technology in Mathematics (Operations Research &amp; Computational Mathematics) with verified top-tier global technical benchmark results on BairesDev. Fully aligned with Canadian National Occupational Classification (NOC 21231 / 21232, TEER 1) for senior technical delivery, architectural ownership, and global product scale.
  </p>

  <!-- TECHNICAL SKILLS -->
  <div class="section-title">
    Technical Skills &amp; Core Competencies
    <span class="sub-tag">High-Concurrency Architectures • Mobile Suites • FinTech Security</span>
  </div>
  <div class="skills-container">
    <div class="skill-row">
      <span class="skill-label">Backend &amp; API Architecture:</span>
      <span class="skill-text">Python (Django, Django REST Framework, FastAPI), Java, RESTful API Design &amp; Integration, WebSockets, Microservices Architecture, Celery (Asynchronous Task Queues), Redis (Caching &amp; Pub/Sub), WSGI / ASGI Deployment.</span>
    </div>
    <div class="skill-row">
      <span class="skill-label">FinTech &amp; Payment Systems:</span>
      <span class="skill-text">Multi-Gateway Payment Routing (Paystack, Flutterwave, Monnify, Korapay, Interswitch, Remita), Cryptographic Webhook Security (HMAC-SHA512 verification), Idempotent Transaction Design, Double-Entry Financial Ledgers, Circuit Breakers &amp; Smart Failover.</span>
    </div>
    <div class="skill-row">
      <span class="skill-label">Mobile Engineering:</span>
      <span class="skill-text">React Native, Expo (SDK 51), React Navigation, Cross-Platform Android &amp; iOS Development, Offline-First Architecture (SQLite &amp; AsyncStorage), EAS Cloud Build, Over-the-Air (OTA) Updates.</span>
    </div>
    <div class="skill-row">
      <span class="skill-label">Frontend Web Development:</span>
      <span class="skill-text">React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap 5, Vite, Responsive Mobile-First UI/UX Design.</span>
    </div>
    <div class="skill-row">
      <span class="skill-label">Databases &amp; Data Integrity:</span>
      <span class="skill-text">PostgreSQL, SQLite, MySQL, ACID Compliance, Row-Level Mutex Locking (<code>select_for_update</code> for race-condition prevention), Schema Design &amp; Query Optimization.</span>
    </div>
    <div class="skill-row">
      <span class="skill-label">Authentication &amp; Security:</span>
      <span class="skill-text">JWT (JSON Web Tokens), OAuth2, Role-Based Access Control (RBAC), Password Hashing (PBKDF2 / Bcrypt), Multi-Factor &amp; OTP Verification (Email/SMS).</span>
    </div>
    <div class="skill-row">
      <span class="skill-label">DevOps, Cloud &amp; Infrastructure:</span>
      <span class="skill-text">Docker, Docker Compose, Linux/Unix Shell Scripting, Nginx, cPanel / Passenger Administration, Git / GitHub Version Control, CI/CD Pipelines, AWS (EC2, RDS, S3), Render, Railway.</span>
    </div>
    <div class="skill-row">
      <span class="skill-label">Applied Mathematics &amp; Automation:</span>
      <span class="skill-text">Operations Research, Linear Optimization, Computational Modeling, Graph Theory, Algorithm Analysis &amp; Performance Profiling, Asyncio Telegram Microservices (python-telegram-bot v22+).</span>
    </div>
  </div>

  <!-- PROFESSIONAL EXPERIENCE (PART 1) -->
  <div class="section-title">
    Professional Experience
    <span class="sub-tag">Enterprise Software Delivery • FinTech Production Engineering</span>
  </div>

  <!-- Job 1 -->
  <div class="job-block">
    <div class="job-header-row">
      <span class="job-title">Lead Full-Stack, Mobile &amp; FinTech Software Engineer</span>
      <span class="job-date">May 2024 – Present</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">EmpireCodes Software Studio</span> • Lagos, Nigeria (Remote &amp; Global Delivery)</span>
      <span>Production Architecture &amp; System Lead</span>
    </div>
    <ul class="bullet-list">
      <li>Architected and launched <b>EmpireSwitch 2.0</b> (<a href="https://empirecodes.com.ng/empireswitchv2">empirecodes.com.ng/empireswitchv2</a>), an automated multi-gateway payment router built with FastAPI and circuit-breaker telemetry delivering <b>&lt;120ms failover</b> across Paystack, Flutterwave, Monnify, and Korapay.</li>
      <li>Engineered zero-custody <b>PBKDF2-HMAC-SHA256</b> credential vaults, strict <b>HMAC-SHA512</b> webhook validation, idempotent transaction keys, and PostgreSQL row-level mutex locks (<code>select_for_update</code>) to guarantee double-entry ACID integrity.</li>
      <li>Built and shipped the <b>EmpireCodes Tri-Tier Mobile Suite</b> (Customer, Staff, Executive APKs, 65.7 MB) and <b>EmpireSwitch Companion</b> (59.94 MB APK) using React Native &amp; Expo SDK 51 with offline SQLite/AsyncStorage sync, EAS Cloud Build, and OTA updates.</li>
      <li>Delivered 14 production web, mobile, and event-driven automation platforms backed by Docker, Redis Pub/Sub, Celery workers, Nginx, AWS EC2/RDS/S3, and cPanel/Passenger deployments.</li>
    </ul>
  </div>

  <!-- Job 2 -->
  <div class="job-block" style="margin-bottom: 0;">
    <div class="job-header-row">
      <span class="job-title">Backend Software Engineer &amp; Technical Instructor</span>
      <span class="job-date">May 2022 – July 2024</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">AnchorSoft Academy</span> • Ikeja, Lagos, Nigeria</span>
      <span>API Systems &amp; Engineering Education</span>
    </div>
    <ul class="bullet-list">
      <li>Architected scalable RESTful backend APIs using Python, Django, Django REST Framework, PostgreSQL, Celery, and Redis supporting production React web portals and cross-platform React Native mobile clients.</li>
      <li>Implemented JWT/OAuth2 authentication, granular RBAC permissions, relational schema optimization, and N+1 query elimination across high-concurrency application endpoints.</li>
      <li>Mentored and trained <b>100+ engineers</b> in API architecture, ACID database transactions, automated testing, Git workflows, and Linux/cloud deployment practices.</li>
    </ul>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-break"></div>

  <div class="page2-header">
    <span><b>Anthony Oluwaseun Matthew</b> — Senior Software Engineer (Target NOC 21231 / 21232 TEER 1)</span>
    <span>matthew@empirecodes.com.ng • empirecodes.com.ng • Page 2 of 2</span>
  </div>

  <!-- Job 3 -->
  <div class="job-block" style="margin-top: 1px;">
    <div class="job-header-row">
      <span class="job-title">Digital Systems &amp; Procurement Data Officer (Statutory NYSC Service)</span>
      <span class="job-date">Sept 2025 – Sept 2026</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">Somolu Local Government Council</span> • Lagos State (State Code: LA/25B/9969)</span>
      <span>Municipal Public Administration</span>
    </div>
    <ul class="bullet-list">
      <li>Digitized tender workflows and contractor records across <b>50+ registered vendors</b>, reducing document lookup and evaluation turnaround time by <b>40%</b> alongside concurrent software engineering delivery.</li>
      <li>Applied Operations Research statistical cost modeling to municipal infrastructure budget allocation; awarded formal <b>Certificate of Recognition</b> for volunteer technical instruction at the 2025 Somolu LG Summer Coaching programme.</li>
    </ul>
  </div>

  <!-- Job 4 -->
  <div class="job-block">
    <div class="job-header-row">
      <span class="job-title">Full-Stack Web Developer</span>
      <span class="job-date">June 2021 – April 2022</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">AnchorSoft Academy &amp; Production Systems</span> • Lagos, Nigeria</span>
      <span>Web &amp; Cloud Deployment Division</span>
    </div>
    <ul class="bullet-list">
      <li>Engineered responsive e-commerce storefronts, booking systems, and client portals using React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap 5, and Django.</li>
      <li>Integrated Paystack payment processing with verified webhook callbacks and atomic database updates; managed production AWS EC2 instances, AWS RDS databases, and SSL configurations.</li>
    </ul>
  </div>

  <!-- FEATURED PRODUCTION SYSTEMS -->
  <div class="section-title">
    Featured Production Systems &amp; Architecture
    <span class="sub-tag">Live Systems • Cryptographic Security • Concurrency Tested</span>
  </div>
  <ul class="bullet-list" style="margin-bottom: 4.5px;">
    <li class="system-item">
      <span class="system-title">EmpireSwitch 2.0 Orchestrator (<a href="https://empirecodes.com.ng/empireswitchv2">empirecodes.com.ng/empireswitchv2</a>)</span> — Multi-rail FinTech payment router (FastAPI, PostgreSQL, Redis) with automated &lt;120ms failover, circuit breakers, PBKDF2-HMAC-SHA256 merchant vaults, and a signed companion Android APK (59.94 MB).
    </li>
    <li class="system-item">
      <span class="system-title">EmpireCodes Tri-Tier Mobile Suite (Walkthrough)</span> — Unified React Native (Expo SDK 51) mobile ecosystem comprising Customer Storefront, Staff Order-Fulfillment Scanner, and Executive Analytics apps connected to a role-gated Django DRF &amp; Paystack backend with offline SQLite sync.
    </li>
    <li class="system-item">
      <span class="system-title">EmpireCodes AI Assistant Service (@empirecodes_bot)</span> — Asynchronous event-driven microservice built with python-telegram-bot (v22+) and Asyncio implementing multi-step conversational state machines (ConversationHandler) for automated lead scoping, budget tiering, and real-time notifications.
    </li>
    <li class="system-item">
      <span class="system-title">Brokerage Hub (<a href="https://brokershub.onrender.com">brokershub.onrender.com</a>) &amp; Montreux &amp; Co. (<a href="https://montreux.onrender.com">montreux.onrender.com</a>)</span> — High-traffic real estate and decoupled e-commerce platforms (React + Vite, Django DRF, PostgreSQL, Redis, Paystack); composite indexing &amp; caching cut load times by 20% and increased engagement by 30%.
    </li>
    <li class="system-item">
      <span class="system-title">P2PEXC Exchange (<a href="https://p2pexc.online">p2pexc.online</a>) &amp; FinTech/OR Demos</span> — Peer-to-peer crypto exchange on DRF with atomic trade escrow locks, plus live domain systems: EmpireCodes Platform (500+ users), Skindia Bank, Prairie Wealth, BlueStick Trading, and Oregon Trucking.
    </li>
  </ul>

  <!-- EDUCATION -->
  <div class="section-title">
    Education &amp; Academic Background
    <span class="sub-tag">Operations Research • Applied Mathematics Rigor</span>
  </div>
  <div class="job-block" style="margin-bottom: 4.5px;">
    <div class="job-header-row">
      <span class="job-title">Bachelor of Technology (B.Tech), Mathematics — Operations Research &amp; Computational Mathematics</span>
      <span class="job-date">2018 – Nov 2024</span>
    </div>
    <div class="job-company-row">
      <span><span class="job-company">Olusegun Agagu University of Science and Technology (OAUSTECH)</span> • Okitipupa, Ondo State, Nigeria</span>
      <span>Conferred Nov 21, 2024 • ECA Equivalency Ready</span>
    </div>
    <div style="font-size: 8.35pt; color: #334155; line-height: 1.3;">
      <b>Core Rigor &amp; Coursework:</b> Operations Research, Linear Optimization, Graph Theory, Computational Modeling, Algorithm Analysis &amp; Abstract Algebra. Degree instruction and assessments conducted 100% in English (Registrar MOI confirmed).
    </div>
  </div>

  <!-- CERTIFICATIONS, TRAINING & BENCHMARKS -->
  <div class="section-title">
    Certifications, Verified Credentials &amp; Honors
    <span class="sub-tag">8 Authenticated Credentials • Distinct Full-Stack Diplomas</span>
  </div>
  <div style="margin-bottom: 3px;">
    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">BairesDev Verified Global Engineering Benchmark — Top-Tier Global Talent</span>
        <span class="cert-date">2026</span>
      </div>
      <div class="cert-desc">
        <span class="cert-issuer">BairesDev Technical Assessment Platform</span> • Passed 15 verified technical evaluations in Python 3, React, Mobile Java, Data Structures &amp; Algorithms, and Architecture.
      </div>
    </div>

    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">Certificate of National Service (NYSC) — State Code: LA/25B/9969</span>
        <span class="cert-date">Sept 2025 – Sept 2026</span>
      </div>
      <div class="cert-desc">
        <span class="cert-issuer">Federal Republic of Nigeria • Somolu Local Government Council, Lagos (Service: 24 Sept 2025 – 23 Sept 2026)</span> • Completed national service while digitizing tender records across 50+ vendors and applying Operations Research modeling.
      </div>
    </div>

    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">Full-Stack Web Development (Front-End Engineering Specialization)</span>
        <span class="cert-date">Jan 2026 – May 2026</span>
      </div>
      <div class="cert-desc">
        <span class="cert-issuer">New Horizons Computer Learning Centers • UNILAG, Akoka Branch, Lagos</span> • Completed intensive frontend training in React.js, TypeScript, ES6+ JavaScript, Tailwind CSS, and component state architecture.
      </div>
    </div>

    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">Java &amp; Object-Oriented Software Engineering Track (In Progress / Expected 2026)</span>
        <span class="cert-date">Expected 2026</span>
      </div>
      <div class="cert-desc">
        <span class="cert-issuer">New Horizons Computer Learning Centers • Ikeja Branch, Lagos (2026 Cohort)</span> • Focused on Java Object-Oriented Programming (OOP) patterns, multithreading, exception handling, and core data structures.
      </div>
    </div>

    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">Certificate of Recognition — Civic STEM &amp; Mathematics Volunteer Instruction</span>
        <span class="cert-date">Sept 2025</span>
      </div>
      <div class="cert-desc">
        <span class="cert-issuer">Somolu Local Government Council • Lagos State</span> • Formal local government commendation for delivering volunteer STEM &amp; Mathematics coaching during the 2025 Summer Programme.
      </div>
    </div>

    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">Certificate of Completion — Full-Stack Web Development (Python, Django &amp; DRF)</span>
        <span class="cert-date">Sept 2022</span>
      </div>
      <div class="cert-desc">
        <span class="cert-issuer">AnchorSoft Academy • Ikeja, Lagos</span> • Awarded upon full completion of end-to-end training in Python, Django, DRF, PostgreSQL schemas, and cloud deployment.
      </div>
    </div>

    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">Certificate of Competence — Full-Stack Engineering &amp; RESTful API Systems</span>
        <span class="cert-date">June 2022</span>
      </div>
      <div class="cert-desc">
        <span class="cert-issuer">AnchorSoft Academy • Ikeja, Lagos</span> • Earned after passing practical hands-on engineering exams in database-backed web apps, REST APIs, and auth workflows.
      </div>
    </div>

    <div class="cert-item">
      <div class="cert-header-row">
        <span class="cert-title">Certificate of Recognition — Certified Worker Leadership &amp; Stewardship (Cert No. 8773045)</span>
        <span class="cert-date">Effective 2021 (Oct 2026)</span>
      </div>
      <div class="cert-desc">
        <span class="cert-issuer">RCCG Lagos Province 124 (RC: CAC/IT/No 919) • Workers in Training Programme</span> • Completed formal leadership, ethical accountability, and stewardship certification (Registration No. 8773045).
      </div>
    </div>
  </div>

  <div class="footer-note">
    <span>Anthony Oluwaseun Matthew — Standard Canadian Resume (NOC 21231 / 21232, TEER 1)</span>
    <span>Confidential — Prepared for Canadian Technical Evaluation, Global Talent Stream &amp; Provincial Sponsorship</span>
  </div>

</body>
</html>
"""

with open(HTML_PATH, "w", encoding="utf-8") as f:
    f.write(html_content)

print(f"Wrote updated HTML to {HTML_PATH}")

cmd = [
    CHROME_PATH,
    "--headless=new",
    "--disable-gpu",
    "--run-all-compositor-stages-before-draw",
    "--no-pdf-header-footer",
    f"--print-to-pdf={PDF_PATH}",
    HTML_PATH
]

print("Running Chrome print-to-pdf...")
res = subprocess.run(cmd, capture_output=True, text=True)
print("Chrome return code:", res.returncode)

if os.path.exists(PDF_PATH):
    reader = pypdf.PdfReader(PDF_PATH)
    print(f"Generated PDF page count: {len(reader.pages)}")
    print(f"File size: {os.path.getsize(PDF_PATH)} bytes")
