// Shared layout for product, design, innovation, case-study and article pages
// (port of tools/build_details.py). Values starting with "[" are content the
// client has still to supply and are shown as a pending tag.
import type { Detail } from "@/lib/details";
import Styles from "@/components/Styles";
import DetailDrawing from "@/components/DetailDrawing";

const STATUS: Record<string, string> = { planned: "Planned", pilot: "Pilot", operational: "Operational" };
const STYLES = ["tokens", "base", "layout", "components", "header", "sections", "pages", "footer", "motion"];

const Icon = ({ name }: { name: string }) => (
  <svg aria-hidden="true">
    <use href={`#i-${name}`} />
  </svg>
);

const Value = ({ text }: { text: string }) =>
  text.startsWith("[") ? <span className="pending-tag">{text}</span> : text;

const Status = ({ value }: { value: string }) => <span className={`status status--${value}`}>{STATUS[value]}</span>;

function Visual({ visual }: { visual: Detail["visual"] }) {
  if (visual.kind === "svg") {
    return (
      <figure className="gallery gallery--single" style={{ margin: 0 }}>
        <div className="product-card__visual" data-motion="">
          <DetailDrawing name={visual.name!} />
        </div>
        <figcaption className="notice">
          <Icon name="info" />
          {visual.caption}
        </figcaption>
      </figure>
    );
  }
  return (
    <div className={visual.single ? "gallery gallery--single" : "gallery"} aria-label="Gallery – images to be supplied">
      {visual.labels!.map((label, i) => (
        <div className="img-placeholder" key={i}>
          <span className="pending-tag">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Block({ block }: { block: Detail["blocks"][number] }) {
  return (
    <section className="detail-block">
      <h2>{block.heading}</h2>
      {block.paragraphs?.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {block.items && (
        <ul className="feature-list" role="list">
          {block.items.map(([label, tag]) => (
            <li key={label}>
              {label} {tag in STATUS ? <Status value={tag} /> : <Value text={tag} />}
            </li>
          ))}
        </ul>
      )}
      {block.testimonial && (
        <figure className="testimonial">
          <img
            src="/assets/img/brand/adda-smile.webp"
            width="184"
            height="170"
            loading="lazy"
            alt="ADDA customer satisfaction signature"
          />
          <div>
            <blockquote>
              <p>[Approved customer testimonial]</p>
            </blockquote>
            <figcaption className="text-muted">[Name, role, company – with permission]</figcaption>
          </div>
        </figure>
      )}
      {block.pending && <span className="pending-tag">{block.pending}</span>}
    </section>
  );
}

export default function DetailPage({ page }: { page: Detail }) {
  const { section, related, cta } = page;

  return (
    <>
      <Styles files={STYLES} />
      <main id="main">
        <section
          className={`page-hero page-hero--compact${section.colour === "gold" ? " page-hero--gold" : ""} theme-dark`}
          aria-labelledby="page-title"
        >
          <div className="page-hero__bg" aria-hidden="true" />
          <span className="page-hero__word" aria-hidden="true">
            {section.word}
          </span>
          <div className="container page-hero__inner">
            <div className="page-hero__content">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li>
                    <a href={section.href}>{section.name}</a>
                  </li>
                  <li aria-current="page">{page.title}</li>
                </ol>
              </nav>
              <p className="page-hero__brand">
                <span className={`sb sb--${section.colour}`}>{section.name}</span>
                <span className="page-hero__tagline">{page.type_label}</span>
              </p>
              <h1 id="page-title">{page.title}</h1>
              <p className="lead">
                <Value text={page.lead} />
              </p>
              <div className="detail-hero__meta">
                {page.status && <Status value={page.status} />}
                {page.chips?.map((chip) => (
                  <span className="chip" key={chip}>
                    {chip}
                  </span>
                ))}
              </div>
              {page.template_preview && (
                <p className="template-note">
                  <Icon name="info" />
                  <span>
                    <strong>Template preview.</strong>
                    {` This page shows the layout for a ${page.type_label.toLowerCase()}. All content is placeholder – [CLIENT INPUT REQUIRED].`}
                  </span>
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="section section--lg theme-dark" aria-label="Details">
          <div className="container detail__grid">
            <div className="detail__main">
              <Visual visual={page.visual} />
              {page.blocks.map((block) => (
                <Block block={block} key={block.heading} />
              ))}
            </div>
            <aside className="facts" aria-label="Key facts">
              <p className="eyebrow">Key facts</p>
              <dl className="summary-list">
                {page.facts.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>
                      <Value text={value} />
                    </dd>
                  </div>
                ))}
              </dl>
              {page.facts_note && (
                <p className="notice">
                  <Icon name="info" />
                  {page.facts_note}
                </p>
              )}
              <div className="btn-row">
                {page.actions.map((action) => (
                  <a
                    className={`btn btn--${action.style === "primary" ? "primary" : "outline"} btn--sm`}
                    href={action.href}
                    key={action.label}
                  >
                    {action.label}
                  </a>
                ))}
              </div>
              {page.copy_link && (
                <button className="calc__link" type="button" data-copy-link="">
                  Copy link to this story
                </button>
              )}
            </aside>
          </div>
        </section>

        <section className="section section--lg theme-dark" aria-labelledby="related-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">{related.eyebrow}</p>
                <h2 id="related-title">{related.title}</h2>
              </div>
            </div>
            <ul className="subbrand-grid subbrand-grid--3" role="list">
              {related.items.map((item, i) => (
                <li key={item.href}>
                  <a
                    className={`subbrand-tile${item.colour === "gold" ? " subbrand-tile--gold" : ""}`}
                    href={item.href}
                  >
                    <span className="subbrand-tile__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`subbrand-tile__name sb sb--${item.colour}`}>
                      <small>{item.small}</small>
                      {item.title}
                    </span>
                    <span className="subbrand-tile__tag">{item.text}</span>
                    <Icon name="arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cta-band theme-dark" aria-labelledby="cta-title">
          <div className="container cta-band__inner">
            <div>
              <p className="eyebrow">{cta.eyebrow}</p>
              <h2 id="cta-title" className="cta-band__title">
                {cta.title}
              </h2>
              <p className="lead">{cta.lead}</p>
            </div>
            <div className="btn-row">
              <a className="btn btn--primary" href={cta.primary.href}>
                {cta.primary.label} <Icon name="arrow" />
              </a>
              <a className="btn btn--outline" href={cta.secondary.href}>
                {cta.secondary.label}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
