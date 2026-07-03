const photoGallery = document.querySelector("[data-photo-gallery]");
const videoGallery = document.querySelector("[data-video-gallery]");

function initPortfolioPage() {
  if (!photoGallery || !videoGallery) {
    return;
  }

  loadPortfolio();
}

async function loadPortfolio() {
  try {
    const response = await fetch("data/portfolio.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Portfolio request failed: ${response.status}`);
    }

    const projects = await response.json();
    if (!Array.isArray(projects)) {
      throw new Error("Portfolio data must be an array");
    }

    renderPhotoGallery(projects);
    renderVideoGallery(projects);
    bindReveal();
  } catch (error) {
    photoGallery.innerHTML = '<p class="portfolio-status">Не удалось загрузить портфолио.</p>';
    videoGallery.innerHTML = '<p class="portfolio-status">Не удалось загрузить видео.</p>';
    console.warn(error);
  }
}

function renderPhotoGallery(projects) {
  const photos = projects
    .filter((project) => project.cover && project.category === "photo")
    .slice(0, 4);

  photoGallery.replaceChildren();

  if (!photos.length) {
    photoGallery.innerHTML = '<p class="portfolio-status">Фото пока не добавлены.</p>';
    return;
  }

  photos.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "media-card";
    card.dataset.reveal = "";
    card.append(
      createLabel(`PHOTO ${String(index + 1).padStart(2, "0")}`, "media-card__label"),
      createImageFigure(project),
      createBody(project, "media-card__body"),
    );
    photoGallery.append(card);
  });
}

function renderVideoGallery(projects) {
  const videos = projects
    .filter((project) => project.video)
    .slice(0, 4);

  videoGallery.replaceChildren();

  if (!videos.length) {
    videoGallery.innerHTML = '<p class="portfolio-status">Видео пока не добавлены.</p>';
    return;
  }

  videos.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "video-card";
    card.dataset.reveal = "";
    card.append(
      createLabel(`VIDEO ${String(index + 1).padStart(2, "0")}`, "video-card__label"),
      createVideo(project),
      createBody(project, "video-card__body"),
    );
    videoGallery.append(card);
  });
}

function createLabel(text, className) {
  const label = document.createElement("span");
  label.className = className;
  label.textContent = text;
  return label;
}

function createImageFigure(project) {
  const figure = document.createElement("figure");
  figure.className = "media-card__frame";

  const image = document.createElement("img");
  image.src = project.cover;
  image.alt = project.alt || project.title;
  image.loading = "lazy";
  image.width = 900;
  image.height = 1125;

  figure.append(image);
  return figure;
}

function createVideo(project) {
  const video = document.createElement("video");
  video.src = project.video;
  video.poster = project.cover;
  video.controls = true;
  video.muted = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("aria-label", project.title);
  return video;
}

function createBody(project, className) {
  const body = document.createElement("div");
  body.className = className;

  const meta = document.createElement("span");
  meta.textContent = project.year || "Selected";

  const title = document.createElement("h3");
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.textContent = project.summary;

  body.append(meta, title, summary);
  return body;
}

function bindReveal() {
  const revealItems = document.querySelectorAll("[data-reveal]:not(.is-visible)");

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

initPortfolioPage();
