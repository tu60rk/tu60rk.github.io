const categoryLabels = {
  photo: "AI-фото",
  video: "AI-видео",
  branding: "Брендинг",
};

const fallbackProjects = [
  {
    id: "beauty-launch",
    title: "Beauty Launch",
    category: "photo",
    summary: "AI-фото серия для запуска косметического продукта: обложки, still life и контент для сайта.",
    cover: "assets/images/portfolio/beauty-launch.png",
    alt: "Глянцевая AI-композиция для beauty-запуска",
    year: "2026",
    client: "Beauty brand",
    role: "AI photo direction",
    tags: ["AI photo", "beauty", "campaign"],
    featured: true,
  },
  {
    id: "fashion-motion",
    title: "Fashion Motion",
    category: "video",
    summary: "Визуальное направление и кадры для короткого AI-ролика fashion-аксессуаров.",
    cover: "assets/images/portfolio/fashion-motion.png",
    alt: "Динамичный AI-кадр с тканью и металлическими формами",
    year: "2026",
    client: "Fashion team",
    role: "AI video concept",
    tags: ["AI video", "fashion", "reels"],
    featured: true,
  },
  {
    id: "tech-branding",
    title: "Tech Branding",
    category: "branding",
    summary: "Визуальная система для boutique tech-запуска: цвет, фактуры, композиции и key visuals.",
    cover: "assets/images/portfolio/tech-branding.png",
    alt: "Геометричная AI-композиция для tech-брендинга",
    year: "2026",
    client: "Tech product",
    role: "Visual concept",
    tags: ["branding", "key visual", "AI"],
    featured: false,
  },
  {
    id: "lifestyle-series",
    title: "Lifestyle Series",
    category: "photo",
    summary: "Серия AI-визуалов для lifestyle-коммуникации: спокойный премиальный tabletop и social assets.",
    cover: "assets/images/portfolio/lifestyle-series.png",
    alt: "Премиальный AI still life для lifestyle-контента",
    year: "2026",
    client: "Lifestyle brand",
    role: "Content series",
    tags: ["social content", "AI photo", "lifestyle"],
    featured: false,
  },
];

const state = {
  projects: [],
  activeFilter: "all",
  lastFocusedElement: null,
};

const selectors = {
  header: document.querySelector("[data-site-header]"),
  navToggle: document.querySelector("[data-nav-toggle]"),
  siteNav: document.querySelector("[data-site-nav]"),
  filterGroup: document.querySelector("[data-filter-group]"),
  portfolioGrid: document.querySelector("[data-portfolio-grid]"),
  portfolioStatus: document.querySelector("[data-portfolio-status]"),
  modal: document.querySelector("[data-project-modal]"),
  modalPanel: document.querySelector("[data-modal-panel]"),
  modalImage: document.querySelector("[data-modal-image]"),
  modalCategory: document.querySelector("[data-modal-category]"),
  modalTitle: document.querySelector("[data-modal-title]"),
  modalSummary: document.querySelector("[data-modal-summary]"),
  modalMeta: document.querySelector("[data-modal-meta]"),
  modalTags: document.querySelector("[data-modal-tags]"),
};

function init() {
  bindNavigation();
  bindFilters();
  bindModal();
  bindReveal();
  updateHeader();
  if (selectors.portfolioGrid && selectors.portfolioStatus) {
    loadProjects();
  }
}

function bindNavigation() {
  selectors.navToggle?.addEventListener("click", () => {
    const isOpen = selectors.navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!isOpen);
  });

  selectors.siteNav?.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      setNavOpen(false);
    }
  });

  window.addEventListener("scroll", updateHeader, { passive: true });
}

function setNavOpen(isOpen) {
  selectors.navToggle?.setAttribute("aria-expanded", String(isOpen));
  selectors.siteNav?.classList.toggle("is-open", isOpen);
  selectors.header?.classList.toggle("is-open", isOpen);
}

function updateHeader() {
  selectors.header?.classList.toggle("is-scrolled", window.scrollY > 12);
}

function bindFilters() {
  selectors.filterGroup?.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const button = event.target.closest("[data-filter]");
    if (!(button instanceof HTMLButtonElement)) {
      return;
    }

    state.activeFilter = button.dataset.filter || "all";
    selectors.filterGroup
      .querySelectorAll("[data-filter]")
      .forEach((item) => item.classList.toggle("is-active", item === button));
    renderProjects();
  });
}

