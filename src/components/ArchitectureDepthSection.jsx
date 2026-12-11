export default function ArchitectureDepthSection() {
  return (
    <>
<section id="architecture-depth" className="section section-tight">
      <span id="capabilities" style={{display: "block", position: "relative", top: "-76px"}}></span>
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow"><i className="fas fa-layer-group"></i> Production Standards &bull; Verified Web, Mobile &amp; Fintech Stack</div>
            <h2 className="section-title">Senior Engineering Depth &amp; Case Studies</h2>
            <p className="section-sub">
              Architectural practices implemented and defended in production across Django DRF, FastAPI, React / Vite, React Native (Expo SDK 51), PostgreSQL, Redis, and AWS / Render deployments.
            </p>
          </div>
          <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
            <button type="button" onClick={(e) => { window.openWorkbenchModal?.('rn') }} className="btn btn-emerald btn-sm">
              <i className="fas fa-code"></i> Live Code Workbench
            </button>
            <a href="#live-pipeline-tracer" className="btn btn-cyan btn-sm">{" "}<i className="fas fa-satellite-dish"></i> Pipeline Tracer{" "}</a>
            <button type="button" onClick={(e) => { window.openWorkbenchModal?.('curl') }} className="btn btn-sm">
              <i className="fas fa-terminal" style={{color: "var(--gold-soft)"}}></i> Webhook cURL Kit
            </button>
          </div>
        </div>

        <div className="arch-pillars-grid">
          <div className="card spotlight-surface sr-reveal">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px"}}>
              <span className="pill emerald"><i className="fas fa-shield-alt"></i> ACID FINTECH LEDGERS</span>{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)"}}>PostgreSQL &bull; DRF</span>
            </div>
            <h3 style={{fontSize: "1.05rem", marginBottom: "8px"}}>Zero-Loss Payments &amp; Double-Entry Ledgers</h3>
            <p style={{fontSize: "0.82rem", color: "var(--text-soft)", margin: "0 0 12px"}}>
              Every payment state transition runs inside <code>transaction.atomic()</code> with PostgreSQL <code>SELECT ... FOR UPDATE</code> row locking, timing-safe <code>hmac.compare_digest</code> Paystack SHA-512 webhook checks, and client <code>X-Idempotency-Key</code> deduplication so network retries never create duplicate debits.
            </p>
            <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
              <button type="button" onClick={(e) => { window.openWorkbenchModal?.('drf') }} className="btn btn-sm"><i className="fab fa-python" style={{color: "var(--emerald-bright)"}}></i> Inspect DRF Lock Code</button>
              <a href="#live-pipeline-tracer" onClick={(e) => { window.selectTraceScenario?.('mobile', true) }} className="btn btn-sm"><i className="fas fa-bolt" style={{color: "var(--cyan)"}}></i> Trace Checkout Flow</a>
            </div>
          </div>

          <div className="card spotlight-surface sr-reveal sr-d1">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px"}}>
              <span className="pill cyan"><i className="fab fa-react"></i> NATIVE MOBILE SYSTEMS</span>{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)"}}>Expo SDK 51 &bull; EAS</span>
            </div>
            <h3 style={{fontSize: "1.05rem", marginBottom: "8px"}}>Offline-First React Native &amp; APK Release Engineering</h3>
            <p style={{fontSize: "0.82rem", color: "var(--text-soft)", margin: "0 0 12px"}}>
              Built and compiled signed Android binaries (<code>empirecodes.apk</code> + <code>empireswitch.apk</code>) via EAS Cloud Gradle. Role-scoped React Navigation 6 flows pair AsyncStorage/SQLite optimistic mutation queues with <code>expo-haptics</code> and <code>expo-av</code> for reliable mobile UX on unstable connections.
            </p>
            <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
              <button type="button" onClick={(e) => { window.openWorkbenchModal?.('rn') }} className="btn btn-sm"><i className="fab fa-react" style={{color: "var(--cyan)"}}></i> Inspect Mobile Engine</button>
              <a href="#production-architecture-demo" className="btn btn-sm"><i className="fas fa-play" style={{color: "var(--emerald-bright)"}}></i> Watch Video Proof</a>
            </div>
          </div>

          <div className="card spotlight-surface sr-reveal sr-d2">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px"}}>
              <span className="pill gold"><i className="fas fa-tachometer-alt"></i> BACKEND &amp; SQL TUNING</span>{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)"}}>Redis &bull; Celery &bull; AWS</span>
            </div>
            <h3 style={{fontSize: "1.05rem", marginBottom: "8px"}}>Query Profiling, Redis Caching &amp; Async Workers</h3>
            <p style={{fontSize: "0.82rem", color: "var(--text-soft)", margin: "0 0 12px"}}>
              Eliminated N+1 bottlenecks across high-traffic Django ORM views using composite B-tree PostgreSQL indexes, queryset prefetching, and volatile Redis caching (cutting BrokersHub page load by 20% while lifting user engagement 30%), alongside Celery task workers and AWS EC2/RDS/S3 + HostCreed/Render deployments.
            </p>
            <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
              <a href="#labs" onClick={(e) => { window.switchLabTab?.('topo') }} className="btn btn-sm"><i className="fas fa-network-wired" style={{color: "var(--gold-soft)"}}></i> Inspect AWS/DRF Topology</a>
            </div>
          </div>

          <div className="card spotlight-surface sr-reveal sr-d3">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px"}}>
              <span className="pill"><i className="fas fa-random"></i> ORCHESTRATION &amp; OR MATH</span>{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)"}}>FastAPI &bull; PuLP / SciPy</span>
            </div>
            <h3 style={{fontSize: "1.05rem", marginBottom: "8px"}}>Non-Custodial Failover &amp; Operations Research</h3>
            <p style={{fontSize: "0.82rem", color: "var(--text-soft)", margin: "0 0 12px"}}>
              Engineered EmpireSwitch 2.0's FastAPI orchestrator with per-tenant PBKDF2-HMAC-SHA256 key vaults and sub-120ms health probing across 10,000+ gateways, paired with Operations Research Linear Programming (Simplex / SciPy) from an OAUSTECH B.Tech Mathematics foundation.
            </p>
            <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
              <button type="button" onClick={(e) => { window.openWorkbenchModal?.('switch') }} className="btn btn-sm"><i className="fas fa-bolt" style={{color: "var(--cyan)"}}></i> Inspect Switch Router</button>
              <button type="button" onClick={(e) => { window.openWorkbenchModal?.('web') }} className="btn btn-sm"><i className="fas fa-wave-square" style={{color: "var(--gold-soft)"}}></i> Web Audio Synth</button>
            </div>
          </div>
        </div>

        {/* Problem -> Engineered Solution -> Measured Impact Case Cards */}
        <div className="case-study-grid">
          <article className="case-card spotlight-surface sr-reveal">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px"}}>
              <strong style={{color: "var(--text)", fontSize: "0.94rem"}}>Montreux &amp; Co. Flagship Store</strong>{" "}<span className="pill emerald">1,200+ TXNs</span>
            </div>
            <div className="case-psr">
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--danger)"}}>PROBLEM:</span><span>High checkout contention &amp; retry timeouts risking double charges.</span></div>
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--cyan)"}}>SOLUTION:</span><span>Decoupled React (Vite) + DRF backend with idempotent Paystack HMAC-SHA512 webhooks.</span></div>
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--emerald-bright)"}}>IMPACT:</span><span><strong>1,200+</strong> live transactions processed with <strong>0 duplicate debits</strong> &amp; <strong>&lt;180ms</strong> response.</span></div>
            </div>
          </article>

          <article className="case-card spotlight-surface sr-reveal sr-d1">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px"}}>
              <strong style={{color: "var(--text)", fontSize: "0.94rem"}}>BrokersHub Real Estate Engine</strong>{" "}<span className="pill cyan">-20% LOAD TIME</span>
            </div>
            <div className="case-psr">
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--danger)"}}>PROBLEM:</span><span>Heavy relational property filtering &amp; slow repeated SQL scans.</span></div>
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--cyan)"}}>SOLUTION:</span><span>Composite PostgreSQL index redesign, Django ORM tuning &amp; Redis read-through cache.</span></div>
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--emerald-bright)"}}>IMPACT:</span><span><strong>20% faster</strong> page loads and <strong>+30% lift</strong> in buyer session engagement.</span></div>
            </div>
          </article>

          <article className="case-card spotlight-surface sr-reveal sr-d2">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px"}}>
              <strong style={{color: "var(--text)", fontSize: "0.94rem"}}>Somolu LG Procurement Modeling</strong>{" "}<span className="pill gold">+40% SPEED</span>
            </div>
            <div className="case-psr">
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--danger)"}}>PROBLEM:</span><span>Manual spreadsheet tracking for 50+ civil contractors &amp; tight municipal budget constraints.</span></div>
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--cyan)"}}>SOLUTION:</span><span>Digitized 50+ vendor relational schema paired with Linear Simplex allocation modeling.</span></div>
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--emerald-bright)"}}>IMPACT:</span><span><strong>40% improvement</strong> in council procurement evaluation turnaround during NYSC service.</span></div>
            </div>
          </article>

          <article className="case-card spotlight-surface sr-reveal sr-d3">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px"}}>
              <strong style={{color: "var(--text)", fontSize: "0.94rem"}}>P2PExc &amp; EmpireSwitch Failover</strong>{" "}<span className="pill emerald">&lt;120ms ROUTE</span>
            </div>
            <div className="case-psr">
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--danger)"}}>PROBLEM:</span><span>Single-processor bank downtime stalling checkout conversion &amp; escrow settlements.</span></div>
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--cyan)"}}>SOLUTION:</span><span>FastAPI non-custodial vault + circuit-breaker failover + atomic SQL escrow locks.</span></div>
              <div className="case-psr-row"><span className="case-psr-tag" style={{color: "var(--emerald-bright)"}}>IMPACT:</span><span><strong>&lt;120ms</strong> automatic gateway switching, <strong>0% custody risk</strong> &amp; <strong>0 race conditions</strong>.</span></div>
            </div>
          </article>
        </div>

        {/* Responsive Web vs Mobile Parity Matrix */}
        <div className="parity-table-wrap sr-reveal">
          <table className="parity-table" aria-label="Full-Stack Web and Mobile Engineering Parity Matrix">
            <thead>
              <tr>
                <th>Architecture Layer</th>
                <th style={{color: "var(--cyan)"}}>Full-Stack Web (React / Vite / Django / FastAPI)</th>
                <th style={{color: "var(--emerald-bright)"}}>Native Mobile (React Native / Expo SDK 51 / EAS)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>UI State &amp; Navigation</strong></td>
                <td>SPA routing, optimistic mutations, accessible modals &amp; Web Audio telemetry feedback.</td>
                <td>React Navigation 6 Tri-Tier role stacks (Customer, Staff Scanner, Admin HUD) + Haptics.</td>
              </tr>
              <tr>
                <td><strong>Network &amp; Offline Safety</strong></td>
                <td>Idempotency UUID headers, graceful retry backoff, Redis edge caching.</td>
                <td>AsyncStorage &amp; SQLite offline mutation queue sustaining 3G/edge transitions without data loss.</td>
              </tr>
              <tr>
                <td><strong>Financial Security</strong></td>
                <td>PBKDF2-HMAC-SHA256 vaults, HMAC-SHA512 webhook verification, <code>select_for_update()</code>.</td>
                <td>JWT bearer token isolation, client idempotency stamping &amp; encrypted session storage.</td>
              </tr>
              <tr>
                <td><strong>Build &amp; Deployment</strong></td>
                <td>HostCreed cPanel Passenger WSGI/ASGI, AWS EC2/RDS/S3 &amp; Render production pipelines.</td>
                <td>EAS Cloud Gradle Android APK builds (Suite 65.7 MB + Switch 59.94 MB) &amp; OTA updates.</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* BOOMING INTERACTIVE FEATURE: LIVE CROSS-PLATFORM PIPELINE TRACER */}
        <div id="live-pipeline-tracer" className="tracer-card spotlight-surface sr-reveal">
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px"}}>
            <div>
              <div className="eyebrow is-cyan" style={{marginBottom: "4px"}}><i className="fas fa-satellite-dish"></i> EmpireTrace Interactive Architecture Visualizer</div>
              <h3 style={{fontSize: "1.15rem", margin: "0 0 4px"}}>End-to-End Request &amp; Offline Sync Pipeline Tracer</h3>
              <p style={{fontSize: "0.8rem", color: "var(--text-muted)", margin: "0"}}>Select a production architecture path and execute a live step-by-step latency &amp; security audit trace across mobile, API gateway, and PostgreSQL.</p>
            </div>
            <div style={{display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center"}}>
              <span id="tracer-total-ms" className="pill emerald tabular-num">READY &bull; 4 STAGES</span>
              <button type="button" onClick={(e) => { window.runPipelineTrace?.() }} className="btn btn-emerald btn-sm"><i className="fas fa-play"></i> Execute Live Trace</button>
              <button type="button" onClick={(e) => { window.openWorkbenchModal?.('curl') }} className="btn btn-sm"><i className="fas fa-terminal" style={{color: "var(--gold-soft)"}}></i> cURL Webhook</button>
            </div>
          </div>

          <div style={{display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "14px"}}>
            <button type="button" id="trace-tab-mobile" className="filter-btn active" onClick={(e) => { window.selectTraceScenario?.('mobile', false) }}><i className="fas fa-mobile-alt"></i> Mobile APK &rarr; DRF Atomic Checkout</button>
            <button type="button" id="trace-tab-failover" className="filter-btn" onClick={(e) => { window.selectTraceScenario?.('failover', false) }}><i className="fas fa-random"></i> EmpireSwitch &lt;120ms Failover</button>
            <button type="button" id="trace-tab-offline" className="filter-btn" onClick={(e) => { window.selectTraceScenario?.('offline', false) }}><i className="fas fa-wifi"></i> Offline 3G Queue &rarr; Reconcile</button>
          </div>

          <div className="tracer-stages" id="tracer-stages-grid">
            <div id="trace-stage-0" className="tracer-stage">
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px"}}>
                <strong id="ts-title-0" style={{fontSize: "0.8rem", color: "var(--cyan)"}}>01. Client Stamp</strong>{" "}<span id="ts-ms-0" style={{fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--text-muted)"}}>-- ms</span>
              </div>
              <div id="ts-desc-0" style={{fontSize: "0.74rem", color: "var(--text-soft)"}}>React Native attaches X-Idempotency-Key + Haptics trigger.</div>
            </div>
            <div id="trace-stage-1" className="tracer-stage">
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px"}}>
                <strong id="ts-title-1" style={{fontSize: "0.8rem", color: "var(--gold-soft)"}}>02. Edge Auth</strong>{" "}<span id="ts-ms-1" style={{fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--text-muted)"}}>-- ms</span>
              </div>
              <div id="ts-desc-1" style={{fontSize: "0.74rem", color: "var(--text-soft)"}}>JWT Bearer check &amp; Redis idempotency cache lookup.</div>
            </div>
            <div id="trace-stage-2" className="tracer-stage">
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px"}}>
                <strong id="ts-title-2" style={{fontSize: "0.8rem", color: "#c084fc"}}>03. Rail / Webhook</strong>{" "}<span id="ts-ms-2" style={{fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--text-muted)"}}>-- ms</span>
              </div>
              <div id="ts-desc-2" style={{fontSize: "0.74rem", color: "var(--text-soft)"}}>Paystack checkout initialized &amp; SHA-512 HMAC verified.</div>
            </div>
            <div id="trace-stage-3" className="tracer-stage">
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px"}}>
                <strong id="ts-title-3" style={{fontSize: "0.8rem", color: "var(--emerald-bright)"}}>04. ACID Commit</strong>{" "}<span id="ts-ms-3" style={{fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--text-muted)"}}>-- ms</span>
              </div>
              <div id="ts-desc-3" style={{fontSize: "0.74rem", color: "var(--text-soft)"}}>PostgreSQL SELECT ... FOR UPDATE settles order ledger once.</div>
            </div>
          </div>

          <pre id="tracer-json-out" className="tracer-console">{"{"}"scenario": "mobile_checkout", "status": "READY", "instruction": "Click Execute Live Trace above to inspect hop-by-hop execution latency and payload."{"}"}</pre>
        </div>
      </div>
    </section>
    </>
  );
}
