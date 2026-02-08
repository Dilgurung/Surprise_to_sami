const heartColors = ["#ff4f9e", "#ff86c8", "#ff9bd5", "#ffd1e8"]; 
const confettiColors = ["#ff5aa5", "#ffd166", "#9bf6ff", "#bdb2ff", "#ffc6ff", "#caffbf"]; 

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = "\u2665";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.bottom = "-20px";
  heart.style.color = randomFrom(heartColors);
  heart.style.fontSize = `${14 + Math.random() * 18}px`;
  heart.style.animationDuration = `${7 + Math.random() * 4}s`;
  document.body.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

function createConfetti() {
  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.style.left = `${Math.random() * 100}vw`;
  confetti.style.top = "-20px";
  confetti.style.background = randomFrom(confettiColors);
  confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
  confetti.style.animationDuration = `${3 + Math.random() * 4}s`;
  document.body.appendChild(confetti);
  confetti.addEventListener("animationend", () => confetti.remove());
}

setInterval(createHeart, 900);
setInterval(createConfetti, 120);
