import { loadProjects } from "./portfolio-data.js";
import { bindReveal, createProjectCard, ProjectViewer } from "./media.js";
import { initSiteShell } from "./site.js";

const grid = document.querySelector("[data-all-projects]");
const status = document.querySelector("[data-portfolio-status]");
const filters = document.querySelector("[data-filter-group]");
const viewer = new ProjectViewer(document.querySelector("[data-project-viewer]"));

const state = {
  projects: [],
  filter: "all",
};

function render() {
  if (!grid) {
    return;
  }

  const visible = state.projects.filter((project) => {
    return state.filter === "all" || project.category === state.filter;
  });

  grid.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement("p");
    empty.className = "portfolio-status portfolio-status--empty";
    empty.textContent = "В этой категории пока нет проектов.";
    grid.append(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  visible.forEach((project, index) => {
    fragment.append(
      createProjectCard(project, index, (selectedProject, mediaIndex, trigger) => {
        viewer.open(selectedProject, mediaIndex, trigger);
      }),
    );
  });
  grid.append(fragment);
  bindReveal(grid);
}

filters?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  state.filter = button.dataset.filter || "all";
  filters.querySelectorAll("[data-filter]").forEach((item) => {
    const isActive = item === button;
    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });
  render();
});

async function init() {
  try {
    state.projects = await loadProjects();
    status.textContent = state.projects.length
      ? ""
      : "Портфолио пока пустое. Добавьте проекты в data/portfolio.json.";
  } catch (error) {
    status.textContent = "Не удалось загрузить портфолио. Попробуйте обновить страницу.";
    console.warn(error);
  }
  render();
}

initSiteShell();
init();
