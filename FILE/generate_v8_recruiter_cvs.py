import pathlib
import subprocess
import pypdf

BASE_DIR = pathlib.Path(r"C:\Users\PC\Downloads\empirecodes_edit_now\empirecodes\FILE")
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

ATS_CSS = """
  @page {
    size: letter;
    margin: 11.5mm 13.5mm 11.5mm 13.5mm;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  body {
    font-family: 'Segoe UI', Calibri, -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
    color: #1e293b;
    background: #ffffff;
    margin: 0;
    padding: 0;
    font-size: 9.4pt;
    line-height: 1.38;
  }
  a {
    color: #0369a1;
    text-decoration: none;
    font-weight: 500;
  }
  a:hover {
    text-decoration: underline;
  }

  .header {
    text-align: center;
    border-bottom: 2px solid #0f172a;
    padding-bottom: 8px;
    margin-bottom: 10px;
  }
  .candidate-name {
    font-weight: 800;
    font-size: 20pt;
    letter-spacing: 0.4px;
    color: #0f172a;
    line-height: 1.1;
    margin: 0 0 3px 0;
    text-transform: uppercase;
  }
  .candidate-role {
    font-size: 10.5pt;
    font-weight: 700;
    color: #0284c7;
    margin: 0 0 4px 0;
  }
  .canada-badge {
    display: inline-block;
    background: #f0f9ff;
    border: 1px solid #bae6fd;
    color: #0c4a6e;
    font-size: 8.3pt;
    font-weight: 700;
    padding: 2px 9px;
    border-radius: 4px;
    margin-bottom: 4px;
  }
  .contact-line {
    font-size: 8.6pt;
    color: #334155;
    line-height: 1.4;
  }
  .sep {
    color: #94a3b8;
    margin: 0 5px;
  }

  .section-heading {
    font-size: 10.2pt;
    font-weight: 800;
    color: #0f172a;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    border-bottom: 1.4px solid #0284c7;
    padding-bottom: 2.5px;
    margin-top: 11px;
    margin-bottom: 6px;
  }
  p.summary {
    margin: 0 0 6px 0;
    font-size: 9.35pt;
    line-height: 1.4;
    color: #1e293b;
    text-align: left;
  }

  .skills-grid {
    display: grid;
    grid-template-columns: 145px 1fr;
    gap: 4px 12px;
    margin-bottom: 6px;
  }
  .skill-cat {
    font-weight: 700;
    color: #0f172a;
    font-size: 9pt;
  }
  .skill-vals {
    color: #334155;
    font-size: 9pt;
    line-height: 1.35;
  }

  .role {
    margin-bottom: 9.5px;
  }
  .role-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .role-title {
    font-size: 9.8pt;
    font-weight: 700;
    color: #0f172a;
  }
  .role-dates {
    font-size: 8.8pt;
    font-weight: 700;
    color: #0284c7;
    white-space: nowrap;
  }
  .role-org {
    font-size: 8.8pt;
    color: #475569;
    margin-bottom: 3.5px;
  }
  .role-org strong {
    color: #334155;
    font-weight: 600;
  }

  ul.bullets {
    margin: 0;
    padding-left: 16px;
  }
  ul.bullets li {
    font-size: 9.1pt;
    line-height: 1.37;
    color: #1e293b;
    margin-bottom: 3.2px;
    text-align: left;
  }
  ul.bullets li:last-child {
    margin-bottom: 0;
  }

  .proj-item {
    margin-bottom: 6.5px;
  }
  .proj-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .proj-name {
    font-size: 9.4pt;
    font-weight: 700;
    color: #0f172a;
  }
  .proj-tech {
    font-size: 8.3pt;
    font-weight: 600;
    color: #0369a1;
    white-space: nowrap;
  }
  .proj-desc {
    font-size: 8.95pt;
    line-height: 1.35;
    color: #334155;
    margin-top: 1px;
  }
  .portfolio-note {
    margin-top: 4px;
    margin-bottom: 4px;
    font-size: 8.75pt;
    color: #475569;
    font-style: italic;
  }

  .edu-block {
    margin-bottom: 6px;
  }
  .cert-list {
    margin: 0;
    padding-left: 16px;
  }
  .cert-list li {
    font-size: 8.95pt;
    line-height: 1.36;
    color: #1e293b;
    margin-bottom: 2.5px;
  }

  .page-break {
    page-break-before: always;
    break-before: page;
  }
  .p2-header {
    display: flex;
    justify-content: space-between;
    font-size: 8pt;
    color: #64748b;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 3px;
    margin-bottom: 8px;
  }
"""


