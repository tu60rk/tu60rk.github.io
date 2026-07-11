import { categoryLabels } from "./portfolio-data.js";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "video[controls]",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

let activePreview = null;

function canPreviewAutomatically() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(navigator.connection?.saveData);
  return !reducedMotion && !saveData;
}

export function createPicture({ src, sources = {}, alt, loading = "lazy", className = "" }) {
  const picture = document.createElement("picture");
  if (className) {
    picture.className = className;
  }

  if (sources.avif) {
    const avif = document.createElement("source");
    avif.type = "image/avif";
    avif.srcset = sources.avif;
    picture.append(avif);
  }

  if (sources.webp) {
    const webp = document.createElement("source");
    webp.type = "image/webp";
    webp.srcset = sources.webp;
    picture.append(webp);
  }

  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.loading = loading;
  image.decoding = "async";
  image.width = 1122;
  image.height = 1402;
  image.addEventListener(
    "error",
    () => {
      const fallback = document.createElement("span");
      fallback.className = "image-fallback";
      fallback.textContent = alt || "Изображение недоступно";
      picture.replaceChildren(fallback);
    },
    { once: true },
  );
  picture.append(image);
  return picture;
}

function stopPreview(video, reset = false) {
  if (!video) {
    return;
  }

  video.pause();
  if (reset) {
    try {
      video.currentTime = 0;
    } catch {
      // Metadata may not be available yet.
    }
  }
  video.closest(".project-card")?.classList.remove("is-previewing");
  if (activePreview === video) {
    activePreview = null;
  }
}

async function playPreview(video) {
  if (!video || !canPreviewAutomatically()) {
    return;
  }

  if (activePreview && activePreview !== video) {
    stopPreview(activePreview, true);
  }

  if (!video.src) {
    video.src = video.dataset.src;
  }

  video.muted = true;
  video.loop = true;
  try {
    await video.play();
    activePreview = video;
    video.closest(".project-card")?.classList.add("is-previewing");
  } catch {
    stopPreview(video);
  }
}

const touchPreviewObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.66) {
            playPreview(video);
          } else {
            stopPreview(video, true);
          }
        });
      },
      { threshold: [0, 0.66, 1] },
    )
  : null;

function registerPreview(video) {
  if (!canPreviewAutomatically()) {
    return;
  }

  const card = video.closest(".project-card");
  if (!card) {
    return;
  }

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    card.addEventListener("pointerenter", () => playPreview(video));
    card.addEventListener("pointerleave", () => stopPreview(video, true));
    card.addEventListener("focusin", () => playPreview(video));
    card.addEventListener("focusout", (event) => {
      if (!card.contains(event.relatedTarget)) {
        stopPreview(video, true);
      }
    });
  } else {
    touchPreviewObserver?.observe(video);
  }
}

export function pauseAllPreviews() {
  stopPreview(activePreview, true);
}

function createPreview(project) {
  const frame = document.createElement("figure");
  frame.className = "project-card__media";

  const previewVideo = project.media.find((item) => item.type === "video");
  if (previewVideo) {
    const video = document.createElement("video");
    video.dataset.src = previewVideo.src;
    video.poster = previewVideo.poster || project.cover;
    video.preload = "none";
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.tabIndex = -1;
    video.setAttribute("aria-hidden", "true");
    frame.append(video);

    const badge = document.createElement("span");
    badge.className = "project-card__video-badge";
    badge.innerHTML = '<span aria-hidden="true">▶</span> Motion';
    frame.append(badge);
    queueMicrotask(() => registerPreview(video));
  } else {
    frame.append(
      createPicture({
        src: project.cover,
        sources: project.coverSources,
        alt: project.alt,
      }),
    );
  }

  return frame;
}

export function createProjectCard(project, index, onOpen) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.reveal = "";
  card.dataset.projectId = project.id;

  const opener = document.createElement("button");
  opener.className = "project-card__open";
  opener.type = "button";
  opener.setAttribute("aria-label", `Открыть проект «${project.title}»`);

  const eyebrow = document.createElement("span");
  eyebrow.className = "project-card__eyebrow";
  eyebrow.textContent = `${String(index + 1).padStart(2, "0")} / ${categoryLabels[project.category] || project.category}`;

  const body = document.createElement("span");
  body.className = "project-card__body";

  const heading = document.createElement("span");
  heading.className = "project-card__heading";
  heading.textContent = project.title;

  const summary = document.createElement("span");
  summary.className = "project-card__summary";
  summary.textContent = project.summary;

  const meta = document.createElement("span");
  meta.className = "project-card__meta";
  meta.textContent = `${project.year || "Selected"} — открыть кейс ↗`;

  body.append(heading, summary, meta);
  opener.append(eyebrow, createPreview(project), body);
  opener.addEventListener("click", () => {
    pauseAllPreviews();
    const firstVideo = project.media.findIndex((item) => item.type === "video");
    onOpen(project, project.category === "video" && firstVideo >= 0 ? firstVideo : 0, opener);
  });
  card.append(opener);
  return card;
}

