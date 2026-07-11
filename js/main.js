import { loadProjects } from "./portfolio-data.js";
import { bindReveal, createProjectCard, ProjectViewer } from "./media.js";
import { HeroMosaic } from "./hero-mosaic.js";
import { initSiteShell } from "./site.js";

const grid = document.querySelector("[data-portfolio-grid]");
const status = document.querySelector("[data-portfolio-status]");
const filters = document.querySelector("[data-filter-group]");
const viewer = new ProjectViewer(document.querySelector("[data-project-viewer]"));
const heroMosaic = new HeroMosaic(document.querySelector("[data-hero-mosaic]"));

const state = {
  projects: [],
  activeFilter: "all",
};

function renderProjects() {
  if (!grid) {
    return;
  }

  const projects = state.projects.filter((project) => {
    return state.activeFilter === "all" || project.category === state.activeFilter;
  });

  grid.replaceChildren();
  if (!projects.length) {
    const empty = document.createElement("p");
    empty.className = "portfolio-status portfolio-status--empty";
    empty.textContent = "В этой категории пока нет проектов.";
    grid.append(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  projects.forEach((project, index) => {
    fragment.append(
      createProjectCard(project, index, (selectedProject, mediaIndex, trigger) => {
        viewer.open(selectedProject, mediaIndex, trigger);
      }),
    );
  });
  grid.append(fragment);
  bindReveal(grid);
}

function bindFilters() {
  filters?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!(button instanceof HTMLButtonElement)) {
      return;
    }

    state.activeFilter = button.dataset.filter || "all";
    filters.querySelectorAll("[data-filter]").forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects();
  });
}

async function initPortfolio() {
  if (!grid || !status) {
    return;
  }

  try {
    state.projects = await loadProjects();
    status.textContent = state.projects.length
      ? ""
      : "Портфолио пока пустое. Добавьте проекты в data/portfolio.json.";
  } catch (error) {
    status.textContent = "Не удалось загрузить проекты. Попробуйте обновить страницу.";
    console.warn(error);
  }
  renderProjects();
}

initSiteShell();
heroMosaic.init();
bindFilters();
initPortfolio();
