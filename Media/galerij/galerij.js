const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".navbar");
const closeBtn = document.querySelector(".close-menu");
const overlay = document.querySelector(".overlay");

hamburger.addEventListener("click", function () {
  navMenu.classList.add("active");
  overlay.style.display = "block";
});

closeBtn.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

function closeMenu() {
  navMenu.classList.remove("active");
  overlay.style.display = "none";
}

const downloadButtons = document.querySelectorAll(".downloaden-submit");
const message = document.getElementById("download-message");

downloadButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const imagePath = button.getAttribute("data-img");

    if (!imagePath) {
      message.textContent =
        "Deze afbeelding is momenteel niet beschikbaar om te downloaden.";
      return;
    }

    message.textContent = "";

    const link = document.createElement("a");
    link.href = imagePath;
    link.download = imagePath.split("/").pop();

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
});

const videoModal = document.getElementById("videoModal");
const videoClose = document.getElementById("videoClose");
const videoFrame = document.getElementById("videoFrame");
const videoCards = document.querySelectorAll(".video-card");

function getYouTubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) return u.pathname.replace("/", "");
    if (u.searchParams.get("v")) return u.searchParams.get("v");
    const parts = u.pathname.split("/");
    const embedIndex = parts.indexOf("embed");
    if (embedIndex !== -1 && parts[embedIndex + 1])
      return parts[embedIndex + 1];
    return "";
  } catch (e) {
    return "";
  }
}

function openVideoModal(videoUrl) {
  const id = getYouTubeId(videoUrl);
  if (!id) return;
  videoFrame.src = `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&rel=0`;
  videoModal.classList.add("active");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeVideoModal() {
  videoModal.classList.remove("active");
  videoModal.setAttribute("aria-hidden", "true");
  videoFrame.src = "";
  document.body.style.overflow = "";
}

videoCards.forEach((card) => {
  card.addEventListener("click", (e) => {
    e.preventDefault();
    const url = card.getAttribute("data-video");
    openVideoModal(url);
  });
});

videoClose.addEventListener("click", closeVideoModal);

videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) closeVideoModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && videoModal.classList.contains("active")) {
    closeVideoModal();
  }
});
