import { useEffect, useRef } from "react";
import Lenis from "lenis";

export default function useSmoothScroll(routeKey) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const lenis = new Lenis();
    lenisRef.current = lenis;
    let animationFrameId;
    const updateScroll = (time) => {
      lenis.raf(time);
      animationFrameId = window.requestAnimationFrame(updateScroll);
    };

    animationFrameId = window.requestAnimationFrame(updateScroll);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { force: true, immediate: true });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [routeKey]);
}
