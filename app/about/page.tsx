import { SectionContainer } from "@/components/ui/SectionContainer";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "About",
  description:
    "Learn why Solar Savings Calculator exists and how it helps homeowners evaluate solar before requesting quotes.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <SectionContainer className="py-14 md:py-20">
      <div className="max-w-4xl">
        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
          About the tool
        </span>
        <h1 className="font-display mt-4 text-5xl tracking-[-0.05em] text-[var(--color-ink)] md:text-6xl">
          Built to help homeowners get oriented before they get pitched.
        </h1>
        <div className="prose-solar mt-8 space-y-6 text-lg">
          <p>
            Solar Savings Calculator exists to give homeowners a calmer starting
            point. Instead of turning the first interaction into a lead form, we
            focus on a grounded estimate that explains what inputs drive the
            result.
          </p>
          <p>
            The tool is educational and illustrative. It helps estimate whether
            solar might be worth exploring by combining utility costs, production
            assumptions, system sizing, and financing inputs in a transparent
            way.
          </p>
          <p>
            Real pricing and real production vary by installer, utility,
            financing structure, roof condition, equipment quality, net metering
            rules, and location. That is why we treat this as a decision-support
            tool rather than a substitute for a site-specific proposal.
          </p>
          <p>
            The product architecture is intentionally future-ready. It is set up
            to support utility API integrations, location-based rate lookup,
            proposal comparisons, saved estimates, downloadable reports, and
            optional installer matching as the platform evolves.
          </p>
        </div>
      </div>
    </SectionContainer>
  );
}
