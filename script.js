const welcome = document.getElementById("welcome");
const startBtn = document.getElementById("startBtn");

const birthdaySong = document.getElementById("birthdaySong");
const musicStatus = document.getElementById("musicStatus");
const musicBtn = document.getElementById("musicBtn");

const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

// PLAY MUSIC
async function playSong() {
  try {
    await birthdaySong.play();

    musicStatus.textContent = "الأغنية شغالة دلوقتي 🎶";
    musicBtn.textContent = "إيقاف الأغنية ❚❚";
  } catch (error) {
    musicStatus.textContent = "راجعي اسم ملف الأغنية ومكانه داخل music";

    musicBtn.textContent = "حاولي التشغيل مرة تانية ▶";

    console.error("Audio playback failed:", error);
  }
}

// START WEBSITE
startBtn.addEventListener("click", async () => {
  welcome.classList.add("hidden");

  welcome.setAttribute("aria-hidden", "true");

  await playSong();
});

// MUSIC BUTTON
musicBtn.addEventListener("click", async () => {
  if (birthdaySong.paused) {
    await playSong();
  } else {
    birthdaySong.pause();

    musicBtn.textContent = "تشغيل الأغنية ▶";

    musicStatus.textContent = "الأغنية متوقفة مؤقتًا";
  }
});

// SURPRISE BUTTON
surpriseBtn.addEventListener("click", () => {
  const isOpening = !surprise.classList.contains("show");

  surprise.classList.toggle("show", isOpening);

  surprise.setAttribute("aria-hidden", String(!isOpening));

  surprise.toggleAttribute("inert", !isOpening);

  surpriseBtn.setAttribute("aria-expanded", String(isOpening));

  if (isOpening) {
    surpriseBtn.textContent = "اقفلي المفاجأة 💜";

    // Scroll to the surprise after opening
    setTimeout(() => {
      surprise.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 250);
  } else {
    surpriseBtn.textContent = "اضغطي هنا للمفاجأة 🎁";
  }
});

// GALLERY
document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const imagePath = card.dataset.photo;

    if (!imagePath) return;

    lightboxImage.src = imagePath;

    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");
  });
});

// CLOSE LIGHTBOX
function closeLightbox() {
  lightbox.classList.remove("open");

  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";
}

document
  .getElementById("closeLightbox")
  .addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// ESC KEY
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
