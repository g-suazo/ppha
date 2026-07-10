import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useRouteReveal(routeKey) {
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const initializedElements = new WeakSet();
    const context = gsap.context(() => {}, main);

    const initializeReveals = () => {
      context.add(() => gsap.utils.toArray(".reveal-animate").forEach((element) => {
        if (initializedElements.has(element)) return;
        initializedElements.add(element);

        gsap.fromTo(element, { autoAlpha: 0, y: 48 }, {
          autoAlpha: 1,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            toggleActions: "play none none none",
          },
          y: 0,
        });
      }));

      ScrollTrigger.refresh();
    };

    initializeReveals();

    const mutationObserver = new MutationObserver(initializeReveals);
    mutationObserver.observe(main, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      context.revert();
    };
  }, [routeKey]);
}
