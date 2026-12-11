export default function EmpireSwitchSection() {
  return (
    <>
<section id="empireswitch" className="section section-tight">
      <span id="empireswitch-showcase" style={{display: "block", position: "relative", top: "-76px"}}></span>
      <div className="container">
        <div className="switch-section-card">
          <img src="vendor/art/empireswitch-core.jpg" alt="EmpireSwitch Optical Routing Core" className="switch-bg-art" />
          <div className="switch-bg-scrim" aria-hidden="true"></div>
          <canvas id="switch-telemetry-canvas" className="switch-telemetry-canvas" aria-hidden="true"></canvas>
          <div className="switch-grid">
            <div>
              <div className="eyebrow is-cyan"><i className="fas fa-random"></i> Flagship Payment Infrastructure &bull; Web App + Mobile Companion</div>
              <h2 className="section-title">EmpireSwitch 2.0 Payment Orchestrator</h2>
              <p style={{fontSize: "0.92rem", color: "var(--text-soft)", margin: "12px 0 0", lineHeight: "1.65"}}>
                Universal multi-rail payment switching across <strong>10,000+ gateways</strong> (Paystack, Flutterwave, Monnify, Interswitch, Remita, Squad, OPay, PalmPay, Kuda, M-Pesa, Stripe, PayPal &amp; Crypto). When any processor degrades, EmpireSwitch fails over in <strong>&lt;120ms</strong> directly to backup merchant credentials with <strong>zero custody risk</strong>, PBKDF2-HMAC-SHA256 merchant vaults, OTP governance, and HMAC-SHA512 signed webhooks.
              </p>

              <div className="kpi-4">
                <div className="kpi-box"><strong style={{color: "var(--emerald-bright)"}}>99.99%</strong><span>Checkout Uptime</span></div>
                <div className="kpi-box"><strong style={{color: "var(--cyan)"}}>&lt;120ms</strong><span>Failover Time</span></div>
                <div className="kpi-box"><strong style={{color: "var(--gold-soft)"}}>0% Risk</strong><span>Non-Custodial</span></div>
                <div className="kpi-box"><strong>10,000+</strong><span>Gateway Rails</span></div>
              </div>

              <div style={{display: "flex", flexWrap: "wrap", gap: "10px"}}>
                <a href="https://empirecodes.com.ng/empireswitchv2/" target="_blank" rel="noopener" className="btn btn-cyan">{" "}<i className="fas fa-globe"></i> Launch Live Web App{" "}</a>{" "}<a href="https://empirecodes.com.ng/empireswitchv2/register" target="_blank" rel="noopener" className="btn">{" "}<i className="fas fa-user-plus"></i> Create Merchant Account{" "}</a>{" "}<a href="https://empirecodes.com.ng/empireswitchv2/login" target="_blank" rel="noopener" className="btn">{" "}<i className="fas fa-sign-in-alt"></i> Portal Sign In{" "}</a>
                <button type="button" onClick={(e) => { window.openArchModal?.('empireswitch') }} className="btn btn-gold">
                  <i className="fas fa-microchip"></i> Architecture Dossier
                </button>
              </div>
            </div>

            <div className="circuit-box">
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px"}}>
                <span style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-soft)"}}>{" "}STATUS: <strong id="esw-rail-status" style={{color: "var(--emerald-bright)"}}>HEALTHY &bull; PAYSTACK PRIMARY (41ms)</strong>{" "}</span>
                <button type="button" onClick={(e) => { window.simulateSwitchFailover?.() }} className="btn btn-cyan btn-sm">
                  <i className="fas fa-bolt"></i> Test &lt;120ms Failover
                </button>
              </div>
              <div className="flow-track" aria-hidden="true"><div className="flow-packet"></div></div>

              <div className="rail-list">
                <div id="esw-node-paystack" className="rail-node rail-primary">
                  <div>
                    <strong style={{fontSize: "0.84rem", color: "var(--text)"}}>Paystack Rail</strong>
                    <div id="esw-lat-paystack" style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)"}}>41ms &bull; 99.98% Health</div>
                  </div>
                  <span id="esw-badge-paystack" className="pill emerald">ACTIVE</span>
                </div>

                <div id="esw-node-flutterwave" className="rail-node">
                  <div>
                    <strong style={{fontSize: "0.84rem", color: "var(--text)"}}>Flutterwave Rail</strong>
                    <div id="esw-lat-flutterwave" style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)"}}>68ms &bull; Warm Pool</div>
                  </div>
                  <span id="esw-badge-flutterwave" className="pill gold">STANDBY</span>
                </div>

                <div id="esw-node-monnify" className="rail-node">
                  <div>
                    <strong style={{fontSize: "0.84rem", color: "var(--text)"}}>Monnify / Remita Mesh</strong>
                    <div id="esw-lat-monnify" style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)"}}>74ms &bull; Bank &amp; USSD</div>
                  </div>
                  <span id="esw-badge-monnify" className="pill cyan">MESH READY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
