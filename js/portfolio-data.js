export const categoryLabels = {
  photo: "AI-фото",
  video: "AI-видео",
  branding: "Брендинг",
};

const allowedRatios = new Set(["portrait", "landscape", "square"]);
const allowedMediaTypes = new Set(["image", "video"]);

function normalizeSources(sources) {
  if (!sources || typeof sources !== "object") {
    return {};
  }

  return Object.fromEntries(
    Object.entries(sources).filter(([format, path]) => {
      return ["avif", "webp"].includes(format) && typeof path === "string" && path.length > 0;
    }),
  );
}

function normalizeMediaItem(item, project) {
  if (!item || !allowedMediaTypes.has(item.type) || !item.src) {
    return null;
  }

  return {
    type: item.type,
    src: item.src,
    poster: item.poster || project.cover,
    sources: normalizeSources(item.sources),
    alt: item.alt || project.alt || project.title,
    ratio: allowedRatios.has(item.ratio) ? item.ratio : "portrait",
    caption: item.caption || "",
  };
}

function createLegacyMedia(project) {
  const media = [
    {
      type: "image",
      src: project.cover,
      sources: normalizeSources(project.coverSources),
      alt: project.alt,
      ratio: allowedRatios.has(project.ratio) ? project.ratio : "portrait",
      caption: "",
    },
  ];

  if (project.video) {
    media.push({
      type: "video",
      src: project.video,
      poster: project.cover,
      sources: {},
      alt: project.alt,
      ratio: allowedRatios.has(project.ratio) ? project.ratio : "portrait",
      caption: "",
    });
  }

  return media;
}

export function isValidProject(project) {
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

export function normalizeProject(project) {
  const explicitMedia = Array.isArray(project.media)
    ? project.media.map((item) => normalizeMediaItem(item, project)).filter(Boolean)
    : [];

  return {
    ...project,
    coverSources: normalizeSources(project.coverSources),
    media: explicitMedia.length ? explicitMedia : createLegacyMedia(project),
    featured: Boolean(project.featured),
    order: Number.isFinite(project.order) ? project.order : Number.MAX_SAFE_INTEGER,
    tags: Array.isArray(project.tags) ? project.tags.filter(Boolean) : [],
  };
}

export async function loadProjects() {
  const response = await fetch("data/portfolio.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Portfolio request failed: ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Portfolio data must be an array");
  }

  return data
    .filter(isValidProject)
    .map(normalizeProject)
    .sort((first, second) => first.order - second.order);
}
