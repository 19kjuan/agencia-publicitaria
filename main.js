const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
const scrollButtons = document.querySelectorAll("[data-scroll]");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

scrollButtons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    const target = btn.getAttribute("data-scroll");
    if (target) {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      event.preventDefault();
    }
  });
});

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector(".carousel__track");
  const slides = carousel.querySelectorAll(".carousel__slide");
  const prevButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  const dots = carousel.querySelectorAll("[data-carousel-dot]");
  let currentIndex = 0;
  const autoplayDelay = 5000;
  let autoplayId;

  const updateCarousel = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === currentIndex);
    });
    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === currentIndex);
    });
  };

  const next = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  };

  const startAutoplay = () => {
    stopAutoplay();
    autoplayId = setInterval(next, autoplayDelay);
  };

  const stopAutoplay = () => {
    if (autoplayId) {
      clearInterval(autoplayId);
    }
  };

  prevButton?.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
    startAutoplay();
  });

  nextButton?.addEventListener("click", () => {
    next();
    startAutoplay();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentIndex = index;
      updateCarousel();
      startAutoplay();
    });
  });

  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);

  updateCarousel();
  startAutoplay();
});
