const sparkleBtn = document.getElementById("sparkleBtn");
const hugBtn = document.getElementById("hugBtn");
const kissBtn = document.getElementById("kissBtn");
const letterStatus = document.getElementById("letterStatus");
const hugPopup = document.getElementById("hugPopup");
const hugCloseBtn = document.getElementById("hugCloseBtn");
const kissPopup = document.getElementById("kissPopup");
const kissCloseBtn = document.getElementById("kissCloseBtn");

const sparkleMessages = [
  "Sparkles sent. Your smile just got 10x brighter.",
  "A little glitter for my favorite person.",
  "Sparkle delivery complete. Love is glowing.",
  "Your day now has bonus sparkle points.",
];

const hugMessages = [
  "Hug delivered. Cozy level: max.",
  "Wrapped you in a soft, warm hug.",
  "Sending a hug that lasts all day.",
  "Hug arrived. Stay right there.",
];

const kissMessages = [
  "Kiss sent. It landed perfectly.",
  "A sweet kiss just found you.",
  "One kiss, extra love included.",
  "Kiss delivered. Blushing optional.",
];

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function setStatus(message) {
  letterStatus.textContent = message;
}

function spawnSparkles(originX, originY) {
  const count = 80;
  const spread = Math.min(window.innerWidth, window.innerHeight) * 0.6;
  for (let i = 0; i < count; i += 1) {
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.textContent = "❤";
    sparkle.style.color = ["#ff4f9e", "#ff86c8", "#ffd1e8", "#ffb3d9"][
      i % 4
    ];
    sparkle.style.fontSize = `${12 + Math.random() * 14}px`;
    const t = (Math.PI * 2 * i) / count;
    const heartX = 16 * Math.pow(Math.sin(t), 3);
    const heartY =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);
    const scale = 10 + Math.random() * 6;
    const drift = spread * (i / count);
    const x = heartX * scale + (Math.random() - 0.5) * drift;
    const y = -heartY * scale + (Math.random() - 0.5) * drift;
    sparkle.style.left = `${originX}px`;
    sparkle.style.top = `${originY}px`;
    sparkle.style.setProperty("--sparkle-x", `${x}px`);
    sparkle.style.setProperty("--sparkle-y", `${y}px`);
    sparkle.style.animationDuration = `${1.4 + Math.random() * 1.6}s`;
    document.body.appendChild(sparkle);
    sparkle.addEventListener("animationend", () => sparkle.remove());
  }
}

sparkleBtn.addEventListener("click", () => {
  setStatus(randomFrom(sparkleMessages));
  const rect = sparkleBtn.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  spawnSparkles(originX, originY);
});

hugBtn.addEventListener("click", () => {
  setStatus(randomFrom(hugMessages));
  hugPopup.hidden = false;
});

kissBtn.addEventListener("click", () => {
  setStatus(randomFrom(kissMessages));
  kissPopup.hidden = false;
});

kissCloseBtn.addEventListener("click", () => {
  kissPopup.hidden = true;
});

hugCloseBtn.addEventListener("click", () => {
  hugPopup.hidden = true;
});
