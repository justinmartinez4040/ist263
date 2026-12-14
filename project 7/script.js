// script.js - scroll reveal animation for Strange Skies
// IntersectionObserver watches the page and tells us when an element
// scrolls into view, so we can fade and slide it in.

document.addEventListener("DOMContentLoaded", function () {

  // 1. Respect visitors who turned off motion in their device settings
  //    (also skip if the browser is too old to support IntersectionObserver)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    return;
  }

  // 2. Pick the things that should animate in
  const targets = document.querySelectorAll(
    ".intro, .text-section h2, .text-section p, .text-section ul, " +
    ".text-section figure, .cards-section .eyebrow, .cards-section h2, .card"
  );

  // 3. Make the observer: when an element enters the screen, show it once
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // only animate the first time
      }
    });
  }, {
    threshold: 0,
    rootMargin: "0px 0px -8% 0px" // wait until it is a little way into the screen
  });

  // 4. Hide each target (CSS class) and start watching it
  targets.forEach(function (element) {
    element.classList.add("reveal");
    observer.observe(element);
  });

  // 5. Stagger the cards so they appear one after the other
  document.querySelectorAll(".cards").forEach(function (group) {
    group.querySelectorAll(".card").forEach(function (card, index) {
      card.style.transitionDelay = (index * 0.15) + "s";
    });
  });
});