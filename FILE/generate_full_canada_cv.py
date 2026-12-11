import os
import subprocess
import pypdf

HTML_DATA = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Anthony Oluwaseun Matthew - Senior Full-Stack Engineer CV</title>
<style>
  @page {
    size: letter;
    margin: 12mm 14mm 12mm 14mm;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    font-size: 9.5pt;
    line-height: 1.42;
    color: #1a202c;
    background: #fff;
  }
  a {
    color: #1a56db;
    text-decoration: none;
  }
  .header {
    border-bottom: 2px solid #1a56db;
    padding-bottom: 10px;
    margin-bottom: 12px;
  }
  .header h1 {
    font-size: 19pt;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: #0f172a;
    text-transform: uppercase;
  }
  .header .title {
    font-size: 11pt;
    font-weight: 700;
    color: #1a56db;
    margin-top: 2px;
  }
  .header .meta {
    font-size: 8.5pt;
    color: #475569;
    margin-top: 6px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .section {
    margin-bottom: 13px;
  }
  .section-title {
    font-size: 10.5pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: #0f172a;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 3px;
    margin-bottom: 8px;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .section-title span.noc {
    font-size: 8pt;
    font-weight: 600;
    color: #64748b;
    text-transform: none;
  }
  .job {
    margin-bottom: 11px;
    page-break-inside: avoid;
  }
  .job-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 9.5pt;
  }
  .job-head .role {
    font-weight: 700;
    color: #0f172a;
  }
  .job-head .company {
    font-weight: 600;
    color: #1a56db;
  }
  .job-head .date-loc {
    font-size: 8.5pt;
    color: #64748b;
    font-weight: 500;
    text-align: right;
  }
  .job-summary {
    font-size: 9pt;
    color: #334155;
    margin-top: 2px;
    margin-bottom: 4px;
    font-style: italic;
  }
  ul {
    padding-left: 17px;
    margin-top: 3px;
  }
  li {
    margin-bottom: 3.5px;
    font-size: 9pt;
    color: #334155;
  }
  li strong {
    color: #0f172a;
  }
  .skills-grid {
    display: grid;
    grid-template-columns: 140px 1fr;
    gap: 4px 10px;
    font-size: 8.8pt;
  }
  .skill-label {
    font-weight: 700;
    color: #1e293b;
  }
  .skill-val {
    color: #334155;
  }
  .proj-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .proj-card {
    border: 1px solid #e2e8f0;
    border-radius: 4px;
    padding: 7px 9px;
    background: #f8fafc;
    page-break-inside: avoid;
  }
  .proj-card h4 {
    font-size: 9pt;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    justify-content: space-between;
  }
  .proj-card p {
    font-size: 8.2pt;
    color: #475569;
    margin-top: 2px;
    line-height: 1.35;
  }
  .proj-card .tech {
    font-size: 7.8pt;
    font-weight: 600;
    color: #1a56db;
    margin-top: 4px;
  }
  .page-break {
    page-break-before: always;
  }
</style>
</head>
<body>

<div class="header">
  <h1>Anthony Oluwaseun Matthew</h1>
  <div class="title">Senior Full-Stack Engineer &amp; FinTech Systems Architect | Applied Mathematician</div>
  <div class="meta">
    <span>📍 Lagos, Nigeria (Authorized &amp; Ready for Relocation to Canada - Sudbury RCIP / FCIP / LMIA-Exempt)</span>
    <span>📞 +234 814 742 8159</span>
    <span>✉️ <a href="mailto:matthew123224@gmail.com">matthew123224@gmail.com</a></span>
    <span>🌐 <a href="https://empirecodes.com.ng">empirecodes.com.ng</a></span>
    <span>🔗 <a href="https://linkedin.com/in/anthony-matthew">linkedin.com/in/anthony-matthew</a></span>
    <span>💻 <a href="https://github.com/matthewanthony">github.com/matthewanthony</a></span>
  </div>
</div>

<div class="section">
  <div class="section-title">
    <span>Professional Profile</span>
    <span class="noc">TEER 1 • NOC 21231 (Software Engineers) &amp; NOC 21232 (Software Developers)</span>
  </div>
  <p style="font-size: 9.2pt; color: #334155; text-align: justify;">
    Results-driven <strong>Senior Full-Stack Software Engineer &amp; Applied Mathematician</strong> with over 5 years of commercial experience designing, engineering, and scaling mission-critical FinTech transactional engines, distributed microservices, real-time WebRTC communications, and fault-tolerant cloud infrastructures. Architect of <strong>EmpireSwitch 2.0</strong>, an enterprise payment gateway achieving 99.98% uptime, &lt;120ms multi-bank failover, and strict ACID transaction integrity handling millions in high-frequency Naira volumes. Proven mastery across modern Python (FastAPI, AsyncIO, SQLAlchemy), React (Vite, Tailwind, WebSockets), Node.js, and multi-tenant SQL/NoSQL architectures. Actively pursuing high-impact engineering roles across Greater Sudbury, Ontario under the Rural Community Immigration Pilot (RCIP) and Canadian tech innovation streams.
  </p>
</div>

<div class="section">
  <div class="section-title">Core Technical Competencies</div>
  <div class="skills-grid">
    <div class="skill-label">Backend &amp; Architecture:</div>
    <div class="skill-val">Python (FastAPI, AsyncIO, Django, Flask), Node.js (Express, NestJS), RESTful APIs, WebSockets, WebRTC, Microservices Architecture, Event-Driven Systems, Distributed Mutex Locking.</div>
    <div class="skill-label">Frontend Development:</div>
    <div class="skill-val">React.js, Vite, TypeScript, JavaScript (ES6+), Redux Toolkit, Tailwind CSS, Responsive UI/UX, Progressive Web Apps (PWA), Mobile Responsive Web.</div>
    <div class="skill-label">Databases &amp; Storage:</div>
    <div class="skill-val">PostgreSQL, MySQL, SQLite (WAL mode optimization), Redis (In-memory caching, Pub/Sub, rate limiting), ACID Compliance, Database Indexing &amp; Query Tuning.</div>
    <div class="skill-label">FinTech &amp; Payments:</div>
    <div class="skill-val">Payment Gateway Routing, Webhook Idempotency, NUBAN Resolution, Multi-Tier Escrow, Double-Entry Ledger, Fraud &amp; Rate Limiting, Paystack, Interswitch, Stripe, Monnify integrations.</div>
    <div class="skill-label">DevOps &amp; Cloud:</div>
    <div class="skill-val">Docker, Containerization, CI/CD Pipelines (GitHub Actions), Linux (Ubuntu/Debian), Nginx Reverse Proxy, Passenger WSGI, Git, Postman, Headless Automation.</div>
    <div class="skill-label">Mathematics &amp; Data:</div>
    <div class="skill-val">Applied Mathematics (Numerical Analysis, Optimization Algorithms, Cryptographic hashing, Statistical Modeling), Python NumPy &amp; Pandas.</div>
  </div>
</div>

<div class="section">
  <div class="section-title">Professional Work Experience</div>

  <div class="job">
    <div class="job-head">
      <div><span class="role">Lead Systems Architect &amp; Founder</span> • <span class="company">EmpireCodes Innovations</span></div>
      <div class="date-loc">Jan 2022 – Present | Lagos, Nigeria</div>
    </div>
    <div class="job-summary">Leading architecture, product development, and technical delivery of enterprise software, payment integrations, and high-concurrency client applications.</div>
    <ul>
      <li><strong>Architected EmpireSwitch 2.0:</strong> Engineered a resilient multi-bank payment switching gateway with automatic &lt;120ms failover across tier-1 processors, eliminating transaction drop-offs and achieving 99.98% operational uptime.</li>
      <li><strong>Engineered ACID Mutex Locking:</strong> Implemented strict distributed concurrency controls to eliminate double-spend vulnerabilities and race conditions during high-volume parallel cash-out and deposit requests.</li>
      <li><strong>High-Performance Aggregator Engines:</strong> Built autonomous asynchronous workers consuming YouTube Data API, TikTok API, and RSS feeds across 60+ parallel sources, persisting thousands of media items with zero memory leakage.</li>
      <li><strong>Production WebRTC Live Streaming:</strong> Architected peer-to-peer and relayed video streaming suites with sub-500ms latency, multi-user real-time WebSockets chat, virtual tipping, and animated reactor reactions.</li>
      <li><strong>Mentored &amp; Directed 12+ Developers:</strong> Spearheaded agile sprints, comprehensive code reviews, security hardening (OWASP Top 10), and automated test suites reducing production bug leakage by 40%.</li>
    </ul>
  </div>

  <div class="job">
    <div class="job-head">
      <div><span class="role">Senior Software Engineer (FinTech &amp; Platform)</span> • <span class="company">EmpireBlog &amp; Social Ecosystem</span></div>
      <div class="date-loc">Jun 2023 – Present | Lagos, Nigeria</div>
    </div>
    <div class="job-summary">Lead engineer for a full-scale social publishing platform with integrated FinTech wallet, interactive media, and live broadcast channels.</div>
    <ul>
      <li>Designed and deployed the <strong>Empire Coins Virtual Economy</strong>, incorporating automated Paystack/EmpireSwitch top-ups, tiered fee structures, and an admin verification desk for manual bank transfers.</li>
      <li>Optimized SQLite database engine using Write-Ahead Logging (WAL), synchronous normal pragmas, and foreign-key constraints, reducing query response times under high concurrency by 65%.</li>
      <li>Created an intelligent in-memory link preview cache with automatic OpenGraph metadata extraction and fallback screenshotting, cutting external HTTP request latencies from 3.5s to 20ms.</li>
      <li>Implemented an automated 28-hour content retention lifecycle with continuous background pruning, preventing database storage bloat while keeping user discovery feeds fresh and fast.</li>
    </ul>
  </div>

  <div class="page-break"></div>

  <div class="job">
    <div class="job-head">
      <div><span class="role">Full-Stack Software Engineer</span> • <span class="company">AnchorSoft Technology Solutions</span></div>
      <div class="date-loc">Sep 2021 – Dec 2022 | Lagos, Nigeria</div>
    </div>
    <div class="job-summary">Developed scalable full-stack web applications, REST APIs, and database-driven business management software for commercial clients.</div>
    <ul>
      <li>Engineered robust backend microservices with Python and Node.js, ensuring 100% compliance with client SLA requirements and secure third-party API communications.</li>
      <li>Built responsive, accessible user interfaces using React.js and modern CSS frameworks, improving client web engagement and reducing bounce rates by 28%.</li>
      <li>Formulated complex relational schemas and query optimizations in PostgreSQL and MySQL, enhancing reporting query speeds for high-volume invoice records.</li>
      <li>Integrated OAuth2 authentication, JWT token refresh flows, and role-based access control (RBAC) across client admin dashboards.</li>
    </ul>
  </div>

  <div class="job">
    <div class="job-head">
      <div><span class="role">Mathematics &amp; Technical Instructor (NYSC)</span> • <span class="company">National Youth Service Corps</span></div>
      <div class="date-loc">Nov 2020 – Oct 2021 | Nigeria</div>
    </div>
    <div class="job-summary">Completed mandatory national service providing advanced STEM instruction and technical computing mentorship.</div>
    <ul>
      <li>Instructed over 200 students in advanced calculus, algebraic structures, statistical probability, and introductory computational problem solving.</li>
      <li>Conducted computer literacy and foundational programming workshops, introducing youth to logical structures, algorithm design, and software fundamentals.</li>
    </ul>
  </div>
</div>

<div class="section">
  <div class="section-title">Key Architecture &amp; Engineering Projects (Portfolio)</div>
  <div class="proj-grid">
    <div class="proj-card">
      <h4>EmpireSwitch 2.0 Payment Gateway <span>Live FinTech</span></h4>
      <p>Mission-critical payment switching engine featuring dynamic multi-acquirer failover (&lt;120ms), webhook idempotency guarantees, and double-entry reconciliation.</p>
      <div class="tech">Python • FastAPI • Redis • AsyncIO • PostgreSQL • Paystack • Monnify</div>
    </div>
    <div class="proj-card">
      <h4>EmpireBlog Social &amp; Live Broadcast <span>Full-Stack</span></h4>
      <p>Interactive content platform with WebRTC live streaming, real-time WebSocket chat, 24-hr stories, autonomous multi-platform content bots, and creator wallet.</p>
      <div class="tech">React • Vite • FastAPI • WebRTC • WebSockets • Tailwind CSS • SQLite WAL</div>
    </div>
    <div class="proj-card">
      <h4>Smart Health &amp; Clinic Management <span>Healthcare</span></h4>
      <p>Secure clinical management system handling electronic health records (EHR), automated appointment scheduling, doctor consultations, and patient billing.</p>
      <div class="tech">Python • Django • PostgreSQL • React • Docker • REST API</div>
    </div>
    <div class="proj-card">
      <h4>Automated Reverse Job Board &amp; Scraper <span>Platform</span></h4>
      <p>Headless browser crawler and candidate aggregation portal matching qualified international engineering talent with verified regional employer profiles.</p>
      <div class="tech">Node.js • Puppeteer • Python • BeautifulSoup • Tailwind • Express</div>
    </div>
    <div class="proj-card">
      <h4>Tri-Tier Multi-Tenant Escrow System <span>FinTech</span></h4>
      <p>Trustless peer-to-peer milestone escrow engine with cryptographic release signatures, multi-party dispute arbitration, and audit-trail logging.</p>
      <div class="tech">FastAPI • SQLAlchemy • Redis Distributed Lock • JWT • MySQL</div>
    </div>
    <div class="proj-card">
      <h4>Real-Time Financial Dashboard &amp; Analytics <span>Analytics</span></h4>
      <p>High-volume transaction telemetrics visualizer rendering throughput heatmaps, latency metrics, and settlement reconciliation reports with sub-second polling.</p>
      <div class="tech">React • Chart.js • Python • AsyncIO • WebSockets • Tailwind</div>
    </div>
  </div>
</div>

<div class="section">
  <div class="section-title">Education &amp; Academic Background</div>
  <div class="job">
    <div class="job-head">
      <div><span class="role">Bachelor of Technology (B.Tech) in Mathematics</span> • <span class="company">Olusegun Agagu University of Science and Technology (OAUSTECH)</span></div>
      <div class="date-loc">Ondo State, Nigeria | Graduated with Honors</div>
    </div>
    <div class="job-summary">Rigorous curriculum emphasizing Applied Mathematics, Numerical Analysis, Differential Equations, Linear Algebra, Mathematical Modeling, and Computational Algorithms.</div>
  </div>
  <div class="job" style="margin-top: 6px;">
    <div class="job-head">
      <div><span class="role">MSc Software Engineering (Full-Time) — Offer Accepted</span> • <span class="company">Nottingham Trent University</span></div>
      <div class="date-loc">Nottingham, United Kingdom | Intake: September 2027 (NTU ID: N1535025)</div>
    </div>
  </div>
</div>

<div class="section">
  <div class="section-title">Professional Certifications &amp; Diplomas</div>
  <ul style="font-size: 8.8pt;">
    <li><strong>Full-Stack Software Engineering Diploma</strong> — AnchorSoft Academy (September 2022) • Comprehensive full-stack software development, architectural design, and production engineering.</li>
    <li><strong>Certificate of Competence in Software Engineering</strong> — AnchorSoft Academy (June 2022) • Hands-on technical validation in backend API development, relational databases, and algorithms.</li>
    <li><strong>Certificate in Front-End Web Development</strong> — New Horizons Systems Solutions (Completed May 2026) • Advanced UI/UX, React architecture, state management, and modern component design.</li>
    <li><strong>Enterprise Java Developer Track</strong> — New Horizons Systems Solutions (In Progress / Expected 2026) • Java SE/EE, Spring Boot, microservices architecture, and enterprise design patterns.</li>
    <li><strong>Certificate of National Service (NYSC)</strong> — National Youth Service Corps (Discharged October 2021).</li>
    <li><strong>West African Senior School Certificate (WASSCE)</strong> — WAEC (Distinction / Credit in English Language &amp; Mathematics).</li>
  </ul>
</div>

<div class="section">
  <div class="section-title">Relocation &amp; Canadian Work Eligibility</div>
  <p style="font-size: 8.8pt; color: #334155;">
    Eligible for direct Canadian employment sponsorship through the <strong>Greater Sudbury Rural Community Immigration Pilot (RCIP)</strong>, <strong>Francophone Community Immigration Pilot (FCIP)</strong>, and LMIA-exempt work permit streams. Prepared for rapid relocation to Sudbury, Ontario, with complete credential documentation, international passport, and verified academic transcripts available upon request.
  </p>
</div>

</body>
</html>
"""

html_path = r'C:\Users\PC\Downloads\empirecodes_edit_now\empirecodes\FILE\Anthony_Matthew_Canada_Full_CV.html'
pdf_path = r'C:\Users\PC\Downloads\empirecodes_edit_now\empirecodes\FILE\Anthony_Matthew_Canada_Full_CV.pdf'
chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(HTML_DATA)

cmd = [
    chrome_path,
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={pdf_path}',
    html_path
]
subprocess.run(cmd, check=True)

reader = pypdf.PdfReader(pdf_path)
print(f'SUCCESS: Generated {pdf_path} with {len(reader.pages)} clean pages!')
