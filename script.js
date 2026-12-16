const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.querySelector("#year").textContent = new Date().getFullYear();

// Warm the free Render demos only when a visitor gets near the project cards.
// This lets their startup happen while the visitor is browsing the projects.
const demoWarmupUrls = [
  "https://sigmagpt-backend-dec06.onrender.com/health",
  "https://sigmagpt-web-du8i.onrender.com/",
  "https://wanderlust-a28k.onrender.com/"
];
const warmedDemos = new Set();

function warmDemo(url) {
  if (warmedDemos.has(url)) return;
  warmedDemos.add(url);
  fetch(url, { mode: "no-cors", credentials: "omit", cache: "no-store" })
    .catch(() => warmedDemos.delete(url));
}

function warmProjectDemos() {
  demoWarmupUrls.forEach(warmDemo);
}

const projectsSection = document.querySelector("#work");
if (projectsSection && "IntersectionObserver" in window) {
  const projectsObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      warmProjectDemos();
      projectsObserver.disconnect();
    }
  }, { rootMargin: "250px 0px" });
  projectsObserver.observe(projectsSection);
} else {
  document.querySelectorAll('.project-links a[href*="onrender.com"]').forEach((link) => {
    link.addEventListener("pointerenter", warmProjectDemos, { once: true });
    link.addEventListener("focus", warmProjectDemos, { once: true });
  });
}
