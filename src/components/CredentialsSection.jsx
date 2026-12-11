export default function CredentialsSection() {
  return (
    <>
<section id="credentials" className="section section-tight">
      <span id="about" style={{display: "block", position: "relative", top: "-76px"}}></span>{" "}<span id="education" style={{display: "block", position: "relative", top: "-76px"}}></span>
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow is-gold"><i className="fas fa-graduation-cap"></i> Degrees, National Service &amp; Verified Records</div>
            <h2 className="section-title">Education &amp; Certifications</h2>
            <div className="cred-edu-banner">
              <div className="cred-logo-tile is-oaustech">
                <img className="cred-org-logo" src="https://oaustech.edu.ng/images/oaustech-logo.png" data-fallback="vendor/logos/oaustech-logo.png" onError={(e) => { const el = e.currentTarget; if (!el.dataset.fb) { el.dataset.fb = "1"; el.src = el.dataset.fallback || ""; } }} alt="Olusegun Agagu University of Science and Technology (OAUSTECH) Official Logo" referrerPolicy="no-referrer" decoding="async" />
              </div>
              <p className="section-sub" style={{margin: "0"}}>
                <strong>B.Tech in Mathematics</strong> (Operations Research &amp; Computational Mathematics) &mdash; Olusegun Agagu University of Science and Technology (OAUSTECH), Second Class Honours (GPA 3.21 / 5.0, Nov 2024) &bull; NYSC Service at Somolu Local Govt Council (LA/25B/9969).
              </p>
            </div>
          </div>
          <div style={{display: "flex", gap: "8px", flexWrap: "wrap"}}>
            <a href="FILE/Anthony_Matthew_CV_v7.pdf" download className="btn btn-gold btn-sm"><i className="fas fa-file-pdf"></i> Full Resume PDF</a>
          </div>
        </div>

        <div className="filter-bar" id="certifications-filter">
          <button type="button" className="filter-btn active" onClick={(e) => { window.filterCerts?.('all', e.currentTarget) }}>All Credentials (7)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterCerts?.('engineering', e.currentTarget) }}>Software Engineering (4)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterCerts?.('leadership', e.currentTarget) }}>National Service &amp; Leadership (3)</button>
        </div>

        <div id="certifications" className="cred-list">
          <div className="cert-item" data-cert-cat="engineering">
            <div className="cred-item-main">
              <div className="cred-logo-tile">
                <img className="cred-org-logo" src="https://www.anchorsoftacademy.com/static/images/logo.svg" data-fallback="vendor/logos/anchorsoft-logo.svg" onError={(e) => { const el = e.currentTarget; if (!el.dataset.fb) { el.dataset.fb = "1"; el.src = el.dataset.fallback || ""; } }} alt="AnchorSoft Academy Official Logo" referrerPolicy="no-referrer" decoding="async" />
              </div>
              <div style={{minWidth: "0"}}>
                <strong style={{fontSize: "0.88rem"}}>Full-Stack Web Development (Certificate of Completion)</strong>
                <div style={{fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "3px"}}>AnchorSoft Academy, Ikeja &bull; Python / Django / DRF &bull; Sept 2022</div>
              </div>
            </div>
            <button type="button" className="btn btn-sm" onClick={(e) => { window.openCredVaultModal?.('anchorsoft_comp') }}>Inspect</button>
          </div>
          <div className="cert-item" data-cert-cat="engineering">
            <div className="cred-item-main">
              <div className="cred-logo-tile">
                <img className="cred-org-logo" src="https://www.anchorsoftacademy.com/static/images/logo.svg" data-fallback="vendor/logos/anchorsoft-logo.svg" onError={(e) => { const el = e.currentTarget; if (!el.dataset.fb) { el.dataset.fb = "1"; el.src = el.dataset.fallback || ""; } }} alt="AnchorSoft Academy Official Logo" referrerPolicy="no-referrer" decoding="async" />
              </div>
              <div style={{minWidth: "0"}}>
                <strong style={{fontSize: "0.88rem"}}>Full-Stack Engineering Competence</strong>
                <div style={{fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "3px"}}>AnchorSoft Academy, Ikeja &bull; REST APIs &bull; June 2022</div>
              </div>
            </div>
            <button type="button" className="btn btn-sm" onClick={(e) => { window.openCredVaultModal?.('anchorsoft_cert') }}>Inspect</button>
          </div>
          <div className="cert-item" data-cert-cat="engineering">
            <div className="cred-item-main">
              <div className="cred-logo-tile">
                <img className="cred-org-logo is-nh-wide" src="https://www.newhorizonsnigeria.com.ng/New-Logo.png" data-fallback="vendor/logos/newhorizons-logo.png" onError={(e) => { const el = e.currentTarget; if (!el.dataset.fb) { el.dataset.fb = "1"; el.src = el.dataset.fallback || ""; } }} alt="New Horizons Nigeria Official Logo" referrerPolicy="no-referrer" decoding="async" />
              </div>
              <div style={{minWidth: "0"}}>
                <strong style={{fontSize: "0.88rem"}}>Front End Full-Stack Development</strong>
                <div style={{fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "3px"}}>New Horizons (UNILAG Akoka Branch) &bull; React &amp; Tailwind &bull; May 2026</div>
              </div>
            </div>
            <button type="button" className="btn btn-sm" onClick={(e) => { window.openCredVaultModal?.('newhorizons_fe') }}>Inspect</button>
          </div>
          <div className="cert-item" data-cert-cat="engineering">
            <div className="cred-item-main">
              <div className="cred-logo-tile">
                <img className="cred-org-logo is-nh-wide" src="https://www.newhorizonsnigeria.com.ng/New-Logo.png" data-fallback="vendor/logos/newhorizons-logo.png" onError={(e) => { const el = e.currentTarget; if (!el.dataset.fb) { el.dataset.fb = "1"; el.src = el.dataset.fallback || ""; } }} alt="New Horizons Nigeria Official Logo" referrerPolicy="no-referrer" decoding="async" />
              </div>
              <div style={{minWidth: "0"}}>
                <strong style={{fontSize: "0.88rem"}}>Java &amp; Object-Oriented Systems</strong>
                <div style={{fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "3px"}}>New Horizons (Ikeja Branch) &bull; Active 2026 Cohort</div>
              </div>
            </div>
            <button type="button" className="btn btn-sm" onClick={(e) => { window.openCredVaultModal?.('newhorizons_java') }}>Inspect</button>
          </div>
          <div className="cert-item" data-cert-cat="leadership">
            <div className="cred-item-main">
              <div className="cred-logo-tile">
                <img className="cred-org-logo" src="https://upload.wikimedia.org/wikipedia/commons/8/87/NYSC_LOGO.svg" data-fallback="vendor/logos/nysc-logo.svg" onError={(e) => { const el = e.currentTarget; if (!el.dataset.fb) { el.dataset.fb = "1"; el.src = el.dataset.fallback || ""; } }} alt="National Youth Service Corps (NYSC) Official Logo" referrerPolicy="no-referrer" decoding="async" />
              </div>
              <div style={{minWidth: "0"}}>
                <strong style={{fontSize: "0.88rem"}}>Certificate of National Service (NYSC)</strong>
                <div style={{fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "3px"}}>State Code LA/25B/9969 &bull; Somolu Local Govt Council &bull; Sept 2026</div>
              </div>
            </div>
            <button type="button" className="btn btn-sm" onClick={(e) => { window.openCredVaultModal?.('nysc') }}>Inspect</button>
          </div>
          <div className="cert-item" data-cert-cat="leadership">
            <div className="cred-item-main">
              <div className="cred-logo-tile">
                <img className="cred-org-logo" src="https://upload.wikimedia.org/wikipedia/commons/4/45/Lagos_Seal.png" data-fallback="vendor/logos/lagos-seal.png" onError={(e) => { const el = e.currentTarget; if (!el.dataset.fb) { el.dataset.fb = "1"; el.src = el.dataset.fallback || ""; } }} alt="Lagos State / Somolu Local Government Council Official Seal" referrerPolicy="no-referrer" decoding="async" />
              </div>
              <div style={{minWidth: "0"}}>
                <strong style={{fontSize: "0.88rem"}}>Civic STEM &amp; Mathematics Commendation</strong>
                <div style={{fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "3px"}}>Somolu Local Government Council &bull; Sept 2025</div>
              </div>
            </div>
            <button type="button" className="btn btn-sm" onClick={(e) => { window.openCredVaultModal?.('somolu') }}>Inspect</button>
          </div>
          <div className="cert-item" data-cert-cat="leadership">
            <div className="cred-item-main">
              <div className="cred-logo-tile">
                <img className="cred-org-logo" src="https://upload.wikimedia.org/wikipedia/commons/9/9b/Rccg_logo.png" data-fallback="vendor/logos/rccg-logo.png" onError={(e) => { const el = e.currentTarget; if (!el.dataset.fb) { el.dataset.fb = "1"; el.src = el.dataset.fallback || ""; } }} alt="The Redeemed Christian Church of God (RCCG) Official Logo" referrerPolicy="no-referrer" decoding="async" />
              </div>
              <div style={{minWidth: "0"}}>
                <strong style={{fontSize: "0.88rem"}}>Certified Worker Recognition (Cert No. 8773045)</strong>
                <div style={{fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "3px"}}>RCCG LP 124 Region 1 &bull; Leadership Stewardship</div>
              </div>
            </div>
            <button type="button" className="btn btn-sm" onClick={(e) => { window.openCredVaultModal?.('rccg') }}>Inspect</button>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
