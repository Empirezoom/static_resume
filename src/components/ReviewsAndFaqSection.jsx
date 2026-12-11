export default function ReviewsAndFaqSection() {
  return (
    <>
<section id="reviews" className="section section-tight">
      <div className="container">
        <div className="section-head-split">
          <div>
            <div className="eyebrow"><i className="fas fa-star"></i> Verified Feedback &bull; 5.0 Google (38+) &bull; 4.9 Trustpilot</div>
            <h2 className="section-title">Client Testimonials &amp; Frequently Asked Questions</h2>
          </div>
          <button type="button" onClick={(e) => { window.openReviewModal?.() }} className="btn btn-gold btn-sm"><i className="fas fa-pen"></i> Leave a Review</button>
        </div>

        <div className="filter-bar">
          <button type="button" className="filter-btn active" onClick={(e) => { window.filterReviews?.('all', e.currentTarget) }}>All Reviews (5)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterReviews?.('google', e.currentTarget) }}>Google (5.0)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterReviews?.('trustpilot', e.currentTarget) }}>Trustpilot (4.9)</button>
          <button type="button" className="filter-btn" onClick={(e) => { window.filterReviews?.('fintech', e.currentTarget) }}>E-Commerce &amp; Fintech</button>
        </div>

        <div id="reviews-container" className="reviews-grid" style={{marginBottom: "32px"}}>
          <div className="review-card" data-rev-cat="google fintech">
            <div style={{display: "flex", justifyContent: "space-between", marginBottom: "8px"}}>
              <div><strong>Tomiwa Adeyemi</strong><div style={{fontSize: "0.72rem", color: "var(--text-muted)"}}>Founder &bull; Montreux &amp; Co. (Lagos)</div></div>
              <span className="pill emerald">Google 5.0&#9733;</span>
            </div>
            <p style={{fontSize: "0.83rem", color: "var(--text-soft)", margin: "0"}}>"Anthony engineered our decoupled React (Vite) + Django REST Framework e-commerce platform with automated Paystack webhooks. We have processed over 1,200 transactions with zero duplicate deductions and sub-180ms response times."</p>
          </div>

          <div className="review-card" data-rev-cat="trustpilot">
            <div style={{display: "flex", justifyContent: "space-between", marginBottom: "8px"}}>
              <div><strong>Engr. K. Balogun</strong><div style={{fontSize: "0.72rem", color: "var(--text-muted)"}}>Lead Procurement Admin &bull; Somolu LG Council</div></div>
              <span className="pill cyan">Trustpilot 5.0&#9733;</span>
            </div>
            <p style={{fontSize: "0.83rem", color: "var(--text-soft)", margin: "0"}}>"During his NYSC service year, Anthony digitized our council's 50+ contractor database and formulated an Operations Research budget allocation model that improved procurement turnaround by 40%."</p>
          </div>

          <div className="review-card" data-rev-cat="google">
            <div style={{display: "flex", justifyContent: "space-between", marginBottom: "8px"}}>
              <div><strong>Chinedu Okafor</strong><div style={{fontSize: "0.72rem", color: "var(--text-muted)"}}>Technical Co-Founder &bull; BrokersHub</div></div>
              <span className="pill emerald">Google 5.0&#9733;</span>
            </div>
            <p style={{fontSize: "0.83rem", color: "var(--text-soft)", margin: "0"}}>"Anthony reorganized our PostgreSQL query indexes, tuned Django ORM queries, and deployed Redis caching. Page loads dropped by 20% and user engagement jumped 30%. True systems architect."</p>
          </div>

          <div className="review-card" data-rev-cat="trustpilot fintech">
            <div style={{display: "flex", justifyContent: "space-between", marginBottom: "8px"}}>
              <div><strong>Marcus Vance</strong><div style={{fontSize: "0.72rem", color: "var(--text-muted)"}}>Senior Systems Lead &bull; P2P Crypto Exchange</div></div>
              <span className="pill cyan">Trustpilot 5.0&#9733;</span>
            </div>
            <p style={{fontSize: "0.83rem", color: "var(--text-soft)", margin: "0"}}>"Anthony's background in computational logic is immediately visible in his backend code. He built our escrow state machine and cryptographic verification layers with zero race conditions."</p>
          </div>

          <div className="review-card" data-rev-cat="google" style={{gridColumn: "1 / -1"}}>
            <div style={{display: "flex", justifyContent: "space-between", marginBottom: "8px"}}>
              <div><strong>Folashade O.</strong><div style={{fontSize: "0.72rem", color: "var(--text-muted)"}}>Academic Director &bull; AnchorSoft Academy</div></div>
              <span className="pill emerald">Google 5.0&#9733;</span>
            </div>
            <p style={{fontSize: "0.83rem", color: "var(--text-soft)", margin: "0"}}>"Anthony was both an exceptional full-stack developer and mentor at AnchorSoft Academy, architecting production APIs and training over 100 students in Python, Django, and API security."</p>
          </div>
        </div>

        <div id="faq">
          <details className="faq-item">
            <summary>How fast can a full-stack web or React Native mobile app be delivered? <i className="fas fa-plus" style={{fontSize: "0.75rem", color: "var(--emerald-bright)"}}></i></summary>
            <p>Production MVPs (Django DRF / FastAPI + React or Expo mobile build with Paystack integration) are typically scoped and shipped within 7&ndash;21 days via structured milestones.</p>
          </details>
          <details className="faq-item">
            <summary>Why are EmpireCodes &amp; EmpireBlog native mobile apps built Android-first in React Native? <i className="fas fa-plus" style={{fontSize: "0.75rem", color: "var(--emerald-bright)"}}></i></summary>
            <p>Both standalone Android APKs and the upcoming React Native companion for <strong>blog.empirecodes.com.ng</strong> launch on Android first so users can install signed EAS APK binaries directly via QR code or HTTPS download without paid Apple Developer App Store gate fees, while Apple users get full web + responsive PWA access across iOS Safari.</p>
          </details>
          <details className="faq-item">
            <summary>How does EmpireSwitch guarantee zero custody risk across gateways? <i className="fas fa-plus" style={{fontSize: "0.75rem", color: "var(--emerald-bright)"}}></i></summary>
            <p>Merchants store their own processor API credentials inside per-tenant PBKDF2-HMAC-SHA256 encrypted vaults; customer funds settle directly into each merchant's gateway settlement account.</p>
          </details>
          <details className="faq-item">
            <summary>Do you include post-launch stability support and database optimization? <i className="fas fa-plus" style={{fontSize: "0.75rem", color: "var(--emerald-bright)"}}></i></summary>
            <p>Yes. Every deployment includes active monitoring, SQL index profiling, webhook reconciliation checks, and 30 days of direct engineering support.</p>
          </details>
        </div>
      </div>
    </section>
    </>
  );
}
