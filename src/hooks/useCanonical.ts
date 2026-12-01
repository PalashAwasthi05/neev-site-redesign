import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE_URL = "https://neevdata.com";

/**
 * Keeps exactly ONE <link rel="canonical"> and ONE <meta property="og:url">
 * in the document head, always self-referencing the current route with a
 * trailing slash.
 *
 * The build-time prerenderer writes these tags into the static HTML. Helmet
 * would append duplicates instead of replacing them, so pages must NOT emit
 * canonical/og:url themselves — this hook rewrites the existing tags in place
 * (and removes any extras that slip in).
 */
export function useCanonical() {
  const location = useLocation();

  useEffect(() => {
    if (typeof document === "undefined") return;

    const path = location.pathname.replace(/\/?$/, "/");
    const url = `${BASE_URL}${path}`;

    // --- canonical link ---
    const links = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
    );
    let link = links[0];
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    links.slice(1).forEach((extra) => extra.remove());
    link.setAttribute("href", url);

    // --- og:url meta ---
    const metas = Array.from(
      document.querySelectorAll<HTMLMetaElement>('meta[property="og:url"]'),
    );
    let meta = metas[0];
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("property", "og:url");
      document.head.appendChild(meta);
    }
    metas.slice(1).forEach((extra) => extra.remove());
    meta.setAttribute("content", url);
  }, [location.pathname]);
}
