import { CalculatorExperience } from "@/components/calculator/CalculatorExperience";
import { FAQSection } from "@/components/sections/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTAButton } from "@/components/ui/CTAButton";
import { DisclaimerNotice } from "@/components/ui/DisclaimerNotice";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { TrustMicroNote } from "@/components/ui/TrustMicroNote";
import { calculatorFaqs } from "@/content/faqs";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Solar Savings Calculator",
  description:
    "Use a transparent solar savings calculator to estimate recommended system size, monthly savings, annual production, payback period, and 20-year utility comparison.",
  path: "/solar-savings-calculator",
});

export default function SolarSavingsCalculatorPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: calculatorFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Solar Savings Calculator",
          url: `${siteConfig.url}/solar-savings-calculator`,
          description:
            "Estimate whether solar is worth it with transparent savings and payback assumptions.",
        }}
      />

      <SectionContainer className="pt-8 pb-6 md:pt-10 md:pb-8">
        <div className="max-w-4xl">
          <span className="inline-flex rounded-full border border-[var(--color-border-strong)] bg-white/70 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
            Main calculator page
          </span>
          <h1 className="font-display mt-5 text-[2.85rem] leading-[0.96] tracking-[-0.055em] text-[var(--color-ink)] sm:text-5xl md:mt-6 md:text-[4.6rem]">
            Solar Savings Calculator for homeowners comparing real tradeoffs.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--color-muted)] sm:text-lg md:mt-6 md:text-xl">
            Estimate your recommended system size, monthly savings, tax credit
            value, payback period, and long-term utility comparison in one
            place. The assumptions are visible by design.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CTAButton href="#calculator-form" className="w-full sm:w-auto">
              Jump to calculator
            </CTAButton>
            <CTAButton
              href="#estimate-results"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              View result area
            </CTAButton>
          </div>
          <TrustMicroNote className="mt-3 max-w-2xl">
            Quick estimate first, installer conversations later. Results are
            designed to be transparent and educational.
          </TrustMicroNote>
        </div>
      </SectionContainer>

      <SectionContainer className="pb-20 md:pb-24">
        <CalculatorExperience />
      </SectionContainer>

      <SectionContainer className="py-12 md:py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Fast inputs above the fold",
              description:
                "A homeowner can get to a first estimate with a single required input: monthly electric bill.",
            },
            {
              title: "Clear output hierarchy",
              description:
                "Savings, tax credit, payback, and long-term comparison are presented in plain language without burying the result.",
            },
            {
              title: "Future growth built in",
              description:
                "The architecture is ready for utility lookups, report generation, analytics events, and lead capture workflows.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="card-surface rounded-[1.8rem] p-6"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
                {item.title}
              </h2>
              <p className="mt-3 text-base leading-8 text-[var(--color-muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <FAQSection
        eyebrow="Calculator FAQ"
        title="Questions people ask when they want a grounded solar estimate."
        description="These answers are written for homeowners trying to understand the estimate, not for a sales script."
        items={calculatorFaqs}
      />

      <SectionContainer className="pb-16 md:pb-24">
        <div className="card-surface overflow-hidden rounded-[2rem] p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
                Future next step
              </span>
              <h2 className="font-display mt-4 text-4xl tracking-[-0.045em] text-[var(--color-ink)] md:text-5xl">
                Save your estimate, compare proposals, or request a real quote
                when you are ready.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
                This MVP is intentionally built to support future lead capture
                without turning the current experience into a gated funnel.
              </p>
            </div>
            <div className="rounded-[1.8rem] bg-[linear-gradient(145deg,#17362e_0%,#244b41_100%)] p-6 text-white">
              <p className="text-sm uppercase tracking-[0.16em] text-white/65">
                Coming next
              </p>
              <p className="mt-3 text-lg leading-8 text-white/85">
                Saved estimates, downloadable PDF reports, installer matching,
                and location-based solar landing pages.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <CTAButton href="/about">Learn more</CTAButton>
                <CTAButton href="/blog" variant="secondary">
                  Read the guides
                </CTAButton>
              </div>
              {/* TODO: Add optional lead capture and saved estimate flows once backend endpoints are available. */}
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer className="pb-20 md:pb-28">
        <DisclaimerNotice />
      </SectionContainer>
    </>
  );
}
