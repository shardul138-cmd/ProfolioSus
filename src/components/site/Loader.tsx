"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const STORAGE_KEY = "susaim:intro";

function announceReady() {
  document.documentElement.dataset.ready = "true";
  window.dispatchEvent(new Event("susaim:ready"));
}

/**
 * A short title sequence: the name assembles over a counter, then five
 * shutters lift into the hero. Skippable by button or Escape, skipped
 * entirely after the first visit in a session, and instant for anyone
 * who asked for reduced motion.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"pending" | "playing" | "done">(
    "pending",
  );
  const finished = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (reduced.matches || seen) {
      finished.current = true;
      if (root.current) root.current.dataset.phase = "skipped";
      announceReady();
      window.requestAnimationFrame(() => setPhase("done"));
      return;
    }

    const el = root.current;
    if (el) el.dataset.phase = "playing";
    if (!el) {
      announceReady();
      return;
    }

    const letters = el.querySelectorAll<HTMLElement>(".loader__mark span");
    const bands = el.querySelectorAll<HTMLElement>(".loader__band");
    const count = el.querySelector<HTMLElement>(".loader__count");
    const value = { n: 0 };

    const remember = () => {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* private mode — the intro simply plays again */
      }
    };

    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      remember();
      announceReady();
      setPhase("done");
    };

    const tl = gsap.timeline({ onComplete: finish });

    tl.set(el, { autoAlpha: 1 })
      .fromTo(
        letters,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.055,
          ease: "power4.out",
        },
        0,
      )
      .fromTo(
        ".loader__bar span",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.45, ease: "power2.inOut" },
        0.05,
      )
      .to(
        value,
        {
          n: 100,
          duration: 1.45,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count) {
              count.textContent = String(Math.round(value.n)).padStart(3, "0");
            }
          },
        },
        0.05,
      )
      .to(
        ".loader__inner",
        { opacity: 0, y: -18, duration: 0.4, ease: "power2.in" },
        1.6,
      )
      .to(
        ".loader__glow",
        { opacity: 0, duration: 0.6 },
        1.55,
      )
      .to(
        ".loader__skip",
        { opacity: 0, duration: 0.3 },
        1.55,
      )
      .to(
        bands,
        {
          yPercent: -101,
          duration: 0.9,
          stagger: 0.06,
          ease: "power4.inOut",
        },
        1.68,
      )
      .call(() => announceReady(), undefined, 1.72);

    el.dataset.playing = "true";

    const skip = () => {
      if (finished.current) return;
      tl.kill();
      remember();
      announceReady();
      gsap.to(bands, {
        yPercent: -101,
        duration: 0.4,
        stagger: 0.04,
        ease: "power3.inOut",
        onComplete: () => setPhase("done"),
      });
      gsap.to(el, { opacity: 0, duration: 0.25, delay: 0.25 });
      window.setTimeout(() => setPhase("done"), 700);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    window.addEventListener("keydown", onKey);
    const skipBtn = el.querySelector<HTMLButtonElement>(".loader__skip");
    skipBtn?.addEventListener("click", skip);

    return () => {
      window.removeEventListener("keydown", onKey);
      skipBtn?.removeEventListener("click", skip);
      tl.kill();
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className="loader"
      ref={root}
      data-phase={phase}
      role="status"
      aria-label="SusAim is loading"
    >
      <div className="loader__glow" aria-hidden="true" />
      <div className="loader__bands" aria-hidden="true">
        <span className="loader__band" />
        <span className="loader__band" />
        <span className="loader__band" />
        <span className="loader__band" />
        <span className="loader__band" />
      </div>
      <button type="button" className="loader__skip">
        Skip intro <span aria-hidden="true">Esc</span>
      </button>
      <div className="loader__inner">
        <div className="loader__mark" aria-hidden="true">
          {"SusAim".split("").map((letter, index) => (
            <span key={`${letter}-${index}`}>{letter}</span>
          ))}
        </div>
        <p className="sr-only">
          SusAim — Digital Experience Design. Loading the stage.
        </p>
        <div className="loader__sub">
          <span>Digital experience design</span>
          <span className="loader__count tnum" aria-hidden="true">
            000
          </span>
        </div>
        <div className="loader__bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
