const mobileQuery = window.matchMedia("(max-width: 680px)");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function isValidVideo(item) {
  return Boolean(item?.id && item?.src && item?.poster && item?.alt);
}

export class HeroMosaic {
  constructor(root) {
    this.root = root;
    this.grid = root?.querySelector("[data-hero-video-grid]");
    this.toggle = root?.querySelector("[data-hero-video-toggle]");
    this.status = root?.querySelector("[data-hero-video-status]");
    this.videos = [];
    this.isVisible = true;
    this.userPaused = false;
    this.manualPlayback = false;
    this.observer = null;
  }

  async init() {
    if (!this.root || !this.grid || !this.toggle) {
      return;
    }

    this.bind();
    try {
      const response = await fetch("data/hero-videos.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Hero video request failed: ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Hero video data must be an array");
      }

      this.render(data.filter(isValidVideo).slice(0, 10));
      this.observe();
      this.syncPlayback();
    } catch (error) {
      this.root.classList.add("is-static");
      this.setStatus("Не удалось загрузить видеомозаику.");
      this.updateToggle();
      console.warn(error);
    }
  }

  bind() {
    this.toggle.addEventListener("click", () => {
      const hasPlayingVideo = this.videos.some((video) => !video.paused && !video.ended);
      this.userPaused = hasPlayingVideo;
      this.manualPlayback = !hasPlayingVideo;
      this.syncPlayback();
    });

    document.addEventListener("visibilitychange", () => this.syncPlayback());
    mobileQuery.addEventListener("change", () => this.syncPlayback());
    reducedMotionQuery.addEventListener("change", () => this.syncPlayback());
  }

  render(items) {
    this.grid.replaceChildren();
    const fragment = document.createDocumentFragment();

    items.forEach((item, index) => {
      const cell = document.createElement("div");
      cell.className = `hero-mosaic__cell hero-mosaic__cell--${index + 1}`;
      cell.dataset.heroSlot = item.id;

      const video = document.createElement("video");
      video.src = item.src;
      video.poster = item.poster;
      const dataSaver = Boolean(navigator.connection?.saveData);
      const autoPlaybackAllowed = !reducedMotionQuery.matches && !dataSaver;
      video.autoplay =
        autoPlaybackAllowed && (!mobileQuery.matches || Boolean(item.mobileActive));
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.disablePictureInPicture = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.setAttribute("aria-hidden", "true");
      video.tabIndex = -1;
      video.style.objectPosition = item.objectPosition || "50% 50%";
      video.dataset.startOffset = String(Number(item.startOffset) || 0);
      video.dataset.mobileActive = String(Boolean(item.mobileActive));

      video.addEventListener("loadedmetadata", () => {
        const offset = Number(video.dataset.startOffset) || 0;
        if (Number.isFinite(video.duration) && video.duration > 0) {
          video.currentTime = offset % video.duration;
        }
        this.syncPlayback();
      });
      video.addEventListener("error", () => {
        cell.classList.add("has-error");
        this.updateToggle();
      });

      cell.append(video);
      fragment.append(cell);
      this.videos.push(video);
    });

    this.grid.append(fragment);
    this.root.classList.toggle("has-ten-videos", items.length === 10);
    if (items.length < 10) {
      this.setStatus(`Загружено видео: ${items.length} из 10.`);
    }
  }

  observe() {
    if (!("IntersectionObserver" in window)) {
      return;
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        this.isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
        this.syncPlayback();
      },
      { threshold: [0, 0.15, 0.6] },
    );
    this.observer.observe(this.root);
  }

  isEligible(video) {
    return !mobileQuery.matches || video.dataset.mobileActive === "true";
  }

  shouldPlay() {
    const dataSaver = Boolean(navigator.connection?.saveData);
    const blockedByPreference = reducedMotionQuery.matches || dataSaver;
    return (
      this.isVisible &&
      document.visibilityState === "visible" &&
      !this.userPaused &&
      (!blockedByPreference || this.manualPlayback)
    );
  }

  syncPlayback() {
    if (!this.videos.length) {
      this.updateToggle();
      return;
    }

    const shouldPlay = this.shouldPlay();
    this.videos.forEach((video) => {
      if (!shouldPlay || !this.isEligible(video) || video.closest(".has-error")) {
        video.pause();
        return;
      }

      const playAttempt = video.play();
      playAttempt
        ?.then(() => this.updateToggle())
        .catch(() => {
          video.pause();
          this.updateToggle();
        });
    });

    this.updateToggle();
  }

  updateToggle() {
    const playingCount = this.videos.filter((video) => !video.paused && !video.ended).length;
    const isPlaying = playingCount > 0;
    this.toggle.textContent = isPlaying ? "Пауза" : "Воспроизвести";
    this.toggle.setAttribute("aria-pressed", String(isPlaying));
    this.root.classList.toggle("is-playing", isPlaying);
    if (playingCount) {
      this.setStatus(`Воспроизводится видео: ${playingCount}.`);
    }
  }

  setStatus(message) {
    if (this.status) {
      this.status.textContent = message;
    }
  }
}
