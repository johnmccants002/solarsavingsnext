import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { getBlogPostBySlug, getBlogPosts } from "@/content/blog-posts";
import { absoluteUrl, createMetadata } from "@/lib/metadata";

export const dynamicParams = false;

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return createMetadata({
      title: "Post not found",
      path: `/blog/${slug}`,
    });
  }

  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.publishedAt,
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          author: {
            "@type": "Organization",
            name: "Solar Savings Calculator",
          },
          publisher: {
            "@type": "Organization",
            name: "Solar Savings Calculator",
          },
        }}
      />
      <SectionContainer className="py-14 md:py-20">
        <article className="mx-auto max-w-4xl">
          <Link
            href="/blog"
            className="focus-ring inline-flex rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] hover:bg-white"
          >
            Back to blog
          </Link>

          <div className="mt-8">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
              {post.heroKicker}
            </span>
            <h1 className="font-display mt-4 text-5xl leading-[1] tracking-[-0.055em] text-[var(--color-ink)] md:text-6xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-[var(--color-muted)]">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-[var(--color-muted)]">
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
              <span aria-hidden="true">•</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          <div className="prose-solar mt-12">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="card-surface mt-12 rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
              Next step
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
              Run your own estimate with the solar savings calculator.
            </h2>
            <p className="mt-3 text-base leading-8 text-[var(--color-muted)]">
              Use the calculator to compare bill savings, payback period,
              financing impact, and 20-year utility costs using your own home
              details.
            </p>
            <div className="mt-6">
              <CTAButton href="/solar-savings-calculator">
                Go to the calculator
              </CTAButton>
            </div>
          </div>
        </article>
      </SectionContainer>
    </>
  );
}
