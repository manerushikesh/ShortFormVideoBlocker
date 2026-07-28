// ── Reels & Shorts Blocker : popup ────────────────────────────────
const DEFAULTS = {
  blockYouTubeShorts: true,
  blockInstagramReels: true,
  youtubeMode: "block"
};

const ytToggle = document.getElementById("yt");
const igToggle = document.getElementById("ig");
const modeWrap = document.getElementById("yt-mode-wrap");
const modeBlock = document.getElementById("mode-block");
const modeConvert = document.getElementById("mode-convert");

function paintMode(mode) {
  modeBlock.classList.toggle("active", mode === "block");
  modeConvert.classList.toggle("active", mode === "convert");
}

function paintModeVisibility(on) {
  modeWrap.hidden = !on;
}

// Load saved settings
chrome.storage.local.get(DEFAULTS, (s) => {
  ytToggle.checked = s.blockYouTubeShorts;
  igToggle.checked = s.blockInstagramReels;
  paintMode(s.youtubeMode);
  paintModeVisibility(s.blockYouTubeShorts);
});

// Save on change
ytToggle.addEventListener("change", () => {
  chrome.storage.local.set({ blockYouTubeShorts: ytToggle.checked });
  paintModeVisibility(ytToggle.checked);
});

igToggle.addEventListener("change", () => {
  chrome.storage.local.set({ blockInstagramReels: igToggle.checked });
});

modeBlock.addEventListener("click", () => {
  chrome.storage.local.set({ youtubeMode: "block" });
  paintMode("block");
});

modeConvert.addEventListener("click", () => {
  chrome.storage.local.set({ youtubeMode: "convert" });
  paintMode("convert");
});
