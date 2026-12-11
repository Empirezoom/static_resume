export default function ProjectsSection() {
  return (
    <>
<section id="projects" className="section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow"><i className="fas fa-cubes"></i> Unified Portfolio &bull; Mobile Apps, Payment Systems, Web &amp; AI</div>
            <h2 className="section-title">All Deployed Systems &amp; Production Platforms (15)</h2>
            <p className="section-sub">
              Swipe the <strong>3D Coverflow Highlight Reel</strong> or filter all 15 live systems below. Tap <strong>System Design</strong> on any build for deep implementation dossiers.
            </p>
          </div>
        </div>

        {/* 3D ANIMATED COVERFLOW SHOWCASE CAROUSEL (SWIPER 11) */}
        <div id="flagship-coverflow-wrap">
          <div className="cf-header-bar">
            <div style={{display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap"}}>
              <span className="pill emerald"><span className="pulse-dot" style={{width: "6px", height: "6px"}}></span> 3D COVERFLOW SHOWCASE</span>{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)"}}>Drag, swipe, or auto-glide through flagship production architectures</span>
            </div>
            <div className="cf-nav-group">
              <button type="button" id="cf-prev-btn" className="cf-nav-btn" aria-label="Previous Showcase Slide"><i className="fas fa-arrow-left"></i></button>
              <button type="button" id="cf-next-btn" className="cf-nav-btn" aria-label="Next Showcase Slide"><i className="fas fa-arrow-right"></i></button>
            </div>
          </div>

          <div id="flagship-coverflow-swiper" className="swiper">
            <div className="swiper-wrapper">
              <div className="swiper-slide coverflow-slide">
                <div className="cf-art-thumb">
                  <img src="vendor/art/hero-architecture.jpg" alt="EmpireCodes 3-App Fleet" />
                  <div className="cf-art-overlay">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                      <span className="pill emerald">MOBILE SUITE APK</span>{" "}<i className="fab fa-android" style={{fontSize: "1.15rem", color: "var(--emerald-bright)"}}></i>
                    </div>
                    <h3 style={{fontSize: "1.05rem", margin: "0"}}>EmpireCodes 3-App Fleet</h3>
                  </div>
                </div>
                <p style={{fontSize: "0.8rem", color: "var(--text-soft)", margin: "0"}}>Three standalone React Native modules: Consumer Checkout, Staff Barcode Courier &amp; CEO Telemetry over DRF ACID ledgers.</p>
                <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                  <a href="downloads/empirecodes.apk" download className="btn btn-emerald btn-sm"><i className="fab fa-android"></i> 65.7 MB APK</a>
                  <button type="button" onClick={(e) => { window.openArchModal?.('mobile_fleet') }} className="btn btn-sm">System Design</button>
                </div>
              </div>

              <div className="swiper-slide coverflow-slide">
                <div className="cf-art-thumb">
                  <img src="vendor/art/empireswitch-core.jpg" alt="EmpireSwitch 2.0 Router" />
                  <div className="cf-art-overlay">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                      <span className="pill cyan">FASTAPI + EXPO APK</span>{" "}<i className="fas fa-random" style={{fontSize: "1.15rem", color: "var(--cyan)"}}></i>
                    </div>
                    <h3 style={{fontSize: "1.05rem", margin: "0"}}>EmpireSwitch 2.0 Router</h3>
                  </div>
                </div>
                <p style={{fontSize: "0.8rem", color: "var(--text-soft)", margin: "0"}}>Zero-custody multi-rail payment orchestrator routing across 10,000+ gateways with &lt;120ms automatic circuit failover.</p>
                <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                  <a href="https://empirecodes.com.ng/empireswitchv2/" target="_blank" rel="noopener" className="btn btn-cyan btn-sm"><i className="fas fa-globe"></i> Live Web App</a>
                  <button type="button" onClick={(e) => { window.openArchModal?.('empireswitch') }} className="btn btn-sm">System Design</button>
                </div>
              </div>

              <div className="swiper-slide coverflow-slide">
                <div className="cf-art-thumb">
                  <img src="vendor/art/studio-bento.jpg" alt="Montreux Atelier" />
                  <div className="cf-art-overlay">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                      <span className="pill gold">LUXURY E-COMMERCE</span>{" "}<i className="fas fa-gem" style={{fontSize: "1.1rem", color: "var(--gold-soft)"}}></i>
                    </div>
                    <h3 style={{fontSize: "1.05rem", margin: "0"}}>Montreux &amp; Co. Atelier</h3>
                  </div>
                </div>
                <p style={{fontSize: "0.8rem", color: "var(--text-soft)", margin: "0"}}>Decoupled React/Vite &amp; Django DRF e-commerce store processing 1,200+ zero-duplicate Paystack checkouts.</p>
                <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                  <button type="button" onClick={(e) => { window.openArchModal?.('montreux') }} className="btn btn-gold btn-sm">Inspect Architecture</button>
                  <button type="button" onClick={(e) => { window.openWorkbenchModal?.('drf') }} className="btn btn-sm">ACID Code</button>
                </div>
              </div>

              <div className="swiper-slide coverflow-slide">
                <div className="cf-art-thumb">
                  <img src="vendor/art/hero-architecture.jpg" alt="BrokersHub Nigeria" style={{objectPosition: "left bottom"}} />
                  <div className="cf-art-overlay">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                      <span className="pill cyan">PROPTECH PORTAL</span>{" "}<i className="fas fa-building" style={{fontSize: "1.1rem", color: "var(--cyan)"}}></i>
                    </div>
                    <h3 style={{fontSize: "1.05rem", margin: "0"}}>BrokersHub Nigeria</h3>
                  </div>
                </div>
                <p style={{fontSize: "0.8rem", color: "var(--text-soft)", margin: "0"}}>PostgreSQL-indexed property discovery engine paired with Redis query caching that cut load times by 20%.</p>
                <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                  <button type="button" onClick={(e) => { window.openArchModal?.('brokershub') }} className="btn btn-cyan btn-sm">System Design</button>
                  <a href="#projects-container" className="btn btn-sm">All Cards</a>
                </div>
              </div>

              <div className="swiper-slide coverflow-slide">
                <div className="cf-art-thumb">
                  <img src="vendor/art/empireswitch-core.jpg" alt="@empirecodes_bot AI" style={{objectPosition: "right top"}} />
                  <div className="cf-art-overlay">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                      <span className="pill emerald">CIVIC FINTECH BOT</span>{" "}<i className="fab fa-telegram" style={{fontSize: "1.15rem", color: "#2aabee"}}></i>
                    </div>
                    <h3 style={{fontSize: "1.05rem", margin: "0"}}>@empirecodes_bot AI</h3>
                  </div>
                </div>
                <p style={{fontSize: "0.8rem", color: "var(--text-soft)", margin: "0"}}>Automated 5-step Python Telegram technical secretary &amp; sprint scoper synchronized with Colony workspaces.</p>
                <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                  <button type="button" onClick={(e) => { window.openTelegramBotModal?.() }} className="btn btn-emerald btn-sm">Launch Bot</button>
                  <button type="button" onClick={(e) => { window.openArchModal?.('telegram_bot') }} className="btn btn-sm">Architecture</button>
                </div>
              </div>

              <div className="swiper-slide coverflow-slide">
                <div className="cf-art-thumb">
                  <img src="vendor/art/studio-bento.jpg" alt="Prairie & D'Bimbs Hotel" style={{objectPosition: "center top"}} />
                  <div className="cf-art-overlay">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                      <span className="pill gold">HOSPITALITY ENGINE</span>{" "}<i className="fas fa-concierge-bell" style={{fontSize: "1.1rem", color: "var(--gold-soft)"}}></i>
                    </div>
                    <h3 style={{fontSize: "1.05rem", margin: "0"}}>Prairie &amp; D&rsquo;Bimbs Hotel</h3>
                  </div>
                </div>
                <p style={{fontSize: "0.8rem", color: "var(--text-soft)", margin: "0"}}>Real-time room reservation state machine, Paystack split settlements, and Operations Research occupancy scheduling.</p>
                <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                  <button type="button" onClick={(e) => { window.openArchModal?.('prairie') }} className="btn btn-gold btn-sm">System Design</button>
                  <button type="button" onClick={(e) => { window.openArchModal?.('alpi') }} className="btn btn-sm">D&rsquo;Bimbs Suite</button>
                </div>
              </div>
            </div>
            <div id="cf-pagination" className="swiper-pagination" style={{bottom: "4px"}}></div>
          </div>
        </div>

        <div className="filter-bar" id="project-cat-filters">
          <button type="button" className="filter-btn active" onClick={(e) => { window.filterProjects?.('all', e.currentTarget) }}>All Systems (14)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterProjects?.('mobile', e.currentTarget) }}>Mobile Apps (2)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterProjects?.('fintech', e.currentTarget) }}>Fintech &amp; Web3 (6)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterProjects?.('web', e.currentTarget) }}>Web &amp; Commerce (4)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterProjects?.('ai', e.currentTarget) }}>AI &amp; Agile (2)</button>
        </div>

        <div className="filter-bar" id="tech-spotlight-filters" style={{marginBottom: "24px"}}>
          <span style={{fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--text-muted)", alignSelf: "center", marginRight: "4px"}}>STACK SPOTLIGHT:</span>
          <button type="button" className="filter-btn active" style={{padding: "4px 10px", fontSize: "0.68rem"}} onClick={(e) => { window.spotlightTech?.('all', e.currentTarget) }}>All Stack</button>
          <button type="button" className="filter-btn" style={{padding: "4px 10px", fontSize: "0.68rem"}} onClick={(e) => { window.spotlightTech?.('react-native', e.currentTarget) }}>React Native</button>
          <button type="button" className="filter-btn" style={{padding: "4px 10px", fontSize: "0.68rem"}} onClick={(e) => { window.spotlightTech?.('django', e.currentTarget) }}>Django / DRF</button>
          <button type="button" className="filter-btn" style={{padding: "4px 10px", fontSize: "0.68rem"}} onClick={(e) => { window.spotlightTech?.('fastapi', e.currentTarget) }}>FastAPI</button>
          <button type="button" className="filter-btn" style={{padding: "4px 10px", fontSize: "0.68rem"}} onClick={(e) => { window.spotlightTech?.('paystack', e.currentTarget) }}>Paystack</button>
          <button type="button" className="filter-btn" style={{padding: "4px 10px", fontSize: "0.68rem"}} onClick={(e) => { window.spotlightTech?.('postgres', e.currentTarget) }}>PostgreSQL</button>
        </div>

        <div id="projects-container" className="bento-grid">
          {/* 1. EmpireCodes Mobile Suite */}
          <article className="project-card" data-category="mobile" data-tech="react-native django paystack postgres">
            <div className="project-card-top">
              <div className="project-icon-tile" style={{background: "rgba(16,185,129,0.14)", border: "1px solid rgba(52,211,153,0.4)", color: "var(--emerald-bright)"}}>
                <i className="fas fa-mobile-alt" style={{fontSize: "1.3rem"}}></i><span>3-APP APK</span>
              </div>
              <div>
                <div style={{display: "flex", gap: "5px", flexWrap: "wrap"}}>
                  <span className="pill emerald">ANDROID APK LIVE</span>{" "}<span className="pill gold">iOS COMING SOON</span>
                </div>
                <h3 className="project-title">EmpireCodes Mobile Suite (3-App Fleet)</h3>
                <p className="project-desc">Decoupled React Native suite spanning Consumer Storefront, Staff Warehouse Barcode Dispatcher &amp; Superuser Revenue HUD synced to DRF + zero-loss Paystack webhooks.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">React Native &bull; Expo &bull; DRF &bull; Paystack</div>
              <div className="project-actions">
                <a href="downloads/empirecodes.apk" download className="btn btn-emerald btn-sm"><i className="fab fa-android"></i> APK</a>{" "}<a href="#mobile-apps" className="btn btn-sm">Simulator</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('mobile_fleet') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 2. EmpireSwitch 2.0 */}
          <article className="project-card" data-category="fintech mobile" data-tech="fastapi react-native paystack">
            <div className="project-card-top">
              <div className="project-icon-tile" style={{background: "rgba(56,189,248,0.14)", border: "1px solid rgba(56,189,248,0.4)", color: "var(--cyan)"}}>
                <i className="fas fa-random" style={{fontSize: "1.3rem"}}></i><span>SWITCH v2</span>
              </div>
              <div>
                <div style={{display: "flex", gap: "5px", flexWrap: "wrap"}}>
                  <span className="pill cyan">WEB APP LIVE</span>{" "}<span className="pill emerald">ANDROID APK v2.0</span>{" "}<span className="pill gold">iOS COMING SOON</span>
                </div>
                <h3 className="project-title">EmpireSwitch 2.0 — Payment Orchestrator</h3>
                <p className="project-desc">Multi-tenant payment switching across 10,000+ gateways with &lt;120ms failover, PBKDF2-HMAC-SHA256 key vaults, OTP governance, and dedicated Expo SDK 51 mobile app.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">FastAPI &bull; Asyncio &bull; React Native &bull; SQLite Vault</div>
              <div className="project-actions">
                <a href="https://empirecodes.com.ng/empireswitchv2/" target="_blank" rel="noopener" className="btn btn-cyan btn-sm">Web App</a>{" "}<a href="https://empirecodes.com.ng/empireswitchv2/download/android" className="btn btn-sm"><i className="fab fa-android"></i> APK</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('empireswitch') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 3. EmpireBlog Live Platform */}
          <article className="project-card" data-category="web mobile fintech" data-tech="react django paystack">
            <div className="project-card-top">
              <div className="project-icon-tile" style={{background: "rgba(245,158,11,0.14)", border: "1px solid rgba(245,158,11,0.42)", color: "var(--gold-soft)"}}>
                <i className="fas fa-newspaper" style={{fontSize: "1.35rem"}}></i><span>EMPIREBLOG</span>
              </div>
              <div>
                <div style={{display: "flex", gap: "5px", flexWrap: "wrap"}}>
                  <span className="pill gold">BLOG.EMPIRECODES.COM.NG</span>{" "}<span className="pill emerald"><i className="fab fa-android"></i> ANDROID APP ROADMAP</span>
                </div>
                <h3 className="project-title">EmpireBlog &mdash; Pulse, Sparks, Live &amp; Coins</h3>
                <p className="project-desc">Full-stack FastAPI + React creator publishing feed, 24h Sparks, real-time WebSocket chat &amp; EmpireCare support desk, WebRTC Live rooms, Contained Cinema, and live EmpireSwitch Coin wallet.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">FastAPI &bull; React &bull; WebRTC &bull; React Native (Android)</div>
              <div className="project-actions">
                <a href="https://blog.empirecodes.com.ng/" target="_blank" rel="noopener" className="btn btn-gold btn-sm">Open Blog</a>{" "}<a href="https://blog.empirecodes.com.ng/faq" target="_blank" rel="noopener" className="btn btn-sm">FAQ</a>
                <button type="button" className="btn btn-cyan btn-sm" onClick={(e) => { window.openArchModal?.('empireblog') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 4. EmpireCodes Platform */}
          <article className="project-card" data-category="web" data-tech="django postgres">
            <div className="project-card-top">
              <img src="empirecodes_logo.jpg" alt="EmpireCodes Platform" className="project-thumb" />
              <div>
                <span className="pill emerald">500+ ACTIVE USERS</span>
                <h3 className="project-title">EmpireCodes Studio &amp; Developer Platform</h3>
                <p className="project-desc">Flagship engineering studio, developer community portal, interactive architecture sandboxes, real-time notification streams, and custom high-contrast design system.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">Django &bull; WebSockets &bull; PostgreSQL</div>
              <div className="project-actions">
                <a href="https://empirecodes.com.ng/" target="_blank" rel="noopener" className="btn btn-sm">Live URL</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('empirecodes') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 4. @empirecodes_bot */}
          <article className="project-card" data-category="ai" data-tech="paystack">
            <div className="project-card-top">
              <div className="project-icon-tile" style={{background: "rgba(42,171,238,0.14)", border: "1px solid rgba(42,171,238,0.4)", color: "#38bdf8"}}>
                <i className="fab fa-telegram" style={{fontSize: "1.4rem"}}></i><span>AI BOT</span>
              </div>
              <div>
                <span className="pill cyan">24/7 ONLINE ASSISTANT</span>
                <h3 className="project-title">EmpireCodes AI Assistant (@empirecodes_bot)</h3>
                <p className="project-desc">Asynchronous Python Telegram microservice acting as 5-step project scoper, AI architecture advisor, latency probe, and instant Paystack consultation bridge.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">Python Asyncio &bull; Bot API 7.2 &bull; Paystack</div>
              <div className="project-actions">
                <a href="https://t.me/empirecodes_bot" target="_blank" rel="noopener" className="btn btn-cyan btn-sm"><i className="fab fa-telegram"></i> Open Bot</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('telegram_bot') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 5. Colony Agile Roadmap Hub */}
          <article className="project-card" data-category="ai" data-tech="fastapi">
            <div className="project-card-top">
              <div className="project-icon-tile" style={{background: "rgba(168,85,247,0.14)", border: "1px solid rgba(168,85,247,0.4)", color: "#c084fc"}}>
                <i className="fas fa-project-diagram" style={{fontSize: "1.3rem"}}></i><span>COLONY</span>
              </div>
              <div>
                <span className="pill">AGILE WORKSPACE</span>
                <h3 className="project-title">EmpireCodes Colony Engineering Roadmap</h3>
                <p className="project-desc">Multi-phase technical decomposition hub coordinating complex systems like EmpireSwitch 2.0 from schema modeling through verified release milestones.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">ColonyApp.ai &bull; Release Orchestration</div>
              <div className="project-actions">
                <a href="https://empirecodes.colonyapp.ai" target="_blank" rel="noopener" className="btn btn-sm">Open Hub</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('colony') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 6. Montreux & Co. */}
          <article className="project-card" data-category="web fintech" data-tech="django paystack postgres">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=200&q=80" alt="Montreux Fashion E-Commerce" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill emerald">1,200+ TRANSACTIONS</span>
                <h3 className="project-title">Montreux &amp; Co. Luxury E-Commerce</h3>
                <p className="project-desc">Decoupled React (Vite) storefront &amp; Django REST API processing 1,200+ Paystack checkouts with atomic row-level stock locking and AWS S3 media pipeline.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">React Vite &bull; DRF &bull; PostgreSQL &bull; Paystack</div>
              <div className="project-actions">
                <a href="https://montreux.onrender.com/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('montreux') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 7. P2PExc.online */}
          <article className="project-card" data-category="fintech" data-tech="django postgres">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=200&q=80" alt="P2P Crypto Escrow" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill gold">-40% SETTLEMENT TIME</span>
                <h3 className="project-title">P2PExc.online Crypto Escrow Engine</h3>
                <p className="project-desc">Real-time peer-to-peer escrow engine enforcing strict deterministic state transitions (LOCKED &rarr; PAID &rarr; RELEASED) with immutable audit ledgers.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">DRF &bull; WebSockets &bull; Redis &bull; Crypto Escrow</div>
              <div className="project-actions">
                <a href="https://p2pexc.online/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('p2pexc') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 8. BrokersHub */}
          <article className="project-card" data-category="web" data-tech="django postgres">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=200&q=80" alt="BrokersHub Real Estate" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill emerald">-20% LOAD &bull; +30% ENGAGEMENT</span>
                <h3 className="project-title">Brokerage Hub (BrokersHub Real Estate)</h3>
                <p className="project-desc">High-traffic property discovery platform re-architected with composite PostgreSQL indexes, N+1 ORM optimization, and Redis hot-listing cache.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">Django &bull; PostgreSQL &bull; Redis Cache</div>
              <div className="project-actions">
                <a href="https://brokershub.onrender.com/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('brokershub') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 9. Skindia Bank */}
          <article className="project-card" data-category="fintech" data-tech="django postgres">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=200&q=80" alt="Skindia Bank Core Ledger" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill emerald">DOUBLE-ENTRY ACID</span>
                <h3 className="project-title">Skindia Bank Core Ledger</h3>
                <p className="project-desc">Enterprise banking core demo implementing double-entry accounting invariants, velocity controls, admin freeze rails, and tamper-evident audit logs.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">Python &bull; Django &bull; PostgreSQL ACID</div>
              <div className="project-actions">
                <a href="https://skindia-bank.onrender.com/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('skindia') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 10. Prairie Wealth */}
          <article className="project-card" data-category="fintech" data-tech="django postgres">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=200&q=80" alt="Prairie Wealth Management" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill gold">WEALTH &amp; TAX ENGINE</span>
                <h3 className="project-title">Prairie Wealth Management</h3>
                <p className="project-desc">Financial analytics and dynamic ledger platform computing asset yields, dividend curves, multi-tier tax liabilities, and secure client dashboards.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">Django &bull; DRF &bull; PostgreSQL &bull; Chart.js</div>
              <div className="project-actions">
                <a href="https://prairie-il1h.onrender.com/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('prairie') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 11. BlueStick Trading */}
          <article className="project-card" data-category="fintech" data-tech="django">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=200&q=80" alt="BlueStick Trading Portal" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill cyan">REAL-TIME STREAM</span>
                <h3 className="project-title">BlueStick Trading Portal</h3>
                <p className="project-desc">Live market visualization &amp; rapid execution simulation engine utilizing Redis volatile order-book caching and WebSocket price ticks.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">DRF &bull; JavaScript &bull; WebSockets &bull; Redis</div>
              <div className="project-actions">
                <a href="https://bluestick-trading.onrender.com/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('bluestick') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 12. Oryx Crypto */}
          <article className="project-card" data-category="fintech" data-tech="django">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=200&q=80" alt="Oryx Crypto Dashboard" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill">WEB3 ANALYTICS</span>
                <h3 className="project-title">Oryx Crypto Dashboard</h3>
                <p className="project-desc">Encrypted digital asset portfolio monitor tracking multi-chain volatility indices, wallet watchlists, and token flow streams.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">Django &bull; REST APIs &bull; Feed Aggregator</div>
              <div className="project-actions">
                <a href="https://oryx-crypto.onrender.com/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('oryx') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 13. Alpi */}
          <article className="project-card" data-category="web" data-tech="django postgres">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=200&q=80" alt="Alpi Application" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill">FULL-STACK APP</span>
                <h3 className="project-title">Alpi Full-Stack Business Platform</h3>
                <p className="project-desc">Custom enterprise application engineered with decoupled REST API communication, normalized relational schema, and automated migrations.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">Django &bull; DRF &bull; PostgreSQL</div>
              <div className="project-actions">
                <a href="https://alpi-5l6c.onrender.com/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('alpi') }}>System Design</button>
              </div>
            </div>
          </article>

          {/* 14. Oregon Trucking */}
          <article className="project-card" data-category="web" data-tech="django postgres">
            <div className="project-card-top">
              <img src="https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?auto=format&fit=crop&w=200&q=80" alt="Oregon Trucking Logistics" className="project-thumb" loading="lazy" />
              <div>
                <span className="pill gold">FLEET LOGISTICS OS</span>
                <h3 className="project-title">Oregon Trucking Fleet &amp; Dispatch</h3>
                <p className="project-desc">Heavy-data logistics &amp; cargo compliance suite managing relational manifests, driver certifications, and preventative fleet scheduling.</p>
              </div>
            </div>
            <div className="project-footer">
              <div className="stack-tags">Django &bull; PostgreSQL &bull; Fleet OS</div>
              <div className="project-actions">
                <a href="https://oregon-trucking.onrender.com/" target="_blank" rel="noopener" className="btn btn-sm">Live Demo</a>
                <button type="button" className="btn btn-gold btn-sm" onClick={(e) => { window.openArchModal?.('oregon') }}>System Design</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
