// ── Reels & Shorts Blocker : YouTube ──────────────────────────────
// Runs at document_start on every youtube.com page.

const STYLE_ID = "rsb-youtube-style";

// CSS that hides Shorts entry points across the YouTube UI.
// YouTube changes its DOM often, so if a Shorts element starts showing
// again, add its selector here.
const SHORTS_CSS = `
  /* Shorts shelf on the homepage / subscriptions */
  ytd-rich-shelf-renderer[is-shorts],
  ytd-reel-shelf-renderer,
  ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),

  /* Shorts mixed into search results */
  ytd-video-renderer:has(a[href^="/shorts"]),
  grid-shelf-view-model:has(a[href^="/shorts"]),

  /* "Shorts" entry in the left sidebar (full + mini) */
  ytd-guide-entry-renderer:has(a[title="Shorts"]),
  ytd-mini-guide-entry-renderer[aria-label="Shorts"],

  /* "Shorts" tab on channel pages */
  yt-tab-shape[tab-title="Shorts"],
  tp-yt-paper-tab:has(> .tab-content[title="Shorts"]),

  /* Shorts button in the mobile-web bottom bar */
  ytd-pivot-bar-item-renderer:has([title="Shorts"]) {
    display: none !important;
  }
`;

let blockEnabled = true;
let mode = "block"; // "block" = send to home, "convert" = open as a normal video

function injectStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = SHORTS_CSS;
  (document.head || document.documentElement).appendChild(style);
}

function removeStyle() {
  const el = document.getElementById(STYLE_ID);
  if (el) el.remove();
}

function handleShorts() {
  if (!blockEnabled) return;
  if (location.pathname.startsWith("/shorts/")) {
    const id = location.pathname.split("/shorts/")[1]?.split(/[/?#]/)[0];
    if (mode === "convert" && id) {
      location.replace("https://www.youtube.com/watch?v=" + id);
    } else {
      location.replace("https://www.youtube.com/");
    }
  }
}

function apply(settings) {
  blockEnabled = settings.blockYouTubeShorts !== false;
  mode = settings.youtubeMode || "block";
  if (blockEnabled) {
    injectStyle();
    handleShorts();
  } else {
    removeStyle();
  }
}

const DEFAULTS = { blockYouTubeShorts: true, youtubeMode: "block" };

chrome.storage.local.get(DEFAULTS, apply);

// React live when you flip a switch in the popup.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local") chrome.storage.local.get(DEFAULTS, apply);
});

// YouTube is a single-page app. Catch in-app navigation two ways:
window.addEventListener("yt-navigate-finish", handleShorts); // YouTube's own event
setInterval(handleShorts, 400);                              // reliable fallback
