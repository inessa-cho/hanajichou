// Guarded service worker registration. Only registers on the actual
// deployed production site — never in Lovable preview or dev.
export function registerServiceWorker() {
  if (typeof window === "undefined") return;
  if (!("serviceWorker" in navigator)) return;

  const host = window.location.hostname;
  const search = window.location.search;

  const isPreview =
    host.startsWith("id-preview--") ||
    host.startsWith("preview--") ||
    host === "lovableproject.com" ||
    host.endsWith(".lovableproject.com") ||
    host === "lovableproject-dev.com" ||
    host.endsWith(".lovableproject-dev.com") ||
    host === "beta.lovable.dev" ||
    host.endsWith(".beta.lovable.dev");

  const inIframe = window.self !== window.top;
  const killed = search.includes("sw=off");
  const isDev = !import.meta.env.PROD;

  if (isDev || isPreview || inIframe || killed) {
    // Ensure no stale registration lingers in these contexts.
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs
        .filter((r) => r.active?.scriptURL.endsWith("/sw.js"))
        .forEach((r) => r.unregister());
    });
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  });
}
