// Small building blocks shared by the About, Team, Project Blog, Benefits and
// Contact pages. They produce the same markup as the approved pages
// (page hero, CTA band) so the new pages sit inside the existing design.
import Styles from "@/components/Styles";

export const STYLES = ["tokens", "base", "layout", "components", "header", "sections", "pages", "company", "footer", "motion"];

export const PageStyles = () => <Styles files={STYLES} />;

export const Icon = ({ name }: { name: string }) => (
  <svg aria-hidden="true">
    <use href={`#i-${name}`} />
  </svg>
);

type Crumb = { label: string; href?: string };

export function PageHero({
  word,
  crumbs,
  label,
  tagline,
  title,
  lead,
  compact = false,
  children,
  strip,
}: {
  word: string;
  crumbs: Crumb[];
  label: string;
  tagline?: string;
  title: string;
  lead: string;
  compact?: boolean;
  children?: React.ReactNode;
  strip?: React.ReactNode;
}) {
  return (
    <section className={`page-hero${compact ? " page-hero--compact" : ""} theme-dark`} aria-labelledby="page-title">
      <div className="page-hero__bg" aria-hidden="true" />
      <span className="page-hero__word" aria-hidden="true">
        {word}
      </span>
      <div className="container page-hero__inner">
        <div className="page-hero__content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/">Home</a>
              </li>
              {crumbs.map((c) =>
                c.href ? (
                  <li key={c.label}>
                    <a href={c.href}>{c.label}</a>
                  </li>
                ) : (
                  <li key={c.label} aria-current="page">
                    {c.label}
                  </li>
                ),
              )}
            </ol>
          </nav>
          <p className="page-hero__brand">
            <span className="sb sb--pink">{label}</span>
            {tagline && <span className="page-hero__tagline">{tagline}</span>}
          </p>
          <h1 id="page-title">{title}</h1>
          <p className="lead">{lead}</p>
          {children && <div className="btn-row">{children}</div>}
        </div>
      </div>
      {strip}
    </section>
  );
}

export function CtaBand({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}) {
  return (
    <section className="cta-band theme-dark" aria-labelledby="cta-title">
      <div className="container cta-band__inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="cta-title" className="cta-band__title">
            {title}
          </h2>
          <p className="lead">{lead}</p>
        </div>
        <div className="btn-row">
          <a className="btn btn--primary" href={primary.href}>
            {primary.label} <Icon name="arrow" />
          </a>
          <a className="btn btn--outline" href={secondary.href}>
            {secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
