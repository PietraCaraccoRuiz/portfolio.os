
import { useEffect, useRef } from "react";
import { trackEvent } from "../services/analytics.js";

export function useSectionTracking(eventName) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackEvent(eventName);

          observer.unobserve(element);
        }
      },
      {
        threshold: 0.3
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [eventName]);

  return sectionRef;
}
