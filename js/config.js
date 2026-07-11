export const siteConfig = {
  contacts: {
    telegram: "https://t.me/",
    whatsapp: "https://wa.me/",
    email: "mailto:hello@example.com",
  },
};

export function applyContactLinks(root = document) {
  root.querySelectorAll("[data-contact]").forEach((link) => {
    const href = siteConfig.contacts[link.dataset.contact];
    if (href) {
      link.href = href;
    }
  });
}
