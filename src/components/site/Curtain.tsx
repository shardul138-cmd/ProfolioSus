"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * A shutter for links marked data-transition: it drops over the page,
 * the route changes underneath, and it lifts on the new page. Plain links
 * and modified clicks keep normal browser behaviour; reduced motion skips
 * the animation entirely.
 */
export function Curtain() {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = useState(false);
  const pending = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      const anchor = (event.target as HTMLElement).closest?.(
        "a[data-transition]",
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || /^(https?:|mailto:|tel:)/.test(href)) return;

      event.preventDefault();
      window.__lenis?.stop();

      if (reduced.matches) {
        router.push(href);
        return;
      }

      pending.current = true;
      setActive(true);
      window.setTimeout(() => router.push(href), 480);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    const timer = window.setTimeout(() => {
      setActive(false);
      window.scrollTo(0, 0);
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
        window.__lenis.start();
      }
    }, 140);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      className="curtain"
      data-active={active}
      aria-hidden="true"
      ref={(node) => {
        if (node) node.dataset.active = String(active);
      }}
    >
      <span className="curtain__mark">SusAim</span>
    </div>
  );
}
