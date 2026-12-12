"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * All scroll choreography for the home page in one effect: the hero title
 * sequence waits for the loader, headings rise through their masks, work
 * covers open with a clip, the statement fills in word by word, and
 * desktop gets a restrained tilt and magnetic pull. Everything is torn
 * down on unmount; reduced motion skips the block entirely.
 */
export function HomeMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cleanups: Array<() => void> = [];
    let played = false;

    const ctx = gsap.context(() => {
      const titleLines = gsap.utils.toArray<HTMLElement>(
        ".hero__title .line-mask > span",
      );
      const heroBits = gsap.utils.toArray<HTMLElement>(
        ".hero__eyebrow, .hero__intro, .hero__actions, .hero__meta, .featured",
      );
      gsap.set(titleLines, { yPercent: 114 });
      gsap.set(heroBits, { opacity: 0, y: 18 });

      const playHero = () => {
        if (played) return;
        played = true;
        const tl = gsap.timeline();
        tl.to(
          titleLines,
          {
            yPercent: 0,
            duration: 1.2,
            stagger: 0.09,
            ease: "power4.out",
          },
          0,
        )
          .to(
            ".hero__eyebrow",
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
            0.05,
          )
          .to(
            ".hero__intro, .hero__actions, .hero__meta, .featured",
            {
              opacity: 1,
              y: 0,
              duration: 0.95,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.42,
          );
        ScrollTrigger.refresh();
      };

      if (document.documentElement.dataset.ready === "true") {
        playHero();
      } else {
        const onReady = () => playHero();
        window.addEventListener("susaim:ready", onReady, { once: true });
        cleanups.push(() =>
          window.removeEventListener("susaim:ready", onReady),
        );
      }

      gsap.utils
        .toArray<HTMLElement>(
          ".studio__title, .section-head__title, .contact__title",
        )
        .forEach((heading) => {
          const lines = heading.querySelectorAll(".line-mask > span");
          if (!lines.length) return;
          gsap.from(lines, {
            yPercent: 108,
            duration: 1.05,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
            },
          });
        });

      ScrollTrigger.batch("[data-anim]", {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.from(batch, {
            y: 26,
            opacity: 0,
            duration: 0.9,
            stagger: 0.07,
            ease: "power3.out",
            overwrite: true,
            clearProps: "transform,opacity",
          }),
      });

      gsap.utils.toArray<HTMLElement>(".work-card__media").forEach((media) => {
        gsap.fromTo(
          media,
          { clipPath: "inset(0 0 14% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: { trigger: media, start: "top 90%", once: true },
          },
        );
      });

      const studioFigure = document.querySelector(".studio__figure img");
      if (studioFigure) {
        gsap.fromTo(
          studioFigure,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: ".studio__figure",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      const quoteWords = gsap.utils.toArray<HTMLElement>("[data-w]");
      if (quoteWords.length) {
        gsap.fromTo(
          quoteWords,
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.32,
            ease: "none",
            scrollTrigger: {
              trigger: ".quote-band",
              start: "top 80%",
              end: "bottom 58%",
              scrub: 0.4,
            },
          },
        );
      }

      if (document.querySelector(".services__list")) {
        gsap.from(".service", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services__list",
            start: "top 84%",
            once: true,
          },
        });
      }

      gsap.to(".hero__title", {
        yPercent: -7,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
      if (fine.matches) {
        document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
          const onMove = (event: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width - 0.5;
            const py = (event.clientY - rect.top) / rect.height - 0.5;
            gsap.to(el, {
              rotateY: px * 3.4,
              rotateX: -py * 3.4,
              transformPerspective: 1400,
              duration: 0.6,
              ease: "power2.out",
              overwrite: "auto",
            });
          };
          const onLeave = () => {
            gsap.to(el, {
              rotateX: 0,
              rotateY: 0,
              duration: 0.8,
              ease: "power3.out",
            });
          };
          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });

        document
          .querySelectorAll<HTMLElement>("[data-magnetic]")
          .forEach((el) => {
            const onMove = (event: PointerEvent) => {
              const rect = el.getBoundingClientRect();
              gsap.to(el, {
                x: (event.clientX - (rect.left + rect.width / 2)) * 0.16,
                y: (event.clientY - (rect.top + rect.height / 2)) * 0.22,
                duration: 0.5,
                ease: "power3.out",
              });
            };
            const onLeave = () => {
              gsap.to(el, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.45)",
              });
            };
            el.addEventListener("pointermove", onMove);
            el.addEventListener("pointerleave", onLeave);
            cleanups.push(() => {
              el.removeEventListener("pointermove", onMove);
              el.removeEventListener("pointerleave", onLeave);
            });
          });
      }

      window.addEventListener("load", () => ScrollTrigger.refresh(), {
        once: true,
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return null;
}
