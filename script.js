const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let isPlaying = false;

if (musicBtn && bgMusic) {
  musicBtn.addEventListener("click", async () => {
    try {
      if (!isPlaying) {
        await bgMusic.play();
        musicBtn.classList.add("playing");
        musicBtn.textContent = "Ⅱ";
        musicBtn.setAttribute("aria-label", "Pause music");
        isPlaying = true;
      } else {
        bgMusic.pause();
        musicBtn.classList.remove("playing");
        musicBtn.textContent = "♫";
        musicBtn.setAttribute("aria-label", "Play music");
        isPlaying = false;
      }
    } catch (error) {
      console.log("Music play blocked:", error);
    }
  });
}

/* COUNTDOWN */

const weddingDate = new Date("2026-06-14T17:00:00+02:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const now = Date.now();
  const distance = weddingDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16
  }
);

revealElements.forEach(el => revealObserver.observe(el));

/* ACTIVE NAV + DESKTOP PARALLAX */

const navLinks = document.querySelectorAll(".custom-navbar a");
const sections = document.querySelectorAll("section[id]");
const hero = document.querySelector(".hero-section");

function handleScroll() {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 180;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

  if (hero) {
    if (window.innerWidth > 768) {
      hero.style.backgroundPosition = `center ${window.scrollY * 0.16}px`;
    } else {
      hero.style.backgroundPosition = "center top";
    }
  }
}

window.addEventListener("scroll", handleScroll);
handleScroll();

/* RSVP */

const rsvpForm = document.getElementById("rsvpForm");
const successMessage = document.querySelector(".success-message");

if (rsvpForm && successMessage) {
  rsvpForm.addEventListener("submit", e => {
    e.preventDefault();

    const attendanceInput = document.querySelector(
      'input[name="attendance"]:checked'
    );

    if (!attendanceInput) return;

    const formData = {
      name: document.getElementById("guestName").value.trim(),
      email: document.getElementById("guestEmail").value.trim(),
      attendance: attendanceInput.value,
      message: document.getElementById("guestMessage").value.trim()
    };

    localStorage.setItem("weddingRSVP", JSON.stringify(formData));

    successMessage.classList.add("show");
    rsvpForm.reset();

    setTimeout(() => {
      successMessage.classList.remove("show");
    }, 5000);
  });
}