export function trackEvent(eventName, parameters = {}) {
  window.gtag?.("event", eventName, parameters);
}
