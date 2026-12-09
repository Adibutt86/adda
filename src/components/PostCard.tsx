import Pic from "@/components/Pic";
import { Icon } from "@/components/company";
import { img, type Post } from "@/data/company";

const STATUS = { planned: "Planned", pilot: "Pilot", operational: "Operational" } as const;

export default function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={`post-card${featured ? " post-card--featured" : ""}`}>
      <a className="post-card__media" href={`/projects/${post.slug}/`} tabIndex={-1} aria-hidden="true">
        <Pic
          image={img(post.hero)}
          sizes={featured ? "(min-width: 900px) 58vw, 100vw" : "(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw"}
          eager={featured}
        />
      </a>
      <div className="post-card__body">
        <p className="post-card__meta">
          <span className="chip">{post.category}</span>
          {post.status && <span className={`status status--${post.status}`}>{STATUS[post.status]}</span>}
        </p>
        <h3>
          <a href={`/projects/${post.slug}/`}>{post.title}</a>
        </h3>
        <p>{post.excerpt}</p>
        <a className="link-arrow" href={`/projects/${post.slug}/`} aria-label={`Read the post: ${post.title}`}>
          Read the post <Icon name="arrow" />
        </a>
      </div>
    </article>
  );
}
