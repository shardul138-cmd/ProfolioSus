"use client";

import { useRouter } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { scrollToHash } from "@/lib/scroll";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

/**
 * A link to an in-page section. If the section is on this page it eases
 * down through Lenis; otherwise it returns home first and finds the
 * section once it exists.
 */
export function HashLink({ href, children, onClick, ...rest }: Props) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const hash = href.slice(href.indexOf("#"));
    if (!hash || hash === "#") return;
    event.preventDefault();

    if (document.querySelector(hash)) {
      scrollToHash(hash);
      window.history.replaceState(null, "", hash);
      return;
    }

    if (window.location.pathname === "/") return;

    router.push("/");
    window.setTimeout(() => {
      scrollToHash(hash);
      window.history.replaceState(null, "", hash);
    }, 520);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
