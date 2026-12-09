import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import { CtaBand, Icon, PageHero, PageStyles } from "@/components/company";
import { POSTS } from "@/data/company";

export const metadata: Metadata = {
  title: "Project Posts | ADDA",
  description:
    "Photographs and notes from ADDA's sites and factory, and the programmes shaping how we build: SPACE, the ICE Lab and LEAN & Green.",
};

export default function ProjectsPage() {
  const sitePosts = POSTS.filter((p) => p.category !== "Programme");
  const programmes = POSTS.filter((p) => p.category === "Programme");
  const [featured, ...rest] = sitePosts;
  return (
    <>
      <PageStyles />
      <main id="main">
        <PageHero
          word="Projects"
          crumbs={[{ label: "Project Posts" }]}
          label="Project Posts"
          tagline="From the site and the factory"
          title="How ADDA builds, in pictures and in practice."
          lead="Photographs and notes from our sites and factory, and the programmes shaping how we build."
          strip={
            <div className="hero__strip">
              <div className="container hero__strip-inner">
                <ul className="hero__words" role="list" aria-label="Post categories">
                  <li>On site</li>
                  <li>Factory</li>
                  <li>Programmes</li>
                </ul>
                <a className="link-arrow" href="#posts">
                  Latest posts <Icon name="arrow" />
                </a>
              </div>
            </div>
          }
        />

        <section className="section section--lg theme-dark" id="posts" aria-labelledby="posts-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">On site and in the factory</p>
                <h2 id="posts-title">Project posts</h2>
              </div>
            </div>
            <PostCard post={featured} featured />
            <ul className="post-grid" role="list">
              {rest.map((post) => (
                <li key={post.slug}>
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--lg theme-dark" id="programmes" aria-labelledby="programmes-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head__text">
                <p className="eyebrow eyebrow--ruled">How we work</p>
                <h2 id="programmes-title">Programmes</h2>
              </div>
            </div>
            <ul className="post-grid" role="list">
              {programmes.map((post) => (
                <li key={post.slug}>
                  <PostCard post={post} />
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
