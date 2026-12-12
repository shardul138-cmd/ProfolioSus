import { experiments } from "@/config";

const studies = [
  {
    art: "type",
    name: "Kinetic type",
    meta: "Study 01 — variable serif",
    content: (
      <>
        <b>Aa</b>
        <div className="study__marquee" aria-hidden="true">
          <span>weight · width · pace · weight · width · pace ·</span>
          <span>weight · width · pace · weight · width · pace ·</span>
        </div>
      </>
    ),
  },
  {
    art: "chrome",
    name: "Chrome response",
    meta: "Study 02 — WebGL",
    content: <i />,
  },
  {
    art: "grid",
    name: "Twelve columns",
    meta: "Study 03 — layout",
    content: <i />,
  },
  {
    art: "cursor",
    name: "Magnetic cursor",
    meta: "Study 04 — pointer",
    content: (
      <>
        <i />
        <i />
      </>
    ),
  },
  {
    art: "curve",
    name: "Signature easing",
    meta: "Study 05 — timing",
    content: (
      <svg viewBox="0 0 200 120" aria-hidden="true">
        <path d="M4 116 C 60 116, 96 8, 196 8" />
      </svg>
    ),
  },
] as const;

export function Notes() {
  return (
    <section className="section notes" aria-labelledby="notes-title">
      <div className="wrap">
        <div className="notes__head">
          <div>
            <p className="eyebrow" data-anim>
              {experiments.label}
            </p>
            <h2 className="notes__title" id="notes-title" data-anim>
              {experiments.title}
            </h2>
          </div>
          <p className="notes__note" data-anim>
            {experiments.note}
          </p>
        </div>
      </div>

      <div className="wrap">
        <div
          className="rail"
          role="region"
          aria-label="Design studies"
          tabIndex={0}
        >
          {studies.map((study) => (
            <article className="study" key={study.name}>
              <div
                className={`study__art study__art--${study.art}`}
                aria-hidden="true"
              >
                {study.content}
              </div>
              <div className="study__foot">
                <span className="study__name">{study.name}</span>
                <span>{study.meta}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
