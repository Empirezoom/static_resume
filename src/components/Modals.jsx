export default function Modals() {
  return (
    <>
<div id="arch-modal" className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => { if(e.target===e.currentTarget) window.closeArchModal?.() }}>
      <div className="modal-dialog">
        <button type="button" className="modal-close-btn" onClick={(e) => { window.closeArchModal?.() }} aria-label="Close"><i className="fas fa-times"></i></button>
        <div id="modal-tag" className="pill cyan" style={{marginBottom: "10px"}}>SYSTEM ARCHITECTURE</div>
        <h3 id="modal-title" style={{fontSize: "1.35rem", marginBottom: "4px"}}>Project Architecture</h3>
        <div id="modal-subtitle" style={{fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: "14px"}}></div>
        <div id="modal-body" style={{fontSize: "0.85rem", color: "var(--text-soft)", lineHeight: "1.6"}}></div>
        <div id="modal-actions" style={{display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "16px"}}></div>
      </div>
    </div>

    {/* MODAL: WALKTHROUGH VIDEO (LAZY LOADS LOOM) */}
    <div id="loom-video-modal" className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => { if(e.target===e.currentTarget) window.closeLoomModal?.() }}>
      <div className="modal-dialog" style={{maxWidth: "780px"}}>
        <button type="button" className="modal-close-btn" onClick={(e) => { window.closeLoomModal?.() }} aria-label="Close"><i className="fas fa-times"></i></button>
        <h3 style={{fontSize: "1.2rem", marginBottom: "12px"}}><i className="fas fa-video" style={{color: "var(--emerald-bright)"}}></i> EmpireCodes Mobile Fleet Walkthrough</h3>
        <div style={{display: "flex", gap: "8px", marginBottom: "12px"}}>
          <button type="button" id="modal-vid-local-btn" onClick={(e) => { window.switchModalVideoSource?.('local') }} className="btn btn-emerald btn-sm">Local HD MP4 (Instant)</button>
          <button type="button" id="modal-vid-loom-btn" onClick={(e) => { window.switchModalVideoSource?.('loom') }} className="btn btn-cyan btn-sm">Loom Cloud Stream</button>
        </div>
        <video id="modal-local-video" controls preload="none" style={{width: "100%", borderRadius: "10px", background: "#000", maxHeight: "420px"}}>
          <source src="Andriod_app_video.mp4" type="video/mp4" />
        </video>
        <iframe id="modal-loom-iframe" style={{display: "none", width: "100%", height: "420px", border: "0", borderRadius: "10px", background: "#000"}} allowfullscreen></iframe>
      </div>
    </div>

    {/* MODAL: FOUNDER INTRODUCTION SPEECH CINEMA */}
    <div id="speech-video-modal" className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="speech-modal-title" onClick={(e) => { if(e.target===e.currentTarget) window.closeSpeechModal?.() }}>
      <div className="modal-dialog" style={{maxWidth: "440px"}}>
        <button type="button" className="modal-close-btn" onClick={(e) => { window.closeSpeechModal?.() }} aria-label="Close"><i className="fas fa-times"></i></button>
        <span className="pill emerald" style={{marginBottom: "8px"}}><i className="fas fa-microphone-alt"></i> FOUNDER INTRODUCTION SPEECH</span>
        <h3 id="speech-modal-title" style={{fontSize: "1.15rem", marginBottom: "10px"}}>Anthony Oluwaseun Matthew &mdash; Engineering Intro</h3>
        <video id="modal-speech-video" src="FILE/empirecodes_speech.mp4" controls playsInline preload="metadata" style={{width: "100%", maxHeight: "70vh", borderRadius: "12px", background: "#000", aspectRatio: "9/16", objectFit: "contain"}}>
          <source src="FILE/empirecodes_speech.mp4" type="video/mp4" />
        </video>
      </div>
    </div>

    {/* MODAL: PRODUCTION SOURCE CODE WORKBENCH */}
    <div id="workbench-modal" className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="workbench-title" onClick={(e) => { if(e.target===e.currentTarget) window.closeWorkbenchModal?.() }}>
      <div className="modal-dialog" style={{maxWidth: "880px"}}>
        <button type="button" className="modal-close-btn" onClick={(e) => { window.closeWorkbenchModal?.() }} aria-label="Close"><i className="fas fa-times"></i></button>
        <span className="pill emerald" style={{marginBottom: "8px"}}><i className="fas fa-code-branch"></i> SYSTEMS ARCHITECTURE WORKBENCH</span>
        <h3 id="workbench-title" style={{fontSize: "1.25rem", marginBottom: "4px"}}>Dual-Stack Production Code Patterns</h3>
        <p style={{fontSize: "0.8rem", color: "var(--text-muted)", margin: "0 0 14px"}}>
          Inspect exact decoupled patterns linking React Native Expo mobile clients, Django DRF ACID ledgers, FastAPI EmpireSwitch circuit breakers, and client acoustic telemetry.
        </p>

        <div className="workbench-shell">
          <div className="workbench-tabs" role="tablist">
            <button type="button" id="wb-tab-rn" className="workbench-tab active" onClick={(e) => { window.switchCodeTab?.('rn') }}><i className="fab fa-react" style={{color: "var(--cyan)"}}></i> React Native Mobile</button>
            <button type="button" id="wb-tab-drf" className="workbench-tab" onClick={(e) => { window.switchCodeTab?.('drf') }}><i className="fab fa-python" style={{color: "var(--emerald-bright)"}}></i> Django DRF ACID</button>
            <button type="button" id="wb-tab-switch" className="workbench-tab" onClick={(e) => { window.switchCodeTab?.('switch') }}><i className="fas fa-random" style={{color: "var(--cyan)"}}></i> FastAPI Switch</button>
            <button type="button" id="wb-tab-curl" className="workbench-tab" onClick={(e) => { window.switchCodeTab?.('curl') }}><i className="fas fa-terminal" style={{color: "var(--gold-soft)"}}></i> Webhook cURL &amp; SDK</button>
            <button type="button" id="wb-tab-web" className="workbench-tab" onClick={(e) => { window.switchCodeTab?.('web') }}><i className="fas fa-globe" style={{color: "var(--gold-soft)"}}></i> Web Audio Synth</button>
          </div>
          <div className="workbench-topbar">
            <span id="wb-file-path">empirecodes_mobile_app/src/services/PaymentEngine.js</span>
            <button type="button" onClick={(e) => { window.copyWorkbenchSnippet?.() }} className="btn btn-gold btn-sm" style={{padding: "4px 10px", fontSize: "0.66rem"}}>
              <i className="fas fa-copy"></i> Copy Snippet
            </button>
          </div>
          <pre id="wb-code-pre" className="workbench-pre"></pre>
        </div>

        <div style={{marginTop: "12px", padding: "11px 14px", borderRadius: "9px", background: "rgba(16, 185, 129, 0.07)", border: "1px solid rgba(52, 211, 153, 0.25)", fontSize: "0.76rem", color: "var(--text-soft)"}}>
          <strong style={{color: "var(--emerald-bright)"}}>ARCHITECTURAL GUARANTEE:</strong> Mobile apps attach deterministic <code>X-Idempotency-Key</code> stamps, DRF locks transaction rows via <code>select_for_update()</code> after timing-safe HMAC verification, and EmpireSwitch encrypts merchant processor secrets via PBKDF2-HMAC-SHA256.
        </div>
      </div>
    </div>

    {/* MODAL: CREDENTIAL VAULT */}
    <div id="cred-vault-backdrop" className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => { if(e.target===e.currentTarget) window.closeCredVaultModal?.() }}>
      <div className="modal-dialog">
        <button type="button" className="modal-close-btn" onClick={(e) => { window.closeCredVaultModal?.() }} aria-label="Close"><i className="fas fa-times"></i></button>
        <span className="pill gold" style={{marginBottom: "10px"}}><i className="fas fa-certificate"></i> VERIFIED CREDENTIAL RECORD</span>
        <div id="cred-vault-body" style={{fontSize: "0.86rem", color: "var(--text-soft)", lineHeight: "1.6"}}></div>
      </div>
    </div>

    {/* MODAL: TELEGRAM BOT */}
    <div id="telegram-bot-modal" className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => { if(e.target===e.currentTarget) window.closeTelegramBotModal?.() }}>
      <div className="modal-dialog" style={{maxWidth: "520px"}}>
        <button type="button" className="modal-close-btn" onClick={(e) => { window.closeTelegramBotModal?.() }} aria-label="Close"><i className="fas fa-times"></i></button>
        <span className="pill cyan" style={{marginBottom: "10px"}}><i className="fab fa-telegram"></i> @EMPIRECODES_BOT</span>
        <h3 style={{fontSize: "1.2rem", marginBottom: "8px"}}>AI Project Scoper &amp; Business Secretary</h3>
        <p style={{fontSize: "0.84rem", color: "var(--text-muted)", marginBottom: "14px"}}>
          Chat with Anthony Matthew's automated Python Telegram assistant to scope builds in 5 steps, query system availability, or initiate a consultation.
        </p>
        <div style={{display: "flex", flexDirection: "column", gap: "8px"}}>
          <a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" className="btn btn-cyan"><i className="fab fa-telegram"></i> Launch @empirecodes_bot</a>{" "}<a href="https://t.me/empirecodes_bot?start=build" target="_blank" rel="noopener" className="btn"><i className="fas fa-hammer"></i> Start 5-Step Build Scope</a>{" "}<a href="https://t.me/empirecodes_bot?start=ai" target="_blank" rel="noopener" className="btn"><i className="fas fa-brain"></i> Ask AI Architecture Mode</a>
        </div>
      </div>
    </div>

    {/* MODAL: LEAVE CLIENT REVIEW */}
    <div id="review-modal" className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => { if(e.target===e.currentTarget) window.closeReviewModal?.() }}>
      <div className="modal-dialog" style={{maxWidth: "520px"}}>
        <button type="button" className="modal-close-btn" onClick={(e) => { window.closeReviewModal?.() }} aria-label="Close"><i className="fas fa-times"></i></button>
        <h3 style={{fontSize: "1.2rem", marginBottom: "12px"}}><i className="fas fa-star" style={{color: "var(--gold-soft)"}}></i> Submit Client Review</h3>
        <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
          <input id="rev-author" type="text" className="form-input" placeholder="Your Name & Company" />
          <div style={{display: "grid", gridTemplateColumns: "1fr 140px", gap: "8px"}}>
            <input id="rev-scope" type="text" className="form-input" placeholder="Role / Scope (e.g., CTO • Fintech API)" />
            <select id="rev-rating" className="form-select" aria-label="Star Rating">
              <option value="5.0">&#9733;&#9733;&#9733;&#9733;&#9733; 5.0</option>
              <option value="4.9">&#9733;&#9733;&#9733;&#9733;&#9733; 4.9</option>
              <option value="4.5">&#9733;&#9733;&#9733;&#9733; 4.5</option>
            </select>
          </div>
          <textarea id="rev-text" rows="3" className="form-textarea" placeholder="Share your experience working with EmpireCodes..." defaultValue={""} />
          <button type="button" onClick={(e) => { window.submitClientReview?.() }} className="btn btn-emerald"><i className="fab fa-whatsapp"></i> Send Verified Review via WhatsApp</button>
        </div>
      </div>
    </div>

    {/* MODAL: COMMAND PALETTE (CTRL+K) */}
    <div id="cmdk-backdrop" className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => { if(e.target===e.currentTarget) window.closeCmdPalette?.() }}>
      <div className="modal-dialog" style={{maxWidth: "560px", padding: "16px"}}>
        <div style={{display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border)", paddingBottom: "10px", marginBottom: "10px"}}>
          <i className="fas fa-search" style={{color: "var(--cyan)"}}></i>
          <input id="cmdk-search-input" type="text" placeholder="Jump to mobile apps, EmpireSwitch, certifications, currency..." style={{flex: "1", background: "transparent", border: "none", outline: "none", color: "var(--text)", fontSize: "0.88rem"}} />
          <button type="button" onClick={(e) => { window.closeCmdPalette?.() }} className="btn btn-sm">ESC</button>
        </div>
        <div id="cmdk-list" style={{display: "flex", flexDirection: "column", gap: "6px", maxHeight: "320px", overflowY: "auto"}}></div>
      </div>
    </div>
    </>
  );
}
