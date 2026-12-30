import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://www.margothubertdiet.com";

const PAGES = {
  "/": {
    file: "index.html",
    url: `${SITE}/`,
    type: "website",
  },
  "/mon-parcours": {
    file: "mon-parcours/index.html",
    url: `${SITE}/mon-parcours/`,
    type: "profile",
  },
  "/confidentialite": {
    file: "confidentialite/index.html",
    url: `${SITE}/confidentialite/`,
    type: "website",
  },
  "/mentions-legales": {
    file: "mentions-legales/index.html",
    url: `${SITE}/mentions-legales/`,
    type: "website",
  },
};

const SHARE_KEYS = new Set([
  "og:title",
  "og:description",
  "og:image",
  "og:image:width",
  "og:image:height",
  "og:type",
  "og:url",
  "og:site_name",
  "og:locale",
  "twitter:card",
  "twitter:title",
  "twitter:image",
  "twitter:description",
  "twitter:url",
]);

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;");
}

function unescapeHtml(value) {
  return String(value)
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", "\"")
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&");
}

function readTagText(html, pattern) {
  const match = html.match(pattern);
  return match ? unescapeHtml(match[1]).trim() : "";
}

function stripShareTags(html) {
  let next = html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "");
  next = next.replace(/<meta\b[^>]*>/gi, (tag) => {
    const key = tag.match(/\b(?:property|name)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
    if (key && SHARE_KEYS.has(key)) return "";
    if (key === "robots" && /noindex/i.test(tag)) return "";
    return tag;
  });
  return next;
}

function shareBlock({ title, description, url, type }) {
  return [
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="Margot Hubert">`,
    `<meta property="og:locale" content="fr_FR">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${escapeHtml(url)}">`,
    `<meta property="og:image" content="${SITE}/og.jpg">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join("");
}

export function finalizePageHtml(path, html) {
  const page = PAGES[path];
  if (!page) return html;
  const title =
    readTagText(html, /<title\b[^>]*>([^<]*)<\/title>/i) ||
    readTagText(html, /<meta\b[^>]*property=["']og:title["'][^>]*content=["']([^"']+)["']/i);
  const description =
    readTagText(html, /<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
    readTagText(html, /<meta\b[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
  if (!title || !description) {
    throw new Error(`Titre ou description manquant pour ${path}`);
  }
  const stripped = stripShareTags(html);
  if (!/<\/head>/i.test(stripped)) throw new Error(`</head> introuvable pour ${path}`);
  return stripped.replace(/<\/head>/i, `${shareBlock({ title, description, url: page.url, type: page.type })}</head>`);
}

export function finalizeStaticSeo(outputDir) {
  for (const [path, page] of Object.entries(PAGES)) {
    const file = join(outputDir, page.file);
    if (!existsSync(file)) throw new Error(`Page prérendue absente : ${file}`);
    const html = readFileSync(file, "utf8");
    const next = finalizePageHtml(path, html);
    if (/grok-sandbox\.com|localhost|github\.io/i.test(next)) {
      throw new Error(`URL interdite restante dans ${page.file}`);
    }
    writeFileSync(file, next);
  }
}
