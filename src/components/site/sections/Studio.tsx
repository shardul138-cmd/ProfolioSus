import { Fragment } from "react";
import Image from "next/image";
import { about } from "@/config";
import { Rich } from "../RichText";

const quote = {
  plain:
    "The work is not the animation. It is the moment the animation stops and the product is still there,",
  accent: "exactly where you expected it.",
};

export function Studio() {
  const words = quote.plain.split(" ");

  return (
    <>
      <section className="section studio" id="studio" aria-labelledby="studio-title">
        <div className="wrap">
          <div className="studio__head">
            <p className="eyebrow" data-anim>
              {about.label}
            </p>
            <h2 className="studio__title" id="studio-title">
              {about.title.map((line) => (
                <span className="line-mask" key={line}>
                  <span>
                    <Rich text={line} />
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div className="studio__body">
            <figure className="studio__figure" data-anim>
              <Image
                src="/generated/studio-desk.jpg"
                alt="A designer's desk in low light, with a sketchbook and a faint crimson glow from an off-screen display"
                width={1280}
                height={720}
                sizes="(max-width: 899px) 100vw, 48vw"
              />
              <figcaption className="studio__caption">
                <span>{about.caption}</span>
                <span aria-hidden="true">01 / Studio</span>
              </figcaption>
            </figure>

            <div className="studio__col">
              <p className="studio__lead" data-anim>
                {about.lead}
              </p>

              <ol className="philosophy">
                {about.philosophy.map((item, index) => (
                  <li key={item.title} data-anim>
                    <span className="philosophy__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="philosophy__title">{item.title}</h3>
                      <p className="philosophy__copy">{item.copy}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="quote-band" aria-label="Working principle">
        <div className="wrap quote-band__inner">
          <p>
            <span aria-hidden="true">&ldquo;</span>
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span data-w>{word}</span>{" "}
              </Fragment>
            ))}
            <span className="quote-accent">{quote.accent}</span>
            <span aria-hidden="true">&rdquo;</span>
          </p>
          <div className="quote-band__foot">
            <span>Working principle</span>
            <span>SusAim — no effect without a reason</span>
          </div>
        </div>
      </section>
    </>
  );
}
