import { useEffect, useState } from "react";

export default function MobileAppsSection() {
  const [clientOs, setClientOs] = useState("android");
  useEffect(() => {
    const ua = navigator.userAgent || "";
    if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && (navigator.maxTouchPoints || 0) > 1)) {
      setClientOs("ios");
    } else {
      setClientOs("android");
    }
  }, []);
  return (
    <>
<section id="mobile-apps" className="section">
      <span id="download-app" style={{display: "block", position: "relative", top: "-76px"}}></span>{" "}<span id="mobile-app" style={{display: "block", position: "relative", top: "-76px"}}></span>
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow"><i className="fas fa-mobile-alt"></i> Native Mobile Engineering &bull; Android Standalone APKs &amp; iOS Roadmap</div>
            <h2 className="section-title">EmpireCodes &amp; EmpireSwitch Mobile Applications</h2>
            <p className="section-sub">
              Two dedicated React Native / Expo production apps built end-to-end: the flagship <strong>EmpireCodes Tri-Tier Mobile Suite</strong> and the <strong>EmpireSwitch 2.0 Merchant Companion</strong>. Test the live interactive smartphone simulator or install directly on Android 8.0+.
            </p>
          </div>
          <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
            <span className="pill emerald"><i className="fab fa-android"></i> Android-First React Native APKs</span>{" "}<span className="pill cyan"><i className="fas fa-newspaper"></i> EmpireBlog Companion Next</span>
          </div>
        </div>

        <div className="mobile-hub-grid">
          {/* LEFT COLUMN: TWO EQUAL-FOOTING MOBILE APP RELEASES + QR KEYSTORE */}
          <div>
            {/* Release 1: EmpireCodes Tri-Tier Mobile Suite (Primary Default) */}
            <div id="release-card-suite" className="app-release-card active-emerald" onClick={(e) => { window.selectMobileApkRelease?.('suite') }}>
              <div className="app-release-header">
                <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                  <div className="app-icon-box" style={{background: "rgba(16,185,129,0.14)", border: "1px solid rgba(52,211,153,0.45)", color: "var(--emerald-bright)"}}>
                    <i className="fas fa-layer-group"></i>
                  </div>
                  <div>
                    <div style={{display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "4px"}}>
                      <span className="pill emerald">EMPIRECODES APP &bull; v1.0.0</span>{" "}<span className="pill cyan"><i className="fab fa-android"></i> Android APK Ready</span>
                    </div>
                    <h3 style={{fontSize: "1.08rem"}}>EmpireCodes Tri-Tier Mobile Suite</h3>
                  </div>
                </div>
                <span style={{fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--emerald-bright)", fontWeight: "700", whiteSpace: "nowrap", flexShrink: "0"}}>65.7 MB</span>
              </div>
              <p style={{fontSize: "0.83rem", color: "var(--text-soft)", margin: "0 0 12px", lineHeight: "1.55"}}>
                Flagship 3-in-1 decoupled mobile system combining <strong>Consumer Storefront</strong> (in-app Paystack card/bank checkout), <strong>Staff Warehouse &amp; Barcode Courier Dispatch</strong>, and <strong>Superuser Executive Revenue Telemetry</strong> backed by Django REST Framework &amp; offline AsyncStorage.
              </p>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                <a href="downloads/empirecodes.apk" download className="btn btn-emerald btn-sm" onClick={(e) => { e.stopPropagation(); }}>{" "}<i className="fab fa-android"></i> Download empirecodes.apk{" "}</a>
                <button type="button" className="btn btn-sm" onClick={(e) => { e.stopPropagation(); window.switchSimAppMode?.('suite'); }}>
                  <i className="fas fa-mobile"></i> Run in Phone Simulator
                </button>
                <button type="button" className="btn btn-sm" onClick={(e) => { e.stopPropagation(); window.openLoomModal?.(); }}>
                  <i className="fas fa-video"></i> App Walkthrough
                </button>
              </div>
            </div>

            {/* Release 2: EmpireSwitch 2.0 Mobile Companion */}
            <div id="release-card-switch" className="app-release-card" onClick={(e) => { window.selectMobileApkRelease?.('switch') }}>
              <div className="app-release-header">
                <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                  <div className="app-icon-box" style={{background: "rgba(56,189,248,0.14)", border: "1px solid rgba(56,189,248,0.45)", color: "var(--cyan)"}}>
                    <i className="fas fa-random"></i>
                  </div>
                  <div>
                    <div style={{display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "4px"}}>
                      <span className="pill cyan">EMPIRESWITCH APP &bull; v2.0.0</span>{" "}<span className="pill emerald"><i className="fab fa-android"></i> Android APK Ready</span>
                    </div>
                    <h3 style={{fontSize: "1.08rem"}}>EmpireSwitch 2.0 Mobile Companion</h3>
                  </div>
                </div>
                <span style={{fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--cyan)", fontWeight: "700", whiteSpace: "nowrap", flexShrink: "0"}}>59.94 MB</span>
              </div>
              <p style={{fontSize: "0.83rem", color: "var(--text-soft)", margin: "0 0 12px", lineHeight: "1.55"}}>
                Dedicated Expo SDK 51 Android binary (<code>ng.com.empirecodes.empireswitch</code>) built with EAS cloud Gradle so merchants can toggle failover gateways, manage encrypted vaults, approve OTP governance, and monitor webhook deliveries directly on mobile.
              </p>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                <a href="https://empirecodes.com.ng/empireswitchv2/download/android" className="btn btn-cyan btn-sm" onClick={(e) => { e.stopPropagation(); }}>{" "}<i className="fab fa-android"></i> Download Switch APK{" "}</a>
                <button type="button" className="btn btn-sm" onClick={(e) => { e.stopPropagation(); window.switchSimAppMode?.('switch'); }}>
                  <i className="fas fa-sliders-h"></i> Preview Switch UI
                </button>
                <a href="https://empirecodes.com.ng/empireswitchv2/" target="_blank" rel="noopener" className="btn btn-sm" onClick={(e) => { e.stopPropagation(); }}>{" "}<i className="fas fa-external-link-alt"></i> Web App{" "}</a>
              </div>
            </div>

            {/* Release 3 Card: EmpireBlog React Native Android + iOS PWA Companion */}
            <div className="app-release-card" style={{borderColor: "rgba(245,158,11,0.34)"}}>
              <div className="app-release-header">
                <div style={{display: "flex", gap: "12px", alignItems: "center"}}>
                  <div className="app-icon-box" style={{background: "rgba(245,158,11,0.14)", border: "1px solid rgba(245,158,11,0.45)", color: "var(--gold-soft)"}}>
                    <i className="fas fa-newspaper"></i>
                  </div>
                  <div>
                    <div style={{display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "4px"}}>
                      <span className="pill gold">BLOG.EMPIRECODES.COM.NG</span>{" "}<span className="pill emerald"><i className="fab fa-android"></i> Android APK</span>{" "}<span className="pill cyan"><i className="fab fa-apple"></i> iOS Home Screen App</span>
                    </div>
                    <h3 style={{fontSize: "1.08rem"}}>EmpireBlog — Pulse, Sparks, Chat &amp; Live</h3>
                  </div>
                </div>
                <span style={{fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--emerald-bright)", fontWeight: "700", whiteSpace: "nowrap", flexShrink: "0"}}>LIVE PRODUCTION</span>
              </div>
              <p style={{fontSize: "0.83rem", color: "var(--text-soft)", margin: "0 0 12px", lineHeight: "1.55"}}>
                Real-time social publishing, 24h Sparks, encrypted WebSocket chat &amp; EmpireCare support, Contained Cinema, Live WebRTC streams, and verified EmpireSwitch Coin checkout + bank cash-out &mdash; live at <code>blog.empirecodes.com.ng</code> with an EAS-built <strong>React Native Android APK</strong> and instant iPhone Home Screen PWA install.
              </p>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
                {clientOs === "ios" ? (
                  <a href="https://blog.empirecodes.com.ng/?install=1" target="_blank" rel="noopener" className="btn btn-cyan btn-sm" onClick={(e) => { e.stopPropagation(); }}>{" "}<i className="fab fa-apple"></i> Install on iPhone{" "}</a>
                ) : (
                  <a href="https://blog.empirecodes.com.ng/download/android" target="_blank" rel="noopener" className="btn btn-emerald btn-sm" onClick={(e) => { e.stopPropagation(); }}>{" "}<i className="fab fa-android"></i> Download EmpireBlog APK{" "}</a>
                )}
                {" "}<a href="https://blog.empirecodes.com.ng/" target="_blank" rel="noopener" className="btn btn-gold btn-sm">{" "}<i className="fas fa-external-link-alt"></i> Open EmpireBlog{" "}</a>{" "}<a href="https://blog.empirecodes.com.ng/support" target="_blank" rel="noopener" className="btn btn-sm">{" "}<i className="fas fa-headset"></i> Support &amp; FAQ{" "}</a>
              </div>
            </div>

              {/* Interactive Device Screen Chapters */}
              <div className="mob-chapters" role="group" aria-label="Jump to Mobile Screen">
                <button type="button" className="mob-chapter-btn is-active" onClick={(e) => { window.simSwitchTab?.('store') }}>
                  <span><strong style={{color: "var(--text)", fontSize: "0.78rem"}}>01. Storefront</strong><br /><small style={{fontSize: "0.65rem", color: "var(--text-muted)"}}>Paystack Card Sheet</small></span>{" "}<i className="fas fa-arrow-right" style={{fontSize: "0.7rem", color: "var(--emerald-bright)"}}></i>
                </button>
                <button type="button" className="mob-chapter-btn" onClick={(e) => { window.simSwitchTab?.('ops') }}>
                  <span><strong style={{color: "var(--text)", fontSize: "0.78rem"}}>02. Staff Ops</strong><br /><small style={{fontSize: "0.65rem", color: "var(--text-muted)"}}>Laser Barcode Dispatch</small></span>{" "}<i className="fas fa-arrow-right" style={{fontSize: "0.7rem", color: "var(--cyan)"}}></i>
                </button>
                <button type="button" className="mob-chapter-btn" onClick={(e) => { window.simSwitchTab?.('exec') }}>
                  <span><strong style={{color: "var(--text)", fontSize: "0.78rem"}}>03. CEO Telemetry</strong><br /><small style={{fontSize: "0.65rem", color: "var(--text-muted)"}}>Live SVG Curve HUD</small></span>{" "}<i className="fas fa-arrow-right" style={{fontSize: "0.7rem", color: "var(--gold-soft)"}}></i>
                </button>
                <button type="button" className="mob-chapter-btn" onClick={(e) => { window.simSwitchTab?.('vid') }}>
                  <span><strong style={{color: "var(--text)", fontSize: "0.78rem"}}>04. App Video</strong><br /><small style={{fontSize: "0.65rem", color: "var(--text-muted)"}}>End-to-End Capture</small></span>{" "}<i className="fas fa-arrow-right" style={{fontSize: "0.7rem", color: "var(--text)"}}></i>
                </button>
              </div>

            {/* Unified QR Over-The-Air & Keystore Audit Card */}
            <div className="qr-keystore-card">
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "12px"}}>
                <span style={{fontFamily: "var(--font-mono)", fontSize: "0.7rem", fontWeight: "700", color: "var(--gold-soft)"}}>{" "}<i className="fas fa-qrcode" style={{marginRight: "6px"}}></i> SCAN QR OR VERIFY RELEASE BINARY{" "}</span>
                <div style={{display: "flex", gap: "6px"}}>
                  <button type="button" id="qr-switch-suite" className="filter-btn active" style={{padding: "4px 10px", fontSize: "0.66rem"}} onClick={(e) => { window.selectMobileApkRelease?.('suite') }}>Suite APK</button>
                  <button type="button" id="qr-switch-esw" className="filter-btn" style={{padding: "4px 10px", fontSize: "0.66rem"}} onClick={(e) => { window.selectMobileApkRelease?.('switch') }}>EmpireSwitch APK</button>
                </div>
              </div>

              <div className="qr-flex">
                <div className="qr-frame">
                  <div id="hub-apk-qr-box" aria-label="Scan QR to install standalone Android APK"></div>
                </div>
                <div style={{flex: "1"}}>
                  <h4 id="hub-apk-title" style={{fontSize: "0.98rem", marginBottom: "5px"}}>EmpireCodes Tri-Tier Mobile Suite (.apk)</h4>
                  <p id="hub-apk-desc" style={{fontSize: "0.77rem", color: "var(--text-muted)", margin: "0 0 10px"}}>
                    Scan with Android camera or tap below to download the signed EAS release binary (65.7 MB &bull; Android 8.0&ndash;15).
                  </p>
                  <div style={{display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center"}}>
                    <a id="hub-apk-dl-btn" href="downloads/empirecodes.apk" download className="btn btn-emerald btn-sm">{" "}<i className="fab fa-android"></i> <span id="hub-apk-btn-label">Download empirecodes.apk</span>{" "}</a>{" "}<span className="pill cyan"><i className="fab fa-android"></i> Android Priority Build</span>
                  </div>
                </div>
              </div>

              <div className="meta-kv-grid">
                <div><span className="meta-k">OTA Channel</span><span className="meta-v" id="hub-apk-ota" style={{color: "var(--emerald-bright)"}}>production-v1 (Active)</span></div>
                <div><span className="meta-k">Runtime / SDK</span><span className="meta-v" id="hub-apk-runtime" style={{color: "var(--gold-soft)"}}>v1.0.0 (React Native / EAS)</span></div>
                <div><span className="meta-k">Package Signature</span><span className="meta-v" style={{color: "var(--cyan)"}}>Keystore SHA-256 Verified</span></div>
                <div><span className="meta-k">Binary Size</span><span className="meta-v" id="hub-apk-size">65.7 MB (Direct APK)</span></div>
              </div>

              <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", fontSize: "0.72rem"}}>
                <span id="apk-verify-status" style={{fontFamily: "var(--font-mono)", color: "var(--text-muted)"}}>{" "}SHA-256: <span style={{color: "var(--text-soft)"}}>8F:4A:21:C9...EC:71:00:23</span>{" "}</span>
                <button type="button" id="btn-verify-apk" onClick={(e) => { window.verifyApkChecksum?.() }} className="btn btn-sm" style={{borderColor: "rgba(52,211,153,0.4)", color: "var(--emerald-bright)"}}>
                  <i className="fas fa-shield-alt"></i> Verify Hash
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE PHONE SANDBOX + WALKTHROUGH VIDEO */}
          <div className="sim-panel">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "12px"}}>
              <span style={{fontFamily: "var(--font-mono)", fontSize: "0.68rem", fontWeight: "700", color: "var(--emerald-bright)"}}>{" "}<i className="fas fa-mobile-alt"></i> INTERACTIVE DEVICE SANDBOX{" "}</span>{" "}<span className="pill cyan" style={{fontSize: "0.6rem", padding: "3px 9px"}}>Swipe / tap screen</span>
            </div>

            <div className="sim-mode-switch">
              <button type="button" id="sim-mode-suite" className="sim-mode-btn active" onClick={(e) => { window.switchSimAppMode?.('suite') }}>
                EmpireCodes 3-App Suite
              </button>
              <button type="button" id="sim-mode-switch" className="sim-mode-btn" onClick={(e) => { window.switchSimAppMode?.('switch') }}>
                EmpireSwitch 2.0 App
              </button>
            </div>

            <div className="phone-bezel">
              <div className="phone-notch" id="phone-notch-label">DRF API 200 OK &bull; EXPO</div>

              {/* MODE A: EMPIREC0DES TRI-TIER SUITE SWIPER CAROUSEL */}
              <div className="phone-screen" id="sim-phone-screen">
                <div style={{display: "flex", flexDirection: "column", flex: "1", minWidth: "0"}}>
                  <div style={{display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--text-muted)", marginBottom: "6px"}}>
                    <span>9:41 AM &bull; LTE</span>{" "}<span>98% <i className="fas fa-battery-full" style={{color: "var(--emerald-bright)"}}></i></span>
                  </div>

                  <div className="phone-tabs">
                    <button type="button" className="phone-tab-btn active" id="sim-tab-btn-store" onClick={(e) => { window.simSwitchTab?.('store', e.currentTarget) }}>Store</button>
                    <button type="button" className="phone-tab-btn" id="sim-tab-btn-ops" onClick={(e) => { window.simSwitchTab?.('ops', e.currentTarget) }}>Staff</button>
                    <button type="button" className="phone-tab-btn" id="sim-tab-btn-exec" onClick={(e) => { window.simSwitchTab?.('exec', e.currentTarget) }}>CEO</button>
                    <button type="button" className="phone-tab-btn" id="sim-tab-btn-vid" onClick={(e) => { window.simSwitchTab?.('vid', e.currentTarget) }}>Video</button>
                  </div>

                  <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px", marginBottom: "8px"}}>
                    <span id="phone-slide-badge" className="pill emerald" style={{fontSize: "0.56rem", padding: "2px 7px"}}>SCREEN 1 / 4 &bull; STOREFRONT</span>{" "}<span style={{fontFamily: "var(--font-mono)", fontSize: "0.54rem", color: "var(--cyan)", letterSpacing: "0.05em"}}>SWIPER 3D</span>
                  </div>

                  <div id="phone-swiper" className="swiper">
                    <div className="swiper-wrapper">
                      {/* Slide 1: Storefront */}
                      <div className="swiper-slide sim-view active" id="sim-view-store">
                        <div className="sim-emv-card">
                          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px"}}>
                            <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true">
                              <rect x="1" y="1" width="24" height="16" rx="3" fill="rgba(250,204,21,0.18)" stroke="rgba(250,204,21,0.65)" strokeWidth="1" />
                              <line x1="8" y1="1" x2="8" y2="17" stroke="rgba(250,204,21,0.45)" strokeWidth="1" />
                              <line x1="18" y1="1" x2="18" y2="17" stroke="rgba(250,204,21,0.45)" strokeWidth="1" />
                            </svg>
                            <span className="pill emerald"><i className="fas fa-shopping-cart"></i> <span id="sim-cart-count">1</span></span>
                          </div>
                          <strong style={{fontSize: "0.84rem", color: "#fff", display: "block"}}>EmpireCodes Storefront</strong>
                          <div style={{fontSize: "0.62rem", color: "var(--text-muted)"}}>Tier 1 &bull; Biometric Paystack In-App SDK</div>
                        </div>
                        <div className="sim-card-inner">
                          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px"}}>
                            <div>
                              <div style={{fontSize: "0.78rem", fontWeight: "700", color: "#fff"}}>Cloud API &amp; Mobile Starter</div>
                              <div style={{fontSize: "0.62rem", color: "var(--emerald-bright)"}}>Atomic PostgreSQL Lock Ready</div>
                            </div>
                            <div style={{display: "flex", alignItems: "center", gap: "6px"}}>
                              <button type="button" className="btn btn-sm" style={{padding: "3px 8px"}} onClick={(e) => { window.simChangeQty?.(-1) }}>-</button>
                              <strong id="sim-qty" style={{fontSize: "0.8rem"}}>1</strong>
                              <button type="button" className="btn btn-sm" style={{padding: "3px 8px"}} onClick={(e) => { window.simChangeQty?.(1) }}>+</button>
                            </div>
                          </div>
                          <div style={{marginTop: "8px", paddingTop: "8px", borderTop: "1px solid rgba(255,255,255,0.06)", fontSize: "0.72rem"}}>
                            <div style={{display: "flex", justifyContent: "space-between", color: "var(--text-muted)"}}>
                              <span>Subtotal</span><span id="sim-subtotal-disp">&#8358;45,000</span>
                            </div>
                            <div style={{display: "flex", justifyContent: "space-between", fontWeight: "700", color: "var(--gold-soft)", marginTop: "4px"}}>
                              <span>Total Due</span><span id="sim-total-disp">&#8358;45,000 NGN</span>
                            </div>
                          </div>
                        </div>
                        <button type="button" onClick={(e) => { window.simTriggerPaystack?.() }} className="btn btn-emerald" style={{width: "100%", fontSize: "0.76rem"}}>
                          <i className="fas fa-lock"></i> Pay <span id="sim-btn-amt">&#8358;45,000</span> via Paystack
                        </button>
                      </div>

                      {/* Slide 2: Staff Operations & Barcode Dispatch */}
                      <div className="swiper-slide sim-view" id="sim-view-ops">
                        <div>
                          <strong style={{fontSize: "0.84rem", color: "var(--cyan)"}}>Courier &amp; Warehouse Ops</strong>
                          <div style={{fontSize: "0.62rem", color: "var(--text-muted)"}}>Tier 2 &bull; Offline-First Staff Scanner</div>
                        </div>
                        <div className="barcode-scan-stage" aria-hidden="true">
                          <span className="bc-bar" style={{width: "3px"}}></span><span className="bc-bar" style={{width: "1px"}}></span><span className="bc-bar" style={{width: "4px"}}></span><span className="bc-bar" style={{width: "2px"}}></span><span className="bc-bar" style={{width: "5px"}}></span><span className="bc-bar" style={{width: "2px"}}></span><span className="bc-bar" style={{width: "1px"}}></span><span className="bc-bar" style={{width: "4px"}}></span><span className="bc-bar" style={{width: "2px"}}></span><span className="bc-bar" style={{width: "3px"}}></span><span className="bc-bar" style={{width: "1px"}}></span><span className="bc-bar" style={{width: "5px"}}></span><span className="bc-bar" style={{width: "2px"}}></span><span className="bc-bar" style={{width: "3px"}}></span><span className="bc-bar" style={{width: "1px"}}></span><span className="bc-bar" style={{width: "4px"}}></span>
                          <div className="bc-laser"></div>
                        </div>
                        <div className="sim-card-inner">
                          <div style={{display: "flex", justifyContent: "space-between", fontSize: "0.7rem"}}>
                            <strong>Waybill #EMP-4092</strong>{" "}<span id="sim-order-status" className="pill gold">AWAITING PICKUP</span>
                          </div>
                          <p style={{fontSize: "0.65rem", color: "var(--text-muted)", margin: "5px 0 8px"}}>Lagos Mainland Dispatch &bull; DRF Sync Queue</p>
                          <button type="button" onClick={(e) => { window.simCycleOrder?.() }} className="btn btn-cyan btn-sm" style={{width: "100%"}}>
                            <i className="fas fa-sync"></i> Advance Fulfillment Status
                          </button>
                        </div>
                        <div className="sim-card-inner" style={{padding: "8px 10px"}}>
                          <button type="button" onClick={(e) => { window.simScanBarcode?.() }} className="btn btn-sm" style={{width: "100%", borderColor: "rgba(52,211,153,0.45)", color: "var(--emerald-bright)"}}>
                            <i className="fas fa-barcode"></i> Scan Parcel Barcode
                          </button>
                          <div id="sim-scan-result" style={{fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", marginTop: "5px", textAlign: "center"}}>Ready to scan hardware camera</div>
                        </div>
                      </div>

                      {/* Slide 3: Superuser Executive Telemetry */}
                      <div className="swiper-slide sim-view" id="sim-view-exec">
                        <div>
                          <strong style={{fontSize: "0.84rem", color: "var(--gold-soft)"}}>Executive Telemetry HUD</strong>
                          <div style={{fontSize: "0.62rem", color: "var(--text-muted)"}}>Tier 3 &bull; Superuser Revenue Stream</div>
                        </div>
                        <div className="sim-card-inner" style={{padding: "8px"}}>
                          <svg viewBox="0 0 260 52" style={{width: "100%", height: "46px", display: "block"}} aria-hidden="true">
                            <defs>
                              <lineargradient id="ceoSparkGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#34d399" stopOpacity="0.38" />
                                <stop offset="100%" stopColor="#34d399" stopOpacity="0.0" />
                              </lineargradient>
                            </defs>
                            <path d="M0,44 C28,40 48,22 78,28 C108,34 128,12 158,17 C188,22 212,6 260,10 L260,52 L0,52 Z" fill="url(#ceoSparkGrad)" />
                            <path d="M0,44 C28,40 48,22 78,28 C108,34 128,12 158,17 C188,22 212,6 260,10" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
                            <circle cx="158" cy="17" r="3" fill="#38bdf8" />
                            <circle cx="255" cy="10" r="3.5" fill="#34d399" />
                          </svg>
                        </div>
                        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px"}}>
                          <div className="sim-card-inner" style={{textAlign: "center", padding: "7px"}}>
                            <div style={{fontFamily: "var(--font-mono)", fontWeight: "700", color: "var(--emerald-bright)", fontSize: "0.8rem"}}>99.98%</div>
                            <div style={{fontSize: "0.56rem", color: "var(--text-muted)"}}>API Uptime</div>
                          </div>
                          <div className="sim-card-inner" style={{textAlign: "center", padding: "7px"}}>
                            <div style={{fontFamily: "var(--font-mono)", fontWeight: "700", color: "var(--cyan)", fontSize: "0.8rem"}}>&#8358;0 Loss</div>
                            <div style={{fontSize: "0.56rem", color: "var(--text-muted)"}}>HMAC Webhooks</div>
                          </div>
                        </div>
                        <button type="button" onClick={(e) => { window.simSendPushNotification?.('Dispatch Alert', 'Order #EMP-4092 settled in DRF ledger') }} className="btn btn-gold btn-sm" style={{width: "100%"}}>
                          <i className="fas fa-bell"></i> Fire Live Push Notification
                        </button>
                        <div id="sim-telemetry-log" className="log-terminal" style={{minHeight: "60px", maxHeight: "60px", fontSize: "0.58rem", padding: "6px 8px"}}>
                          <div>[OK] DRF /api/v1/telemetry/ connected (22ms)</div>
                        </div>
                      </div>

                      {/* Slide 4: Video Demo */}
                      <div className="swiper-slide sim-view" id="sim-view-vid">
                        <div>
                          <strong style={{fontSize: "0.85rem", color: "#fff"}}>Android Walkthrough Video</strong>
                          <div style={{fontSize: "0.64rem", color: "var(--text-muted)"}}>End-to-End 3-Tier Suite Capture</div>
                        </div>
                        <div className="sim-card-inner" style={{textAlign: "center", padding: "12px"}}>
                          <video id="sim-embedded-video" controls preload="metadata" style={{width: "100%", borderRadius: "8px", maxHeight: "162px", background: "#000"}} poster="empirecodes_logo.jpg">
                            <source src="Andriod_app_video.mp4" type="video/mp4" />
                          </video>
                          <button type="button" onClick={(e) => { window.openLoomModal?.() }} className="btn btn-cyan btn-sm" style={{width: "100%", marginTop: "8px"}}>
                            <i className="fas fa-expand"></i> Fullscreen Video Modal
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Paystack Interactive Sheet inside Phone */}
                <div className="sim-ps-sheet" id="sim-ps-sheet">
                  <div id="sim-ps-content">
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px"}}>
                      <strong style={{fontSize: "0.8rem", color: "var(--emerald-bright)"}}><i className="fas fa-shield-alt"></i> Paystack Checkout</strong>
                      <button type="button" onClick={(e) => { window.simClosePaystack?.() }} style={{background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer"}}><i className="fas fa-times"></i></button>
                    </div>
                    <div style={{fontSize: "0.72rem", color: "var(--text-soft)", marginBottom: "10px"}}>
                      Amount: <strong id="sim-sheet-amt" style={{color: "#fff"}}>&#8358;45,000</strong><br />
                      Zero-loss HMAC-SHA512 webhook verification enabled.
                    </div>
                    <button type="button" id="sim-auth-btn" onClick={(e) => { window.simAuthorizePayment?.() }} className="btn btn-emerald btn-sm" style={{width: "100%"}}>
                      Authorize Test Payment
                    </button>
                  </div>
                </div>

                <div style={{textAlign: "center", fontFamily: "var(--font-mono)", fontSize: "0.58rem", color: "var(--text-muted)", paddingTop: "8px", borderTop: "1px solid rgba(255,255,255,0.06)"}}>
                  EmpireCodes Mobile v1.0.0 &bull; Native Emulator
                </div>
              </div>

              {/* MODE B: EMPIRESWITCH 2.0 MOBILE PREVIEW */}
              <div className="phone-screen" id="sim-switch-screen" style={{display: "none"}}>
                <div>
                  <div style={{display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "var(--cyan)", marginBottom: "8px"}}>
                    <span>EMPIRESWITCH v2.0</span>{" "}<span>EXPO SDK 51</span>
                  </div>
                  <div className="sim-card-inner" style={{borderColor: "rgba(56,189,248,0.35)", marginBottom: "8px"}}>
                    <div style={{fontSize: "0.65rem", color: "var(--text-muted)"}}>Active Primary Processor</div>
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "3px"}}>
                      <strong id="sim-esw-primary" style={{fontSize: "0.88rem", color: "var(--emerald-bright)"}}>Paystack (41ms)</strong>{" "}<span className="pill emerald">HEALTHY</span>
                    </div>
                  </div>
                  <div className="sim-card-inner" style={{marginBottom: "8px"}}>
                    <div style={{fontSize: "0.68rem", fontWeight: "700", color: "#fff", marginBottom: "6px"}}>Multi-Rail Health Matrix</div>
                    <div style={{display: "flex", justifyContent: "space-between", fontSize: "0.66rem", color: "var(--text-soft)", marginBottom: "4px"}}>
                      <span>Flutterwave Backup</span><span style={{color: "var(--gold-soft)"}}>WARM STANDBY</span>
                    </div>
                    <div style={{display: "flex", justifyContent: "space-between", fontSize: "0.66rem", color: "var(--text-soft)"}}>
                      <span>Monnify / Remita</span><span style={{color: "var(--cyan)"}}>MESH READY</span>
                    </div>
                  </div>
                  <button type="button" onClick={(e) => { window.simulateSwitchFailover?.(true) }} className="btn btn-cyan btn-sm" style={{width: "100%", marginBottom: "8px"}}>
                    <i className="fas fa-bolt"></i> Trigger &lt;120ms Failover
                  </button>
                  <div id="sim-esw-log" style={{fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--cyan)", background: "rgba(0,0,0,0.45)", padding: "8px", borderRadius: "7px"}}>
                    Routing traffic cleanly via Primary rail.
                  </div>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "6px"}}>
                  <a href="https://empirecodes.com.ng/empireswitchv2/download/android" className="btn btn-cyan btn-sm" style={{width: "100%"}}>{" "}<i className="fab fa-android"></i> Install Switch APK (59.9 MB){" "}</a>{" "}<span style={{textAlign: "center", fontSize: "0.58rem", color: "var(--gold-soft)"}}>Apple iOS Build &bull; Coming Soon</span>
                </div>
              </div>
            </div>

            <div id="phone-carousel-controls" className="phone-carousel-controls">
              <button type="button" id="phone-prev-btn" className="phone-nav-btn" aria-label="Previous App Screen">
                <i className="fas fa-chevron-left"></i>
              </button>
              <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
                <div id="phone-swiper-pagination" className="phone-swiper-pagination"></div>
                <button type="button" id="phone-autoplay-btn" onClick={(e) => { window.togglePhoneCarouselAutoplay?.() }} className="btn btn-sm" style={{padding: "3px 9px", fontSize: "0.62rem"}}>
                  <i className="fas fa-play" id="phone-auto-icon" style={{color: "var(--emerald-bright)"}}></i>{" "}<span id="phone-auto-lbl">Auto: ON</span>
                </button>
              </div>
              <button type="button" id="phone-next-btn" className="phone-nav-btn" aria-label="Next App Screen">
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>

            <div style={{display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap", marginTop: "12px"}}>
              <button type="button" onClick={(e) => { window.openLoomModal?.('local') }} className="btn btn-sm"><i className="fas fa-film" style={{color: "var(--emerald-bright)"}}></i> Modal HD Video</button>
              <button type="button" onClick={(e) => { window.openLoomModal?.('loom') }} className="btn btn-sm"><i className="fas fa-play-circle" style={{color: "var(--cyan)"}}></i> Loom Popout</button>
              <button type="button" onClick={(e) => { window.openWorkbenchModal?.('rn') }} className="btn btn-sm"><i className="fas fa-code" style={{color: "var(--gold-soft)"}}></i> Inspect Mobile Code</button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
