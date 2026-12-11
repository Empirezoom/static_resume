export default function SocialFeedsSection() {
  return (
    <>
<section id="social-embeds" className="section section-tight">
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow is-cyan"><i className="fas fa-satellite-dish"></i> Interactive Map-Style Channels</div>
            <h2 className="section-title">Live Embedded Social Previews</h2>
            <p className="section-sub">Browse verified social viewports in one synchronized showcase &mdash; LinkedIn credentials, GitHub commit telemetry, Facebook studio feed, TikTok build logs &amp; NYSC vlogs (@empirecodes.com.ng), and the 24/7 Telegram AI bot.</p>
          </div>
          <a href="#contact" className="btn btn-cyan btn-sm"><i className="fas fa-paper-plane"></i> Book Direct Call</a>
        </div>

        <div className="social-stage-shell sr-reveal">
          <canvas id="social-constellation-canvas" className="social-constellation-canvas" aria-hidden="true"></canvas>

          <div className="social-platform-tabs" role="tablist" aria-label="Select Social Platform Viewport">
            <button type="button" role="tab" aria-selected="true" className="social-tab-btn is-active" data-soc-idx="0" onClick={(e) => { window.selectSocialEmbed?.(0, e.currentTarget) }}><i className="fab fa-linkedin" style={{color: "#38bdf8"}}></i> LinkedIn</button>
            <button type="button" role="tab" aria-selected="false" className="social-tab-btn" data-soc-idx="1" onClick={(e) => { window.selectSocialEmbed?.(1, e.currentTarget) }}><i className="fab fa-github"></i> GitHub</button>
            <button type="button" role="tab" aria-selected="false" className="social-tab-btn" data-soc-idx="2" onClick={(e) => { window.selectSocialEmbed?.(2, e.currentTarget) }}><i className="fab fa-facebook" style={{color: "#60a5fa"}}></i> Facebook</button>
            <button type="button" role="tab" aria-selected="false" className="social-tab-btn" data-soc-idx="3" onClick={(e) => { window.selectSocialEmbed?.(3, e.currentTarget) }}><i className="fab fa-tiktok"></i> TikTok (@empirecodes.com.ng)</button>
            <button type="button" role="tab" aria-selected="false" className="social-tab-btn" data-soc-idx="4" onClick={(e) => { window.selectSocialEmbed?.(4, e.currentTarget) }}><i className="fab fa-telegram" style={{color: "#2aabee"}}></i> Telegram Bot</button>
          </div>

          <div className="social-carousel-wrap">
            <div id="social-embed-swiper" className="swiper">
              <div className="swiper-wrapper">
                {/* SLIDE 0: LINKEDIN */}
                <article className="swiper-slide social-embed-card" data-platform="linkedin">
                  <div className="soc-embed-topbar">
                    <div className="soc-url-bar"><i className="fas fa-lock" style={{color: "#34d399"}}></i> linkedin.com/in/anthony-oluwaseun-3b9a71332</div>
                    <span className="soc-live-pill"><span className="pulse-dot" style={{width: "5px", height: "5px"}}></span> LIVE</span>
                  </div>
                  <div className="soc-embed-banner is-li">
                    <span className="pill" style={{background: "rgba(0,0,0,0.38)", color: "#fff", borderColor: "rgba(255,255,255,0.22)"}}><i className="fab fa-linkedin"></i> LinkedIn Profile</span>{" "}<span className="badge-chip" style={{background: "rgba(255,255,255,0.16)", color: "#fff"}}>5+ YRS EXP</span>
                  </div>
                  <div className="soc-embed-body">
                    <div className="soc-avatar-row">
                      <div className="soc-avatar-badge"><img src="vendor/art/founder-portrait.jpg" width="56" height="56" alt="Anthony Oluwaseun Matthew on LinkedIn" /></div>
                      <a href="https://linkedin.com/in/anthony-oluwaseun-3b9a71332/" target="_blank" rel="noopener" className="btn btn-sm" style={{background: "#0a66c2", borderColor: "#0a66c2", color: "#fff", fontSize: "0.7rem", padding: "6px 12px"}}>Connect <i className="fas fa-external-link-alt"></i></a>
                    </div>
                    <h3 className="soc-profile-name">Anthony Oluwaseun Matthew <i className="fas fa-check-circle" style={{color: "#38bdf8", fontSize: "0.8rem"}} title="Verified Profile"></i></h3>
                    <div className="soc-profile-handle">in/anthony-oluwaseun-3b9a71332 &bull; Lagos, Nigeria</div>
                    <p className="soc-profile-bio">Senior Full-Stack Web, Mobile (Android &amp; iOS) &amp; FinTech Engineer &bull; B.Tech Mathematics (Operations Research) &bull; Instructor of 100+ developers.</p>
                    <div className="soc-preview-widget">
                      <div style={{fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "var(--emerald-bright)", marginBottom: "5px"}}>FEATURED ARCHITECTURE UPDATE</div>
                      <div style={{fontSize: "0.75rem", lineHeight: "1.45", color: "var(--text-soft)"}}>Engineered <strong>EmpireSwitch 2.0</strong> multi-gateway payment failover across Paystack, Flutterwave &amp; Monnify with sub-second circuit breaking.</div>
                    </div>
                    <div className="soc-card-footer">
                      <span className="pill cyan" style={{fontSize: "0.62rem"}}>Open to Remote / Senior Roles</span>{" "}<a href="https://linkedin.com/in/anthony-oluwaseun-3b9a71332/" target="_blank" rel="noopener" style={{fontSize: "0.72rem", color: "var(--cyan)", fontWeight: "700"}}>View Full Feed &rarr;</a>
                    </div>
                  </div>
                </article>

                {/* SLIDE 1: GITHUB */}
                <article className="swiper-slide social-embed-card" data-platform="github">
                  <div className="soc-embed-topbar">
                    <div className="soc-url-bar"><i className="fas fa-lock" style={{color: "#34d399"}}></i> github.com/Empirezoom</div>
                    <span className="soc-live-pill"><span className="pulse-dot" style={{width: "5px", height: "5px"}}></span> TELEMETRY</span>
                  </div>
                  <div className="soc-embed-banner is-gh">
                    <span className="pill" style={{background: "rgba(0,0,0,0.42)", color: "#34d399", borderColor: "rgba(52,211,153,0.35)"}}><i className="fab fa-github"></i> @Empirezoom</span>{" "}<span className="badge-chip" style={{background: "rgba(52,211,153,0.18)", color: "#34d399"}}>14+ SYSTEMS</span>
                  </div>
                  <div className="soc-embed-body">
                    <div className="soc-avatar-row">
                      <div className="soc-avatar-badge"><img src="vendor/art/founder-portrait.jpg" width="56" height="56" alt="Empirezoom GitHub Avatar" /></div>
                      <a href="https://github.com/Empirezoom" target="_blank" rel="noopener" className="btn btn-emerald btn-sm" style={{fontSize: "0.7rem", padding: "6px 12px"}}>Follow GitHub <i className="fas fa-external-link-alt"></i></a>
                    </div>
                    <h3 className="soc-profile-name">Empirezoom / Anthony Matthew <i className="fas fa-code-branch" style={{color: "#34d399", fontSize: "0.8rem"}}></i></h3>
                    <div className="soc-profile-handle">Python &bull; FastAPI &bull; Django DRF &bull; React Native &bull; Java</div>
                    <p className="soc-profile-bio">Production codebases covering PostgreSQL row-level mutex locking, HMAC-SHA512 webhook validators, and Expo SDK 51 mobile apps.</p>
                    <div className="soc-preview-widget">
                      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.66rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)"}}>
                        <span>COMMIT PULSE MATRIX</span>{" "}<span style={{color: "#34d399"}}>ACTIVE STACK</span>
                      </div>
                      <div className="gh-heat-grid" aria-hidden="true">
                        <span className="gh-cell lvl-1"></span><span className="gh-cell lvl-2 gh-cell-lit"></span><span className="gh-cell lvl-1"></span><span className="gh-cell lvl-3 gh-cell-lit" style={{animationDelay: "0.3s"}}></span><span className="gh-cell lvl-2"></span><span className="gh-cell"></span><span className="gh-cell lvl-2"></span><span className="gh-cell lvl-3 gh-cell-lit" style={{animationDelay: "0.7s"}}></span><span className="gh-cell lvl-1"></span><span className="gh-cell lvl-2"></span><span className="gh-cell lvl-3 gh-cell-lit" style={{animationDelay: "1.1s"}}></span><span className="gh-cell lvl-2"></span>{" "}<span className="gh-cell lvl-2"></span><span className="gh-cell lvl-3 gh-cell-lit" style={{animationDelay: "0.5s"}}></span><span className="gh-cell"></span><span className="gh-cell lvl-2"></span><span className="gh-cell lvl-3 gh-cell-lit" style={{animationDelay: "0.9s"}}></span><span className="gh-cell lvl-1"></span><span className="gh-cell lvl-3 gh-cell-lit" style={{animationDelay: "1.4s"}}></span><span className="gh-cell lvl-2"></span><span className="gh-cell lvl-2"></span><span className="gh-cell lvl-1"></span><span className="gh-cell lvl-2"></span><span className="gh-cell lvl-3 gh-cell-lit" style={{animationDelay: "0.2s"}}></span>
                      </div>
                    </div>
                    <div className="soc-card-footer">
                      <span className="pill emerald" style={{fontSize: "0.62rem"}}>15 BairesDev Verified</span>{" "}<a href="https://github.com/Empirezoom" target="_blank" rel="noopener" style={{fontSize: "0.72rem", color: "var(--emerald-bright)", fontWeight: "700"}}>Browse Repositories &rarr;</a>
                    </div>
                  </div>
                </article>

                {/* SLIDE 2: FACEBOOK */}
                <article className="swiper-slide social-embed-card" data-platform="facebook">
                  <div className="soc-embed-topbar">
                    <div className="soc-url-bar"><i className="fas fa-lock" style={{color: "#34d399"}}></i> facebook.com/profile.php?id=61595900098151</div>
                    <span className="soc-live-pill"><span className="pulse-dot" style={{width: "5px", height: "5px"}}></span> PAGE</span>
                  </div>
                  <div className="soc-embed-banner is-fb">
                    <span className="pill" style={{background: "rgba(0,0,0,0.38)", color: "#fff", borderColor: "rgba(255,255,255,0.22)"}}><i className="fab fa-facebook"></i> Facebook Studio</span>{" "}<span className="badge-chip" style={{background: "rgba(255,255,255,0.16)", color: "#fff"}}>COMMUNITY</span>
                  </div>
                  <div className="soc-embed-body">
                    <div className="soc-avatar-row">
                      <div className="soc-avatar-badge"><img src="vendor/art/founder-portrait.jpg" width="56" height="56" alt="EmpireCodes on Facebook" /></div>
                      <a href="https://www.facebook.com/profile.php?id=61595900098151" target="_blank" rel="noopener" className="btn btn-sm" style={{background: "#1877f2", borderColor: "#1877f2", color: "#fff", fontSize: "0.7rem", padding: "6px 12px"}}>Visit Page <i className="fas fa-external-link-alt"></i></a>
                    </div>
                    <h3 className="soc-profile-name">EmpireCodes Engineering <i className="fas fa-check-circle" style={{color: "#60a5fa", fontSize: "0.8rem"}}></i></h3>
                    <div className="soc-profile-handle">Software Studio &bull; Lagos &bull; Direct Client Briefings</div>
                    <p className="soc-profile-bio">Showcasing African &amp; international client launches, mobile APK releases, and software engineering mentorship updates.</p>
                    <div className="soc-preview-widget">
                      <div style={{fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "#60a5fa", marginBottom: "5px"}}>PINNED STUDIO DISPATCH</div>
                      <div style={{fontSize: "0.75rem", lineHeight: "1.45", color: "var(--text-soft)"}}>Download the signed Android builds for <strong>EmpireCodes</strong> &amp; <strong>EmpireSwitch</strong> directly on empirecodes.com.ng.</div>
                    </div>
                    <div className="soc-card-footer">
                      <span className="pill" style={{fontSize: "0.62rem"}}>Client Reviews &amp; Launches</span>{" "}<a href="https://www.facebook.com/profile.php?id=61595900098151" target="_blank" rel="noopener" style={{fontSize: "0.72rem", color: "#60a5fa", fontWeight: "700"}}>Open Facebook &rarr;</a>
                    </div>
                  </div>
                </article>

                {/* SLIDE 3: TIKTOK (RENAMED UNIFIED CHANNEL: STUDIO REELS + NYSC IMPACT) */}
                <article className="swiper-slide social-embed-card" data-platform="tiktok">
                  <div className="soc-embed-topbar">
                    <div className="soc-url-bar"><i className="fas fa-lock" style={{color: "#34d399"}}></i> tiktok.com/@empirecodes.com.ng</div>
                    <span className="soc-live-pill"><span className="pulse-dot" style={{width: "5px", height: "5px"}}></span> REELS &bull; NYSC</span>
                  </div>
                  <div className="soc-embed-banner is-tt">
                    <span className="pill" style={{background: "rgba(0,0,0,0.42)", color: "#fff", borderColor: "rgba(255,255,255,0.22)"}}><i className="fab fa-tiktok"></i> Studio &amp; NYSC</span>{" "}<span className="badge-chip" style={{background: "rgba(244,63,94,0.24)", color: "#fda4af"}}>CODE &bull; SOMOLU LG</span>
                  </div>
                  <div className="soc-embed-body">
                    <div className="soc-avatar-row">
                      <div className="soc-avatar-badge"><img src="vendor/art/founder-portrait.jpg" width="56" height="56" alt="EmpireCodes Official TikTok" /></div>
                      <a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" className="btn btn-sm" style={{background: "#e11d48", borderColor: "#e11d48", color: "#fff", fontSize: "0.7rem", padding: "6px 12px"}}>Watch TikTok <i className="fas fa-external-link-alt"></i></a>
                    </div>
                    <h3 className="soc-profile-name">@empirecodes.com.ng <i className="fas fa-film" style={{color: "#fb7185", fontSize: "0.8rem"}}></i></h3>
                    <div className="soc-profile-handle">Build Walkthroughs &bull; NYSC Procurement &amp; STEM Teaching</div>
                    <p className="soc-profile-bio">Unified short-form channel covering React Native Expo builds, Paystack webhooks, Somolu LG digital operations, and the Community Teaching Award (LA/25B/9969).</p>
                    <div className="soc-preview-widget" style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px"}}>
                      <div>
                        <div style={{fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "#fda4af"}}>ON-PAGE SPEECH VIDEO</div>
                        <div style={{fontSize: "0.74rem", color: "var(--text-soft)"}}>01:46 Founder Engineering Introduction ready right on this page.</div>
                      </div>
                      <button type="button" onClick={(e) => { window.scrollToFounderSpeech?.(true) }} className="btn btn-sm" style={{flexShrink: "0", fontSize: "0.68rem", padding: "6px 10px"}}><i className="fas fa-play"></i> Play</button>
                    </div>
                    <div className="soc-card-footer">
                      <span className="pill" style={{fontSize: "0.62rem"}}>Tech Reels &amp; NYSC Impact</span>{" "}<a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" style={{fontSize: "0.72rem", color: "#fb7185", fontWeight: "700"}}>Open @empirecodes &rarr;</a>
                    </div>
                  </div>
                </article>

                {/* SLIDE 4: TELEGRAM BOT */}
                <article className="swiper-slide social-embed-card" data-platform="telegram">
                  <div className="soc-embed-topbar">
                    <div className="soc-url-bar"><i className="fas fa-lock" style={{color: "#34d399"}}></i> t.me/empirecodes_bot</div>
                    <span className="soc-live-pill"><span className="pulse-dot" style={{width: "5px", height: "5px"}}></span> ONLINE 24/7</span>
                  </div>
                  <div className="soc-embed-banner is-tg">
                    <span className="pill" style={{background: "rgba(0,0,0,0.4)", color: "#7dd3fc", borderColor: "rgba(125,211,252,0.3)"}}><i className="fab fa-telegram"></i> AI Secretary</span>{" "}<span className="badge-chip" style={{background: "rgba(56,189,248,0.2)", color: "#bae6fd"}}>AUTOMATED</span>
                  </div>
                  <div className="soc-embed-body">
                    <div className="soc-avatar-row">
                      <div className="soc-avatar-badge"><img src="vendor/art/founder-portrait.jpg" width="56" height="56" alt="EmpireCodes Telegram Bot" /></div>
                      <a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" className="btn btn-cyan btn-sm" style={{fontSize: "0.7rem", padding: "6px 12px"}}>Launch Bot <i className="fas fa-external-link-alt"></i></a>
                    </div>
                    <h3 className="soc-profile-name">EmpireCodes AI Bot <i className="fas fa-robot" style={{color: "#38bdf8", fontSize: "0.8rem"}}></i></h3>
                    <div className="soc-profile-handle">@empirecodes_bot &bull; Instant RFQ &amp; Stack Dispatch</div>
                    <p className="soc-profile-bio">Submit mobile, web, or Paystack integration scopes directly from Telegram and receive instant architectural estimates.</p>
                    <div className="soc-preview-widget">
                      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px"}}>
                        <span style={{fontSize: "0.66rem", fontFamily: "var(--font-mono)", color: "#38bdf8"}}>LIVE BOT STREAM</span>{" "}<span className="tg-typing" aria-hidden="true"><i></i><i></i><i></i></span>
                      </div>
                      <div style={{fontSize: "0.73rem", lineHeight: "1.42", color: "var(--text-soft)"}}>Ready: Ask for CV PDF, EmpireSwitch demo, or quote your React Native / Django app.</div>
                    </div>
                    <div className="soc-card-footer">
                      <button type="button" onClick={(e) => { window.openTelegramBotModal?.() }} className="btn btn-sm" style={{fontSize: "0.66rem", padding: "5px 10px"}}><i className="fas fa-terminal"></i> Simulate Chat</button>
                      <a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" style={{fontSize: "0.72rem", color: "#38bdf8", fontWeight: "700"}}>Open in Telegram &rarr;</a>
                    </div>
                  </div>
                </article>
              </div>
            </div>

            <div className="soc-nav-bar">
              <button type="button" id="soc-prev-btn" className="monolith-ctrl-btn" aria-label="Previous Social Channel"><i className="fas fa-chevron-left"></i></button>
              <div id="soc-pagination" className="swiper-pagination"></div>
              <button type="button" id="soc-next-btn" className="monolith-ctrl-btn" aria-label="Next Social Channel"><i className="fas fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
