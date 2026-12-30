export const SITE_ORIGIN = "https://www.margothubertdiet.com";

export function absoluteUrl(path: string) {
  if (path === "/") return `${SITE_ORIGIN}/`;
  const clean = path.endsWith("/") ? path : `${path}/`;
  return `${SITE_ORIGIN}${clean}`;
}

export function pageHead(options: {
  title: string;
  description: string;
  path: string;
  type: "website" | "profile";
}) {
  const url = absoluteUrl(options.path);
  return {
    meta: [
      { title: options.title },
      { name: "description", content: options.description },
      { property: "og:type", content: options.type },
      { property: "og:site_name", content: "Margot Hubert" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:title", content: options.title },
      { property: "og:description", content: options.description },
      { property: "og:url", content: url },
      { property: "og:image", content: `${SITE_ORIGIN}/og.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
