const carousel = document.querySelector("#projectsCarousel");
const cards = Array.from(document.querySelectorAll(".project-card"));

const previousButton = document.querySelector(".carousel-button-prev");
const nextButton = document.querySelector(".carousel-button-next");

let currentIndex = 0;

function getVisibleCards() {
  return window.innerWidth <= 768 ? 1 : 2;
}

function updateCarousel() {
  if (!carousel || cards.length === 0) return;

  const visibleCards = getVisibleCards();
  const maximumIndex = Math.max(0, cards.length - visibleCards);

  currentIndex = Math.max(0, Math.min(currentIndex, maximumIndex));

  carousel.scrollTo({
    left: cards[currentIndex].offsetLeft,
    behavior: "smooth",
  });

  previousButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex >= maximumIndex;
}

nextButton?.addEventListener("click", () => {
  const visibleCards = getVisibleCards();

  currentIndex += visibleCards;

  updateCarousel();
});

previousButton?.addEventListener("click", () => {
  const visibleCards = getVisibleCards();

  currentIndex -= visibleCards;

  updateCarousel();
});

window.addEventListener("resize", () => {
  currentIndex = 0;
  updateCarousel();
});

updateCarousel();