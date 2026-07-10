import { useEffect, useRef } from "react";

export default function useInViewOnce({
  className = "active",
  rootMargin = "0px 0px -15% 0px",
  threshold = 0.35,
} = {}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add(className);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [className, rootMargin, threshold]);

  return elementRef;
}
