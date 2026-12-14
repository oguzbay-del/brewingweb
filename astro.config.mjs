import { defineConfig } from "astro/config";

function resolveSiteUrl(raw, fallback) {
  const trimmed = raw?.trim();
  if (!trimmed) return fallback;
  try {
    return new URL(trimmed).origin;
  } catch {
    return fallback;
  }
}

const isGitHubPages =
  process.env.GITHUB_PAGES === "true" || process.env.USE_GITHUB_PAGES === "true";
const fallbackSite = isGitHubPages
  ? "https://oguzbay-del.github.io"
  : "https://gristora.com";
const cloudflarePreviewUrl =
  process.env.CF_PAGES === "1" && process.env.CF_PAGES_BRANCH !== "main"
    ? process.env.CF_PAGES_URL
    : undefined;
const site = resolveSiteUrl(
  cloudflarePreviewUrl ?? process.env.SITE_URL,
  fallbackSite,
);
const rawBase = process.env.SITE_BASE?.trim();
const base = rawBase
  ? rawBase.startsWith("/")
    ? rawBase
    : `/${rawBase}`
  : isGitHubPages
    ? "/brewery"
    : "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  output: "static",
  build: {
    format: "directory",
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});
