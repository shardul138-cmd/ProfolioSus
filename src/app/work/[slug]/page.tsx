import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { getProject, nextProject, projects } from "@/data/projects";
import { StoreMock } from "@/components/site/StoreMock";
import { CaseMotion } from "@/components/site/CaseMotion";
import { HashLink } from "@/components/site/HashLink";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = nextProject(slug);
  const chapters = [
    { id: "challenge", label: "The challenge", body: project.story.challenge },
    { id: "approach", label: "The approach", body: project.story.approach },
    { id: "outcome", label: "The outcome", body: project.story.outcome },
  ];

  return (
    <main id="top" className="case">
      <CaseMotion />
      <div className="wrap">
        <div className="case__bar">
          <HashLink href="/#work" className="case__back">
            <ArrowLeft aria-hidden="true" />
            All work
          </HashLink>
          <div className="case__bar-meta">
            <span>Case study</span>
            <span>{project.year}</span>
          </div>
        </div>

        <header className="case__hero">
          <div className="case__kicker">
            <span>{project.category}</span>
            <i className="dot" aria-hidden="true" />
            <span>{project.year}</span>
            {project.sample ? (
              <span className="chip chip--sample">Sample project</span>
            ) : null}
          </div>

          <h1 className="case__title">{project.title}</h1>
          <p className="case__lede">{project.intro}</p>

          {project.sample ? (
            <p className="case__sample-banner">
              <Info aria-hidden="true" />
              <span>
                This is a sample project written to show the case-study
                structure. Replace it in <code>src/data/projects.ts</code> and
                drop your own media into <code>/public</code>.
              </span>
            </p>
          ) : null}

          <dl className="case__meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Deliverables</dt>
              <dd>{project.deliverables.join(", ")}</dd>
            </div>
            <div>
              <dt>Technology</dt>
              <dd>{project.tech.join(" · ")}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>
        </header>
      </div>

      <figure className="case__cover">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          width={1280}
          height={853}
          sizes="100vw"
          priority
        />
        {project.credit ? (
          <figcaption className="case__credit">{project.credit}</figcaption>
        ) : null}
      </figure>

      <div className="wrap">
        <div className="case__body">
          <aside className="case__aside" aria-label="Case study contents">
            <div className="case__aside-block">
              <h2>Contents</h2>
              <ul>
                {chapters.map((chapter) => (
                  <li key={chapter.id}>
                    <a href={`#${chapter.id}`}>{chapter.label}</a>
                  </li>
                ))}
                <li>
                  <a href="#decisions">Design decisions</a>
                </li>
                <li>
                  <a href="#gallery">Screens</a>
                </li>
              </ul>
            </div>
            <div className="case__aside-block">
              <h2>Role</h2>
              <ul>
                <li>{project.role}</li>
              </ul>
            </div>
            {project.external ? (
              <a
                className="btn"
                href={project.external.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {project.external.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ) : null}
          </aside>

          <div className="case__main">
            {chapters.map((chapter) => (
              <section
                className="case__chapter"
                id={chapter.id}
                key={chapter.id}
              >
                <h2>{chapter.label}</h2>
                <p>{chapter.body}</p>
              </section>
            ))}

            <section id="decisions" aria-labelledby="decisions-title">
              <span className="mono-label">Design decisions</span>
              <h2
                id="decisions-title"
                className="case__chapter h3"
                style={{ marginBlock: "10px 20px" }}
              >
                Three choices that made it work
              </h2>
              <div className="case__decisions">
                {project.decisions.map((decision, index) => (
                  <div className="case__decision" key={decision.title}>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{decision.title}</h3>
                      <p>{decision.copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="gallery" aria-labelledby="gallery-title">
              <span className="mono-label">Screens</span>
              <h2
                id="gallery-title"
                className="case__chapter h3"
                style={{ marginBlock: "10px 20px" }}
              >
                The interface, in view
              </h2>
              <div className="case__gallery">
                {project.gallery.map((item, index) =>
                  item.kind === "mock" ? (
                    <StoreMock
                      key={`${item.variant}-${index}`}
                      variant={item.variant}
                      title={project.title}
                      caption={item.caption}
                    />
                  ) : (
                    <figure className="gallery-photo" key={item.src}>
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={1200}
                        height={800}
                        sizes="(max-width: 899px) 100vw, 50vw"
                      />
                      {item.caption ? (
                        <figcaption>{item.caption}</figcaption>
                      ) : null}
                    </figure>
                  ),
                )}
              </div>
            </section>

            {project.video ? (
              <figure className="case__video">
                <video
                  controls
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  poster={project.video.poster}
                >
                  <source src={project.video.src} />
                </video>
                <figcaption>Motion preview</figcaption>
              </figure>
            ) : null}

            {project.gif ? (
              <figure className="gallery-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.gif.src} alt={project.gif.alt} loading="lazy" />
              </figure>
            ) : null}
          </div>
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="case__next"
          data-transition
          aria-label={`Next project: ${next.title}`}
        >
          <div>
            <p className="case__next-label">Next project</p>
            <p className="case__next-title">{next.title}</p>
          </div>
          <span className="work-card__cta">
            Open case study
            <span aria-hidden="true">
              <ArrowUpRight />
            </span>
          </span>
        </Link>
      </div>
    </main>
  );
}
