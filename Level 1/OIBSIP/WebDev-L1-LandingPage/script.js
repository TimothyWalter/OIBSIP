const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");
const header = document.querySelector(".site-header");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const updateHeader = () => {
  if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
};
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const testimonials = Array.from(document.querySelectorAll(".testimonial"));
const dots = Array.from(document.querySelectorAll(".slider-dots .dot"));
const slider = document.getElementById("testimonialSlider");
const prevButton = document.getElementById("prevTestimonial");
const nextButton = document.getElementById("nextTestimonial");
let currentSlide = 0;

const showSlide = (index) => {
  if (!testimonials.length) return;
  currentSlide = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((slide, i) => {
    const active = i === currentSlide;
    slide.hidden = !active;
    slide.classList.toggle("is-active", active);
  });
  dots.forEach((dot, i) => {
    const active = i === currentSlide;
    dot.classList.toggle("is-active", active);
    if (active) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
};

if (prevButton) prevButton.addEventListener("click", () => showSlide(currentSlide - 1));
if (nextButton) nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
dots.forEach((dot) => dot.addEventListener("click", () => showSlide(Number(dot.dataset.index))));

if (slider) {
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
    if (event.key === "ArrowRight") showSlide(currentSlide + 1);
  });
}
showSlide(0);

const signupForm = document.getElementById("signupForm");
const signupEmail = document.getElementById("signupEmail");
const signupMessage = document.getElementById("signupMessage");

if (signupForm && signupEmail && signupMessage) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = signupEmail.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    signupMessage.classList.remove("is-success", "is-error");

    if (!isValid) {
      signupEmail.setAttribute("aria-invalid", "true");
      signupMessage.textContent = "Please enter a valid work email address.";
      signupMessage.classList.add("is-error");
      signupEmail.focus();
      return;
    }

    signupEmail.removeAttribute("aria-invalid");
    signupMessage.textContent = `Thanks! We'll send your 14-day trial setup link to ${email}.`;
    signupMessage.classList.add("is-success");
    signupForm.reset();
  });

  signupEmail.addEventListener("input", () => {
    signupEmail.removeAttribute("aria-invalid");
    signupMessage.textContent = "";
    signupMessage.classList.remove("is-success", "is-error");
  });
}

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
