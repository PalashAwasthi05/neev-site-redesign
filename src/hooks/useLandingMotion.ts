import { useEffect, useRef } from "react";

/** Progressive enhancement: the server-rendered page is complete without motion. */
export const useLandingMotion = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start = () => {
      if (preference.matches) return () => {};

      const animations = new Set<Animation>();
      const counters = new Map<HTMLElement, { frame: number; original: string }>();
      const targets = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
      const loops = [...root.querySelectorAll<HTMLElement>("[data-motion-loop]")];
      const visibleLoops = new Set<HTMLElement>();
      const artwork = root.querySelector<HTMLElement>(".foundation-visual");
      let parallaxFrame = 0;
      let artworkVisible = false;

      const count = (element: HTMLElement, delay: number) => {
        const original = element.textContent || "";
        const match = original.match(/^([^\d]*)([\d,]+)(.*)$/);
        if (!match) return;
        const target = Number(match[2].replace(/,/g, ""));
        const format = new Intl.NumberFormat("en-US");
        const started = performance.now() + delay;
        const state = { frame: 0, original };
        counters.set(element, state);
        const tick = (now: number) => {
          const progress = Math.max(0, Math.min(1, (now - started) / 1400));
          const amount = Math.round(target * (1 - Math.pow(1 - progress, 3)));
          element.textContent = `${match[1]}${format.format(amount)}${match[3]}`;
          if (progress < 1) state.frame = requestAnimationFrame(tick);
          else {
            element.textContent = original;
            counters.delete(element);
          }
        };
        tick(performance.now());
      };

      const reveal = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          reveal.unobserve(element);
          delete element.dataset.revealPending;
          element.dataset.revealed = "true";
          const delay = Number(element.dataset.revealDelay || 0);
          const animation = element.animate([
            { opacity: 0, transform: "translateY(28px)" },
            { opacity: 1, transform: "translateY(0)" },
          ], { duration: 900, delay, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" });
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
          element.querySelectorAll<HTMLElement>("[data-count]").forEach(counter => count(counter, delay));
        }
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

      targets.forEach(element => {
        // Don't hide content already passed when restoring a scroll position.
        if (element.getBoundingClientRect().bottom < 0) return;
        element.dataset.revealPending = "true";
        reveal.observe(element);
      });

      const updateParallax = () => {
        parallaxFrame = 0;
        if (!artwork || !artworkVisible || document.hidden) return;
        const bounds = artwork.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
        artwork.style.setProperty("--art-shift", `${((progress - 0.5) * 24).toFixed(2)}px`);
      };
      const scheduleParallax = () => {
        if (artworkVisible && !parallaxFrame && !document.hidden) parallaxFrame = requestAnimationFrame(updateParallax);
      };
      const updatePlayback = () => {
        loops.forEach(element => { element.dataset.motionRunning = String(visibleLoops.has(element) && !document.hidden); });
        scheduleParallax();
      };
      const visibility = new IntersectionObserver(entries => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (element === artwork) artworkVisible = entry.isIntersecting;
          else if (entry.isIntersecting) visibleLoops.add(element);
          else visibleLoops.delete(element);
        }
        updatePlayback();
      });
      loops.forEach(element => visibility.observe(element));
      if (artwork) visibility.observe(artwork);
      window.addEventListener("scroll", scheduleParallax, { passive: true });
      window.addEventListener("resize", scheduleParallax);
      document.addEventListener("visibilitychange", updatePlayback);

      return () => {
        reveal.disconnect();
        visibility.disconnect();
        animations.forEach(animation => animation.cancel());
        counters.forEach(({ frame, original }, element) => {
          cancelAnimationFrame(frame);
          element.textContent = original;
        });
        cancelAnimationFrame(parallaxFrame);
        window.removeEventListener("scroll", scheduleParallax);
        window.removeEventListener("resize", scheduleParallax);
        document.removeEventListener("visibilitychange", updatePlayback);
        targets.forEach(element => {
          delete element.dataset.revealPending;
          delete element.dataset.revealed;
        });
        loops.forEach(element => { element.dataset.motionRunning = "false"; });
        artwork?.style.removeProperty("--art-shift");
      };
    };

    let stop = start();
    const updatePreference = () => { stop(); stop = start(); };
    preference.addEventListener("change", updatePreference);
    return () => { stop(); preference.removeEventListener("change", updatePreference); };
  }, []);

  return rootRef;
};
