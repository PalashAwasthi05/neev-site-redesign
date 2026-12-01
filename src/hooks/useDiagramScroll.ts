import { useEffect, useRef } from "react";
import "@/styles/diagram-scroll.css";

/** Scrub the artwork while the figure enters the viewport. Keep the printed and
 * server-rendered drawing complete, including when motion is switched off. */
export function useDiagramScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const figure = ref.current;
    if (!figure || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let previous = "";

    function update() {
      frame = 0;
      if (!figure || preference.matches || document.hidden) return;
      const { top, height } = figure.getBoundingClientRect();
      const viewport = window.innerHeight;
      const travel = Math.min(viewport * .48, height + viewport * .13);
      if (travel <= 0) return;
      const progress = Math.min(1, Math.max(0, (viewport * .94 - top) / travel)).toFixed(3);
      if (progress !== previous) {
        figure.style.setProperty("--diagram-progress", progress);
        previous = progress;
      }
    }

    function schedule() {
      if (visible && !frame && !preference.matches && !document.hidden) {
        frame = requestAnimationFrame(update);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      // Also settle the final position after a jump past the figure.
      update();
    }, { rootMargin: "64px 0px" });

    function syncPreference() {
      if (preference.matches) {
        observer.disconnect();
        visible = false;
        cancelAnimationFrame(frame);
        frame = 0;
        previous = "";
        figure?.style.removeProperty("--diagram-progress");
      } else if (figure) {
        observer.observe(figure);
      }
    }

    syncPreference();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);
    preference.addEventListener("change", syncPreference);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      preference.removeEventListener("change", syncPreference);
      figure.style.removeProperty("--diagram-progress");
    };
  }, []);

  return ref;
}
