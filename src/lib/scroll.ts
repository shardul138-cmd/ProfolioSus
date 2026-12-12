export const NAV_OFFSET = 72;

/**
 * Scroll to an in-page anchor through Lenis when it is running, and fall
 * back to the browser when it is not. Waits a few frames for a target
 * that has not been rendered yet (fresh route).
 */
export function scrollToHash(
  hash: string,
  immediate = false,
  tries = 0,
): boolean {
  if (typeof window === "undefined") return false;
  const target = document.querySelector(hash);
  if (!target) {
    if (tries < 45) {
      window.requestAnimationFrame(() => scrollToHash(hash, immediate, tries + 1));
      return true;
    }
    return false;
  }
  if (window.__lenis) {
    window.__lenis.scrollTo(target as HTMLElement, {
      offset: -NAV_OFFSET,
      duration: immediate ? 0 : 1.15,
    });
  } else {
    target.scrollIntoView({
      behavior: immediate ? "auto" : "smooth",
      block: "start",
    });
  }
  return true;
}

export function lockScroll(locked: boolean) {
  if (typeof window === "undefined") return;
  if (window.__lenis) {
    if (locked) window.__lenis.stop();
    else window.__lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
