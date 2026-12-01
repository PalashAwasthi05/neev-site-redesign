/**
 * Resolve an image src to an absolute URL suitable for Open Graph / Twitter
 * meta tags. Bundled Vite assets arrive as root-relative paths
 * (e.g. "/assets/hero-abc123.png"); social crawlers require absolute URLs.
 * Values that are already absolute (http/https) are returned unchanged.
 */
const BASE = "https://neevdata.com";

export const absoluteImageUrl = (src?: string): string | undefined => {
  if (!src) return undefined;
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  const path = src.startsWith("/") ? src : `/${src}`;
  return `${BASE}${path}`;
};
