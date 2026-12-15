import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./InnerPage.css";

export default function InnerPage({
  number,
  eyebrow,
  title,
  accent,
  description,
  sections = [],
  ctaTitle = "Have a project in mind?",
  ctaText = "Let's discuss how we can turn your idea into something meaningful.",
  ctaUrl = "/contact",
  ctaLabel = "Get in Touch",
}) {
  const isExternal = /^https?:\/\//i.test(ctaUrl);

  const CTA = ({ children }) =>
    isExternal ? (
      <a
        href={ctaUrl}
        className="button-primary"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ) : (
      <Link to={ctaUrl} className="button-primary">
        {children}
      </Link>
    );

  return (
    <div className="inner-page">
      <section className="inner-hero">
        <div className="inner-hero-grid" />
        <div className="inner-hero-content">
          <div className="section-kicker">
            <span>{number}</span> — {eyebrow}
          </div>
          <h1>{title}<br /><span>{accent}</span></h1>
          <p>{description}</p>
          <CTA>
            {isExternal ? "Apply Now" : "Let's Talk"} <ArrowUpRight size={18} />
          </CTA>
        </div>
        <span className="inner-hero-index">{number} / VEXORA</span>
      </section>

      <section className="inner-content section-shell">
        {sections.map((section, index) => (
          <article className="inner-content-card" key={section.title}>
            <span className="inner-card-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
              {section.linkUrl && (
                <a
                  href={section.linkUrl}
                  className="inner-contact-link"
                  target={section.linkTarget}
                  rel={section.linkTarget === "_blank" ? "noopener noreferrer" : undefined}
                >
                  {section.linkLabel || "Contact Us"} <ArrowUpRight size={16} />
                </a>
              )}
              {section.items?.length > 0 && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}><ArrowRight size={14} /> {item}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="inner-cta">
        <div className="section-kicker">LET'S MOVE FORWARD</div>
        <h2>{ctaTitle}</h2>
        <p>{ctaText}</p>
        <CTA>
          {ctaLabel} <ArrowUpRight size={18} />
        </CTA>
      </section>
    </div>
  );
}

