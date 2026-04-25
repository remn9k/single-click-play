// Single Click Play Extension for Spicetify
// Author: remn9k
// Enables playback on single click across different Spotify UI variants and locales

(function SingleClickPlay() {
  const SELECTORS = {
    ROW: '[data-testid="tracklist-row"], [role="row"]',
    PLAY_BUTTON: [
      '[data-testid="play-button"]',
      '.main-trackList-rowImagePlayButton',
      'button[data-encore-id]'
    ].join(", ")
  };

  const INTERACTIVE_SELECTOR = [
    "button",
    "a",
    "input",
    "textarea",
    "select",
    "[role='button']",
    "[contenteditable='true']"
  ].join(",");

  const CLICK_GUARD_DELAY = 250;

  function isModifiedEvent(e) {
    return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
  }

  function isInteractiveTarget(target) {
    return target.closest(INTERACTIVE_SELECTOR);
  }

  function findRow(target) {
    return target.closest(SELECTORS.ROW);
  }

  function findPlayButton(row) {
    // Primary selectors (UI-based, language-independent)
    let button = row.querySelector(SELECTORS.PLAY_BUTTON);
    if (button) return button;

    // Fallback: try to detect via aria-label heuristics
    const buttons = row.querySelectorAll("button");
    for (const btn of buttons) {
      const label = (btn.getAttribute("aria-label") || "").toLowerCase();
      if (
        label.includes("play") ||
        label.includes("включ") ||
        label.includes("start")
      ) {
        return btn;
      }
    }

    return null;
  }

  function preventDoubleTrigger(row) {
    if (row.dataset.scpClicked) return true;

    row.dataset.scpClicked = "1";
    setTimeout(() => {
      delete row.dataset.scpClicked;
    }, CLICK_GUARD_DELAY);

    return false;
  }

  function handleClick(e) {
    if (e.button !== 0) return;
    if (isModifiedEvent(e)) return;

    const row = findRow(e.target);
    if (!row) return;

    if (isInteractiveTarget(e.target)) return;
    if (preventDoubleTrigger(row)) return;

    const playButton = findPlayButton(row);
    if (!playButton) return;

    e.preventDefault();
    e.stopPropagation();

    playButton.click();
  }

  function init() {
    document.addEventListener("click", handleClick, true);
  }

  function main() {
    if (!document.body) {
      requestAnimationFrame(main);
      return;
    }

    init();
  }

  main();
})();
