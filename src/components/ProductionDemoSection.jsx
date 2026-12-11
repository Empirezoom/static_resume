export default function ProductionDemoSection() {
  return (
    <>
<section id="production-architecture-demo" className="section section-tight">
      <span id="loom-demo" style={{display: "block", position: "relative", top: "-76px"}}></span>
      <div className="container">
        <div className="video-theater-card spotlight-surface sr-reveal">
          <canvas id="walkthrough-cinema-canvas" className="cinema-halo-canvas" aria-hidden="true"></canvas>
          <div className="section-head-split" style={{marginBottom: "10px"}}>
            <div>
              <div className="eyebrow is-cyan"><i className="fas fa-film"></i> Loom Cloud 1080p &amp; Local HD Video Proof</div>
              <h2 className="section-title">Production Mobile &amp; Backend Walkthrough</h2>
              <p className="section-sub">
                Watch the real EmpireCodes Android application executing Client Storefront checkouts, Staff courier scanning, and Superuser telemetry sync against live DRF webhooks. Switch seamlessly between instant local MP4 playback and the Loom stream.
              </p>
            </div>
            <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
              <button type="button" id="onpage-btn-local" onClick={(e) => { window.switchOnpageVideo?.('local') }} className="btn btn-emerald btn-sm">
                <i className="fas fa-hdd"></i> Local HD MP4
              </button>
              <button type="button" id="onpage-btn-loom" onClick={(e) => { window.switchOnpageVideo?.('loom') }} className="btn btn-sm">
                <i className="fas fa-cloud"></i> Loom 1080p Stream
              </button>
              <a href="https://www.loom.com/share/c5aea842cb604c6a85da48b57afd49d1" target="_blank" rel="noopener" className="btn btn-cyan btn-sm">{" "}<i className="fas fa-external-link-alt"></i> Watch on Loom{" "}</a>
            </div>
          </div>

          <div className="video-theater-grid">
            <div>
              <div className="video-stage-wrap">
                <video id="onpage-local-video" src="Andriod_app_video.mp4" poster="vendor/art/empireswitch-core.jpg" controls playsInline preload="metadata">
                  <source src="Andriod_app_video.mp4" type="video/mp4" />
                </video>
                <iframe id="onpage-loom-iframe" title="EmpireCodes Loom Production Walkthrough" style={{display: "none"}} allowfullscreen></iframe>
              </div>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginTop: "10px", fontSize: "0.76rem", color: "var(--text-muted)"}}>
                <span id="onpage-video-status"><strong style={{color: "var(--emerald-bright)"}}>ACTIVE FEED:</strong> Direct HD MP4 (Andriod_app_video.mp4 &bull; Zero-Buffering)</span>{" "}<span style={{fontFamily: "var(--font-mono)", color: "var(--cyan)"}}>loom.com/share/c5aea842...</span>
              </div>
            </div>

            <div className="video-chapters-col">
              <div>
                <div style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--gold-soft)", fontWeight: "700", marginBottom: "10px"}}>
                  WALKTHROUGH ARCHITECTURE CHAPTERS
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
                  <div className="chapter-item">
                    <strong>01. Tri-Tier Consumer Storefront</strong>{" "}<span style={{color: "var(--text-muted)"}}>React Native catalog, Expo AV/Haptics feedback, Paystack checkout &amp; AsyncStorage offline persistence.</span>
                  </div>
                  <div className="chapter-item">
                    <strong>02. Staff Courier &amp; Dispatch Flow</strong>{" "}<span style={{color: "var(--text-muted)"}}>Role-scoped manifest verification, barcode confirmation &amp; real-time DRF order state mutation.</span>
                  </div>
                  <div className="chapter-item">
                    <strong>03. Superuser Analytics &amp; ACID Webhooks</strong>{" "}<span style={{color: "var(--text-muted)"}}>HMAC-SHA512 verification with atomic PostgreSQL row locks preventing duplicate order ledger writes.</span>
                  </div>
                </div>
              </div>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap", paddingTop: "6px", borderTop: "1px solid var(--border)"}}>
                <button type="button" onClick={(e) => { window.openWorkbenchModal?.('rn') }} className="btn btn-sm" style={{flex: "1"}}><i className="fab fa-react" style={{color: "var(--cyan)"}}></i> Inspect RN Code</button>
                <button type="button" onClick={(e) => { window.openWorkbenchModal?.('drf') }} className="btn btn-sm" style={{flex: "1"}}><i className="fab fa-python" style={{color: "var(--emerald-bright)"}}></i> Inspect DRF ACID</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
