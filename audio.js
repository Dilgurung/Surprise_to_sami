const audioSource = document.body?.dataset.audio || "Sarangi.mp3";
const audio = new Audio(audioSource);
audio.loop = true;

audio.addEventListener("error", () => {
  console.warn("Audio failed to load.");
});

function createAudioWidget() {
  const widget = document.createElement("div");
  widget.className = "audio-widget";

  const button = document.createElement("button");
  button.className = "audio-button";
  button.type = "button";
  button.setAttribute("aria-label", "Toggle music");
  button.textContent = "🎵";

  const bars = document.createElement("div");
  bars.className = "audio-bars";
  for (let i = 0; i < 5; i += 1) {
    const bar = document.createElement("span");
    bar.className = "audio-bar";
    bars.appendChild(bar);
  }

  widget.appendChild(button);
  widget.appendChild(bars);
  document.body.appendChild(widget);

  function updateUI(isPaused) {
    widget.classList.toggle("is-paused", isPaused);
    button.textContent = isPaused ? "🎵" : "🎵";
  }

  async function tryPlay() {
    try {
      await audio.play();
      updateUI(false);
    } catch (err) {
      updateUI(true);
    }
  }

  button.addEventListener("click", () => {
    if (audio.paused) {
      tryPlay();
    } else {
      audio.pause();
      updateUI(true);
    }
  });

  document.addEventListener("click", () => {
    if (audio.paused) {
      tryPlay();
    }
  }, { once: true });

  tryPlay();

  window.audioPlayer = {
    setSource(src) {
      if (!src || audio.src.includes(src)) {
        return;
      }
      audio.pause();
      audio.src = src;
      audio.load();
      tryPlay();
    },
    play: tryPlay,
    pause() {
      audio.pause();
      updateUI(true);
    },
  };
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", createAudioWidget);
} else {
  createAudioWidget();
}