async function loadProjects() {
  try {
    const response = await fetch("data/portfolio.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Portfolio request failed: ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("Portfolio data must be an array");
    }

    state.projects = data.filter(isValidProject);
    selectors.portfolioStatus.textContent = state.projects.length
      ? ""
      : "Портфолио пока пустое. Добавьте проекты в data/portfolio.json.";
  } catch (error) {
    state.projects = fallbackProjects;
    selectors.portfolioStatus.textContent =
      "Не удалось загрузить data/portfolio.json, показаны встроенные демо-проекты.";
    console.warn(error);
  }

  renderProjects();
}

function isValidProject(project) {
  return Boolean(
    project &&
      project.id &&
      project.title &&
      project.category &&
      project.summary &&
      project.cover &&
      project.alt,
  );
}

function renderProjects() {
  if (!selectors.portfolioGrid) {
    return;
  }

  const visibleProjects = state.projects.filter((project) => {
    return state.activeFilter === "all" || project.category === state.activeFilter;
  });

  selectors.portfolioGrid.replaceChildren();

  if (!visibleProjects.length) {
    const empty = document.createElement("p");
    empty.className = "portfolio-status";
    empty.textContent = "В этой категории пока нет проектов.";
    selectors.portfolioGrid.append(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  visibleProjects.forEach((project, index) => fragment.append(createProjectCard(project, index)));
  selectors.portfolioGrid.append(fragment);
  bindReveal(selectors.portfolioGrid);
}

function createProjectCard(project, index = 0) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.projectId = project.id;
  card.dataset.reveal = "";

  const frame = document.createElement("span");
  frame.className = "project-card__frame";
  frame.textContent = `FRAME ${String(index + 1).padStart(2, "0")}`;

  const media = document.createElement("figure");
  media.className = "project-card__media";

  const image = document.createElement("img");
  image.src = project.cover;
  image.alt = project.alt;
  image.loading = "lazy";
  image.width = 900;
  image.height = 1125;
  image.addEventListener("error", () => {
    media.replaceChildren(createImageFallback(project.title));
  }, { once: true });
  media.append(image);

  const body = document.createElement("div");
  body.className = "project-card__body";

  const title = document.createElement("h3");
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.textContent = project.summary;

  const meta = document.createElement("span");
  meta.className = "project-card__meta";
  const type = document.createElement("span");
  type.className = "project-card__type";
  type.textContent = categoryLabels[project.category] || project.category;
  const year = document.createElement("span");
  year.textContent = project.year || "";
  meta.append(type, year);

  const action = document.createElement("button");
  action.className = "project-card__action";
  action.type = "button";
  action.textContent = "Открыть проект";
  action.addEventListener("click", () => openProject(project, action));

  body.append(title, summary, meta, action);
  card.append(frame, media, body);
  return card;
}

function createImageFallback(title) {
  const fallback = document.createElement("span");
  fallback.className = "project-card__fallback";
  fallback.textContent = title;
  return fallback;
}

function bindModal() {
  selectors.modal?.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    if (event.target.closest("[data-modal-close]")) {
      closeProject();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !selectors.modal.hidden) {
      closeProject();
    }
  });
}

function openProject(project, trigger) {
  if (!selectors.modal) {
    window.location.href = "portfolio.html";
    return;
  }

  state.lastFocusedElement = trigger;
  selectors.modalImage.src = project.cover;
  selectors.modalImage.alt = project.alt;
  selectors.modalCategory.textContent = `${categoryLabels[project.category] || project.category} / ${project.year || "Selected"}`;
  selectors.modalTitle.textContent = project.title;
  selectors.modalSummary.textContent = project.summary;
  selectors.modalMeta.replaceChildren(...createMeta(project));
  selectors.modalTags.replaceChildren(...createTags(project.tags || []));
  selectors.modal.hidden = false;
  document.body.classList.add("is-locked");
  selectors.modalPanel.focus();
}

function closeProject() {
  if (!selectors.modal) {
    return;
  }

  selectors.modal.hidden = true;
  selectors.modalImage.removeAttribute("src");
  document.body.classList.remove("is-locked");
  state.lastFocusedElement?.focus();
}

function createMeta(project) {
  const entries = [
    ["Клиент", project.client],
    ["Роль", project.role],
  ].filter(([, value]) => Boolean(value));

  return entries.flatMap(([label, value]) => {
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value;
    return [term, description];
  });
}

function createTags(tags) {
  return tags.map((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    return item;
  });
}

function bindReveal(root = document) {
  const revealItems = [...root.querySelectorAll("[data-reveal]")].filter(
    (item) => !item.classList.contains("is-visible"),
  );

  if (!revealItems.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
  );

  revealItems.forEach((item) => observer.observe(item));
}

init();
