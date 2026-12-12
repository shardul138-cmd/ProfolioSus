"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Case-study reveals: the chapter opens, then each block arrives once. */
export function CaseMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(
        ".case__bar, .case__kicker, .case__title, .case__lede, .case__meta, .case__sample-banner",
        {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );

      gsap.from(".case__cover img", {
        scale: 1.06,
        opacity: 0.5,
        duration: 1.5,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.utils
        .toArray<HTMLElement>(
          ".case__chapter, .case__decision, .case__aside-block, .case__gallery .mock",
        )
        .forEach((block) => {
          gsap.from(block, {
            y: 26,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: block, start: "top 92%", once: true },
          });
        });

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return null;
}
