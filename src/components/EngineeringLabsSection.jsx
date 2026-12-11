export default function EngineeringLabsSection() {
  return (
    <>
<section id="labs" className="section section-tight">
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow is-cyan"><i className="fas fa-flask"></i> Interactive Architecture Proof &bull; Zero-Trust &amp; Mathematics</div>
            <h2 className="section-title">Engineering Labs &amp; Concurrency Sandboxes</h2>
            <p className="section-sub">Hands-on simulations of how our Paystack idempotency guards, Simplex optimization solvers, cloud topology, and runtime CLI operate under load.</p>
          </div>
          <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
            <button type="button" onClick={(e) => { window.openWorkbenchModal?.('drf') }} className="btn btn-emerald btn-sm"><i className="fas fa-code"></i> Open Code Workbench</button>
            <button type="button" onClick={(e) => { window.openWorkbenchModal?.('curl') }} className="btn btn-sm"><i className="fas fa-terminal" style={{color: "var(--gold-soft)"}}></i> cURL Webhook Kit</button>
          </div>
        </div>

        <div className="card labs-fx-card">
          <canvas id="labs-cipher-canvas" className="labs-cipher-canvas" aria-hidden="true"></canvas>
          <div className="studio-win-chrome" aria-hidden="true">
            <div className="win-dots"><span className="win-dot r"></span><span className="win-dot y"></span><span className="win-dot g"></span></div>
            <span style={{fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)"}}>anthony@empirecodes:~/engineering-labs &mdash; interactive runtime</span>{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--emerald-bright)"}}>TLS 1.3</span>
          </div>
          <div className="lab-tabs" role="tablist">
            <button type="button" className="lab-tab-btn active" onClick={(e) => { window.switchLabTab?.('webhook', e.currentTarget) }}><i className="fas fa-shield-alt"></i> Webhook Attack Lab</button>
            <button type="button" className="lab-tab-btn" onClick={(e) => { window.switchLabTab?.('or', e.currentTarget) }}><i className="fas fa-square-root-alt"></i> OR Simplex Solver</button>
            <button type="button" className="lab-tab-btn" onClick={(e) => { window.switchLabTab?.('topo', e.currentTarget) }}><i className="fas fa-network-wired"></i> AWS / DRF Topology</button>
            <button type="button" className="lab-tab-btn" onClick={(e) => { window.switchLabTab?.('cli', e.currentTarget) }}><i className="fas fa-terminal"></i> Developer CLI</button>
            <button type="button" className="lab-tab-btn" onClick={(e) => { window.switchLabTab?.('bench', e.currentTarget) }}><i className="fas fa-tachometer-alt"></i> Hardware &amp; Edge Probe</button>
          </div>

          {/* TAB 1: WEBHOOK IDEMPOTENCY */}
          <div id="lab-pane-webhook" className="lab-pane active">
            <div className="stage-4">
              <div className="stage-box"><strong style={{color: "var(--cyan)"}}>01. Client Trigger</strong><br /><span style={{color: "var(--text-muted)"}}>UUIDv4 Idempotency Token</span></div>
              <div className="stage-box"><strong style={{color: "var(--emerald-bright)"}}>02. DRF Lock</strong><br /><span style={{color: "var(--text-muted)"}}>State = PENDING + Order Snap</span></div>
              <div className="stage-box"><strong style={{color: "var(--gold-soft)"}}>03. Paystack / Switch</strong><br /><span style={{color: "var(--text-muted)"}}>3DS + Rail Route</span></div>
              <div className="stage-box"><strong style={{color: "var(--text)"}}>04. ACID Guard</strong><br /><span style={{color: "var(--text-muted)"}}>HMAC-SHA512 + FOR UPDATE</span></div>
            </div>
            <div style={{display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "12px"}}>
              <button type="button" onClick={(e) => { window.runNormalWebhookDemo?.() }} className="btn btn-cyan btn-sm"><i className="fas fa-check-double"></i> Simulate Normal Checkout (200 OK)</button>
              <button type="button" onClick={(e) => { window.runWebhookStressTest?.() }} className="btn btn-emerald btn-sm"><i className="fas fa-bolt"></i> Simulate 5x Concurrent Webhook Attack</button>
              <button type="button" onClick={(e) => { window.resetWebhookStressTest?.() }} className="btn btn-sm">Clear Log</button>
            </div>
            <div id="webhook-thread-log" className="log-terminal">
              <div>Click <strong style={{color: "var(--emerald-bright)"}}>Simulate 5x Concurrent Webhook Attack</strong> to test atomic PostgreSQL row-level locking and replay neutralization.</div>
            </div>

            <div className="hmac-lab-box">
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px"}}>
                <span style={{fontFamily: "var(--font-mono)", fontSize: "0.7rem", fontWeight: "700", color: "var(--cyan)"}}>{" "}<i className="fas fa-key"></i> LIVE WEBCRYPTO HMAC-SHA512 SIGNER (REAL BROWSER CRYPTO){" "}</span>{" "}<span className="pill emerald">window.crypto.subtle</span>
              </div>
              <div className="hmac-grid">
                <input id="hmac-payload" type="text" className="form-input" defaultValue={"{\"event\":\"charge.success\",\"reference\":\"EMP_1047\",\"amount\":1500000}"} aria-label="Webhook JSON Payload" />
                <input id="hmac-secret" type="text" className="form-input" defaultValue="sk_test_empirecodes_demo" aria-label="Merchant Secret Key" />
                <button type="button" onClick={(e) => { window.computeRealHmacSignature?.() }} className="btn btn-cyan btn-sm"><i className="fas fa-lock"></i> Compute SHA-512</button>
              </div>
              <pre id="hmac-digest-out" className="tracer-console" style={{margin: "10px 0 0", fontSize: "0.68rem"}}>x-paystack-signature: [click Compute SHA-512 to sign payload with real WebCrypto HMAC-SHA512]</pre>
            </div>
          </div>

          {/* TAB 2: OPERATIONS RESEARCH SIMPLEX SOLVER */}
          <div id="lab-pane-or" className="lab-pane">
            <div className="slider-group">
              <div className="stage-box">
                <div style={{display: "flex", justifyContent: "space-between", fontSize: "0.75rem", marginBottom: "6px"}}>
                  <span>Capital Budget</span><strong id="or-capital-val" style={{color: "var(--emerald-bright)"}}>&#8358;50,000,000</strong>
                </div>
                <input type="range" id="or-capital" min="10" max="100" defaultValue="50" onChange={(e) => { window.solveORModel?.() }} style={{width: "100%"}} />
              </div>
              <div className="stage-box">
                <div style={{display: "flex", justifyContent: "space-between", fontSize: "0.75rem", marginBottom: "6px"}}>
                  <span>Contractor Cohort</span><strong id="or-contractors-val" style={{color: "var(--cyan)"}}>50 Vendors</strong>
                </div>
                <input type="range" id="or-contractors" min="10" max="120" defaultValue="50" onChange={(e) => { window.solveORModel?.() }} style={{width: "100%"}} />
              </div>
              <div className="stage-box">
                <div style={{display: "flex", justifyContent: "space-between", fontSize: "0.75rem", marginBottom: "6px"}}>
                  <span>Risk Index (&alpha;)</span><strong id="or-risk-val" style={{color: "var(--gold-soft)"}}>&alpha; = 0.40</strong>
                </div>
                <input type="range" id="or-risk" min="0.1" max="0.9" step="0.05" defaultValue="0.4" onChange={(e) => { window.solveORModel?.() }} style={{width: "100%"}} />
              </div>
            </div>
            <div className="kpi-4" style={{margin: "0"}}>
              <div className="kpi-box"><strong id="or-tier-a" style={{color: "var(--emerald-bright)"}}>&#8358;25M</strong><span>Tier A Allocation</span></div>
              <div className="kpi-box"><strong id="or-tier-b" style={{color: "var(--cyan)"}}>&#8358;18M</strong><span>Tier B Operations</span></div>
              <div className="kpi-box"><strong id="or-contingency" style={{color: "var(--gold-soft)"}}>&#8358;7M</strong><span>Contingency Reserve</span></div>
              <div className="kpi-box"><strong id="or-efficiency">+48.0%</strong><span>Est. Speedup</span></div>
            </div>
          </div>

          {/* TAB 3: AWS / DRF TOPOLOGY */}
          <div id="lab-pane-topo" className="lab-pane">
            <div className="stage-4">
              <button type="button" className="topo-node active" onClick={(e) => { window.inspectTopoNode?.(0, e.currentTarget) }}><strong style={{color: "var(--cyan)"}}>01. Client Edge</strong><br /><small style={{color: "var(--text-muted)"}}>RN Expo + React Vite</small></button>
              <button type="button" className="topo-node" onClick={(e) => { window.inspectTopoNode?.(1, e.currentTarget) }}><strong style={{color: "var(--gold-soft)"}}>02. Security Gate</strong><br /><small style={{color: "var(--text-muted)"}}>WAF + JWT + HMAC</small></button>
              <button type="button" className="topo-node" onClick={(e) => { window.inspectTopoNode?.(2, e.currentTarget) }}><strong style={{color: "#c084fc"}}>03. Compute Engine</strong><br /><small style={{color: "var(--text-muted)"}}>FastAPI / DRF + Celery</small></button>
              <button type="button" className="topo-node" onClick={(e) => { window.inspectTopoNode?.(3, e.currentTarget) }}><strong style={{color: "var(--emerald-bright)"}}>04. ACID Vault</strong><br /><small style={{color: "var(--text-muted)"}}>PostgreSQL Multi-AZ</small></button>
            </div>
            <div id="topo-inspector-panel" className="log-terminal" style={{minHeight: "90px"}}>
              <strong style={{color: "var(--cyan)"}}>[LAYER 01: CLIENT EDGE &mdash; REACT NATIVE (EXPO SDK 51) &amp; REACT/VITE]</strong><br />
              Generates deterministic client UUIDv4 idempotency tokens before network requests, persists offline-first SQLite/AsyncStorage queues, and sustains 60fps UI responsiveness on 3G networks.
            </div>
          </div>

          {/* TAB 4: INTERACTIVE DEVELOPER CLI */}
          <div id="lab-pane-cli" className="lab-pane">
            <div style={{display: "flex", gap: "7px", flexWrap: "wrap", marginBottom: "10px"}}>
              <button type="button" className="btn btn-sm" onClick={(e) => { window.runQuickCmd?.('help') }}>help</button>
              <button type="button" className="btn btn-sm" onClick={(e) => { window.runQuickCmd?.('apps') }}>apps (2 APKs)</button>
              <button type="button" className="btn btn-sm" onClick={(e) => { window.runQuickCmd?.('empireswitch') }}>empireswitch</button>
              <button type="button" className="btn btn-sm" onClick={(e) => { window.runQuickCmd?.('skills') }}>skills</button>
              <button type="button" className="btn btn-sm" onClick={(e) => { window.runQuickCmd?.('colony') }}>colony</button>
              <button type="button" className="btn btn-sm" onClick={(e) => { window.runClientBenchmark?.() }}><i className="fas fa-tachometer-alt" style={{color: "var(--emerald-bright)"}}></i> Run Latency Probe</button>
            </div>
            <div id="terminal-output" className="log-terminal">
              <div>Welcome to <strong style={{color: "var(--emerald-bright)"}}>EmpireCodes Shell v2.4</strong> &mdash; type <code>help</code>, <code>apps</code>, or <code>empireswitch</code>.</div>
            </div>
            <div className="cli-input-row">
              <span style={{fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--emerald-bright)"}}>empirecodes@cloud:~$</span>
              <input id="terminal-input" type="text" placeholder="Type command and press Enter..." autoComplete="off" />
            </div>
          </div>

          {/* TAB 5: HARDWARE BENCHMARK & EDGE TELEMETRY */}
          <div id="lab-pane-bench" className="lab-pane">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", marginBottom: "12px"}}>
              <div>
                <strong style={{fontSize: "0.9rem", color: "var(--text)"}}>Live Runtime Hardware Benchmark &amp; Global Edge Telemetry</strong>
                <div style={{fontSize: "0.76rem", color: "var(--text-muted)"}}>Measures actual browser frame cadence (rAF), Web Audio buffer latency, synchronous storage I/O speed, and sequential multi-region edge ping status.</div>
              </div>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                <button type="button" onClick={(e) => { window.runClientBenchmark?.() }} className="btn btn-emerald btn-sm"><i className="fas fa-tachometer-alt"></i> Run Hardware Benchmark</button>
                <button type="button" id="btn-edge-diagnostic" onClick={(e) => { window.triggerEdgeDiagnostic?.() }} className="btn btn-cyan btn-sm"><i className="fas fa-globe-africa"></i> Ping Global Edge Nodes</button>
              </div>
            </div>

            <div className="bench-grid">
              <div className="bench-card">
                <div className="bench-label">Render Frame Cadence</div>
                <div id="bench-fps" className="bench-value">-- FPS</div>
                <div className="bench-bar"><div id="bench-bar-fps" className="bench-fill"></div></div>
              </div>
              <div className="bench-card">
                <div className="bench-label">Audio Synth Buffer</div>
                <div id="bench-audio" className="bench-value">-- ms</div>
                <div className="bench-bar"><div id="bench-bar-audio" className="bench-fill"></div></div>
              </div>
              <div className="bench-card">
                <div className="bench-label">Storage I/O Throughput</div>
                <div id="bench-io" className="bench-value">-- MB/s</div>
                <div className="bench-bar"><div id="bench-bar-io" className="bench-fill"></div></div>
              </div>
              <div className="bench-card">
                <div className="bench-label">Composite Studio Grade</div>
                <div id="bench-grade" className="bench-value" style={{color: "var(--emerald-bright)"}}>READY</div>
                <div className="bench-bar"><div id="bench-bar-grade" className="bench-fill"></div></div>
              </div>
            </div>

            <div style={{marginTop: "18px"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px"}}>
                <span style={{fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--cyan)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.06em"}}>Global Edge &amp; HostCreed Production PoPs</span>{" "}<span id="edge-probe-summary" style={{fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)"}}>99.98% SLA &bull; 38ms p95 DRF Target</span>
              </div>
              <div className="edge-grid">
                <div id="edge-node-los" className="edge-node-card">
                  <div className="edge-node-code">LOS &bull; LAGOS PRIMARY</div>
                  <div id="lat-los" className="edge-node-lat">-- ms</div>
                  <div id="edge-stat-los" className="edge-node-status">Paystack / Switch Rail Ready</div>
                </div>
                <div id="edge-node-lhr" className="edge-node-card">
                  <div className="edge-node-code">LHR &bull; LONDON EU-WEST</div>
                  <div id="lat-lhr" className="edge-node-lat">-- ms</div>
                  <div id="edge-stat-lhr" className="edge-node-status">Standby Failover Pop</div>
                </div>
                <div id="edge-node-fra" className="edge-node-card">
                  <div className="edge-node-code">FRA &bull; FRANKFURT EU</div>
                  <div id="lat-fra" className="edge-node-lat">-- ms</div>
                  <div id="edge-stat-fra" className="edge-node-status">DB Replica Sync Pop</div>
                </div>
                <div id="edge-node-iad" className="edge-node-card">
                  <div className="edge-node-code">IAD &bull; US-EAST AWS</div>
                  <div id="lat-iad" className="edge-node-lat">-- ms</div>
                  <div id="edge-stat-iad" className="edge-node-status">S3 / CloudFront Edge</div>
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
