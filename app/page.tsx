import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { BlogCard } from "@/components/ui/BlogCard";
import { CTAButton } from "@/components/ui/CTAButton";
import { DisclaimerNotice } from "@/components/ui/DisclaimerNotice";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { JsonLd } from "@/components/seo/JsonLd";
import { calculatorFaqs, homeFaqs } from "@/content/faqs";
import { blogPosts } from "@/content/blog-posts";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Solar Savings Calculator for Homeowners",
  description:
    "Estimate monthly solar savings, payback period, tax credit value, and long-term utility cost reduction with a grounded solar savings calculator.",
  path: "/",
});

const trustPoints = [
  {
    title: "Grounded assumptions",
    description:
      "Every estimate shows the usage, production, and financing assumptions behind the result so you can pressure-test the numbers.",
  },
  {
    title: "Built for early-stage research",
    description:
      "Start with your electric bill, not your phone number. This tool is designed to help you get oriented before you speak with anyone.",
  },
  {
    title: "Ready for real next steps",
    description:
      "The experience is structured for future saved estimates, downloadable reports, and installer comparisons without changing the core calculator flow.",
  },
];

const inputHighlights = [
  "Monthly electric bill and optional monthly usage",
  "Utility rate, location, and projected annual utility inflation",
  "Roof shading and sun exposure to shape production",
  "Cash versus loan assumptions for an apples-to-apples view",
];

const outputHighlights = [
  "Estimated recommended system size",
  "Estimated monthly and annual savings",
  "Federal tax credit impact and net cost",
  "Projected payback period and 20-year savings",
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          url: siteConfig.url,
          description: siteConfig.description,
          potentialAction: {
            "@type": "SearchAction",
            target: `${siteConfig.url}/blog?query={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [...homeFaqs, ...calculatorFaqs].map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
      <HeroSection />

      <SectionContainer className="pt-8 md:pt-12">
        <div className="grid gap-5 md:grid-cols-3">
          {trustPoints.map((point) => (
            <div
              key={point.title}
              className="card-surface rounded-[2rem] p-6 md:p-7"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-strong)]">
                Why homeowners use it
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
                {point.title}
              </h2>
              <p className="mt-3 text-base leading-8 text-[var(--color-muted)]">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <TrustSection />

      <SectionContainer className="section-grid py-20 md:py-28">
        <div className="relative grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="card-surface rounded-[2rem] p-8 md:p-10">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
              How the estimate works
            </span>
            <h2 className="font-display mt-4 text-4xl leading-tight tracking-[-0.04em] text-[var(--color-ink)] md:text-5xl">
              Start simple, then layer in the details that matter.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
              The calculator is designed to deliver a fast baseline from a few
              simple inputs, then become more precise as you add usage,
              financing, and roof details.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {inputHighlights.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-[var(--color-border)] bg-white/75 p-5"
                >
                  <p className="text-sm leading-7 text-[var(--color-muted)]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface-strong rounded-[2rem] p-8 md:p-10">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-forest)]">
              Key outputs
            </span>
            <div className="mt-6 space-y-4">
              {outputHighlights.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-5"
                >
                  <p className="text-base font-medium leading-7 text-[var(--color-ink)]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[1.5rem] bg-[linear-gradient(135deg,#123229_0%,#21483f_100%)] p-6 text-white shadow-[var(--shadow-glow)]">
              <p className="text-sm uppercase tracking-[0.16em] text-white/70">
                Best next step
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-tight">
                Use the calculator before you shop quotes.
              </p>
              <p className="mt-3 text-sm leading-7 text-white/80">
                A clearer baseline makes every installer proposal easier to
                evaluate.
              </p>
              <CTAButton
                href="/solar-savings-calculator"
                className="mt-5 inline-flex"
              >
                Open the full calculator
              </CTAButton>
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer className="py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
              Calculator preview
            </span>
            <h2 className="font-display mt-4 text-4xl tracking-[-0.04em] text-[var(--color-ink)] md:text-5xl">
              See savings in minutes, not after three sales calls.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
              Our main calculator page is built for SEO and conversion: fast
              inputs above the fold, transparent methodology, and an easy path
              to future report downloads or installer outreach.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CTAButton href="/solar-savings-calculator">
                Start estimating savings
              </CTAButton>
              <CTAButton href="/about" variant="secondary">
                Learn about the tool
              </CTAButton>
            </div>
          </div>

          <div className="card-surface overflow-hidden rounded-[2rem]">
            <div className="border-b border-[var(--color-border)] bg-white/70 px-6 py-4">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                Example homeowner snapshot
              </p>
            </div>
            <div className="grid gap-4 p-6 md:grid-cols-2">
              {[
                ["Monthly savings", "$91"],
                ["Estimated payback", "8.6 years"],
                ["20-year savings", "$31,800"],
                ["Tax credit", "$7,140"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-[1.4rem] border border-[var(--color-border)] bg-white p-5"
                >
                  <p className="text-sm text-[var(--color-muted)]">{label}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--color-border)] bg-[var(--color-surface-muted)] px-6 py-4 text-sm leading-7 text-[var(--color-muted)]">
              Example preview based on average sun exposure, moderate shading,
              and a utility rate of $0.18 per kWh.
            </div>
          </div>
        </div>
      </SectionContainer>

      <FAQSection
        eyebrow="Common questions"
        title="Answers homeowners usually want before they trust a solar estimate."
        description="We keep the copy plainspoken on purpose. The goal is to help you understand what the model is doing, where it is conservative, and when it is time to get a real quote."
        items={homeFaqs}
      />

      <SectionContainer className="py-16 md:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
              Learn more
            </span>
            <h2 className="font-display mt-4 text-4xl tracking-[-0.04em] text-[var(--color-ink)] md:text-5xl">
              Practical guides for solar savings, payback, and financing.
            </h2>
          </div>
          <CTAButton href="/blog" variant="secondary">
            Browse the blog
          </CTAButton>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="pb-20 md:pb-28">
        <DisclaimerNotice />
      </SectionContainer>
    </>
  );
}
