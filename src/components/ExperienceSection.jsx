export default function ExperienceSection() {
  return (
    <>
<section id="experience" className="section section-tight">
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow"><i className="fas fa-briefcase"></i> Work History &bull; June 2021 &ndash; Present</div>
            <h2 className="section-title">Work Experience &amp; Technical Skills</h2>
            <p className="section-sub">Hands-on delivery across payment systems, mobile apps, software instruction for 100+ students, and public-sector digital operations in Lagos, Nigeria.</p>
          </div>
          <a href="FILE/Anthony_Matthew_CV_v7.pdf" download className="btn btn-gold btn-sm"><i className="fas fa-file-pdf"></i> Download Full CV (PDF)</a>
        </div>

        {/* Founder Executive Portrait Spotlight */}
        <div className="founder-spotlight-card sr-reveal" id="founder-spotlight" itemscope itemtype="https://schema.org/Person" itemid="https://empirecodes.com.ng/#about">
          <div className="founder-portrait-frame">
            <figure style={{margin: "0", width: "100%", height: "100%", display: "block"}} itemprop="image" itemscope itemtype="https://schema.org/ImageObject">
              <img src="vendor/art/founder-portrait.jpg" width="771" height="1024" itemprop="contentUrl" alt="Anthony Oluwaseun Matthew — Founder of EmpireCodes, Senior Full-Stack Web, Android/iOS Mobile & FinTech Engineer in Lagos, Nigeria" />
              <meta itemprop="url" content="https://empirecodes.com.ng/vendor/art/founder-portrait.jpg" />
              <meta itemprop="width" content="771" />
              <meta itemprop="height" content="1024" />
              <figcaption className="sr-only" itemprop="caption">Official portrait of Anthony Oluwaseun Matthew, Founder and Principal Software Architect of EmpireCodes</figcaption>
            </figure>
            <span className="aperture-reticle" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <div className="founder-portrait-badge">
              <span className="pulse-dot" style={{width: "6px", height: "6px"}}></span>{" "}<span>LAGOS &bull; OPEN TO WORK</span>
            </div>
          </div>
          <div>
            <div className="eyebrow is-cyan" style={{marginBottom: "6px"}}><i className="fas fa-user-tie"></i> <span itemprop="jobTitle">Principal Engineer &amp; Founder Profile</span></div>
            <h3 style={{fontSize: "1.35rem", margin: "0 0 8px"}} itemprop="name">Anthony Oluwaseun Matthew</h3>
            <meta itemprop="url" content="https://empirecodes.com.ng/" />
            <meta itemprop="email" content="contact@empirecodes.com.ng" />
            <p style={{fontSize: "0.86rem", color: "var(--text-soft)", margin: "0 0 12px", lineHeight: "1.65"}} itemprop="description">
              Mathematics graduate (B.Tech in Operations Research, OAUSTECH) combining mathematical optimization with practical full-stack software engineering. Over 5 years building production Python APIs (<strong>FastAPI</strong> &amp; <strong>Django DRF</strong>), <strong>React Native</strong> Android applications, and instant payment routers in Lagos, Nigeria &mdash; plus training 100+ developers at AnchorSoft Academy and modernizing public procurement systems during NYSC service.
            </p>
            <div style={{display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px"}}>
              <span className="pill emerald"><i className="fas fa-map-marker-alt"></i> <span itemprop="homeLocation" itemscope itemtype="https://schema.org/Place"><span itemprop="name">Somolu, Lagos &bull; Remote</span></span></span>{" "}<span className="pill cyan"><i className="fas fa-graduation-cap"></i> <span itemprop="alumniOf" itemscope itemtype="https://schema.org/CollegeOrUniversity"><span itemprop="name">B.Tech Mathematics (OAUSTECH, GPA 3.21)</span></span></span>{" "}<span className="pill gold"><i className="fas fa-award"></i> NYSC LA/25B/9969</span>
            </div>
            <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
              <button type="button" onClick={(e) => { window.toggleFounderSpeechPlay?.() }} className="btn btn-cyan btn-sm"><i className="fas fa-play"></i> Play Intro Speech (1:46)</button>
              <a href="#contact" className="btn btn-emerald btn-sm"><i className="fas fa-handshake"></i> Hire / Book Discovery</a>{" "}<a href="FILE/Anthony_Matthew_CV_v7.pdf" download className="btn btn-sm"><i className="fas fa-download"></i> View CV PDF</a>{" "}<a href="https://github.com/Empirezoom" target="_blank" rel="noopener" itemprop="sameAs" className="social-pill-btn is-gh"><i className="fab fa-github"></i> GitHub</a>{" "}<a href="https://linkedin.com/in/anthony-oluwaseun-3b9a71332/" target="_blank" rel="noopener" itemprop="sameAs" className="social-pill-btn is-li"><i className="fab fa-linkedin" style={{color: "#0a66c2"}}></i> LinkedIn</a>{" "}<a href="https://www.facebook.com/profile.php?id=61595900098151" target="_blank" rel="noopener" itemprop="sameAs" className="social-pill-btn is-fb"><i className="fab fa-facebook" style={{color: "#1877f2"}}></i> Facebook</a>{" "}<a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" itemprop="sameAs" className="social-pill-btn is-tt"><i className="fab fa-tiktok"></i> TikTok</a>{" "}<a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" itemprop="sameAs" className="social-pill-btn is-tg"><i className="fab fa-telegram" style={{color: "#2aabee"}}></i> @empirecodes_bot</a>
            </div>
          </div>

          <div id="founder-speech-wrap" className="founder-speech-wrap">
            <canvas id="speech-resonance-canvas" className="speech-resonance-canvas" aria-hidden="true"></canvas>
            <div className="speech-bezel-shell">
              <div className="speech-video-stage">
                <div className="speech-top-badge">
                  <span className="speech-chip"><i className="fas fa-wave-square" style={{color: "#34d399"}}></i> INTRO SPEECH</span>{" "}<span className="speech-chip">01:46</span>
                </div>
                <video id="founder-speech-video" src="FILE/empirecodes_speech.mp4" poster="vendor/art/founder-portrait.jpg" controls playsInline preload="metadata">
                  <source src="FILE/empirecodes_speech.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
            <div id="speech-eq-bars" className="speech-eq-bars" aria-hidden="true">
              <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>{" "}<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>{" "}<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
            </div>
            <div className="speech-ctrl-row">
              <button type="button" id="speech-play-toggle" onClick={(e) => { window.toggleFounderSpeechPlay?.() }} className="btn btn-emerald btn-sm" style={{flex: "1", fontSize: "0.72rem", padding: "6px 10px"}}>
                <i className="fas fa-play"></i> Play Speech
              </button>
              <button type="button" onClick={(e) => { window.openSpeechModal?.() }} className="btn btn-cyan btn-sm" style={{fontSize: "0.72rem", padding: "6px 10px"}} aria-label="Expand Introduction Speech Cinema Modal">
                <i className="fas fa-expand"></i> Cinema
              </button>
            </div>
          </div>
        </div>

        <div className="timeline-stack">
          <article className="timeline-item is-active sr-reveal">
            <div className="timeline-top">
              <div>
                <div className="timeline-role">Founder &amp; Lead Full-Stack Web, Mobile &amp; Fintech Engineer</div>
                <div className="timeline-org">EmpireCodes &bull; Lagos, Nigeria / Remote</div>
              </div>
              <span className="timeline-period">2021 &ndash; PRESENT</span>
            </div>
            <ul className="timeline-bullets">
              <li>Designed and built <strong>EmpireSwitch 2.0</strong> in Python &amp; FastAPI &mdash; an automated multi-gateway payment router with sub-120ms failover across Paystack, Flutterwave, Interswitch, and Monnify.</li>
              <li>Built and released signed Android APKs for both <strong>EmpireCodes Tri-Tier Mobile Suite</strong> (Customer Storefront, Staff Barcode Ops, Executive View &mdash; 65.7 MB) and <strong>EmpireSwitch Companion</strong> (59.94 MB) using React Native &amp; Expo SDK 51.</li>
              <li>Delivered <strong>15 live production platforms</strong> including Colony AI Project Manager, EmpireBlog, Montreux &amp; Co. storefront, P2PEXC escrow platform, and the <code>@empirecodes_bot</code> Telegram assistant using Python Asyncio, FastAPI, Django DRF, React, PostgreSQL, and AWS.</li>
            </ul>
            <div className="timeline-impact">
              <span className="timeline-kpi">15 Live Platforms</span>{" "}<span className="timeline-kpi">2 Signed Android APKs</span>{" "}<span className="timeline-kpi">&lt;120ms Payment Failover</span>{" "}<span className="timeline-kpi">38+ 5-Star Client Reviews</span>
            </div>
          </article>

          <article className="timeline-item is-active sr-reveal">
            <div className="timeline-top">
              <div>
                <div className="timeline-role">Procurement &amp; Administrative Support Officer (NYSC)</div>
                <div className="timeline-org">Somolu Local Government Council &bull; Lagos State (State Code: LA/25B/9969)</div>
              </div>
              <span className="timeline-period">SEPT 2025 &ndash; SEPT 2026</span>
            </div>
            <ul className="timeline-bullets">
              <li>Prepared formal <strong>Letters of Award</strong>, Notifications of Award, tender documentation, and evaluation decision summaries across multi-million Naira local government development contracts.</li>
              <li>Digitized contractor records across <strong>50+ registered vendors</strong>, replacing manual paper filing and cutting document lookup time by <strong>40%</strong>.</li>
              <li>Applied <strong>Operations Research</strong> and statistical cost modeling to support cleaner project budget planning across public infrastructure tenders.</li>
              <li>Received an official <strong>Certificate of Recognition</strong> for volunteer teaching leadership at the 2025 Somolu Local Government Educational Summer Coaching program.</li>
            </ul>
            <div className="timeline-impact">
              <span className="timeline-kpi">50+ Contractors Digitized</span>{" "}<span className="timeline-kpi">40% Faster Retrieval</span>{" "}<span className="timeline-kpi">Volunteer Leadership Award</span>
            </div>
            <div className="timeline-actions">
              <span className="pill emerald">NYSC Verified: LA/25B/9969</span>{" "}<a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" className="btn btn-sm" style={{padding: "5px 11px", fontSize: "0.72rem"}}><i className="fab fa-tiktok" style={{color: "var(--cyan)"}}></i> @empirecodes.com.ng</a>
            </div>
          </article>

          <article className="timeline-item sr-reveal">
            <div className="timeline-top">
              <div>
                <div className="timeline-role">Frontend Developer Intern</div>
                <div className="timeline-org">New Horizons Computer Learning Centers &bull; UNILAG, Akoka, Lagos</div>
              </div>
              <span className="timeline-period">JAN 2026 &ndash; MAY 2026</span>
            </div>
            <ul className="timeline-bullets">
              <li>Built responsive, accessible web user interfaces using <strong>React.js, TypeScript, Tailwind CSS, and modern JavaScript (ES6+)</strong> alongside formal full-stack training.</li>
              <li>Turned complex Figma UI/UX designs into clean, reusable component libraries connected to live REST APIs with strict input validation and Git version control.</li>
            </ul>
            <div className="timeline-impact">
              <span className="timeline-kpi">React.js &bull; TypeScript &bull; Tailwind</span>{" "}<span className="timeline-kpi">Component Libraries &amp; REST APIs</span>
            </div>
          </article>

          <article className="timeline-item sr-reveal">
            <div className="timeline-top">
              <div>
                <div className="timeline-role">Backend Developer &amp; Technical Instructor</div>
                <div className="timeline-org">AnchorSoft Academy &bull; Ikeja, Lagos</div>
              </div>
              <span className="timeline-period">MAY 2022 &ndash; JULY 2024</span>
            </div>
            <ul className="timeline-bullets">
              <li>Designed and maintained secure backend APIs in <strong>Python, Django, Django REST Framework, and PostgreSQL</strong> for client web and mobile products.</li>
              <li>Implemented clean REST endpoints with JWT token authentication, role permissions, query optimization, and strict request validation.</li>
              <li>Mentored and taught <strong>100+ students</strong> in practical software engineering, database normalization, API security, and background task automation.</li>
            </ul>
            <div className="timeline-impact">
              <span className="timeline-kpi">100+ Students Mentored</span>{" "}<span className="timeline-kpi">Django DRF + PostgreSQL APIs</span>
            </div>
          </article>

          <article className="timeline-item sr-reveal">
            <div className="timeline-top">
              <div>
                <div className="timeline-role">Full-Stack Web Developer</div>
                <div className="timeline-org">AnchorSoft Academy &amp; Production Client Systems &bull; Lagos</div>
              </div>
              <span className="timeline-period">JUNE 2021 &ndash; APRIL 2022</span>
            </div>
            <ul className="timeline-bullets">
              <li>Built mobile-friendly business websites, booking tools, and e-commerce portals using modern HTML5, CSS3, JavaScript, Bootstrap, and Django.</li>
              <li>Integrated <strong>Paystack payment gateways</strong> with safe database transaction updates and webhook verification to prevent double billing.</li>
              <li>Set up and managed production cloud databases on <strong>AWS RDS</strong> and web servers on <strong>AWS EC2</strong> with SSL security.</li>
            </ul>
            <div className="timeline-impact">
              <span className="timeline-kpi">Paystack Checkout &amp; Webhooks</span>{" "}<span className="timeline-kpi">AWS EC2 &amp; RDS Cloud</span>
            </div>
          </article>
        </div>

        {/* CORE TECHNICAL STACK MATRIX + GITHUB SOURCE PROOF */}
        <div className="skills-section-head sr-reveal">
          <div>
            <div className="eyebrow" style={{marginBottom: "4px"}}><i className="fas fa-layer-group"></i> Complete Engineering Stack</div>
            <h3 style={{margin: "0", fontSize: "1.18rem"}}>Full-Stack, FinTech, Mobile &amp; Applied Mathematics</h3>
          </div>
          <span className="pill emerald">8 Specialized Domains</span>
        </div>

        <div id="skills" className="skills-grid">
          <div className="skill-group-card sr-reveal">
            <div className="skill-group-head"><i className="fas fa-server"></i> Backend &amp; API Architecture</div>
            <p className="skill-group-summary">Python (Django, Django REST Framework, FastAPI), Java, RESTful API Design &amp; Integration, WebSockets, Microservices Architecture, Celery (Asynchronous Task Queues), Redis (Caching &amp; Pub/Sub), WSGI / ASGI Deployment.</p>
            <div className="skill-tags">
              <span className="skill-tag stack-chip"><img src="vendor/icons/python.svg" alt="Python" width="15" height="15" /> Python</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/django.svg" alt="Django" width="15" height="15" /> Django &amp; DRF</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/fastapi.svg" alt="FastAPI" width="15" height="15" /> FastAPI</span>{" "}<span className="skill-tag">Java</span>{" "}<span className="skill-tag">REST &amp; WebSockets</span>{" "}<span className="skill-tag">Microservices</span>{" "}<span className="skill-tag">Celery Queues</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/redis.svg" alt="Redis" width="15" height="15" /> Redis Pub/Sub</span>{" "}<span className="skill-tag">WSGI / ASGI</span>
            </div>
          </div>

          <div className="skill-group-card sr-reveal">
            <div className="skill-group-head" style={{color: "var(--cyan)"}}><i className="fas fa-random"></i> FinTech &amp; Payment Systems</div>
            <p className="skill-group-summary">Multi-Gateway Payment Routing (Paystack, Flutterwave, Monnify, Korapay), Cryptographic Webhook Security (HMAC-SHA512 verification), Idempotent Transaction Design, Double-Entry Financial Ledgers, Circuit Breakers &amp; Smart Failover.</p>
            <div className="skill-tags">
              <span className="skill-tag">Paystack</span>{" "}<span className="skill-tag">Flutterwave</span>{" "}<span className="skill-tag">Monnify &amp; Korapay</span>{" "}<span className="skill-tag">HMAC-SHA512</span>{" "}<span className="skill-tag">Idempotent TXs</span>{" "}<span className="skill-tag">Double-Entry Ledgers</span>{" "}<span className="skill-tag">Circuit Breakers</span>
            </div>
          </div>

          <div className="skill-group-card sr-reveal">
            <div className="skill-group-head"><i className="fas fa-mobile-alt"></i> Mobile Engineering</div>
            <p className="skill-group-summary">React Native, Expo (SDK 51), React Navigation, Cross-Platform Android &amp; iOS Development, Offline-First Architecture (SQLite &amp; AsyncStorage), EAS Cloud Build, Over-the-Air (OTA) Updates.</p>
            <div className="skill-tags">
              <span className="skill-tag stack-chip"><img src="vendor/icons/react.svg" alt="React Native" width="15" height="15" /> React Native</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/android.svg" alt="Android & Expo" width="15" height="15" /> Expo SDK 51</span>{" "}<span className="skill-tag">React Navigation</span>{" "}<span className="skill-tag">Android &amp; iOS</span>{" "}<span className="skill-tag">SQLite &amp; AsyncStorage</span>{" "}<span className="skill-tag">EAS Cloud Build</span>{" "}<span className="skill-tag">OTA Updates</span>
            </div>
          </div>

          <div className="skill-group-card sr-reveal">
            <div className="skill-group-head" style={{color: "var(--cyan)"}}><i className="fas fa-code"></i> Frontend Web Development</div>
            <p className="skill-group-summary">React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap 5, Vite, Responsive Mobile-First UI/UX Design.</p>
            <div className="skill-tags">
              <span className="skill-tag stack-chip"><img src="vendor/icons/react.svg" alt="React.js" width="15" height="15" /> React.js</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/typescript.svg" alt="TypeScript" width="15" height="15" /> TypeScript</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/javascript.svg" alt="JavaScript" width="15" height="15" /> JavaScript ES6+</span>{" "}<span className="skill-tag">HTML5 &amp; CSS3</span>{" "}<span className="skill-tag">Tailwind CSS</span>{" "}<span className="skill-tag">Bootstrap 5</span>{" "}<span className="skill-tag">Vite</span>{" "}<span className="skill-tag">Mobile-First UI/UX</span>
            </div>
          </div>

          <div className="skill-group-card sr-reveal">
            <div className="skill-group-head" style={{color: "var(--gold-soft)"}}><i className="fas fa-database"></i> Databases &amp; Data Integrity</div>
            <p className="skill-group-summary">PostgreSQL, SQLite, MySQL, ACID Compliance, Row-Level Mutex Locking (select_for_update for race-condition prevention), Schema Design &amp; Query Optimization.</p>
            <div className="skill-tags">
              <span className="skill-tag stack-chip"><img src="vendor/icons/postgresql.svg" alt="PostgreSQL" width="15" height="15" /> PostgreSQL</span>{" "}<span className="skill-tag">SQLite</span>{" "}<span className="skill-tag">MySQL</span>{" "}<span className="skill-tag">ACID Compliance</span>{" "}<span className="skill-tag">select_for_update</span>{" "}<span className="skill-tag">Query Optimization</span>
            </div>
          </div>

          <div className="skill-group-card sr-reveal">
            <div className="skill-group-head" style={{color: "#fb7185"}}><i className="fas fa-shield-alt"></i> Authentication &amp; Security</div>
            <p className="skill-group-summary">JWT (JSON Web Tokens), OAuth2, Role-Based Access Control (RBAC), Password Hashing (PBKDF2/Bcrypt), Multi-Factor &amp; OTP Verification (Email/SMS).</p>
            <div className="skill-tags">
              <span className="skill-tag">JWT</span>{" "}<span className="skill-tag">OAuth2</span>{" "}<span className="skill-tag">RBAC</span>{" "}<span className="skill-tag">PBKDF2 / Bcrypt</span>{" "}<span className="skill-tag">MFA &amp; Email/SMS OTP</span>
            </div>
          </div>

          <div className="skill-group-card sr-reveal">
            <div className="skill-group-head" style={{color: "#c084fc"}}><i className="fas fa-cloud"></i> DevOps, Cloud &amp; Infrastructure</div>
            <p className="skill-group-summary">Docker, Docker Compose, Linux/Unix Shell Scripting, cPanel / Passenger Administration, Git / GitHub Version Control, CI/CD Pipelines, AWS (EC2, S3), Render, Railway.</p>
            <div className="skill-tags">
              <span className="skill-tag">Docker &amp; Compose</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/linux.svg" alt="Linux" width="15" height="15" /> Linux / Shell</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/nginx.svg" alt="Nginx" width="15" height="15" /> cPanel / Passenger / Nginx</span>{" "}<span className="skill-tag">Git / GitHub CI/CD</span>{" "}<span className="skill-tag stack-chip"><img src="vendor/icons/aws.svg" alt="AWS" width="18" height="15" /> AWS EC2 &amp; S3</span>{" "}<span className="skill-tag">Render &amp; Railway</span>
            </div>
          </div>

          <div className="skill-group-card sr-reveal">
            <div className="skill-group-head" style={{color: "var(--gold-soft)"}}><i className="fas fa-square-root-alt"></i> Applied Mathematics &amp; Computation</div>
            <p className="skill-group-summary">Operations Research, Linear Optimization, Computational Modeling, Graph Theory, Algorithm Analysis &amp; Performance Profiling.</p>
            <div className="skill-tags">
              <span className="skill-tag">Operations Research</span>{" "}<span className="skill-tag">Linear Optimization</span>{" "}<span className="skill-tag">Computational Modeling</span>{" "}<span className="skill-tag">Graph Theory</span>{" "}<span className="skill-tag">Algorithm Profiling</span>
            </div>
          </div>
        </div>

        <div className="card sr-reveal" style={{marginTop: "18px", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px"}}>
          <div style={{fontSize: "0.82rem", color: "var(--text-soft)"}}>
            <strong style={{color: "var(--text)"}}><i className="fab fa-github" style={{color: "var(--emerald-bright)"}}></i> Open-Source Repositories (26 Public Projects):</strong>{" "}Explore live source code across{" "}<a href="https://github.com/Empirezoom/empireswitch" target="_blank" rel="noopener" style={{color: "var(--cyan)"}}>empireswitch</a>,{" "}<a href="https://github.com/Empirezoom/empirecodes_mobile_app" target="_blank" rel="noopener" style={{color: "var(--emerald-bright)"}}>empirecodes_mobile_app</a>,{" "}<a href="https://github.com/Empirezoom/empirecodes_backend_DRF" target="_blank" rel="noopener" style={{color: "var(--emerald-bright)"}}>empirecodes_backend_DRF</a>,
            and <a href="https://github.com/Empirezoom/empirecodes_staff_admin_app" target="_blank" rel="noopener" style={{color: "var(--gold-soft)"}}>empirecodes_staff_admin_app</a>.
          </div>
          <a href="https://github.com/Empirezoom" target="_blank" rel="noopener" className="btn btn-sm"><i className="fab fa-github"></i> github.com/Empirezoom</a>
        </div>
      </div>
    </section>
    </>
  );
}
