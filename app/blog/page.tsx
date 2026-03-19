import { BlogCard } from "@/components/ui/BlogCard";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { getBlogPosts } from "@/content/blog-posts";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Read practical guides on solar savings, payback, financing, and whether solar is worth it for your home.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const posts = getBlogPosts();

  return (
    <SectionContainer className="py-14 md:py-20">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
            Blog
          </span>
          <h1 className="font-display mt-4 text-5xl tracking-[-0.05em] text-[var(--color-ink)] md:text-6xl">
            Useful solar guides for homeowners who want the numbers to make
            sense.
          </h1>
          <p className="mt-5 text-lg leading-8 text-[var(--color-muted)]">
            Short, practical articles on solar savings, payback, and financing.
            Start with the calculator, then use these guides to understand what
            to do with the result.
          </p>
        </div>
        <CTAButton href="/solar-savings-calculator">
          Open the calculator
        </CTAButton>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </SectionContainer>
  );
}
