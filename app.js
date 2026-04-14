const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("siteNav");
const navLinks = siteNav ? Array.from(siteNav.querySelectorAll("a")) : [];
const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
const yearElement = document.getElementById("currentYear");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMenuState(isOpen) {
  if (!menuToggle || !siteNav) {
    return;
  }

  siteNav.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function updateHeaderState() {
  if (!siteHeader) {
    return;
  }

  siteHeader.classList.toggle("is-scrolled", window.scrollY > 14);
}

function revealAll() {
  for (const item of revealItems) {
    item.classList.add("is-visible");
  }
}

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.contains("is-open");
    setMenuState(!isOpen);
  });

  for (const link of navLinks) {
    link.addEventListener("click", () => setMenuState(false));
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 780) {
      setMenuState(false);
    }
  });
}

if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
  revealAll();
} else {
  revealItems.forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${index * 70}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  for (const item of revealItems) {
    revealObserver.observe(item);
  }
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();
