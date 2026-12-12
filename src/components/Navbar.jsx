import { useEffect } from "react";

export default function Navbar({ isSubpage = false }) {
  const link = (hash) => (isSubpage ? `./${hash}` : hash);
  useEffect(() => {
    const isLight = document.documentElement.getAttribute("data-color-mode") === "light";
    window.__ecSyncColorChrome?.(isLight);
    const st = document.documentElement.getAttribute("data-studio-theme") || "emerald";
    document.querySelectorAll(".theme-dot").forEach((d) => {
      d.classList.toggle("active", d.getAttribute("data-theme-opt") === st);
    });
  }, []);

  return (
    <>
<header id="ec-navbar">
      <div className="ec-nav-inner">
        <a href={link("#hero")} className="ec-brand" aria-label="EmpireCodes Home">
          <img src="empirecodes_logo.jpg" alt="EmpireCodes Logo" className="ec-brand-logo" />
          <div>
            <div className="ec-brand-title">EMPIRECODES</div>
            <div className="ec-brand-sub">Web &bull; Mobile &bull; Fintech</div>
          </div>
        </a>

        <nav className="ec-nav-links" aria-label="Primary Navigation">
          <a href={link("#mobile-apps")} className="ec-nav-link is-emerald"><i className="fas fa-mobile-alt"></i> Mobile Apps</a>{" "}<a href={link("#empireswitch")} className="ec-nav-link is-cyan"><i className="fas fa-random"></i> EmpireSwitch 2.0</a>{" "}<a href="https://blog.empirecodes.com.ng/" target="_blank" rel="noopener" className="ec-nav-link" style={{color: "var(--gold-soft)", background: "rgba(245,158,11,0.09)", border: "1px solid rgba(245,158,11,0.28)"}}><i className="fas fa-newspaper"></i> EmpireBlog</a>{" "}<a href={link("#projects")} className="ec-nav-link">Systems (15)</a>{" "}<a href={link("#services")} className="ec-nav-link">Services</a>{" "}<a href={link("#labs")} className="ec-nav-link">Labs</a>{" "}<a href={link("#reviews")} className="ec-nav-link">FAQ</a>
        </nav>

        <div className="ec-nav-actions">
          <div className="theme-swatch-group desktop-only" role="group" aria-label="Accent Color Scheme">
            <button type="button" className="theme-dot is-emerald active" data-theme-opt="emerald" onClick={(e) => { window.setStudioTheme?.('emerald', e.currentTarget) }} title="Emerald Theme" aria-label="Emerald Accent"></button>
            <button type="button" className="theme-dot is-cyber" data-theme-opt="cyber" onClick={(e) => { window.setStudioTheme?.('cyber', e.currentTarget) }} title="Cyber Blue Theme" aria-label="Cyber Blue Accent"></button>
            <button type="button" className="theme-dot is-sovereign" data-theme-opt="sovereign" onClick={(e) => { window.setStudioTheme?.('sovereign', e.currentTarget) }} title="Gold Theme" aria-label="Gold Accent"></button>
          </div>
          <button type="button" id="color-mode-toggle" className="nav-icon-btn" onClick={(e) => { window.toggleColorMode?.() }} aria-label="Switch to Light Mode" title="Switch to Light Mode">
            <i className="fas fa-sun" id="color-mode-icon"></i>{" "}<span id="color-mode-label">Light</span>
          </button>
          <button type="button" className="nav-icon-btn" onClick={(e) => { window.openCmdPalette?.() }} aria-label="Command Palette">
            <i className="fas fa-terminal" style={{color: "var(--cyan)"}}></i>{" "}<span className="cmdk-txt">Cmd</span>{" "}<kbd>Ctrl+K</kbd>
          </button>
          <button type="button" id="audio-toggle" className="nav-icon-btn nav-audio-active" onClick={(e) => { window.toggleAudio?.() }} aria-label="Toggle UI Audio">
            <i className="fas fa-volume-up" id="audio-toggle-icon"></i>{" "}<span id="audio-toggle-label">FX: ON</span>
          </button>
          <a href={link("#contact")} className="nav-cta-btn magnetic-btn"><i className="fas fa-paper-plane"></i> Hire</a>
          <button type="button" id="ec-mobile-toggle" aria-label="Open Navigation Menu" aria-expanded="false" aria-controls="ec-mobile-drawer">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </header>

    <div id="ec-nav-scroll-fx" aria-hidden="true">
      <div className="ec-code-carrier">
        <div className="ec-code-stream"></div>
        <div className="ec-code-cursor is-left">&lt;nav&gt;</div>
        <div className="ec-code-token">async function bootEmpireCodes() {"{"} return hydrate(200); {"}"}</div>
        <div className="ec-code-cursor is-right">&lt;/nav&gt;</div>
      </div>
    </div>

    {/* MOBILE NAVIGATION DRAWER */}
    <div id="ec-mobile-drawer" role="dialog" aria-label="Mobile Navigation" aria-hidden="true">
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "6px 10px", borderRadius: "9px", background: "rgba(128,128,128,0.06)", border: "1px solid var(--border)", marginBottom: "2px", flexWrap: "wrap"}}>
        <button type="button" id="mob-color-mode-toggle" className="nav-icon-btn" onClick={(e) => { window.toggleColorMode?.() }} style={{height: "28px", padding: "0 9px"}} aria-label="Switch to Light Mode">
          <i className="fas fa-sun" id="mob-color-mode-icon"></i>{" "}<span id="mob-color-mode-label">Switch to Light Mode</span>
        </button>
        <div className="theme-swatch-group" role="group" aria-label="Mobile Accent Color Theme">
          <button type="button" className="theme-dot is-emerald active" data-theme-opt="emerald" onClick={(e) => { window.setStudioTheme?.('emerald', e.currentTarget) }} aria-label="Emerald Accent"></button>
          <button type="button" className="theme-dot is-cyber" data-theme-opt="cyber" onClick={(e) => { window.setStudioTheme?.('cyber', e.currentTarget) }} aria-label="Cyber Blue Accent"></button>
          <button type="button" className="theme-dot is-sovereign" data-theme-opt="sovereign" onClick={(e) => { window.setStudioTheme?.('sovereign', e.currentTarget) }} aria-label="Gold Accent"></button>
        </div>
      </div>
      <a href={link("#mobile-apps")} className="ec-drawer-link">{" "}<span><i className="fas fa-mobile-alt" style={{color: "var(--emerald-bright)", width: "22px"}}></i> Mobile Apps (Suite + Switch APK)</span>{" "}<span className="pill emerald">2 APKs</span>{" "}</a>{" "}<a href={link("#production-architecture-demo")} className="ec-drawer-link">{" "}<span><i className="fas fa-play-circle" style={{color: "var(--cyan)", width: "22px"}}></i> Loom &amp; HD App Walkthrough</span>{" "}<span className="pill cyan">1080p</span>{" "}</a>{" "}<a href={link("#empireswitch")} className="ec-drawer-link">{" "}<span><i className="fas fa-random" style={{color: "var(--cyan)", width: "22px"}}></i> EmpireSwitch 2.0 Orchestrator</span>{" "}<span className="pill emerald">LIVE</span>{" "}</a>{" "}<a href="https://blog.empirecodes.com.ng/" target="_blank" rel="noopener" className="ec-drawer-link">{" "}<span><i className="fas fa-newspaper" style={{color: "var(--gold-soft)", width: "22px"}}></i> EmpireBlog (Pulse, Sparks &amp; Live)</span>{" "}<span className="pill gold">LIVE</span>{" "}</a>{" "}<a href={link("#projects")} className="ec-drawer-link">{" "}<span><i className="fas fa-layer-group" style={{color: "var(--gold-soft)", width: "22px"}}></i> All Deployed Systems (15)</span>{" "}<i className="fas fa-chevron-right" style={{color: "var(--text-muted)"}}></i>{" "}</a>{" "}<a href={link("#architecture-depth")} className="ec-drawer-link">{" "}<span><i className="fas fa-code-branch" style={{color: "var(--emerald-bright)", width: "22px"}}></i> Senior Architecture &amp; Case Studies</span>{" "}<i className="fas fa-chevron-right" style={{color: "var(--text-muted)"}}></i>{" "}</a>{" "}<a href={link("#services")} className="ec-drawer-link">{" "}<span><i className="fas fa-cubes" style={{color: "var(--cyan)", width: "22px"}}></i> Engineering Services &amp; Workflow</span>{" "}<i className="fas fa-chevron-right" style={{color: "var(--text-muted)"}}></i>{" "}</a>{" "}<a href={link("#labs")} className="ec-drawer-link">{" "}<span><i className="fas fa-flask" style={{color: "#a78bfa", width: "22px"}}></i> Engineering Labs &amp; Hardware Probe</span>{" "}<i className="fas fa-chevron-right" style={{color: "var(--text-muted)"}}></i>{" "}</a>{" "}<a href={link("#estimator")} className="ec-drawer-link">{" "}<span><i className="fas fa-calculator" style={{color: "var(--gold-soft)", width: "22px"}}></i> Sprint &amp; Architecture Estimator</span>{" "}<i className="fas fa-chevron-right" style={{color: "var(--text-muted)"}}></i>{" "}</a>{" "}<a href={link("#experience")} className="ec-drawer-link">{" "}<span><i className="fas fa-briefcase" style={{color: "var(--emerald-bright)", width: "22px"}}></i> Experience Timeline &amp; Stack</span>{" "}<i className="fas fa-chevron-right" style={{color: "var(--text-muted)"}}></i>{" "}</a>{" "}<a href={link("#credentials")} className="ec-drawer-link">{" "}<span><i className="fas fa-graduation-cap" style={{color: "var(--emerald-bright)", width: "22px"}}></i> Education &amp; Certifications</span>{" "}<i className="fas fa-chevron-right" style={{color: "var(--text-muted)"}}></i>{" "}</a>{" "}<a href={link("#contact")} className="ec-drawer-link">{" "}<span><i className="fas fa-envelope" style={{color: "var(--cyan)", width: "22px"}}></i> Hire Anthony / Direct RFQ</span>{" "}<i className="fas fa-chevron-right" style={{color: "var(--text-muted)"}}></i>{" "}</a>
      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "6px"}}>
        <a href="downloads/empirecodes.apk" download className="btn btn-emerald btn-sm"><i className="fab fa-android"></i> Suite APK</a>{" "}<a href="https://empirecodes.com.ng/empireswitchv2/download/android" className="btn btn-cyan btn-sm"><i className="fab fa-android"></i> Switch APK</a>
      </div>
      <div style={{marginTop: "6px", paddingTop: "8px", borderTop: "1px solid var(--border)", display: "flex", flexWrap: "wrap", gap: "6px"}}>
        <a href="https://github.com/Empirezoom" target="_blank" rel="noopener" className="social-pill-btn is-gh"><i className="fab fa-github"></i> GitHub</a>{" "}<a href="https://linkedin.com/in/oluwaseun-anthony-3b9a71332/" target="_blank" rel="noopener" className="social-pill-btn is-li"><i className="fab fa-linkedin" style={{color: "#0a66c2"}}></i> LinkedIn</a>{" "}<a href="https://www.facebook.com/profile.php?id=61595900098151" target="_blank" rel="noopener" className="social-pill-btn is-fb"><i className="fab fa-facebook" style={{color: "#1877f2"}}></i> Facebook</a>{" "}<a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" className="social-pill-btn is-tt"><i className="fab fa-tiktok"></i> TikTok</a>{" "}<a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" className="social-pill-btn is-tg"><i className="fab fa-telegram" style={{color: "#2aabee"}}></i> Bot</a>
      </div>
    </div>
    </>
  );
}
