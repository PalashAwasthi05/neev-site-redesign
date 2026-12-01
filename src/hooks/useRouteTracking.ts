import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

declare global {
  interface Window {
    dataLayer?: any[];
    _hsq?: any[];
    _vbset?: any[];
    _vbt?: any;
    vbt?: any;
  }
}

/**
 * Fires a page-view event on every client-side route change for:
 * - Google Tag Manager / GA4 (via dataLayer)
 * - HubSpot (via _hsq)
 * - Vbout (via _vbset + re-trigger of tracker)
 *
 * Skips the initial mount because each vendor's embed snippet already
 * tracks the first page load automatically.
 */
export function useRouteTracking() {
  const location = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    const path = location.pathname + location.search;
    const url = window.location.origin + path;
    const title = document.title;

    // GTM / GA4
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "page_view",
        page_path: path,
        page_location: url,
        page_title: title,
      });
    } catch (e) {
      /* noop */
    }

    // HubSpot
    try {
      window._hsq = window._hsq || [];
      window._hsq.push(["setPath", path]);
      window._hsq.push(["trackPageView"]);
    } catch (e) {
      /* noop */
    }

    // Vbout — re-push domain/path and re-trigger the tracker if it exposed a global.
    try {
      window._vbset = window._vbset || [];
      window._vbset.push(["_trackPageview", path]);
      const vb: any = (window as any)._vbt || (window as any).vbt;
      if (vb && typeof vb.track === "function") {
        vb.track();
      }
    } catch (e) {
      /* noop */
    }
  }, [location.pathname, location.search]);
}
