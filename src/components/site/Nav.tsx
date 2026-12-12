"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { brand, nav } from "@/config";
import { HashLink } from "./HashLink";
import { lockScroll } from "@/lib/scroll";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;

    const panel = document.getElementById("site-menu");
    const items = panel
      ? Array.from(
          panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        )
      : [];
    const firstItem = items[0];
    const lastItem = items[items.length - 1];
    const focusFrame = window.requestAnimationFrame(() =>
      firstItem?.focus({ preventScroll: true }),
    );

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !firstItem || !lastItem) return;
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  return (
    <>
      <header className="nav" data-scrolled={scrolled}>
        <div className="nav__inner">
          <Link
            href="/"
            className="wordmark"
            aria-label={`${brand.name} — home`}
            onClick={() => setOpen(false)}
          >
            <span className="wordmark__dot" aria-hidden="true" />
            <span>
              Sus<em>Aim</em>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {nav.map((item) => (
              <HashLink key={item.href} href={item.href}>
                {item.label}
              </HashLink>
            ))}
          </nav>

          <div className="nav__right">
            <HashLink href="/#contact" className="btn nav__cta">
              <span className="nav__cta-label">Start a project</span>
              <ArrowUpRight aria-hidden="true" />
            </HashLink>
            <button
              type="button"
              ref={trigger}
              className="nav__menu"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className="menu"
        id="site-menu"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="menu__inner wrap">
          <div className="menu__body">
            <p className="menu__label" id="menu-label">
              Sections
            </p>
            <nav className="menu__links" aria-labelledby="menu-label">
              {nav.map((item, index) => (
                <HashLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <span aria-hidden="true">0{index + 1}</span>
                </HashLink>
              ))}
            </nav>
          </div>
          <div className="menu__foot">
            <span>{brand.role}</span>
            <button
              type="button"
              className="menu__close"
              onClick={() => {
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              Close <X aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
