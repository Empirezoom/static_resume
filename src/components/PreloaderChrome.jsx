export default function PreloaderChrome() {
  return (
    <>
<div id="ec-preloader" role="status" aria-live="polite" aria-label="Loading EmpireCodes Portfolio">
      <div className="ec-pre-core">
        <div className="ec-pre-ring"></div>
        <div className="ec-pre-ring-inner"></div>
        <div className="ec-pre-logo-badge">
          <img src="empirecodes_logo.jpg" alt="EmpireCodes Logo" className="ec-pre-logo" />
        </div>
      </div>
      <div className="ec-pre-bar"><div id="ec-pre-fill" className="ec-pre-fill"></div></div>
      <div className="ec-pre-meta">
        <span>EMPIRECODES STUDIO</span>{" "}<span id="ec-pre-pct">00%</span>
      </div>
    </div>

    <div id="scroll-progress" aria-hidden="true"></div>
    <canvas id="constellation-canvas" aria-hidden="true"></canvas>
    </>
  );
}
