const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeColor = document.querySelector('meta[name="theme-color"]');
const root = document.documentElement;

function applyTheme(theme, remember = false) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
  }
  if (themeIcon) themeIcon.textContent = dark ? "☼" : "☾";
  if (themeColor) themeColor.setAttribute("content", dark ? "#0c1728" : "#f4f6f9");

  if (remember) {
    try { localStorage.setItem("portfolio-theme", theme); } catch (_) { }
  }
}

applyTheme(root.dataset.theme || "dark");

themeButton?.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    menuButton.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760 && menuButton?.getAttribute("aria-expanded") === "true") {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".project-image img").forEach((image) => {
  const showFallback = () => {
    const figure = image.closest(".project-image");
    if (!figure || figure.classList.contains("image-fallback")) return;

    figure.classList.add("image-fallback");
    figure.setAttribute("role", "img");
    figure.setAttribute("aria-label", image.alt);

    const title = document.createElement("p");
    title.className = "image-fallback-title";
    title.textContent = image.closest(".project-card")?.querySelector("h3")?.textContent || "Project preview";

    const note = document.createElement("p");
    note.className = "image-fallback-copy";
    note.textContent = "ILLUSTRATIVE PREVIEW · IMAGE UNAVAILABLE";

    image.remove();
    figure.append(title, note);
  };

  image.addEventListener("error", showFallback, { once: true });
  if (image.complete && image.naturalWidth === 0) showFallback();
});
document.addEventListener("click", (event) => {
  if (
    menuButton?.getAttribute("aria-expanded") === "true" &&
    !navigation.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
});