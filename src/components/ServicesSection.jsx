export default function ServicesSection() {
  return (
    <>
<section id="services" className="section section-tight">
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow is-cyan"><i className="fas fa-cubes"></i> Capabilities &amp; Engineering Methodology</div>
            <h2 className="section-title">What I Engineer for Engineering Teams &amp; Founders</h2>
            <p className="section-sub">End-to-end delivery spanning React Native mobile apps, ACID-compliant payment APIs, full-stack web applications, and cloud infrastructure &mdash; backed by Operations Research mathematics.</p>
          </div>
          <a href="#contact" className="btn btn-emerald btn-sm"><i className="fas fa-paper-plane"></i> Scope a Sprint</a>
        </div>

        <div className="services-grid">
          <div className="service-card sr-reveal">
            <span className="srv-num">01 // MOBILE SYSTEMS</span>
            <div className="service-icon"><i className="fas fa-mobile-alt"></i></div>
            <h3>Cross-Platform Mobile Engineering</h3>
            <p>Production React Native &amp; Expo SDK 51 Android/iOS applications with native haptics, camera barcode scanners, SecureStore token vaults, and offline-first sync queues.</p>
            <div className="service-meta">STACK: React Native &bull; Expo SDK 51 &bull; AsyncStorage &bull; APK Release</div>
          </div>

          <div className="service-card sr-reveal">
            <span className="srv-num">02 // FINTECH RAILS</span>
            <div className="service-icon is-cyan"><i className="fas fa-shield-alt"></i></div>
            <h3>Payment Orchestration &amp; Ledger APIs</h3>
            <p>Non-custodial payment routing (EmpireSwitch 2.0), HMAC-SHA512 webhook verification, PBKDF2-SHA256 merchant vaults, and atomic <code>SELECT ... FOR UPDATE</code> settlement ledgers.</p>
            <div className="service-meta">STACK: FastAPI &bull; Django DRF &bull; Paystack &bull; Flutterwave &bull; Monnify</div>
          </div>

          <div className="service-card sr-reveal">
            <span className="srv-num">03 // BACKEND APIS</span>
            <div className="service-icon is-gold"><i className="fas fa-server"></i></div>
            <h3>Custom Backends &amp; REST Infrastructure</h3>
            <p>High-concurrency Python backends with JWT/RBAC permissions, staff logistics dispatch endpoints, waybill state machines, and PostgreSQL/MySQL query tuning.</p>
            <div className="service-meta">STACK: Python 3 &bull; Django REST &bull; FastAPI &bull; PostgreSQL</div>
          </div>

          <div className="service-card sr-reveal">
            <span className="srv-num">04 // WEB &amp; COMMERCE</span>
            <div className="service-icon is-cyan"><i className="fas fa-laptop-code"></i></div>
            <h3>Full-Stack Web &amp; Commerce Systems</h3>
            <p>Responsive React, TypeScript, and Vite frontends covering hospitality booking engines, luxury e-commerce checkouts, editorial CMS platforms, and admin consoles.</p>
            <div className="service-meta">STACK: React &bull; TypeScript &bull; Vite &bull; JavaScript ES2024</div>
          </div>

          <div className="service-card sr-reveal">
            <span className="srv-num">05 // CLOUD &amp; EDGE OPS</span>
            <div className="service-icon"><i className="fas fa-cloud-upload-alt"></i></div>
            <h3>Cloud Deployment &amp; Production Ops</h3>
            <p>Linux VPS/EC2 provisioning, AWS RDS/S3 media pipelines, HostCreed cPanel/Passenger WSGI hosting, SSL hardening, and edge routing for Nigerian 3G/4G resilience.</p>
            <div className="service-meta">STACK: AWS EC2 / RDS / S3 &bull; HostCreed &bull; Nginx &bull; Linux</div>
          </div>

          <div className="service-card sr-reveal">
            <span className="srv-num">06 // OPTIMIZATION &amp; AI</span>
            <div className="service-icon is-gold"><i className="fas fa-square-root-alt"></i></div>
            <h3>Operations Research &amp; AI Tooling</h3>
            <p>Quantitative resource allocation via linear programming (Simplex), statistical process control, and automated AI secretary triage bots for client onboarding.</p>
            <div className="service-meta">STACK: Operations Research &bull; Simplex LP &bull; Telegram Bot API</div>
          </div>
        </div>

        <div id="workflow" className="workflow-panel sr-reveal">
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "14px", flexWrap: "wrap"}}>
            <div>
              <div className="eyebrow"><i className="fas fa-project-diagram"></i> The Architect&rsquo;s Delivery Workflow</div>
              <h3 style={{fontSize: "1.2rem"}}>From Scoping to Hardened Production in Four Deterministic Phases</h3>
            </div>
            <span className="pill emerald">Agile &bull; Colony Workspace Synced</span>
          </div>

          <div className="workflow-grid">
            <div className="workflow-step">
              <div className="workflow-step-num">01 &bull; STRATEGY &amp; COLONY SYNC</div>
              <h4>Sprint Scoping &amp; Domain Map</h4>
              <p>Align business constraints, user personas, and acceptance criteria on <code>empirecodes.colonyapp.ai</code> before writing schema migrations.</p>
            </div>
            <div className="workflow-step">
              <div className="workflow-step-num">02 &bull; ARCHITECT &amp; MATH</div>
              <h4>Schema, ACID &amp; OR Modeling</h4>
              <p>Design relational ERDs, idempotency locks, failover weight vectors, and API contracts engineered to reject race conditions at compile time.</p>
            </div>
            <div className="workflow-step">
              <div className="workflow-step-num">03 &bull; DUAL-PARITY BUILD</div>
              <h4>Web + React Native + API</h4>
              <p>Ship shared REST/JWT services feeding both browser React dashboards and compiled Expo Android APKs simultaneously.</p>
            </div>
            <div className="workflow-step">
              <div className="workflow-step-num">04 &bull; VERIFY &amp; DEPLOY</div>
              <h4>Regression Audit &amp; Launch</h4>
              <p>Execute replay-attack simulations, headless UI viewport checks, and automated deployment to AWS EC2/RDS/S3 or HostCreed.</p>
            </div>
          </div>

          <div className="workflow-energy-track" aria-hidden="true">
            <div id="workflow-energy-rail" className="workflow-energy-beam"></div>
          </div>

          <div className="workflow-venn-bar">
            <span><strong style={{color: "var(--gold-soft)"}}><i className="fas fa-graduation-cap"></i> Computational Mathematics Edge:</strong> B.Sc. Mathematics (Operations Research option, OAUSTECH) unites algorithmic optimization, full-stack execution, and multi-rail fintech security under one engineering roof.</span>
            <button type="button" onClick={(e) => { window.openWorkbenchModal?.('drf') }} className="btn btn-sm"><i className="fas fa-code" style={{color: "var(--emerald-bright)"}}></i> Review Production Code</button>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
