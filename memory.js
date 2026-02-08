const lightbox = document.getElementById("videoLightbox");
const lightboxVideo = document.getElementById("lightboxVideo");
const closeBtn = document.getElementById("videoCloseBtn");
const thumbnails = document.querySelectorAll(".video-thumb");

function openLightbox(src) {
  lightboxVideo.src = src;
  lightbox.hidden = false;
  lightboxVideo.play();
}

function closeLightbox() {
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.load();
  lightbox.hidden = true;
}

function bindLightbox() {
  thumbnails.forEach((button) => {
    button.addEventListener("click", () => {
      const src = button.getAttribute("data-video");
      if (src) {
        openLightbox(src);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      closeLightbox();
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindLightbox);
} else {
  bindLightbox();
}
