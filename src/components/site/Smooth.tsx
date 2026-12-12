"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

gsap.registerPlugin(ScrollTrigger);

const NAV_OFFSET = 72;

/**
 * One smooth-scroll authority for the site. Native scrolling stays the
 * source of truth (Lenis only eases the wheel), touch scrolling is left
 * alone, and reduced-motion visitors get the plain document.
 */
export function Smooth() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    window.__lenis = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const scrollToHash = (hash: string, immediate = false) => {
      const target = document.querySelector(hash);
      if (!target) return false;
      lenis.scrollTo(target as HTMLElement, {
        offset: -NAV_OFFSET,
        duration: immediate ? 0 : 1.15,
      });
      return true;
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey) return;
      const anchor = (event.target as HTMLElement).closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      if (scrollToHash(hash)) {
        event.preventDefault();
        history.replaceState(null, "", hash);
      }
    };
    document.addEventListener("click", onClick);

    if (window.location.hash) {
      const hash = window.location.hash;
      window.setTimeout(() => scrollToHash(hash, true), 500);
    }

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return null;
}
