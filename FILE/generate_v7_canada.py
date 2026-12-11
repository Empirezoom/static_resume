import os
import sys
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
    KeepTogether
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_number(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748B"))
        
        # Header on page 2+
        if self._pageNumber > 1:
            self.drawString(36, 11 * 72 - 24, "Anthony Oluwaseun Matthew — Senior Software Engineer | Resume (NOC 21231/21232)")
            self.setStrokeColor(colors.HexColor("#CBD5E1"))
            self.setLineWidth(0.5)
            self.line(36, 11 * 72 - 27, 8.5 * 72 - 36, 11 * 72 - 27)
            
        # Footer
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(8.5 * 72 - 36, 20, page_text)
        self.drawString(36, 20, "Confidential — Prepared for Canadian Employment & Technical Evaluation")
        self.setStrokeColor(colors.HexColor("#CBD5E1"))
        self.setLineWidth(0.5)
        self.line(36, 28, 8.5 * 72 - 36, 28)
        self.restoreState()

def build_pdf(filename):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=32,
        bottomMargin=34
    )

    PRIMARY = colors.HexColor("#0F172A")    # Deep Slate
    ACCENT = colors.HexColor("#0284C7")     # Canadian Tech Blue
    TEXT_DARK = colors.HexColor("#1E293B")  # Charcoal body
    MUTED = colors.HexColor("#475569")      # Slate gray

    styles = getSampleStyleSheet()

    # Typography styles
    name_style = ParagraphStyle(
        'DocName',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=19,
        leading=23,
        textColor=PRIMARY,
        alignment=TA_CENTER
    )

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13.5,
        textColor=ACCENT,
        alignment=TA_CENTER
    )

    contact_style = ParagraphStyle(
        'DocContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.8,
        textColor=MUTED,
        alignment=TA_CENTER
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=12.5,
        textColor=PRIMARY,
        spaceAfter=1.5,
        textTransform='uppercase'
    )

    body_style = ParagraphStyle(
        'BodyText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.6,
        textColor=TEXT_DARK,
        alignment=TA_JUSTIFY
    )

    bullet_style = ParagraphStyle(
        'BulletItem',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.4,
        textColor=TEXT_DARK,
        leftIndent=11,
        firstLineIndent=-11,
        spaceAfter=2,
        alignment=TA_LEFT
    )

    job_title_style = ParagraphStyle(
        'JobTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12,
        textColor=PRIMARY
    )

    job_date_style = ParagraphStyle(
        'JobDate',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=12,
        textColor=ACCENT,
        alignment=TA_RIGHT
    )

    job_company_style = ParagraphStyle(
        'JobCompany',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=8.5,
        leading=11,
        textColor=MUTED
    )

    skill_category = ParagraphStyle(
        'SkillCategory',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11.2,
        textColor=PRIMARY
    )

    skill_desc = ParagraphStyle(
        'SkillDesc',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.2,
        textColor=TEXT_DARK
    )

    story = []

    # 1. HEADER
    story.append(Paragraph("ANTHONY OLUWASEUN MATTHEW", name_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("Senior Full-Stack & FinTech Software Engineer | NOC 21231 / 21232 (TEER 1)", title_style))
    story.append(Spacer(1, 2.5))
    
    contacts_line = (
        "<b>Relocation Ready</b> (Open to Canada / Remote / Hybrid) • "
        "<b>Call:</b> +234 813 536 2561 • "
        "<b>WhatsApp:</b> +234 817 305 7810<br/>"
        "<b>Email:</b> matthew@empirecodes.com.ng | matthew123224@gmail.com • "
        "<b>Portfolio:</b> <a href='https://empirecodes.com.ng' color='#0284C7'><u>empirecodes.com.ng</u></a> • "
        "<b>GitHub:</b> <a href='https://github.com/Empirezoom' color='#0284C7'><u>github.com/Empirezoom</u></a> • "
        "<b>LinkedIn:</b> <a href='https://linkedin.com/in/anthony-oluwaseun-3b9a71332' color='#0284C7'><u>linkedin.com/in/anthony-oluwaseun-3b9a71332</u></a>"
    )
    story.append(Paragraph(contacts_line, contact_style))
    story.append(Spacer(1, 5))

    def make_section(title_text):
        p = Paragraph(title_text, section_heading)
        hr = HRFlowable(width="100%", thickness=1, color=ACCENT, spaceBefore=2, spaceAfter=4.5)
        return [p, hr]

    # 2. PROFESSIONAL SUMMARY
    story.extend(make_section("Professional Summary"))
    summary_text = (
        "Results-oriented <b>Senior Full-Stack, Mobile, and FinTech Software Engineer</b> with <b>5+ years of production experience</b> "
        "architecting distributed Python microservices (FastAPI, Django REST Framework), scalable cloud infrastructure, and cross-platform "
        "mobile applications (React Native, Expo SDK 51). Built and deployed <b>EmpireSwitch 2.0</b>, an autonomous multi-rail payment router "
        "with sub-120ms failover, PBKDF2-HMAC-SHA256 merchant vaults, and PostgreSQL row-level mutex locking (select_for_update) guaranteeing "
        "double-entry ACID compliance. Holds a Bachelor of Technology in Mathematics (Operations Research & Computational Mathematics) with "
        "formal verification in top-tier algorithmic and system architecture benchmarks (BairesDev Global Talent). Recognized for rigorous engineering standards, "
        "mentorship of 100+ developers, and delivery of production-grade digital systems."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 5))

    # 3. TECHNICAL SKILLS
    story.extend(make_section("Technical Skills & Core Competencies"))
    
    skills_data = [
        [
            Paragraph("Backend & Microservices:", skill_category),
            Paragraph("Python (FastAPI, Django, Django REST Framework), Java (Core OOP & Multithreading), Asynchronous I/O (Asyncio), RESTful API Architecture, WebSockets (Real-Time Pub/Sub), Celery (Distributed Task Queues), Redis (In-Memory Caching & Session Store), ASGI / WSGI Deployment.", skill_desc)
        ],
        [
            Paragraph("FinTech & Payment Systems:", skill_category),
            Paragraph("Multi-Gateway Routing (Paystack, Flutterwave, Monnify, Korapay, Interswitch, Remita), Cryptographic Webhook Security (HMAC-SHA512 verification), Idempotency Key Design, Double-Entry Financial Ledgers, Circuit Breakers & Smart Failover Telemetry.", skill_desc)
        ],
        [
            Paragraph("Mobile & Frontend Web:", skill_category),
            Paragraph("React Native, Expo SDK 51, React Navigation, Offline-First SQLite Sync, EAS Cloud Build, React.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Vite, HTML5, CSS3, Responsive Mobile-First UI/UX.", skill_desc)
        ],
        [
            Paragraph("Databases & Data Integrity:", skill_category),
            Paragraph("PostgreSQL, SQLite, MySQL, Database Normalization, ACID Compliance, Row-Level Mutex Locking (select_for_update for race-condition prevention), Composite Indexing, Query Optimization, Alembic / Django Migrations.", skill_desc)
        ],
        [
            Paragraph("Security & Authentication:", skill_category),
            Paragraph("JWT (JSON Web Tokens), OAuth2, Role-Based Access Control (RBAC), Password Hashing (PBKDF2 / Bcrypt), Multi-Factor Authentication (OTP Email/SMS), Zero-Custody Secret Vaults, CORS & Helmet Security Headers.", skill_desc)
        ],
        [
            Paragraph("DevOps, Cloud & Tooling:", skill_category),
            Paragraph("Docker, Docker Compose, Linux/Unix Shell Scripting (Bash), Nginx Reverse Proxy, AWS (EC2, RDS, S3), Git & GitHub CI/CD, Automated Testing (Pytest, Unittest), BairesDev Top-Tier Global Verified Talent.", skill_desc)
        ]
    ]

    t_skills = Table(skills_data, colWidths=[140, 400])
    t_skills.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 1.2),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1.2),
    ]))
    story.append(t_skills)
    story.append(Spacer(1, 5))

    # 4. PROFESSIONAL EXPERIENCE
    story.extend(make_section("Professional Experience"))

    def make_job_header(title, date_range, company, location):
        t = Table([
            [Paragraph(title, job_title_style), Paragraph(date_range, job_date_style)],
            [Paragraph(f"<b>{company}</b> • {location}", job_company_style), Paragraph("", job_date_style)]
        ], colWidths=[380, 160])
        t.setStyle(TableStyle([
            ('VALIGN', (0,0), (-1,-1), 'TOP'),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
            ('TOPPADDING', (0,0), (-1,-1), 0.5),
            ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
        ]))
        return t

    # Job 1: EmpireCodes Software Studio
    story.append(make_job_header(
        "Lead Full-Stack, Mobile & FinTech Software Engineer",
        "May 2024 – Present",
        "EmpireCodes Software Studio",
        "Lagos, Nigeria (Remote & Enterprise Delivery)"
    ))
    story.append(Spacer(1, 2.5))
    job1_bullets = [
        "Architected and deployed <b>EmpireSwitch 2.0</b> (<a href='https://empirecodes.com.ng/empireswitchv2' color='#0284C7'><u>empirecodes.com.ng/empireswitchv2</u></a>), an autonomous multi-rail FinTech payment router built with FastAPI and telemetry circuit-breakers delivering <b><120ms dynamic failover</b> across Paystack, Flutterwave, Monnify, and Korapay.",
        "Engineered zero-custody PBKDF2-HMAC-SHA256 credential vaults, strict HMAC-SHA512 webhook signature verification, and PostgreSQL row-level locks (<code>select_for_update</code>) to prevent balance race conditions across high-volume transactions.",
        "Built and distributed the <b>EmpireCodes Tri-Tier Mobile Suite</b> (Customer Storefront, Staff Order Scanner, Executive Analytics; 65.7 MB) and <b>EmpireSwitch Companion APK</b> (59.94 MB) using React Native, Expo SDK 51, offline-first SQLite sync, and EAS Cloud Build pipelines.",
        "Designed and maintained 14 production web, mobile, and event-driven automation backends powered by Docker containerization, Redis Pub/Sub, Celery task workers, Nginx reverse proxies, and AWS EC2/RDS/S3 cloud services."
    ]
    for b in job1_bullets:
        story.append(Paragraph(f"• {b}", bullet_style))
    story.append(Spacer(1, 4.5))

    # Job 2: AnchorSoft Academy
    story.append(make_job_header(
        "Backend Software Engineer & Technical Instructor",
        "May 2022 – July 2024",
        "AnchorSoft Academy",
        "Ikeja, Lagos, Nigeria"
    ))
    story.append(Spacer(1, 2.5))
    job2_bullets = [
        "Architected high-throughput RESTful backend APIs utilizing Python, Django, Django REST Framework, PostgreSQL, and Redis caching supporting web portals and mobile clients.",
        "Implemented JWT/OAuth2 token rotation, granular Role-Based Access Control (RBAC), and database indexing strategies that eliminated N+1 query bottlenecks and decreased median endpoint latency by <b>35%</b>.",
        "Delivered technical instruction and guided hands-on labs for <b>100+ engineers</b> in API design, automated testing (Pytest), Git branching workflows, ACID transactions, and containerized Linux server deployment."
    ]
    for b in job2_bullets:
        story.append(Paragraph(f"• {b}", bullet_style))
    story.append(Spacer(1, 4.5))

    # Job 3: Somolu Local Government Council
    story.append(make_job_header(
        "Digital Systems & Procurement Data Officer (Public Service)",
        "Sept 2025 – Sept 2026",
        "Somolu Local Government Council — Municipal Administration",
        "Lagos State, Nigeria"
    ))
    story.append(Spacer(1, 2.5))
    job3_bullets = [
        "Digitized municipal tender evaluation workflows and vendor registry for <b>50+ registered corporate contractors</b>, reducing procurement documentation lookup and audit processing turnaround time by <b>40%</b>.",
        "Formulated Operations Research mathematical allocation and statistical cost models for municipal infrastructure budgeting, ensuring audited capital efficiency and receiving a formal <b>Certificate of Recognition</b> for civic leadership."
    ]
    for b in job3_bullets:
        story.append(Paragraph(f"• {b}", bullet_style))
    story.append(Spacer(1, 4.5))

    # Job 4: Full-Stack Web Developer (AnchorSoft Systems)
    story.append(make_job_header(
        "Full-Stack Web Developer",
        "June 2021 – April 2022",
        "AnchorSoft Academy & Production Systems",
        "Lagos, Nigeria"
    ))
    story.append(Spacer(1, 2.5))
    job4_bullets = [
        "Developed responsive e-commerce web applications, service booking portals, and administrative dashboards using React.js, JavaScript (ES6+), HTML5, Tailwind CSS, Bootstrap 5, and Python Django.",
        "Integrated multi-currency payment checkout flows with real-time webhook callback verification and transactional email notifications; managed production AWS EC2 and RDS instances."
    ]
    for b in job4_bullets:
        story.append(Paragraph(f"• {b}", bullet_style))
    story.append(Spacer(1, 5))

    # 5. FEATURED PRODUCTION SYSTEMS
    story.extend(make_section("Featured Production Systems & Architecture"))
    systems = [
        "<b>EmpireSwitch 2.0 Orchestrator</b> (<i>FastAPI, PostgreSQL, Redis, React Native</i>): Real-time payment switching engine with automated circuit-breakers, multi-channel payment routing (Cards, USSD, Bank Transfers), and signed APK mobile dashboard.",
        "<b>EmpireCodes Tri-Tier Mobile Suite</b> (<i>React Native, Expo SDK 51, Django DRF</i>): Triple-APK unified commerce suite with offline SQLite synchronization, role-gated endpoints, and instant receipt printing.",
        "<b>Brokerage Hub & Montreux E-Commerce</b> (<i>React + Vite, Django REST Framework, PostgreSQL, Redis</i>): High-traffic property listing and retail platforms; applied composite indexing and caching to cut page load speeds by <b>20%</b> and boost user retention by <b>30%</b>.",
        "<b>P2PEXC Escrow Platform</b> (<i>Django DRF, WebSockets, Celery</i>): Peer-to-peer digital transaction portal with atomic trade escrow locks, multi-currency wallets, and automated dispute resolution state machines."
    ]
    for s in systems:
        story.append(Paragraph(f"• {s}", bullet_style))
    story.append(Spacer(1, 5))

    # 6. EDUCATION
    story.extend(make_section("Education & Academic Background"))
    t_edu = Table([
        [
            Paragraph("<b>Bachelor of Technology (B.Tech) in Mathematics</b><br/><i>Specialization: Operations Research & Computational Mathematics</i><br/>Olusegun Agagu University of Science and Technology (OAUSTECH), Okitipupa, Nigeria", body_style),
            Paragraph("<b>Nov 2024</b><br/><i>ECA Equivalency Ready</i>", job_date_style)
        ]
    ], colWidths=[420, 120])
    t_edu.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 1),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1),
    ]))
    story.append(t_edu)
    story.append(Paragraph("<b>Relevant Coursework:</b> Linear Optimization, Graph Theory, Algorithm Complexity Analysis, Numerical Analysis, Mathematical Modeling, Discrete Mathematics.", bullet_style))
    story.append(Spacer(1, 5))

    # 7. CERTIFICATIONS & BENCHMARKS
    story.extend(make_section("Certifications, Industry Benchmarks & Honors"))
    certs = [
        "<b>BairesDev Verified Global Engineering Benchmark — Top-Tier Global Talent</b> (Passed 15 technical evaluations across Python, React, Algorithms, Data Structures, and Software Architecture) — 2026",
        "<b>Certificate of Competence — Full-Stack Engineering & RESTful API Systems</b> — AnchorSoft Academy, Ikeja, Lagos (Awarded after rigorous practical engineering examinations in database-backed web architectures, REST APIs, and auth workflows) — June 2022",
        "<b>Certificate of Completion — Full-Stack Web Development (Python, Django & DRF)</b> — AnchorSoft Academy, Ikeja, Lagos (Awarded upon completion of end-to-end training in Python, Django, DRF, PostgreSQL schemas, and cloud deployment) — Sept 2022",
        "<b>Certificate of National Service (NYSC)</b> — Federal Republic of Nigeria (State Code: LA/25B/9969) — Sept 2025 – Sept 2026",
        "<b>Full-Stack Web Development (Frontend Engineering Specialization)</b> — New Horizons Computer Learning Centers (UNILAG Branch, Lagos) — 2026",
        "<b>Java & Object-Oriented Software Engineering Track (In Progress / Expected 2026)</b> — New Horizons Computer Learning Centers (Ikeja Branch, Lagos) — Focus on Core OOP, multithreading, and core data structures",
        "<b>Civic STEM & Mathematics Volunteer Recognition Award</b> — Somolu Local Government Council — Sept 2025",
        "<b>Certificate of Recognition — Certified Worker Leadership & Stewardship</b> (Cert No. 8773045) — RCCG Lagos Province 124 (Effective 2021, Presented Oct 2026)"
    ]
    for c in certs:
        story.append(Paragraph(f"• {c}", bullet_style))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Successfully generated standard Canadian resume at: {filename}")

if __name__ == "__main__":
    out_dir = r"C:\Users\PC\Downloads\empirecodes_edit_now\empirecodes\FILE"
    os.makedirs(out_dir, exist_ok=True)
    pdf_path = os.path.join(out_dir, "Anthony_Matthew_v7_canada.pdf")
    build_pdf(pdf_path)
