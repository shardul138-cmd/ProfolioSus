import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="top" className="notfound">
      <p className="eyebrow">404 — Off stage</p>
      <p className="notfound__code" aria-hidden="true">
        404
      </p>
      <h1 className="notfound__title">This room is empty.</h1>
      <p className="notfound__copy">
        The page you were looking for has moved, closed, or never made it past
        the rehearsal. The work is one click away.
      </p>
      <div className="hero__actions">
        <Link href="/" className="btn btn--solid">
          Back to the studio
        </Link>
        <Link href="/#work" className="btn">
          See the work
        </Link>
      </div>
    </main>
  );
}
