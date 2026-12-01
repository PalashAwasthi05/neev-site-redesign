import { useEffect, useRef, useState } from "react";

const stepCount = 3;

/** The page scrolls normally. A sticky frame stays put while its trailing space passes. */
export function useSuiteScroll() {
  const storyRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const pin = useRef<{ inset: number; travel: number } | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const story = storyRef.current;
    const frame = frameRef.current;
    if (!story || !frame) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let raf = 0;
    function syncStep() {
      raf = 0;
      if (!pin.current) return;
      const { inset, travel } = pin.current;
      const progress = (inset - story!.getBoundingClientRect().top) / travel;
      setActiveStep(Math.max(0, Math.min(stepCount - 1, Math.floor(progress * stepCount))));
    }
    function queueSync() {
      if (pin.current && !raf) raf = requestAnimationFrame(syncStep);
    }
    function measure() {
      story!.toggleAttribute("data-scroll-layout", motion.matches);
      const inset = parseFloat(getComputedStyle(story!).getPropertyValue("--suite-pin-inset"));
      // Give a short viewport or enlarged text the ordinary in-flow layout.
      const fits = motion.matches && frame!.offsetHeight + inset + 12 <= window.innerHeight;
      story!.toggleAttribute("data-pinned", fits);
      pin.current = fits ? { inset, travel: story!.offsetHeight - frame!.offsetHeight } : null;
      queueSync();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    window.addEventListener("scroll", queueSync, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    measure();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", queueSync);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
      story.removeAttribute("data-pinned");
      story.removeAttribute("data-scroll-layout");
      pin.current = null;
    };
  }, []);

  function selectStep(index: number) {
    const story = storyRef.current;
    if (pin.current && story && activeStep !== index) {
      const { inset, travel } = pin.current;
      const target = window.scrollY + story.getBoundingClientRect().top - inset;
      const position = index === 0 ? 0 : (index + 0.2) / stepCount;
      window.scrollTo({ top: target + position * travel, behavior: "instant" });
    }
    setActiveStep(index);
  }

  return { storyRef, frameRef, activeStep, selectStep };
}
