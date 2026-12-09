import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Pic from "@/components/Pic";
import PostCard from "@/components/PostCard";
import { CtaBand, Icon, PageHero, PageStyles } from "@/components/company";
import { POSTS, getPost, img } from "@/data/company";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: `${post.title} | ADDA`, description: post.excerpt };
}

const STATUS = { planned: "Planned", pilot: "Pilot", operational: "Operational" } as const;

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const index = POSTS.findIndex((p) => p.slug === post.slug);
  const more = [1, 2, 3].map((n) => POSTS[(index + n) % POSTS.length]);
  const [lead, ...others] = post.gallery;

  return (
    <>
      <PageStyles />
      <main id="main">
        <PageHero
          compact
          word="Blog"
          crumbs={[{ label: "Project Posts", href: "/projects/" }, { label: post.title }]}
          label="Project Posts"
          tagline={post.category}
          title={post.title}
          lead={post.lead}
        >
          {post.status && <span className={`status status--${post.status}`}>{STATUS[post.status]}</span>}
        </PageHero>

        <section className="section section--lg theme-dark" aria-label="Post">
          <div className="container detail__grid">
            <div className="detail__main">
              <figure className="post-figure">
                <Pic image={img(lead)} sizes="(min-width: 1000px) 60vw, 100vw" eager />
                <figcaption>{img(lead).alt}</figcaption>
              </figure>

              {post.blocks.map((block) => (
                <section className="detail-block" key={block.heading}>
                  <h2>{block.heading}</h2>
                  {block.paragraphs?.map((t, i) => (
                    <p key={i}>{t}</p>
                  ))}
                  {block.items && (
                    <dl className="post-items">
                      {block.items.map(([term, text]) => (
                        <div key={term}>
                          <dt>{term}</dt>
                          <dd>{text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>
              ))}

              {others.length > 0 && (
                <section className="detail-block" aria-labelledby="photos-title">
                  <h2 id="photos-title">More photographs</h2>
                  <ul className="post-gallery" role="list">
                    {others.map((name) => (
                      <li key={name}>
                        <figure>
                          <Pic image={img(name)} sizes="(min-width: 1000px) 30vw, (min-width: 600px) 50vw, 100vw" />
                          <figcaption>{img(name).alt}</figcaption>
                        </figure>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="facts" aria-label="Key facts">
              <p className="eyebrow">Key facts</p>
              <dl className="summary-list">
                {post.facts.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {post.source && (
                <p className="notice">
                  <Icon name="info" />
                  Source: {post.source}.
                </p>
              )}
              <div className="btn-row">
                <a className="btn btn--primary btn--sm" href="/contact/">
                  Talk to us
                </a>
                <a className="btn btn--outline btn--sm" href="/projects/">
                  All project posts
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="section section--lg theme-dark" aria-labelledby="more-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">Keep reading</p>
                <h2 id="more-title">More project posts</h2>
              </div>
            </div>
            <ul className="post-grid" role="list">
              {more.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBand
          eyebrow="Your project next"
          title="Have a project in mind?"
          lead="Speak to our team about your development, specification or future home."
          primary={{ label: "Contact us", href: "/contact/" }}
          secondary={{ label: "Benefits of ADDA", href: "/benefits/" }}
        />
      </main>
    </>
  );
}
