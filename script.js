const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const mobileDrawer = document.querySelector(".mobile-drawer");
const menuOverlay = document.querySelector(".menu-overlay");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu-nav a");
const reveals = document.querySelectorAll(".reveal");

function openMenu() {
  if (!mobileDrawer || !menuToggle || !menuOverlay) return;

  mobileDrawer.classList.add("open");
  menuOverlay.classList.add("show");
  menuToggle.classList.add("active");
  menuToggle.setAttribute("aria-expanded", "true");
  mobileDrawer.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("menu-open");
  document.body.classList.add("menu-open");
}

function closeMenu() {
  if (!mobileDrawer || !menuToggle || !menuOverlay) return;

  mobileDrawer.classList.remove("open");
  menuOverlay.classList.remove("show");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  mobileDrawer.setAttribute("aria-hidden", "true");
  document.documentElement.classList.remove("menu-open");
  document.body.classList.remove("menu-open");
}

if (menuToggle) {
  menuToggle.addEventListener("click", openMenu);
}

if (menuClose) {
  menuClose.addEventListener("click", closeMenu);
}

if (menuOverlay) {
  menuOverlay.addEventListener("click", closeMenu);
}

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1024) {
    closeMenu();
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -60px 0px",
    }
  );

  reveals.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  reveals.forEach((element) => {
    element.classList.add("show");
  });
}