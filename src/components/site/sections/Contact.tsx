import { ArrowUpRight } from "lucide-react";
import { brand, contact } from "@/config";
import { Rich } from "../RichText";
import { DiscordCard } from "../DiscordCard";

export function Contact() {
  return (
    <section
      className="section contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap contact__inner">
        <div>
          <p className="eyebrow" data-anim>
            {contact.label}
          </p>
          <h2 className="contact__title" id="contact-title">
            {contact.lines.map((line) => (
              <span className="line-mask" key={line}>
                <span>
                  <Rich text={line} />
                </span>
              </span>
            ))}
          </h2>
          <p className="contact__note" data-anim>
            {contact.note}
          </p>
        </div>

        <div className="contact__aside" data-anim>
          <DiscordCard />

          {brand.email ? (
            <a className="btn" href={`mailto:${brand.email}`}>
              {brand.email}
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}

          {brand.socials.length ? (
            <div className="contact__socials">
              {brand.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {social.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}

          <p className="contact__hint">
            All contact details live in <code>src/config.ts</code>. Nothing on
            this page is invented.
          </p>
        </div>
      </div>
    </section>
  );
}
