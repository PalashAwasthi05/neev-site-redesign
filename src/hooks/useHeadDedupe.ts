import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SELECTORS = [
  'meta[name="description"]',
  'meta[property="og:description"]',
];

/**
 * Keeps exactly ONE <meta name="description"> and ONE
 * <meta property="og:description"> in the document head.
 *
 * The static/prerendered HTML ships one of each (for non-JS crawlers), and
 * Helmet appends its own at runtime instead of replacing them. This hook
 * collapses the duplicates, preferring the Helmet-managed tag (data-rh) so the
 * per-route value wins.
 */
export function useHeadDedupe() {
  const location = useLocation();

  useEffect(() => {
    if (typeof document === "undefined") return;

    const dedupe = () => {
      for (const selector of SELECTORS) {
        const nodes = Array.from(
          document.head.querySelectorAll<HTMLMetaElement>(selector),
        );
        if (nodes.length < 2) continue;

        const keep = nodes.find((n) => n.hasAttribute("data-rh")) ?? nodes[0];
        nodes.forEach((n) => {
          if (n !== keep) n.remove();
        });
      }

      // JSON-LD now ships in the prerendered head AND is re-rendered by
      // Helmet after hydration — drop blocks with identical content.
      const seen = new Set<string>();
      document.head
        .querySelectorAll<HTMLScriptElement>(
          'script[type="application/ld+json"]',
        )
        .forEach((node) => {
          const key = (node.textContent ?? "").replace(/\s+/g, "");
          if (!key) return;
          if (seen.has(key)) {
            node.remove();
            return;
          }
          seen.add(key);
        });
    };

    dedupe();

    // Helmet writes to the head asynchronously after render — keep watching.
    const observer = new MutationObserver(dedupe);
    observer.observe(document.head, { childList: true });

    return () => observer.disconnect();
  }, [location.pathname]);
}
