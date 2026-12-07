// Sri Krishna Digital Studio — interactive website behaviour
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }),
);

document.getElementById("year").textContent = new Date().getFullYear();
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.querySelectorAll(".gallery-item").forEach((item) =>
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector("img").alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }),
);
lightbox
  .querySelector(".lightbox-close")
  .addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Paste the deployed Google Apps Script Web App URL here to activate live Sheets saving.
// Until configured, the form clearly tells visitors that feedback collection is not connected.
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzbz_OTXkS3FXkp1EzCbhorODBgixySiF6FUkRTHOM_DglLRNZ2XpFyFoLUD6J-4-YQ/exec";
const feedbackForm = document.getElementById("feedbackForm");
const formStatus = document.getElementById("formStatus");
feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!feedbackForm.reportValidity()) return;
  if (!GOOGLE_SCRIPT_URL) {
    formStatus.textContent =
      "The feedback form is ready. The studio needs to connect its Google Sheet before responses can be received.";
    formStatus.className = "form-status error";
    return;
  }
  const data = new FormData(feedbackForm);
  const payload = {
    name: String(data.get("name")).trim(),
    rating: Number(data.get("rating")),
    message: String(data.get("message")).trim(),
  };
  const submitButton = feedbackForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.innerHTML = "Sending…";
  formStatus.textContent = "Sending your feedback…";
  formStatus.className = "form-status";
  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    feedbackForm.reset();
    formStatus.textContent = "Thank you! Your feedback has been sent.";
    formStatus.className = "form-status success";
  } catch (error) {
    formStatus.textContent =
      "Sorry, we could not send your feedback. Please try again in a moment.";
    formStatus.className = "form-status error";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = "Send feedback <span>↗</span>";
  }
});

// Gallery — slides one photo at a time, automatically (swipe/scroll by hand also works)
(function () {
  const strip = document.querySelector(".gallery-grid");
  if (!strip) return;
  const items = Array.from(strip.querySelectorAll(".gallery-item"));
  const DELAY = 1500; // milliseconds between photos
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = false;
  let resumeTimer;

  function next() {
    if (paused || reduceMotion) return;
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    if (atEnd) {
      strip.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    const target = items.find((item) => item.offsetLeft - strip.offsetLeft > strip.scrollLeft + 4);
    if (target) strip.scrollTo({ left: target.offsetLeft - strip.offsetLeft, behavior: "smooth" });
  }

  function pause() { paused = true; clearTimeout(resumeTimer); }
  function resume(delay) {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => { paused = false; }, delay);
  }

  strip.addEventListener("mouseenter", pause);
  strip.addEventListener("mouseleave", () => resume(500));
  strip.addEventListener("touchstart", pause, { passive: true });
  strip.addEventListener("touchend", () => resume(3000), { passive: true });
  strip.addEventListener("wheel", () => { pause(); resume(3000); }, { passive: true });
  strip.addEventListener("focusin", pause);
  strip.addEventListener("focusout", () => resume(500));

  setInterval(next, DELAY);
})();