def build_v8_html(is_canada: bool) -> str:
    if is_canada:
        title = "Anthony Oluwaseun Matthew — Web & Mobile Software Developer (NOC 21232 TEER 1)"
        canada_line = '<div class="canada-badge">Target NOC: 21232 (TEER 1: Software Developers &amp; Programmers) • Eligible for Global Talent Stream / Remote</div>'
        location = "Lagos, Nigeria (Open to Relocation — Canada / Remote)"
        p2_left = "Anthony Oluwaseun Matthew — Web &amp; Mobile Software Developer (NOC 21232)"
        edu_note = "Second Class Honours (Lower Division) • Mathematics &amp; Operations Research • Verified English Instruction"
    else:
        title = "Anthony Oluwaseun Matthew — Web & Mobile Software Developer CV"
        canada_line = ""
        location = "Lagos, Nigeria (Open to Relocation / Remote)"
        p2_left = "Anthony Oluwaseun Matthew — Web &amp; Mobile Software Developer"
        edu_note = "Second Class Honours (Lower Division) • Focus: Operations Research &amp; Computational Mathematics"

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>{title}</title>
<style>
{ATS_CSS}
</style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <div class="header">
    <h1 class="candidate-name">Anthony Oluwaseun Matthew</h1>
    <div class="candidate-role">Web &amp; Mobile App Software Developer</div>
    {canada_line}
    <div class="contact-line">
      {location}<span class="sep">|</span>
      +234 813 536 2561<span class="sep">|</span>
      <a href="mailto:matthew@empirecodes.com.ng">matthew@empirecodes.com.ng</a>
    </div>
    <div class="contact-line">
      Portfolio: <a href="https://empirecodes.com.ng">empirecodes.com.ng</a><span class="sep">|</span>
      GitHub: <a href="https://github.com/Empirezoom">github.com/Empirezoom</a><span class="sep">|</span>
      LinkedIn: <a href="https://linkedin.com/in/oluwaseun-anthony-3b9a71332">linkedin.com/in/oluwaseun-anthony-3b9a71332</a>
    </div>
  </div>

  <div class="section-heading" style="margin-top: 6px;">Professional Summary</div>
  <p class="summary">
    Full-Stack Web &amp; Mobile App Software Developer with 5+ years of hands-on experience designing, building, and deploying responsive web platforms, cross-platform React Native (Android &amp; iOS) applications, and scalable Python backend APIs. Skilled in React, TypeScript, React Native (Expo), FastAPI, Django REST Framework, PostgreSQL, and third-party payment integrations (Paystack, Flutterwave). Backed by a B.Tech in Mathematics (Operations Research), combining strong problem-solving skills with clean, reliable production software delivery.
  </p>

  <div class="section-heading">Core Technical Skills</div>
  <div class="skills-grid">
    <div class="skill-cat">Web Frontend:</div>
    <div class="skill-vals">React.js, TypeScript, JavaScript (ES6+), Vite, Tailwind CSS, Bootstrap 5, HTML5, CSS3, Responsive UI</div>

    <div class="skill-cat">Mobile Development:</div>
    <div class="skill-vals">React Native, Expo SDK 51, React Navigation, Android APK / EAS Builds, Offline SQLite Sync &amp; PWAs</div>

    <div class="skill-cat">Backend &amp; APIs:</div>
    <div class="skill-vals">Python, Django, Django REST Framework (DRF), FastAPI, REST APIs, WebSockets, WebRTC, Celery, JWT</div>

    <div class="skill-cat">Databases &amp; Payments:</div>
    <div class="skill-vals">PostgreSQL, SQLite, MySQL, Redis, Paystack, Flutterwave, Monnify &amp; HMAC-SHA512 Webhooks</div>

    <div class="skill-cat">Cloud &amp; DevOps:</div>
    <div class="skill-vals">Git &amp; GitHub CI/CD, Docker, AWS (EC2, RDS, S3), Linux Hosting, Nginx &amp; Automated Testing (Pytest)</div>
  </div>

  <div class="section-heading">Professional Experience</div>

  <div class="role">
    <div class="role-top">
      <span class="role-title">Lead Web &amp; Mobile App Developer</span>
      <span class="role-dates">May 2024 – Present</span>
    </div>
    <div class="role-org"><strong>EmpireCodes</strong> &bull; Lagos, Nigeria (Contract &amp; Product Studio)</div>
    <ul class="bullets">
      <li>Architected and launched end-to-end web and mobile applications using React, FastAPI, Django REST Framework, and React Native (Expo), supporting real-time user feeds, chat, live audio/video rooms, and mobile APK distribution.</li>
      <li>Built secure payment and wallet workflows integrating Paystack, Flutterwave, and Monnify with HMAC-SHA512 webhook validation, database row-level locking, and idempotency keys to prevent duplicate charges.</li>
      <li>Designed responsive mobile-first frontends and REST APIs for e-commerce checkouts, escrow trading dashboards, and logistics platforms, improving page speed by up to 20% via Redis caching and SQL indexing.</li>
      <li>Managed production deployments across AWS (EC2, RDS, S3) and shared Linux hosting environments, maintaining SSL security, database backups, and cross-browser mobile compatibility.</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-top">
      <span class="role-title">Frontend Software Developer Intern</span>
      <span class="role-dates">Jan 2026 – May 2026</span>
    </div>
    <div class="role-org"><strong>New Horizons Computer Learning Centers</strong> &bull; UNILAG Akoka Branch, Lagos, Nigeria</div>
    <ul class="bullets">
      <li>Developed reusable, responsive UI components using React.js, TypeScript, Tailwind CSS, and modern ES6+ JavaScript aligned with Figma design specifications.</li>
      <li>Integrated frontend views with backend REST APIs, enforced client-side form validation, and collaborated on feature delivery using Git branch workflows and peer code reviews.</li>
    </ul>
  </div>

  <div class="role" style="margin-bottom: 0;">
    <div class="role-top">
      <span class="role-title">Administrative &amp; Digital Procurement Officer (NYSC National Service)</span>
      <span class="role-dates">Sept 2025 – Sept 2026</span>
    </div>
    <div class="role-org"><strong>Somolu Local Government Council</strong> &bull; Lagos State, Nigeria</div>
    <ul class="bullets">
      <li>Digitized procurement files and contractor records across 50+ registered vendors, cutting document lookup and administrative turnaround time by 40%.</li>
      <li>Prepared formal tender award documentation and applied quantitative cost analysis to support municipal budget allocation; received a Certificate of Recognition for volunteer Summer STEM coaching.</li>
    </ul>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-break"></div>

  <div class="p2-header">
    <span><strong>{p2_left}</strong></span>
    <span>matthew@empirecodes.com.ng &bull; Page 2 of 2</span>
  </div>

  <div class="role">
    <div class="role-top">
      <span class="role-title">Backend Software Engineer &amp; Technical Instructor</span>
      <span class="role-dates">May 2022 – July 2024</span>
    </div>
    <div class="role-org"><strong>AnchorSoft Academy</strong> &bull; Ikeja, Lagos, Nigeria</div>
    <ul class="bullets">
      <li>Engineered production RESTful APIs and relational database schemas with Python, Django, DRF, PostgreSQL, and Redis, resolving ORM query bottlenecks to cut average API response time by 35%.</li>
      <li>Implemented JWT authentication, role-based access control (RBAC), and automated unit tests while mentoring 100+ junior developers in backend API architecture, SQL, and Git workflows.</li>
    </ul>
  </div>

  <div class="role">
    <div class="role-top">
      <span class="role-title">Full-Stack Web Developer</span>
      <span class="role-dates">June 2021 – April 2022</span>
    </div>
    <div class="role-org"><strong>AnchorSoft Academy &amp; Client Web Systems</strong> &bull; Lagos, Nigeria</div>
    <ul class="bullets">
      <li>Built responsive web storefronts, client portals, and administrative dashboards with React.js, JavaScript, Bootstrap, and Django backed by AWS EC2 and RDS PostgreSQL deployments.</li>
      <li>Integrated Paystack online checkout flows and automated email notifications for client web applications.</li>
    </ul>
  </div>

  <div class="section-heading">Selected Web &amp; Mobile Projects</div>

  <div class="proj-item">
    <div class="proj-head">
      <span class="proj-name">EmpireBlog — Social Web &amp; Mobile App (<a href="https://blog.empirecodes.com.ng">blog.empirecodes.com.ng</a>)</span>
      <span class="proj-tech">React 18 • FastAPI • WebRTC • Expo APK</span>
    </div>
    <div class="proj-desc">Full-stack social publishing platform and React Native Android companion featuring real-time WebSocket chat, cross-browser voice notes, live streaming rooms, 24-hour Reels, and Paystack wallet top-ups.</div>
  </div>

  <div class="proj-item">
    <div class="proj-head">
      <span class="proj-name">EmpireSwitch — Payment Router (<a href="https://empirecodes.com.ng/empireswitchv2/">Live Portal</a>)</span>
      <span class="proj-tech">FastAPI • PostgreSQL • Redis • React Native</span>
    </div>
    <div class="proj-desc">Payment orchestration API and mobile companion connecting Paystack, Flutterwave, Monnify, and Interswitch with automatic failover (&lt;120ms), encrypted merchant credential vaults, and webhook signing.</div>
  </div>

  <div class="proj-item">
    <div class="proj-head">
      <span class="proj-name">Montreux &amp; Co. — Luxury E-Commerce Platform (<a href="https://montreux.onrender.com/">montreux.onrender.com</a>)</span>
      <span class="proj-tech">React (Vite) • Django DRF • PostgreSQL • AWS S3</span>
    </div>
    <div class="proj-desc">Decoupled React storefront and Django API handling 1,200+ Paystack checkouts with atomic database inventory locking, zero duplicate debits, and S3 media management.</div>
  </div>

  <div class="proj-item">
    <div class="proj-head">
      <span class="proj-name">BrokersHub &amp; P2PExc — Property &amp; Escrow Web Platforms (<a href="https://brokershub.onrender.com/">Live</a> / <a href="https://p2pexc.online/">p2pexc.online</a>)</span>
      <span class="proj-tech">Django • WebSockets • PostgreSQL • Redis</span>
    </div>
    <div class="proj-desc">High-traffic real estate discovery app tuned with Redis caching (-20% load times, +30% engagement) and a P2P escrow workflow engine cutting order settlement latency by 40%.</div>
  </div>

  <div class="portfolio-note">Additional live builds and engineering case studies are available at <a href="https://empirecodes.com.ng">https://empirecodes.com.ng</a>.</div>

  <div class="section-heading">Education</div>
  <div class="edu-block">
    <div class="role-top">
      <span class="role-title">Bachelor of Technology (B.Tech), Mathematics</span>
      <span class="role-dates">2018 – Nov 2024</span>
    </div>
    <div class="role-org"><strong>Olusegun Agagu University of Science and Technology (OAUSTECH)</strong> &bull; Okitipupa, Nigeria</div>
    <div class="skill-vals">{edu_note}</div>
  </div>

  <div class="section-heading">Certifications &amp; Credentials</div>
  <ul class="cert-list">
    <li><strong>Full-Stack Web Development (Front-End Engineering):</strong> New Horizons Computer Learning Centers, UNILAG Akoka (May 2026)</li>
    <li><strong>Java Object-Oriented Programming Track:</strong> New Horizons Computer Learning Centers, Ikeja (2026 Cohort)</li>
    <li><strong>Full-Stack Web Development (Completion &amp; Competence Certificates):</strong> AnchorSoft Academy, Ikeja (June &amp; Sept 2022)</li>
    <li><strong>Technical Benchmark Assessments:</strong> BairesDev Verified Assessments (Python 3, React, Mobile Java &amp; Data Structures, 2026)</li>
    <li><strong>Certificate of National Service (NYSC):</strong> Federal Republic of Nigeria — Somolu LG Council, Lagos (Sept 2025 – Sept 2026)</li>
  </ul>

</body>
</html>
"""


def build_pdf(html_name: str, pdf_name: str, is_canada: bool) -> int:
    html_path = BASE_DIR / html_name
    pdf_path = BASE_DIR / pdf_name
    html_path.write_text(build_v8_html(is_canada=is_canada), encoding="utf-8")
    subprocess.run([
        CHROME_PATH,
        "--headless=new",
        "--disable-gpu",
        "--run-all-compositor-stages-before-draw",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_path}",
        str(html_path),
    ], check=True)
    r = pypdf.PdfReader(str(pdf_path))
    pages = len(r.pages)
    chars = sum(len((pg.extract_text() or "")) for pg in r.pages)
    print(f"BUILT {pdf_name}: pages={pages}, bytes={pdf_path.stat().st_size}, chars={chars}")
    return pages


if __name__ == "__main__":
    p1 = build_pdf("cv_v8.html", "Anthony_Matthew_CV_v8.pdf", is_canada=False)
    p2 = build_pdf("v8_canada.html", "Anthony_Matthew_Canada_CV_v8.pdf", is_canada=True)
    assert p1 == 2 and p2 == 2, f"Expected exact 2 pages each, got standard={p1}, canada={p2}"
    print("V8_RECRUITER_CVS_OK")
