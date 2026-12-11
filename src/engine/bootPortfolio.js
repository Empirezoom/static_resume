import { registerCoreEngine } from "./runtimeCore";
import { bootVisualEffects } from "./canvasEffects";

export function bootPortfolio() {
  const ac = new AbortController();
  const { signal } = ac;

  const core = registerCoreEngine(signal);
  const cleanupVisuals = bootVisualEffects(signal);

  const termIn = document.getElementById("terminal-input");
  if (termIn) {
    termIn.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Enter") {
          const val = termIn.value;
          termIn.value = "";
          if (val.trim()) window.runQuickCmd?.(val);
        }
      },
      { signal }
    );
  }

  const cmdInp = document.getElementById("cmdk-search-input");
  if (cmdInp) {
    cmdInp.addEventListener(
      "input",
      () => core.renderCmdList(cmdInp.value),
      { signal }
    );
  }

  document.addEventListener(
    "keydown",
    (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        window.openCmdPalette?.();
      } else if (e.key === "Escape") {
        core.ecCloseMobileMenu();
        window.closeArchModal?.();
        window.closeLoomModal?.();
        window.closeSpeechModal?.();
        window.closeWorkbenchModal?.();
        window.closeCredVaultModal?.();
        window.closeTelegramBotModal?.();
        window.closeReviewModal?.();
        window.closeCmdPalette?.();
      }
    },
    { signal }
  );

  return () => {
    ac.abort();
    cleanupVisuals?.();
  };
}
