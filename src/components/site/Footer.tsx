import { ArrowUp, ArrowUpRight } from "lucide-react";
import { brand } from "@/config";
import { HashLink } from "./HashLink";

export function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="wrap">
        <p className="footer__mark" aria-hidden="true">
          SusAim
        </p>
        <div className="footer__meta">
          <span>
            © {new Date().getFullYear()} {brand.name} — {brand.role}
          </span>
          {brand.location ? <span>{brand.location}</span> : null}
          <span>{brand.availability}</span>
          <div className="footer__links">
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
            <HashLink href="#top">
              Back to top
              <ArrowUp aria-hidden="true" />
            </HashLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
