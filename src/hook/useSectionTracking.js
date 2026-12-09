
import { useEffect, useRef } from "react";
import { trackEvent } from "../services/analytics.js";

export function useSectionTracking(eventName) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    let isVisible = false;
    let hasTrackedView = false;
    let visibleSince = null;

    function stopTiming() {
      if (visibleSince === null) return;

      const durationMs = Math.round(performance.now() - visibleSince);
      visibleSince = null;

      if (durationMs > 0) {
        trackEvent("section_engagement", {
          section_name: eventName.replace(/_view$/, ""),
          duration_ms: durationMs,
        });
      }
    }

    function updateTiming() {
      if (isVisible && document.visibilityState === "visible") {
        if (!hasTrackedView) {
          trackEvent(eventName);
          hasTrackedView = true;
        }
        if (visibleSince === null) visibleSince = performance.now();
      } else {
        stopTiming();
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        updateTiming();
      },
      { threshold: 0 }
    );

    observer.observe(element);
    document.addEventListener("visibilitychange", updateTiming);
    window.addEventListener("pagehide", stopTiming);
    window.addEventListener("pageshow", updateTiming);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateTiming);
      window.removeEventListener("pagehide", stopTiming);
      window.removeEventListener("pageshow", updateTiming);
      stopTiming();
    };
  }, [eventName]);

  return sectionRef;
}
