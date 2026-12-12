import { useEffect } from "react";
import PreloaderChrome from "./components/PreloaderChrome";
import Navbar from "./components/Navbar";
import FooterAndDock from "./components/FooterAndDock";
import Modals from "./components/Modals";
import { bootPortfolio } from "./engine/bootPortfolio";

export default function PolicyApp() {
  useEffect(() => {
    return bootPortfolio();
  }, []);

  return (
    <>
      <PreloaderChrome />
      <Navbar isSubpage />

      <main>
        <section className="section" style={{ paddingTop: "118px", paddingBottom: "42px" }}>
          <div className="container">
            <div className="section-head-split">
              <div>
                <div className="eyebrow is-emerald">
                  <i className="fas fa-shield-alt"></i> Governance &amp; Operational Compliance &bull; December 2026
                </div>
                <h1 className="section-title" style={{ marginTop: "8px" }}>
                  EMPIRECODES Studio Workplace, Privacy &amp; Security Policy
                </h1>
                <p className="section-sub">
                  Official policies governing remote-first engineering collaboration, NDPR/GDPR client data protection, payment security standards, and open technical commitments across{" "}
                  <strong>empirecodes.com.ng</strong>, <strong>EmpireBlog</strong>, <strong>EmpireSwitch</strong>, and <strong>P2PExc</strong>.
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
                <a href="./" className="btn btn-sm">
                  <i className="fas fa-arrow-left"></i> Back to Portfolio
                </a>
                <a href="mailto:matthew@empirecodes.com.ng" className="btn btn-emerald btn-sm">
                  <i className="fas fa-envelope"></i> Contact Compliance
                </a>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
              <a href="#workplace" className="pill emerald">01 // Workplace Policy</a>
              <a href="#privacy" className="pill cyan">02 // Privacy &amp; NDPR</a>
              <a href="#security" className="pill gold">03 // FinTech &amp; Security</a>
              <a href="#commitments" className="pill emerald">04 // Engineering Commitments</a>
              <a href="https://blog.empirecodes.com.ng/policy" target="_blank" rel="noopener" className="pill cyan">
                EmpireBlog Policy <i className="fas fa-external-link-alt"></i>
              </a>
            </div>

            <div className="services-grid">
              <article id="workplace" className="service-card sr-reveal">
                <span className="srv-num">01 // REMOTE &amp; HYBRID POLICY</span>
                <div className="service-icon"><i className="fas fa-globe"></i></div>
                <h3>Workplace &amp; Collaboration Policy</h3>
                <p>
                  EMPIRECODES operates as a remote-first and hybrid software engineering studio. Architecture reviews, sprints, and production releases run asynchronously across WAT, GMT, and EST time zones using reproducible Git history and automated verification.
                </p>
                <div className="service-meta">
                  POLICY: Remote-First &bull; Merit-Based Pay &bull; Flexible Scheduling
                </div>
              </article>

              <article id="privacy" className="service-card sr-reveal">
                <span className="srv-num">02 // DATA PROTECTION (NDPR / GDPR)</span>
                <div className="service-icon is-cyan"><i className="fas fa-user-shield"></i></div>
                <h3>Privacy &amp; Client Confidentiality</h3>
                <p>
                  Only strictly necessary inquiry, booking, or account data is processed. Client source code, API keys, credentials, and private consultation records are never sold or shared with advertisers. Export or erasure requests are honored via{" "}
                  <code>matthew@empirecodes.com.ng</code>.
                </p>
                <div className="service-meta">
                  SAFEGUARDS: Zero Data Selling &bull; Full Deletion Rights &bull; Secret Isolation
                </div>
              </article>

              <article id="security" className="service-card sr-reveal">
                <span className="srv-num">03 // FINTECH &amp; PLATFORM SECURITY</span>
                <div className="service-icon is-gold"><i className="fas fa-lock"></i></div>
                <h3>Payment Gateways &amp; Platform Terms</h3>
                <p>
                  Checkouts across <strong>EmpireSwitch</strong>, <strong>EmpireBlog</strong>, and <strong>P2PExc</strong> route exclusively through verified processors (Paystack / Flutterwave) with HMAC-SHA512 webhook verification, atomic ACID database locks, and strict HTTPS/TLS encryption. Raw card numbers are never stored.
                </p>
                <div className="service-meta">
                  CONTROLS: HMAC-SHA512 &bull; HTTPS/TLS &bull; PostgreSQL ACID Locks
                </div>
              </article>

              <article id="commitments" className="service-card sr-reveal">
                <span className="srv-num">04 // GROWTH &amp; TRANSPARENCY</span>
                <div className="service-icon"><i className="fas fa-code-branch"></i></div>
                <h3>Engineering Quality &amp; Mentorship</h3>
                <p>
                  Every delivered platform prioritizes end-to-end automated tests, clear engineering documentation, and practical community STEM mentorship. Open production architectures are published at{" "}
                  <a href="https://github.com/Empirezoom" target="_blank" rel="noopener">github.com/Empirezoom</a>.
                </p>
                <div className="service-meta">
                  STANDARDS: Code Reviews &bull; Verified Tests &bull; Open Architecture
                </div>
              </article>

              <article className="service-card sr-reveal">
                <span className="srv-num">05 // ECOSYSTEM POLICIES</span>
                <div className="service-icon is-cyan"><i className="fas fa-newspaper"></i></div>
                <h3>EmpireBlog Community &amp; Coin Rules</h3>
                <p>
                  Social publishing, real-time voice/live broadcasting, Creator Coins, and community moderation rules on <strong>EmpireBlog</strong> are published directly on the platform at{" "}
                  <a href="https://blog.empirecodes.com.ng/policy" target="_blank" rel="noopener">blog.empirecodes.com.ng/policy</a>.
                </p>
                <div className="service-meta">
                  PLATFORM: Community Safety &bull; Wallet PINs &bull; Verified Ticks
                </div>
              </article>

              <article className="service-card sr-reveal">
                <span className="srv-num">06 // OPERATOR &amp; DISPUTE DESK</span>
                <div className="service-icon is-gold"><i className="fas fa-building"></i></div>
                <h3>Studio Operator &amp; Legal Contact</h3>
                <p>
                  Operated by <strong>Anthony Oluwaseun Matthew (EMPIRECODES)</strong>, Somolu, Lagos State, Nigeria. Direct privacy, workplace verification, and billing resolution requests: <code>matthew@empirecodes.com.ng</code> or{" "}
                  <code>+234 813 536 2561</code>.
                </p>
                <div className="service-meta">
                  JURISDICTION: Federal Republic of Nigeria &bull; Global Remote Delivery
                </div>
              </article>
            </div>

            <div className="workflow-panel sr-reveal" style={{ marginTop: "28px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "14px" }}>
                <div>
                  <strong style={{ color: "var(--text)", fontSize: "1rem" }}>Need a formal NDA, Architecture Sprint, or Data Request?</strong>
                  <div style={{ color: "var(--text-dim)", fontSize: "0.86rem", marginTop: "4px" }}>
                    Reach the EMPIRECODES desk directly via email or explore the main studio showcase.
                  </div>
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <a href="./#contact" className="btn btn-emerald btn-sm">
                    <i className="fas fa-paper-plane"></i> Open Contact Form
                  </a>
                  <a href="https://blog.empirecodes.com.ng/policy" target="_blank" rel="noopener" className="btn btn-cyan btn-sm">
                    <i className="fas fa-shield-alt"></i> EmpireBlog Policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterAndDock isSubpage />
      <Modals />
    </>
  );
}
