const flipCardButton = document.getElementById("flipCard");
const card = flipCardButton.querySelector(".card");

flipCardButton.addEventListener("click", () => {
  card.classList.toggle("is-flipped");
});

// Optional: smooth scroll for internal links
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion) {
  document.documentElement.style.scrollBehavior = "smooth";
}
