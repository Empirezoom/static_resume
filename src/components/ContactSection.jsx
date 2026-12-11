export default function ContactSection() {
  return (
    <>
<section id="contact" className="section">
      <div className="container">
        <div className="closing-editorial sr-reveal">
          <canvas id="closing-elemental-canvas" className="closing-fx-canvas" aria-hidden="true"></canvas>
          <div className="eyebrow" style={{justifyContent: "center"}}><i className="fas fa-terminal"></i> Direct Architect Access</div>
          <h2>Let&rsquo;s Build Something <span className="serif-italic closing-unbreakable-word">Unbreakable.<span className="closing-unbreakable-sparks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span></span></h2>
          <p style={{fontSize: "0.94rem", color: "var(--text-muted)", maxWidth: "560px", margin: "0 auto"}}>
            Ready to engineer a zero-loss fintech platform, React Native mobile release, or high-concurrency backend architecture.
          </p>
        </div>
        <div className="contact-grid">
          <div className="card">
            <div className="contact-founder-head">
              <div className="contact-avatar-badge">
                <img src="vendor/art/founder-portrait.jpg" alt="Anthony Matthew" />
              </div>
              <div>
                <div className="eyebrow" style={{marginBottom: "4px"}}><i className="fas fa-handshake"></i> Direct Channels &amp; Consultation</div>
                <h2 style={{fontSize: "1.55rem", margin: "0"}}>Work With Anthony Matthew</h2>
              </div>
            </div>
            <p style={{fontSize: "0.85rem", color: "var(--text-muted)", margin: "0 0 18px"}}>
              Available for senior full-stack engineering roles, React Native mobile app builds, Paystack/EmpireSwitch integrations, and architecture advisory.
            </p>

            <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "14px"}}>
              <a href="https://wa.me/2348173057810" target="_blank" rel="noopener" className="btn btn-emerald btn-sm"><i className="fab fa-whatsapp"></i> +234 817 305 7810</a>{" "}<a href="tel:+2348135362561" className="btn btn-sm"><i className="fas fa-phone"></i> +234 813 536 2561</a>{" "}<a href="mailto:ceo@empirecodes.com.ng" className="btn btn-sm"><i className="fas fa-envelope"></i> ceo@empirecodes.com.ng</a>{" "}<a href="mailto:matthew@empirecodes.com.ng" className="btn btn-sm"><i className="fas fa-envelope"></i> matthew@empirecodes.com.ng</a>
            </div>

            <div style={{background: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.28)", borderRadius: "10px", padding: "14px", marginBottom: "14px"}}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "6px"}}>
                <strong style={{fontSize: "0.88rem", color: "var(--text)"}}>60-Min Discovery Session</strong>{" "}<span id="discovery-price-badge" className="pill cyan">$25 / &#8358;10,000</span>
              </div>
              <p style={{fontSize: "0.76rem", color: "var(--text-muted)", margin: "0 0 10px"}}>
                Let us review your system design, mobile app plan, or payment integration together (100% credited toward your project build).
              </p>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                <a href="https://paystack.shop/pay/empirecodes-consultation" target="_blank" rel="noopener" className="btn btn-cyan btn-sm"><i className="fas fa-calendar-check"></i> Book via Paystack</a>{" "}<a href="https://paystack.shop/pay/support-empirecodes" target="_blank" rel="noopener" className="btn btn-sm"><i className="fas fa-heart" style={{color: "var(--danger)"}}></i> Support Studio</a>
              </div>
            </div>

            <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
              <button type="button" onClick={(e) => { window.downloadVCard?.() }} className="btn btn-sm"><i className="fas fa-address-card"></i> Save Contact (.vcf)</button>
              <a href="FILE/Anthony_Matthew_CV_v7.pdf" download className="btn btn-gold btn-sm"><i className="fas fa-download"></i> CV PDF</a>
            </div>

            <div className="contact-socials-box" aria-label="Official Social Channels">
              <div style={{fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "9px"}}>
                <i className="fas fa-globe" style={{color: "var(--emerald-bright)"}}></i> Follow &amp; Connect Across Platforms
              </div>
              <div style={{display: "flex", flexWrap: "wrap", gap: "7px"}}>
                <a href="https://github.com/Empirezoom" target="_blank" rel="noopener" className="social-pill-btn is-gh"><i className="fab fa-github"></i> GitHub</a>{" "}<a href="https://linkedin.com/in/anthony-oluwaseun-3b9a71332/" target="_blank" rel="noopener" className="social-pill-btn is-li"><i className="fab fa-linkedin" style={{color: "#0a66c2"}}></i> LinkedIn</a>{" "}<a href="https://www.facebook.com/profile.php?id=61595900098151" target="_blank" rel="noopener" className="social-pill-btn is-fb"><i className="fab fa-facebook" style={{color: "#1877f2"}}></i> Facebook</a>{" "}<a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" className="social-pill-btn is-tt"><i className="fab fa-tiktok"></i> TikTok (@empirecodes.com.ng)</a>{" "}<a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" className="social-pill-btn is-tg"><i className="fab fa-telegram" style={{color: "#2aabee"}}></i> Telegram Bot (@empirecodes_bot)</a>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="eyebrow is-cyan"><i className="fas fa-paper-plane"></i> Start a Project or Hire Full-Time</div>
            <h3 style={{fontSize: "1.25rem", marginBottom: "14px"}}>Send Project Details</h3>
            <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
              <div>
                <label htmlFor="rfq-name" style={{display: "block", fontSize: "0.74rem", color: "var(--text-muted)", marginBottom: "4px"}}>Your Name / Company</label>
                <input id="rfq-name" type="text" className="form-input" placeholder="e.g. Chinedu Okonkwo — Apex Fintech" />
              </div>
              <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px"}}>
                <div>
                  <label htmlFor="rfq-service" style={{display: "block", fontSize: "0.74rem", color: "var(--text-muted)", marginBottom: "4px"}}>What Do You Need?</label>
                  <select id="rfq-service" className="form-select">
                    <option value="React Native Mobile App (Android + iOS)">React Native Mobile App</option>
                    <option value="EmpireSwitch Multi-Rail Payment Integration">EmpireSwitch / Fintech Payments</option>
                    <option value="Full-Stack Web Platform (React + Django/FastAPI)">Full-Stack Web Platform</option>
                    <option value="AI Agent / Telegram Bot Architecture">AI Agent / Automation Bot</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="rfq-timeline" style={{display: "block", fontSize: "0.74rem", color: "var(--text-muted)", marginBottom: "4px"}}>Target Timeline</label>
                  <select id="rfq-timeline" className="form-select">
                    <option value="Urgent MVP (1-2 Weeks)">Urgent MVP (1&ndash;2 Weeks)</option>
                    <option value="Standard Sprint (3-5 Weeks)">Standard Sprint (3&ndash;5 Weeks)</option>
                    <option value="Enterprise Retainer">Full-Time / Enterprise Retainer</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="rfq-notes" style={{display: "block", fontSize: "0.74rem", color: "var(--text-muted)", marginBottom: "4px"}}>Goals &amp; Key Features</label>
                <textarea id="rfq-notes" rows="4" className="form-textarea" placeholder="Describe what you want to build, payment methods needed, or the open role..." defaultValue={""} />
              </div>
              <div style={{display: "flex", gap: "10px", flexWrap: "wrap"}}>
                <button type="button" onClick={(e) => { window.transmitRFQ?.('whatsapp') }} className="btn btn-emerald magnetic-btn" style={{flex: "1"}}><i className="fab fa-whatsapp"></i> Send on WhatsApp</button>
                <button type="button" onClick={(e) => { window.transmitRFQ?.('email') }} className="btn btn-cyan magnetic-btn" style={{flex: "1"}}><i className="fas fa-envelope"></i> Send via Email</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
