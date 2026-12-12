import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { brand, hero } from "@/config";
import { projects } from "@/data/projects";
import { Stage } from "../Stage";
import { HashLink } from "../HashLink";
import { Rich } from "../RichText";

export function Hero() {
  const featured = projects.find((project) => project.slug === hero.featuredSlug);

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero__atmosphere" aria-hidden="true" />
      <Stage />
      <div className="hero__vignette" aria-hidden="true" />

      <div className="wrap hero__inner">
        <p className="eyebrow hero__eyebrow">{hero.eyebrow}</p>

        <h1 className="hero__title">
          {hero.lines.map((line) => (
            <span className="line-mask" key={line}>
              <span>
                <Rich text={line} />
              </span>
            </span>
          ))}
        </h1>

        <div className="hero__bottom">
          <div>
            <p className="hero__intro">{hero.intro}</p>
            <div className="hero__actions">
              <HashLink
                href="#work"
                className="btn btn--solid"
                data-magnetic
              >
                {hero.primary.label}
                <ArrowDownRight aria-hidden="true" />
              </HashLink>
              <HashLink href="#contact" className="btn btn--ghost">
                {hero.secondary.label}
                <ArrowUpRight aria-hidden="true" />
              </HashLink>
            </div>
          </div>

          <div className="hero__meta">
            <span className="hero__status">
              <i aria-hidden="true" />
              {brand.availability}
            </span>
            <HashLink href="#studio" className="hero__scroll">
              <i className="hero__scroll-line" aria-hidden="true" />
              {hero.scroll}
            </HashLink>
          </div>

          {featured ? (
            <Link
              href={`/work/${featured.slug}`}
              className="featured"
              data-transition
            >
              <span className="featured__label">
                <span>Featured work</span>
                <ArrowUpRight aria-hidden="true" />
              </span>
              <span className="featured__title">{featured.title}</span>
              <span className="featured__cat">
                {featured.category} · {featured.year}
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
