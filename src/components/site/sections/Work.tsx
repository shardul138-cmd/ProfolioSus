import { projects } from "@/data/projects";
import { work } from "@/config";
import { ProjectCard } from "../ProjectCard";
import { Rich } from "../RichText";
import { HashLink } from "../HashLink";
import { ArrowUpRight } from "lucide-react";

export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow" data-anim>
            {work.label}
          </p>
          <div className="section-head__row">
            <h2 className="section-head__title" id="work-title">
              <span className="line-mask">
                <span>
                  <Rich text={work.title} />
                </span>
              </span>
            </h2>
            <p className="section-head__note" data-anim>
              {work.note}
            </p>
          </div>
        </div>

        <div className="work__list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

        <div className="work__all">
          <HashLink href="#contact" className="btn" data-magnetic>
            Commission something new
            <ArrowUpRight aria-hidden="true" />
          </HashLink>
        </div>
      </div>
    </section>
  );
}
