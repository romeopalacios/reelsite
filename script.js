const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Bring project links directly to the contact form and make it ready to type.
document.querySelectorAll('a[href="#contact"]').forEach(link => {
  link.addEventListener("click", () => {
    window.setTimeout(() => {
      document.querySelector(".contact-form input")?.focus({ preventScroll: true });
    }, 650);
  });
});

const filters = document.querySelectorAll(".filter");
const tracks = document.querySelectorAll(".track-card");

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;
    tracks.forEach(track => {
      track.hidden = selected !== "all" && track.dataset.category !== selected;
    });
  });
});

document.querySelectorAll(".track-play").forEach(button => {
  button.addEventListener("click", () => {
    const currentCard = button.closest(".track-card");
    const wasPlaying = currentCard.classList.contains("active");

    tracks.forEach(track => {
      track.classList.remove("active");
      const playButton = track.querySelector(".track-play");
      playButton.textContent = "▶";
      playButton.classList.remove("playing");
    });

    if (!wasPlaying) {
      currentCard.classList.add("active");
      button.textContent = "Ⅱ";
      button.classList.add("playing");
    }
  });
});

const heroButtons = document.querySelectorAll(".hero-play, .mini-play");
heroButtons.forEach(button => {
  button.addEventListener("click", () => {
    const playing = button.textContent.trim() === "Ⅱ";
    heroButtons.forEach(item => item.textContent = playing ? "▶" : "Ⅱ");
  });
});

document.querySelector(".contact-form").addEventListener("submit", event => {
  event.preventDefault();
  alert("Project brief received. Connect this form to Formspree, HubSpot, or your own backend before launch.");
});

document.getElementById("year").textContent = new Date().getFullYear();
