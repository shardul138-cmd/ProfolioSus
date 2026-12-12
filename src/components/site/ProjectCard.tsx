import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { work } from "@/config";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="work-card" data-anim>
      <Link
        className="work-card__link"
        href={`/work/${project.slug}`}
        data-transition
        aria-label={`${project.title}, ${project.category} — open case study`}
      >
        <div className="work-card__media" data-tilt>
          <Image
            src={project.cover}
            alt={project.coverAlt}
            width={1176}
            height={786}
            sizes="(max-width: 899px) 100vw, 88vw"
            loading={index === 0 ? "eager" : "lazy"}
          />
          <div className="work-card__top">
            <span className="chip">{project.category}</span>
            {project.sample ? (
              <span className="chip chip--sample">{work.sampleLabel}</span>
            ) : null}
          </div>
        </div>
        <div className="work-card__body">
          <div className="work-card__kicker">
            <span>
              {String(index + 1).padStart(2, "0")} — {project.category}
            </span>
            <span>{project.year}</span>
          </div>
          <h3 className="work-card__title">{project.title}</h3>
          <div className="work-card__row">
            <p className="work-card__desc">{project.summary}</p>
            <span className="work-card__cta">
              Open case study
              <span aria-hidden="true">
                <ArrowUpRight />
              </span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
