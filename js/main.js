import { initSLogo } from "./s-logo.js";

// ── Animated logo ──
document.querySelectorAll("[data-s-logo]").forEach((el) => {
  initSLogo(el);
});

// ── Carousel ──
(function () {
  const carousel = document.getElementById("hero-carousel");
  if (!carousel) return;

  const slides = carousel.querySelectorAll(".carousel__slide");
  const dots = carousel.querySelectorAll(".carousel__dot");
  let current = 0;
  let timer = null;

  function goTo(index) {
    slides[current].classList.remove("is-active");
    dots[current].classList.remove("is-active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("is-active");
    dots[current].classList.add("is-active");
  }

  function start() {
    timer = setInterval(() => goTo(current + 1), 4000);
  }

  function stop() {
    clearInterval(timer);
  }

  dots.forEach((dot, i) =>
    dot.addEventListener("click", () => {
      stop();
      goTo(i);
      start();
    })
  );

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);

  start();
})();

// ── Accordion ──
(function () {
  const accordion = document.getElementById("elite-accordion");
  if (!accordion) return;

  accordion.addEventListener("click", function (e) {
    const header = e.target.closest(".accordion__header");
    if (!header) return;

    const item = header.closest(".accordion__item");
    const isOpen = item.classList.contains("is-open");

    accordion.querySelectorAll(".accordion__item.is-open").forEach((el) => {
      el.classList.remove("is-open");
    });

    if (!isOpen) item.classList.add("is-open");
  });
})();

// ── Scroll animations ──
(function () {
  const targets = document.querySelectorAll(".animate");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
})();
