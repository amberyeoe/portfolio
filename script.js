const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];

function setMenu(open) {
  if (!menuButton || !siteNav) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  siteNav.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  if (open) navLinks[0]?.focus({ preventScroll: true });
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus({ preventScroll: true });
  }
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");
const wordBlock = document.querySelector(".word-reveal");

if (!reducedMotion && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => sectionObserver.observe(item));

  if (wordBlock) {
    const words = wordBlock.textContent.trim().split(/\s+/);
    wordBlock.textContent = "";
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "reveal-word";
      span.textContent = word;
      span.setAttribute("data-word", String(index));
      wordBlock.append(span, document.createTextNode(" "));
    });

    const wordObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-lit");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "-8% 0px -28% 0px", threshold: 0.1 });

    wordBlock.querySelectorAll(".reveal-word").forEach((word) => wordObserver.observe(word));
  }
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
