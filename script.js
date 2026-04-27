const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const faqItems = document.querySelectorAll(".faq-item");
const revealItems = document.querySelectorAll(".reveal");
const carouselTrack = document.querySelector(".carousel-track");
const carouselPrev = document.querySelector(".carousel-prev");
const carouselNext = document.querySelector(".carousel-next");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  if (item.classList.contains("active")) {
    answer.style.maxHeight = `${answer.scrollHeight}px`;
  }

  button.addEventListener("click", () => {
    const willOpen = !item.classList.contains("active");

    faqItems.forEach((faq) => {
      faq.classList.remove("active");
      faq.querySelector(".faq-answer").style.maxHeight = null;
    });

    if (willOpen) {
      item.classList.add("active");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

if (carouselTrack && carouselPrev && carouselNext) {
  const getStep = () => {
    const firstCard = carouselTrack.querySelector(".carousel-card");
    if (!firstCard) {
      return 320;
    }

    const trackStyles = window.getComputedStyle(carouselTrack);
    const gap = Number.parseFloat(trackStyles.columnGap || trackStyles.gap || "16");
    return firstCard.getBoundingClientRect().width + gap;
  };

  const moveCarousel = (direction) => {
    carouselTrack.scrollBy({
      left: getStep() * direction,
      behavior: "smooth",
    });
  };

  carouselPrev.addEventListener("click", () => moveCarousel(-1));
  carouselNext.addEventListener("click", () => moveCarousel(1));

  carouselTrack.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveCarousel(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveCarousel(1);
    }
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));
