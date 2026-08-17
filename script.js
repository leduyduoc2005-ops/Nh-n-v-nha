const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const emoji = document.getElementById("emoji");
const subText = document.getElementById("subText");

let noCount = 0;
let runaway = false;

const noTexts = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Nope 😭"
];

const emojis = ["🥺", "😳", "😟", "😢", "😭", "🥹"];

const subs = [
  "chọn thật lòng nhaaaa 💗",
  "ủa thiệt hả...",
  "suy nghĩ kỹ chưa đó 🥺",
  "hong đổi ý thiệt seo...",
  "chị iu ơiiii 😭",
  "hông cho bấm nữa đâu 😤"
];

function growYesButton() {
  const scale = 1 + Math.min(noCount, 5) * 0.28;
  yesBtn.style.transform = `scale(${scale})`;
}

function shrinkNoButton() {
  const scale = Math.max(0.62, 1 - Math.max(0, noCount - 1) * 0.08);
  noBtn.style.transform = `scale(${scale})`;
}

function moveNoButton() {
  runaway = true;
  noBtn.style.position = "fixed";

  const padding = 18;
  const btnRect = noBtn.getBoundingClientRect();
  const maxX = Math.max(padding, window.innerWidth - btnRect.width - padding);
  const maxY = Math.max(padding, window.innerHeight - btnRect.height - padding);

  const x = Math.random() * (maxX - padding) + padding;
  const y = Math.random() * (maxY - padding) + padding;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("click", () => {
  noCount++;

  const idx = Math.min(noCount, noTexts.length - 1);
  noBtn.textContent = noTexts[idx];
  emoji.textContent = emojis[idx];
  subText.textContent = subs[idx];

  growYesButton();
  shrinkNoButton();

  if (noCount >= 5) {
    moveNoButton();
  }
});

["mouseenter", "pointerdown", "touchstart"].forEach((eventName) => {
  noBtn.addEventListener(eventName, (e) => {
    if (runaway) {
      if (eventName === "touchstart") e.preventDefault();
      moveNoButton();
    }
  }, { passive: false });
});

yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});

// Floating hearts
const heartContainer = document.querySelector(".hearts");
for (let i = 0; i < 24; i++) {
  const heart = document.createElement("span");
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.animationDuration = `${5 + Math.random() * 7}s`;
  heart.style.animationDelay = `${Math.random() * 7}s`;
  heart.style.fontSize = `${14 + Math.random() * 26}px`;
  heartContainer.appendChild(heart);
}
