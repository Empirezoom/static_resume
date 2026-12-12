export default function FooterAndDock({ isSubpage = false }) {
  return (
    <>
<footer id="footer">
      <div className="container" style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px"}}>
        <div>
          <strong style={{color: "var(--text)", fontFamily: "var(--font-crest)", letterSpacing: "0.08em"}}>EMPIRECODES</strong>
          <div style={{fontSize: "0.76rem", marginTop: "3px"}}>&copy; 2026 Anthony Oluwaseun Matthew &bull; Somolu, Lagos, Nigeria &bull; All Systems Verified &bull; <a href="policy.html" style={{color: "var(--cyan)"}}>Company &amp; Privacy Policy</a>{isSubpage ? <> &bull; <a href="./" style={{color: "var(--emerald-bright)"}}>Portfolio Home</a></> : null}</div>
        </div>
        <div style={{display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center"}}>
          <a href="https://github.com/Empirezoom" target="_blank" rel="noopener" className="social-pill-btn is-gh"><i className="fab fa-github"></i> GitHub</a>{" "}<a href="https://linkedin.com/in/oluwaseun-anthony-3b9a71332/" target="_blank" rel="noopener" className="social-pill-btn is-li"><i className="fab fa-linkedin" style={{color: "#0a66c2"}}></i> LinkedIn</a>{" "}<a href="https://www.facebook.com/profile.php?id=61595900098151" target="_blank" rel="noopener" className="social-pill-btn is-fb"><i className="fab fa-facebook" style={{color: "#1877f2"}}></i> Facebook</a>{" "}<a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" className="social-pill-btn is-tt"><i className="fab fa-tiktok"></i> TikTok</a>{" "}<a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" className="social-pill-btn is-tg"><i className="fab fa-telegram" style={{color: "#2aabee"}}></i> Telegram Bot</a>{" "}<a href="downloads/empirecodes.apk" download className="social-pill-btn" style={{color: "var(--emerald-bright)"}}><i className="fab fa-android"></i> Suite APK</a>{" "}<a href="https://empirecodes.com.ng/empireswitchv2/" target="_blank" rel="noopener" className="social-pill-btn" style={{color: "var(--cyan)"}}><i className="fas fa-random"></i> EmpireSwitch</a>
        </div>
      </div>
    </footer>

    {/* FLOATING RIGHT-EDGE SOCIAL RAIL (WIDE DESKTOP), BACK TO TOP, VIEWPORT HUD DOCK & TOAST */}
    <aside id="ec-social-rail" className="ec-social-rail" aria-label="Quick Social Links">
      <a href="https://github.com/Empirezoom" target="_blank" rel="noopener" className="ec-rail-link" data-tip="GitHub @Empirezoom" aria-label="GitHub"><i className="fab fa-github"></i></a>{" "}<a href="https://linkedin.com/in/oluwaseun-anthony-3b9a71332/" target="_blank" rel="noopener" className="ec-rail-link" data-tip="LinkedIn Profile" aria-label="LinkedIn"><i className="fab fa-linkedin" style={{color: "#0a66c2"}}></i></a>{" "}<a href="https://www.facebook.com/profile.php?id=61595900098151" target="_blank" rel="noopener" className="ec-rail-link" data-tip="Facebook Page" aria-label="Facebook"><i className="fab fa-facebook" style={{color: "#1877f2"}}></i></a>{" "}<a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" className="ec-rail-link" data-tip="TikTok @empirecodes.com.ng" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>{" "}<a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" className="ec-rail-link" data-tip="Telegram @empirecodes_bot" aria-label="Telegram Bot"><i className="fab fa-telegram" style={{color: "#2aabee"}}></i></a>
    </aside>
    <div id="section-hud-dock" aria-label="Live Viewport Telemetry">
      <span className="pulse-dot" style={{width: "7px", height: "7px"}}></span>{" "}<span id="hud-section-label">01 // STUDIO OVERVIEW</span>
      <button type="button" onClick={(e) => { window.openCmdPalette?.() }} className="hud-cmd-btn">Ctrl+K</button>
    </div>
    <button type="button" id="back-to-top" onClick={(e) => { window.scrollTo({top:0, behavior:'smooth'}) }} aria-label="Scroll to top">
      <svg className="btt-ring-svg" viewBox="0 0 44 44" aria-hidden="true">
        <circle className="btt-ring-bg" cx="22" cy="22" r="20"></circle>
        <circle id="btt-ring-progress" className="btt-ring-progress" cx="22" cy="22" r="20"></circle>
      </svg>
      <i className="fas fa-arrow-up"></i>
    </button>
    <div id="toast" role="status" aria-live="polite"></div>
    </>
  );
}
