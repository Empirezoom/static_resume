export default function EstimatorSection() {
  return (
    <>
<section id="estimator" className="section section-tight">
      <span id="architecture-estimator" style={{display: "block", position: "relative", top: "-76px"}}></span>
      <div className="container">
        <div className="card" style={{borderColor: "rgba(234, 179, 8, 0.28)"}}>
          <canvas id="estimator-cad-canvas" className="est-cad-canvas" aria-hidden="true"></canvas>
            <div className="section-head-split" style={{marginBottom: "20px"}}>
              <div>
                <div className="eyebrow is-gold"><i className="fas fa-calculator"></i> Project Cost &amp; Timeline Planner</div>
                <h2 className="section-title">Project Scope &amp; Cost Estimator</h2>
                <p style={{fontSize: "0.84rem", color: "var(--text-muted)", margin: "6px 0 0"}}>Pick the features you need and choose your preferred currency to see an instant time and price estimate.</p>
              </div>
              <div style={{display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap"}}>
                <select defaultValue="USD" id="global-currency-select" className="curr-select" aria-label="Select Currency" onChange={(e) => { window.setGlobalCurrency?.(e.currentTarget.value) }}>
                  <option value="USD">USD ($)</option>
                  <option value="NGN">NGN (&#8358;)</option>
                  <option value="GBP">GBP (&pound;)</option>
                  <option value="EUR">EUR (&euro;)</option>
                </select>
                <button type="button" data-curr-btn="USD" onClick={(e) => { window.setGlobalCurrency?.('USD') }} className="btn btn-sm" style={{padding: "4px 9px", fontSize: "0.68rem"}}>USD</button>
                <button type="button" data-curr-btn="NGN" onClick={(e) => { window.setGlobalCurrency?.('NGN') }} className="btn btn-sm" style={{padding: "4px 9px", fontSize: "0.68rem"}}>NGN</button>
                <button type="button" data-curr-btn="GBP" onClick={(e) => { window.setGlobalCurrency?.('GBP') }} className="btn btn-sm" style={{padding: "4px 9px", fontSize: "0.68rem"}}>GBP</button>
                <button type="button" data-curr-btn="EUR" onClick={(e) => { window.setGlobalCurrency?.('EUR') }} className="btn btn-sm" style={{padding: "4px 9px", fontSize: "0.68rem"}}>EUR</button>
                <span className="pill gold"><span id="est-mod-count">3</span> Modules Selected</span>
                <button type="button" onClick={(e) => { window.resetEstModules?.() }} className="btn btn-sm">Reset</button>
              </div>
            </div>

          <div className="est-grid" id="est-modules-grid">
            <button type="button" className="est-module-card active" data-mod="mobile" onClick={(e) => { window.toggleEstModule?.('mobile', e.currentTarget) }}>
              <strong style={{fontSize: "0.86rem"}}>React Native Mobile App</strong>
              <div style={{fontSize: "0.72rem", color: "var(--text-muted)", margin: "4px 0"}}>Android APK + iOS Build</div>
              <span id="est-price-mobile" style={{fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--gold-soft)"}}>$600 &ndash; $1,100</span>
            </button>
            <button type="button" className="est-module-card active" data-mod="backend" onClick={(e) => { window.toggleEstModule?.('backend', e.currentTarget) }}>
              <strong style={{fontSize: "0.86rem"}}>FastAPI / DRF Backend</strong>
              <div style={{fontSize: "0.72rem", color: "var(--text-muted)", margin: "4px 0"}}>PostgreSQL + JWT Auth</div>
              <span id="est-price-backend" style={{fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--gold-soft)"}}>$400 &ndash; $800</span>
            </button>
            <button type="button" className="est-module-card active" data-mod="payments" onClick={(e) => { window.toggleEstModule?.('payments', e.currentTarget) }}>
              <strong style={{fontSize: "0.86rem"}}>Paystack / Switch Rail</strong>
              <div style={{fontSize: "0.72rem", color: "var(--text-muted)", margin: "4px 0"}}>HMAC Escrow + Failover</div>
              <span id="est-price-payments" style={{fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--gold-soft)"}}>$200 &ndash; $500</span>
            </button>
            <button type="button" className="est-module-card" data-mod="web" onClick={(e) => { window.toggleEstModule?.('web', e.currentTarget) }}>
              <strong style={{fontSize: "0.86rem"}}>React / Vite Platform</strong>
              <div style={{fontSize: "0.72rem", color: "var(--text-muted)", margin: "4px 0"}}>Web App &amp; Admin Panel</div>
              <span id="est-price-web" style={{fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--gold-soft)"}}>$350 &ndash; $750</span>
            </button>
            <button type="button" className="est-module-card" data-mod="ai" onClick={(e) => { window.toggleEstModule?.('ai', e.currentTarget) }}>
              <strong style={{fontSize: "0.86rem"}}>AI Agent / Telegram Bot</strong>
              <div style={{fontSize: "0.72rem", color: "var(--text-muted)", margin: "4px 0"}}>RAG Pipelines + Bot API</div>
              <span id="est-price-ai" style={{fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--gold-soft)"}}>$450 &ndash; $900</span>
            </button>
            <button type="button" className="est-module-card" data-mod="offline" onClick={(e) => { window.toggleEstModule?.('offline', e.currentTarget) }}>
              <strong style={{fontSize: "0.86rem"}}>Offline SQLite Sync</strong>
              <div style={{fontSize: "0.72rem", color: "var(--text-muted)", margin: "4px 0"}}>Resilient 3G Queue</div>
              <span id="est-price-offline" style={{fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--gold-soft)"}}>$250 &ndash; $450</span>
            </button>
          </div>

          <div className="est-summary-bar">
            <div>
              <span style={{fontSize: "0.66rem", color: "var(--text-muted)", textTransform: "uppercase"}}>Recommended Stack</span>
              <div id="est-stack-output" style={{fontSize: "0.84rem", color: "var(--text)", fontWeight: "600", marginTop: "3px"}}>iOS &amp; Android App + Django DRF API + Paystack Escrow</div>
            </div>
            <div>
              <span style={{fontSize: "0.66rem", color: "var(--text-muted)", textTransform: "uppercase"}}>Estimated Timeline</span>
              <div id="est-sprint-output" style={{fontFamily: "var(--font-mono)", fontSize: "0.9rem", color: "var(--cyan)", fontWeight: "700", marginTop: "3px"}}>4 &ndash; 6 Weeks (3 Modules)</div>
            </div>
            <div>
              <span style={{fontSize: "0.66rem", color: "var(--text-muted)", textTransform: "uppercase"}}>Investment Band</span>
              <div id="est-price-output" style={{fontFamily: "var(--font-mono)", fontSize: "0.95rem", color: "var(--emerald-bright)", fontWeight: "700", marginTop: "3px"}}>$1,200 &ndash; $2,400</div>
            </div>
          </div>

          <div style={{display: "flex", gap: "10px", flexWrap: "wrap"}}>
            <button type="button" onClick={(e) => { window.dispatchEstimatorBlueprint?.('whatsapp') }} className="btn btn-emerald btn-sm"><i className="fab fa-whatsapp"></i> Send Spec via WhatsApp</button>
            <button type="button" onClick={(e) => { window.dispatchEstimatorBlueprint?.('email') }} className="btn btn-cyan btn-sm"><i className="fas fa-envelope"></i> Email Quotation</button>
            <button type="button" onClick={(e) => { window.copyEstimatorSpecification?.(e.currentTarget) }} className="btn btn-sm"><i className="fas fa-copy"></i> Copy Blueprint</button>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
