import { SectionContainer } from "@/components/ui/SectionContainer";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Disclaimer",
  description:
    "Read the Solar Savings Calculator disclaimer and understand how estimate inputs and assumptions affect results.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <SectionContainer className="py-14 md:py-20">
      <div className="max-w-4xl">
        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
          Disclaimer
        </span>
        <h1 className="font-display mt-4 text-5xl tracking-[-0.05em] text-[var(--color-ink)] md:text-6xl">
          Estimates are illustrative only and should not be treated as a quote.
        </h1>
        <div className="prose-solar mt-8 space-y-6 text-lg">
          <p>
            Solar Savings Calculator provides educational estimates only. The
            outputs are not a binding quote, financing offer, engineering
            design, or guarantee of performance or savings.
          </p>
          <p>
            Actual results vary based on utility pricing, electricity usage,
            roof condition, shading, system design, product selection,
            installer pricing, financing structure, available incentives,
            interconnection requirements, local building rules, and other
            site-specific considerations.
          </p>
          <p>
            Any tax credit or incentive values shown are illustrative. Users
            should confirm current eligibility and program requirements with a
            qualified tax advisor, installer, or relevant public agency.
          </p>
          <p>
            Before making a purchase decision, consult a licensed solar
            professional for a detailed proposal and verify assumptions against
            your actual utility bill, roof characteristics, and financing terms.
          </p>
        </div>
      </div>
    </SectionContainer>
  );
}
