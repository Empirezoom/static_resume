export default function HeroSection() {
  return (
    <>
<section id="hero">
      <div className="hero-aurora-layer" aria-hidden="true">
        <div className="aurora-orb orb-a"></div>
        <div className="aurora-orb orb-b"></div>
      </div>
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-kicker">
              <span className="pulse-dot"></span>{" "}<span>LAGOS, NIGERIA &mdash; SENIOR WEB, MOBILE APP (ANDROID &amp; IOS) &amp; FINTECH DEVELOPER</span>
            </div>

            <h1 className="hero-title">
              Anthony Matthew{" "}<span className="hero-title-serif">{" "}Building <strong>Reliable</strong> <em style={{color: "var(--text)"}}>Mobile Apps</em> &amp; Instant Payment Systems{" "}</span>
            </h1>

            <div id="hero-lead-stage" className="hero-lead-stage">
              <canvas id="hero-lead-fx-canvas" aria-hidden="true"></canvas>
              <p className="hero-lead" id="hero-lead-bio" aria-label="Founder of EmpireCodes — building Android/iOS mobile apps in React Native, automated payment routing with EmpireSwitch 2.0, and fast Python backends (FastAPI / Django DRF) backed by strong Mathematics & Operations Research.">
                Founder of <strong>EmpireCodes</strong> &mdash; building Android/iOS mobile apps in <strong>React Native</strong>, automated payment routing with <strong>EmpireSwitch 2.0</strong>, and fast Python backends (<strong>FastAPI / Django DRF</strong>) backed by strong Mathematics &amp; Operations Research.
              </p>
            </div>

            <div className="hero-focus-strip">
              <span style={{color: "var(--emerald-bright)"}}>// ACTIVE FOCUS:</span>{" "}<span id="hero-role-scrambler" style={{color: "var(--text)"}}>React Native &amp; Expo SDK 51 Mobile Fleet</span>
            </div>

            <div className="hero-cta-row">
              <a href="#mobile-apps" className="btn btn-studio-primary magnetic-btn">{" "}Explore Mobile Apps <i className="fas fa-arrow-right" style={{fontSize: "0.78rem"}}></i>{" "}</a>{" "}<a href="https://blog.empirecodes.com.ng/" target="_blank" rel="noopener" className="btn btn-studio-glass magnetic-btn" style={{borderColor: "rgba(245,158,11,0.38)"}}>{" "}<i className="fas fa-newspaper" style={{color: "var(--gold-soft)"}}></i> EmpireBlog Live{" "}</a>{" "}<a href="#empireswitch" className="btn btn-studio-glass magnetic-btn">{" "}<i className="fas fa-random" style={{color: "var(--cyan)"}}></i> EmpireSwitch 2.0{" "}</a>{" "}<a href="#projects" className="btn btn-studio-glass magnetic-btn" style={{padding: "12px 16px"}}>{" "}15 Systems{" "}</a>
            </div>

            <div className="hero-utility-row">
              <a href="FILE/Anthony_Matthew_CV_v7.pdf" download><i className="fas fa-file-pdf" style={{color: "var(--gold-soft)"}}></i> Resume PDF</a>
              <button type="button" onClick={(e) => { window.openWorkbenchModal?.('rn') }}><i className="fas fa-code" style={{color: "var(--emerald-bright)"}}></i> Source Workbench</button>
              <a href="#production-architecture-demo"><i className="fas fa-play-circle" style={{color: "var(--cyan)"}}></i> 1080p Walkthrough</a>
              <button type="button" onClick={(e) => { window.scrollToFounderSpeech?.(true) }}><i className="fas fa-film" style={{color: "var(--emerald-bright)"}}></i> Intro Speech (1:46)</button>
              <button type="button" onClick={(e) => { window.openTelegramBotModal?.() }}><i className="fas fa-robot" style={{color: "#2aabee"}}></i> AI Secretary Modal</button>
              <button type="button" className="hero-fx-replay-pill" onClick={(e) => { window.playHeroLeadWrite() }}><i className="fas fa-wand-magic-sparkles"></i> Replay Fire/Water FX</button>
              <a href="#social-embeds" className="hero-fx-replay-pill" style={{textDecoration: "none"}}><i className="fas fa-satellite-dish"></i> Live Social Previews</a>
            </div>

            <div className="hero-social-strip" aria-label="Social Media & Community Profiles">
              <span className="hero-social-label"><i className="fas fa-share-alt" style={{color: "var(--emerald-bright)"}}></i> Socials:</span>{" "}<a href="https://github.com/Empirezoom" target="_blank" rel="noopener" className="social-pill-btn is-gh"><i className="fab fa-github"></i> GitHub</a>{" "}<a href="https://linkedin.com/in/anthony-oluwaseun-3b9a71332/" target="_blank" rel="noopener" className="social-pill-btn is-li"><i className="fab fa-linkedin" style={{color: "#0a66c2"}}></i> LinkedIn</a>{" "}<a href="https://www.facebook.com/profile.php?id=61595900098151" target="_blank" rel="noopener" className="social-pill-btn is-fb"><i className="fab fa-facebook" style={{color: "#1877f2"}}></i> Facebook</a>{" "}<a href="https://www.tiktok.com/@empirecodes.com.ng" target="_blank" rel="noopener" className="social-pill-btn is-tt"><i className="fab fa-tiktok"></i> TikTok</a>{" "}<a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" className="social-pill-btn is-tg"><i className="fab fa-telegram" style={{color: "#2aabee"}}></i> Telegram Bot</a>
            </div>

            <div className="lens-hairline-bar">
              <span className="lens-label"><i className="fas fa-sliders-h"></i> Context:</span>
              <button type="button" className="persona-btn active" onClick={(e) => { window.setPersonaLens?.('all', e.currentTarget) }}>Full Studio</button>
              <button type="button" className="persona-btn" onClick={(e) => { window.setPersonaLens?.('cto', e.currentTarget) }}>Hiring Team / CTO</button>
              <button type="button" className="persona-btn" onClick={(e) => { window.setPersonaLens?.('founder', e.currentTarget) }}>Founder / Product Build</button>
            </div>
            <div id="persona-briefing-banner" style={{borderRadius: "12px", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)", padding: "10px 14px"}}></div>
          </div>

          {/* RIGHT COLUMN: BESPOKE ARCHITECTURAL MONOLITH SHOWCASE CAROUSEL */}
          <aside id="hero-eco-deck" className="hero-monolith-stage" aria-label="EmpireCodes Flagship Ecosystem">
            <div className="monolith-visual-box">
              <div className="monolith-ctrl-bar" aria-label="Showcase Slide Controls">
                <button type="button" id="hero-mono-prev" className="monolith-ctrl-btn" aria-label="Previous Highlight"><i className="fas fa-chevron-left"></i></button>
                <span id="hero-mono-counter" className="monolith-slide-counter">01 / 04</span>
                <button type="button" id="hero-mono-next" className="monolith-ctrl-btn" aria-label="Next Highlight"><i className="fas fa-chevron-right"></i></button>
              </div>
              <div id="hero-mono-pagination" className="swiper-pagination"></div>

              <div id="hero-monolith-swiper" className="swiper">
                <div className="swiper-wrapper">
                  <div className="swiper-slide">
                    <img src="vendor/art/founder-wide.jpg" width="1024" height="576" alt="Anthony Oluwaseun Matthew — Founder and Principal Full-Stack Web, Mobile and FinTech Engineer at EmpireCodes" className="monolith-art-img" style={{objectPosition: "50% 18%"}} />
                    <div className="monolith-scrim"></div>
                    <div className="monolith-floating-chips">
                      <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
                        <span className="pill emerald"><span className="pulse-dot" style={{width: "6px", height: "6px"}}></span> FOUNDER</span>
                      </div>
                      <div style={{paddingRight: "78px"}}>
                        <div style={{fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#6ee7b7", letterSpacing: "0.1em", marginBottom: "4px"}}>FOUNDER // WEB, MOBILE &amp; FINTECH</div>
                        <h2 style={{fontFamily: "var(--font-display)", fontSize: "1.32rem", fontWeight: "700", letterSpacing: "-0.02em", color: "#ffffff", margin: "0"}}>
                          Anthony Oluwaseun Matthew
                        </h2>
                        <p style={{fontSize: "0.75rem", color: "rgba(241,245,249,0.88)", margin: "3px 0 0"}}>B.Tech Mathematics (Operations Research) &bull; Builder of 15 Systems &amp; 2 APKs</p>
                      </div>
                    </div>
                  </div>

                  <div className="swiper-slide">
                    <img src="vendor/art/hero-architecture.jpg" alt="EmpireCodes Architectural Sculpture" className="monolith-art-img" />
                    <div className="monolith-scrim"></div>
                    <div className="monolith-floating-chips">
                      <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
                        <span className="pill emerald"><span className="pulse-dot" style={{width: "6px", height: "6px"}}></span> PRODUCTION ARCHITECTURES</span>
                      </div>
                      <div style={{paddingRight: "78px"}}>
                        <div style={{fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#6ee7b7", letterSpacing: "0.1em", marginBottom: "4px"}}>FLAGSHIP STACK // EXPO + FASTAPI + DRF</div>
                        <h2 style={{fontFamily: "var(--font-display)", fontSize: "1.32rem", fontWeight: "700", letterSpacing: "-0.02em", color: "#ffffff", margin: "0"}}>
                          Dual Native APKs &amp; Zero-Custody Financial Switching
                        </h2>
                        <p style={{fontSize: "0.75rem", color: "rgba(241,245,249,0.88)", margin: "3px 0 0"}}>Signed 65.7 MB 3-tier suite APK + 59.94 MB EmpireSwitch companion</p>
                      </div>
                    </div>
                  </div>

                  <div className="swiper-slide">
                    <img src="vendor/art/empireswitch-core.jpg" alt="EmpireSwitch 2.0 Optical Payment Mesh" className="monolith-art-img" />
                    <div className="monolith-scrim"></div>
                    <div className="monolith-floating-chips">
                      <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
                        <span className="pill cyan"><span className="pulse-dot" style={{width: "6px", height: "6px"}}></span> ZERO-CUSTODY FAILOVER MESH</span>
                      </div>
                      <div style={{paddingRight: "78px"}}>
                        <div style={{fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#7dd3fc", letterSpacing: "0.1em", marginBottom: "4px"}}>EMPIRESWITCH 2.0 // &lt;120MS FAILOVER</div>
                        <h2 style={{fontFamily: "var(--font-display)", fontSize: "1.32rem", fontWeight: "700", letterSpacing: "-0.02em", color: "#ffffff", margin: "0"}}>
                          Universal Paystack, Flutterwave &amp; Monnify Router
                        </h2>
                        <p style={{fontSize: "0.75rem", color: "rgba(241,245,249,0.88)", margin: "3px 0 0"}}>PBKDF2-HMAC-SHA256 merchant vaults &amp; instant circuit switching</p>
                      </div>
                    </div>
                  </div>

                  <div className="swiper-slide">
                    <img src="vendor/art/studio-bento.jpg" alt="EmpireCodes Production Systems Bento" className="monolith-art-img" />
                    <div className="monolith-scrim"></div>
                    <div className="monolith-floating-chips">
                      <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
                        <span className="pill gold"><span className="pulse-dot" style={{width: "6px", height: "6px"}}></span> 15 LIVE DEPLOYMENTS</span>
                      </div>
                      <div style={{paddingRight: "78px"}}>
                        <div style={{fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#fde047", letterSpacing: "0.1em", marginBottom: "4px"}}>END-TO-END ENGINEERING // FULL-STACK</div>
                        <h2 style={{fontFamily: "var(--font-display)", fontSize: "1.32rem", fontWeight: "700", letterSpacing: "-0.02em", color: "#ffffff", margin: "0"}}>
                          Commerce, AI Agents, Logistics &amp; Banking Systems
                        </h2>
                        <p style={{fontSize: "0.75rem", color: "rgba(241,245,249,0.88)", margin: "3px 0 0"}}>Colony AI, Montreux Atelier, P2PEXC Escrow &amp; @empirecodes_bot</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="monolith-dock-links">
              <a href="#mobile-apps" className="monolith-dock-item">{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--emerald-bright)"}}>01 // ANDROID APKS</span>{" "}<strong style={{fontSize: "0.84rem", color: "var(--text)"}}>React Native Fleet</strong>{" "}<span style={{fontSize: "0.7rem", color: "var(--text-muted)"}}>65.7 MB Suite + Switch APK</span>{" "}</a>{" "}<a href="https://blog.empirecodes.com.ng/" target="_blank" rel="noopener" className="monolith-dock-item">{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--gold-soft)"}}>02 // BLOG.EMPIRECODES</span>{" "}<strong style={{fontSize: "0.84rem", color: "var(--text)"}}>EmpireBlog Platform</strong>{" "}<span style={{fontSize: "0.7rem", color: "var(--text-muted)"}}>Live Web + Android App Next</span>{" "}</a>{" "}<a href="#empireswitch" className="monolith-dock-item">{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--cyan)"}}>03 // SWITCH CORE</span>{" "}<strong style={{fontSize: "0.84rem", color: "var(--text)"}}>EmpireSwitch 2.0</strong>{" "}<span style={{fontSize: "0.7rem", color: "var(--text-muted)"}}>Web + 59.94 MB APK</span>{" "}</a>{" "}<a href="#projects" className="monolith-dock-item">{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "var(--emerald-bright)"}}>04 // DEPLOYMENTS</span>{" "}<strong style={{fontSize: "0.84rem", color: "var(--text)"}}>15 Live Systems</strong>{" "}<span style={{fontSize: "0.7rem", color: "var(--text-muted)"}}>Web, Mobile &amp; FinTech</span>{" "}</a>
            </div>

            <div className="monolith-kpi-strip">
              <div className="monolith-kpi">
                <div className="eco-stat-val tabular-num count-up" data-target="15" data-suffix="" style={{color: "var(--emerald-bright)"}}>15</div>
                <div className="eco-stat-lbl">Live Systems</div>
              </div>
              <div className="monolith-kpi">
                <div className="eco-stat-val tabular-num" style={{color: "var(--cyan)"}}>2 APKs</div>
                <div className="eco-stat-lbl">Android + Sim</div>
              </div>
              <div className="monolith-kpi">
                <div className="eco-stat-val tabular-num" style={{color: "var(--gold-soft)"}}>&lt;120ms</div>
                <div className="eco-stat-lbl">Failover SLA</div>
              </div>
              <div className="monolith-kpi">
                <div className="eco-stat-val tabular-num">5.0&#9733;</div>
                <div className="eco-stat-lbl">38+ Reviews</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    {/* KINETIC VELOCITY STACK MARQUEE RIBBON */}
    <div id="stack-marquee" aria-label="Core Systems & Architecture Telemetry">
      <div className="marquee-band">
        <div className="marquee-track">
          <span className="mq-chip"><strong>REACT NATIVE</strong> &bull; Expo SDK 51 Android APK (65.7 MB)</span>{" "}<span className="mq-chip is-cyan"><strong>EMPIRESWITCH 2.0</strong> &bull; &lt;120ms Non-Custodial Failover</span>{" "}<span className="mq-chip is-gold"><strong>DJANGO DRF ACID</strong> &bull; PostgreSQL SELECT FOR UPDATE</span>{" "}<span className="mq-chip"><strong>FASTAPI ASYNC</strong> &bull; PBKDF2-HMAC-SHA256 Key Vaults</span>{" "}<span className="mq-chip is-cyan"><strong>PAYSTACK WEBHOOKS</strong> &bull; 512-Bit Timing-Safe Verification</span>{" "}<span className="mq-chip is-gold"><strong>OPERATIONS RESEARCH</strong> &bull; Simplex LP Budget Optimizer</span>{" "}<span className="mq-chip"><strong>REACT NATIVE</strong> &bull; Expo SDK 51 Android APK (65.7 MB)</span>{" "}<span className="mq-chip is-cyan"><strong>EMPIRESWITCH 2.0</strong> &bull; &lt;120ms Non-Custodial Failover</span>{" "}<span className="mq-chip is-gold"><strong>DJANGO DRF ACID</strong> &bull; PostgreSQL SELECT FOR UPDATE</span>{" "}<span className="mq-chip"><strong>FASTAPI ASYNC</strong> &bull; PBKDF2-HMAC-SHA256 Key Vaults</span>{" "}<span className="mq-chip is-cyan"><strong>PAYSTACK WEBHOOKS</strong> &bull; 512-Bit Timing-Safe Verification</span>{" "}<span className="mq-chip is-gold"><strong>OPERATIONS RESEARCH</strong> &bull; Simplex LP Budget Optimizer</span>
        </div>
      </div>
      <div className="marquee-band is-reverse">
        <div className="marquee-track">
          <span className="mq-chip is-cyan"><strong>15 LIVE PLATFORMS</strong> &bull; Fintech, Media, Hospitality, Logistics</span>{" "}<span className="mq-chip is-gold"><strong>SOMOLU LG NYSC</strong> &bull; LA/25B/9969 &bull; 40% Faster Turnaround</span>{" "}<span className="mq-chip"><strong>ANCHORSOFT ACADEMY</strong> &bull; 100+ Engineers Mentored</span>{" "}<span className="mq-chip is-cyan"><strong>OAUSTECH B.TECH</strong> &bull; Mathematics &amp; Operations Research</span>{" "}<span className="mq-chip is-gold"><strong>AWS EC2 / RDS / S3</strong> &bull; HostCreed &amp; Nginx Production Ops</span>{" "}<span className="mq-chip"><strong>@EMPIRECODES_BOT</strong> &bull; Automated Python AI Triage</span>{" "}<span className="mq-chip is-cyan"><strong>15 LIVE PLATFORMS</strong> &bull; Fintech, Media, Hospitality, Logistics</span>{" "}<span className="mq-chip is-gold"><strong>SOMOLU LG NYSC</strong> &bull; LA/25B/9969 &bull; 40% Faster Turnaround</span>{" "}<span className="mq-chip"><strong>ANCHORSOFT ACADEMY</strong> &bull; 100+ Engineers Mentored</span>{" "}<span className="mq-chip is-cyan"><strong>OAUSTECH B.TECH</strong> &bull; Mathematics &amp; Operations Research</span>{" "}<span className="mq-chip is-gold"><strong>AWS EC2 / RDS / S3</strong> &bull; HostCreed &amp; Nginx Production Ops</span>{" "}<span className="mq-chip"><strong>@EMPIRECODES_BOT</strong> &bull; Automated Python AI Triage</span>
        </div>
      </div>
    </div>
    </>
  );
}
