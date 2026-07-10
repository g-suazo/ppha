import { useEffect } from "react";
import Lenis from "lenis";

export default function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const lenis = new Lenis();
    let animationFrameId;
    const updateScroll = (time) => {
      lenis.raf(time);
      animationFrameId = window.requestAnimationFrame(updateScroll);
    };

    animationFrameId = window.requestAnimationFrame(updateScroll);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);
}
