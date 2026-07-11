import { applyContactLinks } from "./config.js";
import { bindReveal, pauseAllPreviews } from "./media.js";

export function initSiteShell() {
  const header = document.querySelector("[data-site-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const navigation = document.querySelector("[data-site-nav]");

  const setNavigationOpen = (isOpen) => {
    toggle?.setAttribute("aria-expanded", String(isOpen));
    navigation?.classList.toggle("is-open", isOpen);
    header?.classList.toggle("is-open", isOpen);
  };

  toggle?.addEventListener("click", () => {
    setNavigationOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  navigation?.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      setNavigationOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setNavigationOpen(false);
    }
  });

  const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 18);
  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("pagehide", pauseAllPreviews);
  updateHeader();

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
  applyContactLinks();
  bindReveal();
}