function createViewerMedia(item) {
  if (item.type === "video") {
    const video = document.createElement("video");
    video.src = item.src;
    video.poster = item.poster || "";
    video.controls = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", item.alt);
    video.addEventListener(
      "error",
      () => {
        const fallback = document.createElement("span");
        fallback.className = "image-fallback";
        fallback.textContent = "Видео временно недоступно";
        video.replaceWith(fallback);
      },
      { once: true },
    );
    return video;
  }

  return createPicture({
    src: item.src,
    sources: item.sources,
    alt: item.alt,
    loading: "eager",
    className: "viewer__picture",
  });
}

export class ProjectViewer {
  constructor(root) {
    this.root = root;
    this.panel = root?.querySelector("[data-viewer-panel]");
    this.stage = root?.querySelector("[data-viewer-stage]");
    this.title = root?.querySelector("[data-viewer-title]");
    this.category = root?.querySelector("[data-viewer-category]");
    this.summary = root?.querySelector("[data-viewer-summary]");
    this.meta = root?.querySelector("[data-viewer-meta]");
    this.caption = root?.querySelector("[data-viewer-caption]");
    this.counter = root?.querySelector("[data-viewer-counter]");
    this.previousButton = root?.querySelector("[data-viewer-previous]");
    this.nextButton = root?.querySelector("[data-viewer-next]");
    this.project = null;
    this.index = 0;
    this.trigger = null;
    this.bind();
  }

  bind() {
    if (!this.root) {
      return;
    }

    this.root.addEventListener("click", (event) => {
      if (event.target.closest("[data-viewer-close]")) {
        this.close();
      }
    });
    this.previousButton?.addEventListener("click", () => this.show(this.index - 1));
    this.nextButton?.addEventListener("click", () => this.show(this.index + 1));
    document.addEventListener("keydown", (event) => this.handleKeydown(event));
  }

  open(project, startIndex = 0, trigger = document.activeElement) {
    if (!this.root || !project.media.length) {
      return;
    }

    this.project = project;
    this.trigger = trigger;
    this.root.hidden = false;
    document.body.classList.add("is-locked");
    this.title.textContent = project.title;
    this.category.textContent = `${categoryLabels[project.category] || project.category} / ${project.year || "Selected"}`;
    this.summary.textContent = project.summary;
    this.renderMeta();
    this.show(startIndex);
    this.panel?.focus();
  }

  close() {
    if (!this.root || this.root.hidden) {
      return;
    }

    this.stopCurrentMedia();
    this.root.hidden = true;
    document.body.classList.remove("is-locked");
    this.project = null;
    this.trigger?.focus();
  }

  show(index) {
    if (!this.project) {
      return;
    }

    const total = this.project.media.length;
    this.index = (index + total) % total;
    this.stopCurrentMedia();

    const item = this.project.media[this.index];
    const media = createViewerMedia(item);
    this.stage.dataset.ratio = item.ratio;
    this.stage.replaceChildren(media);
    this.caption.textContent = item.caption || item.alt;
    this.counter.textContent = `${String(this.index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    this.previousButton.hidden = total < 2;
    this.nextButton.hidden = total < 2;

    if (media instanceof HTMLVideoElement) {
      media.play().catch(() => undefined);
    }
  }

  stopCurrentMedia() {
    const media = this.stage?.querySelector("video");
    if (media) {
      media.pause();
      media.removeAttribute("src");
      media.load();
    }
  }

  renderMeta() {
    const values = [this.project.client, this.project.role].filter(Boolean);
    this.meta.replaceChildren();
    values.forEach((value) => {
      const item = document.createElement("li");
      item.textContent = value;
      this.meta.append(item);
    });
  }

  handleKeydown(event) {
    if (!this.root || this.root.hidden) {
      return;
    }

    if (event.key === "Escape") {
      this.close();
      return;
    }
    if (event.key === "ArrowLeft") {
      this.show(this.index - 1);
      return;
    }
    if (event.key === "ArrowRight") {
      this.show(this.index + 1);
      return;
    }
    if (event.key !== "Tab") {
      return;
    }

    const focusable = [...this.root.querySelectorAll(focusableSelector)].filter(
      (element) => !element.hidden,
    );
    if (!focusable.length) {
      event.preventDefault();
      this.panel?.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === this.panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

export function bindReveal(root = document) {
  const items = [...root.querySelectorAll("[data-reveal]:not(.is-visible)")];
  if (!items.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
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
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  items.forEach((item) => observer.observe(item));
}
