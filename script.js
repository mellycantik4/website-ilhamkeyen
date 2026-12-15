const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");
const buttonText = document.getElementById("buttonText");
const hint = document.getElementById("hint");

openBtn.addEventListener("click", () => {
  const isOpening = !letter.classList.contains("show");
  letter.classList.toggle("show", isOpening);
  letter.setAttribute("aria-hidden", String(!isOpening));
  openBtn.setAttribute("aria-expanded", String(isOpening));
  openBtn.classList.toggle("open", isOpening);
  buttonText.textContent = isOpening
    ? "Close your little letter"
    : "Open your little letter";
  hint.textContent = isOpening
    ? "Take your time. There's no rush. ♡"
    : "Buka saat kamu punya waktu. Tidak perlu terburu-buru.";

  if (isOpening) {
    setTimeout(() => letter.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  }
});

const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("backgroundMusic");
const musicText = document.getElementById("musicText");
const musicIcon = document.getElementById("musicIcon");

musicBtn.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      musicText.textContent = "Pause the soundtrack";
      musicIcon.textContent = "♫";
      musicBtn.setAttribute("aria-pressed", "true");
    } else {
      music.pause();
      musicText.textContent = "Play the soundtrack";
      musicIcon.textContent = "▶";
      musicBtn.setAttribute("aria-pressed", "false");
    }
  } catch (error) {
    musicText.textContent = "Audio file not found";
    console.error("Music playback error:", error);
  }
});
music.addEventListener("pause", () => {
  musicText.textContent = "Play the soundtrack";
  musicIcon.textContent = "♫";
  musicBtn.setAttribute("aria-pressed", "false");
});
