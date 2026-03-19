import Link from "next/link";
import type { BlogPost } from "@/types/blog";

type BlogCardProps = {
  post: BlogPost;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="card-surface rounded-[2rem] p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-strong)]">
        {post.heroKicker}
      </p>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
        {post.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
        {post.excerpt}
      </p>
      <div className="mt-5 flex items-center gap-3 text-sm text-[var(--color-muted)]">
        <span>{post.readTime}</span>
        <span aria-hidden="true">•</span>
        <time dateTime={post.publishedAt}>
          {new Date(post.publishedAt).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
      <Link
        href={`/blog/${post.slug}`}
        className="focus-ring mt-6 inline-flex rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-white"
      >
        Read article
      </Link>
    </article>
  );
}
