// ── Reels & Shorts Blocker : Instagram ────────────────────────────
// Runs at document_start on every instagram.com page.

const STYLE_ID = "rsb-instagram-style";

// Hides the Reels link in the navigation. Instagram uses scrambled
// class names, so href-based selectors are the most stable anchor.
const REELS_CSS = `
  a[href="/reels/"],
  a[href^="/reels/"],
  div[role="menuitem"]:has(a[href="/reels/"]) {
    display: none !important;
  }
`;

let blockEnabled = true;

function injectStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = REELS_CSS;
  (document.head || document.documentElement).appendChild(style);
}

function removeStyle() {
  const el = document.getElementById(STYLE_ID);
  if (el) el.remove();
}

function handleReels() {
  if (!blockEnabled) return;
  const p = location.pathname;
  // /reels/  -> the swipeable Reels feed
  // /reel/…  -> a single reel (e.g. a link someone sent you)
  if (p.startsWith("/reels/") || p.startsWith("/reel/")) {
    location.replace("https://www.instagram.com/");
  }
}

function apply(settings) {
  blockEnabled = settings.blockInstagramReels !== false;
  if (blockEnabled) {
    injectStyle();
    handleReels();
  } else {
    removeStyle();
  }
}

const DEFAULTS = { blockInstagramReels: true };

chrome.storage.local.get(DEFAULTS, apply);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local") chrome.storage.local.get(DEFAULTS, apply);
});

// Instagram is a single-page app with no public navigation event,
// so poll the URL to catch in-app navigation.
setInterval(handleReels, 400);
