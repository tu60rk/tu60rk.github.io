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

  photos.forEach((project) => {
    const card = document.createElement("article");
    card.className = "media-card";
    card.innerHTML = `
      <figure class="media-card__frame">
        <img src="${project.cover}" alt="${project.alt}" loading="lazy" width="900" height="1125">
      </figure>
      <div class="media-card__body">
        <span>${project.year || ""}</span>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
      </div>
    `;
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

  videos.forEach((project) => {
    const card = document.createElement("article");
    card.className = "video-card";
    card.innerHTML = `
      <video
        src="${project.video}"
        poster="${project.cover}"
        controls
        muted
        playsinline
        preload="metadata"
        aria-label="${project.title}"
      ></video>
      <div class="video-card__body">
        <span>${project.year || ""}</span>
        <h3>${project.title}</h3>
        <p>${project.summary}</p>
      </div>
    `;
    videoGallery.append(card);
  });
}

initPortfolioPage();
