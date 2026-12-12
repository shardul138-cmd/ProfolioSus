import { ArrowUpRight } from "lucide-react";
import { services } from "@/config";
import { Rich } from "../RichText";
import { HashLink } from "../HashLink";

export function Services() {
  return (
    <section
      className="section services"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow" data-anim>
            {services.label}
          </p>
          <div className="section-head__row">
            <h2 className="section-head__title" id="services-title">
              <span className="line-mask">
                <span>
                  <Rich text={services.title} />
                </span>
              </span>
            </h2>
            <p className="section-head__note" data-anim>
              {services.note}
            </p>
          </div>
        </div>

        <div className="services__list">
          {services.items.map((item, index) => (
            <div className="service" key={item.name} data-anim>
              <span className="service__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="service__name">{item.name}</h3>
              <div>
                <p className="service__copy">{item.copy}</p>
                <div className="service__tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="services__foot">
          <span>Scoped per project — no packages</span>
          <HashLink href="#contact" className="link-underline">
            Talk about your project
            <ArrowUpRight aria-hidden="true" />
          </HashLink>
        </div>
      </div>
    </section>
  );
}
