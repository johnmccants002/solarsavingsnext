import { CTAButton } from "@/components/ui/CTAButton";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { TrustMicroNote } from "@/components/ui/TrustMicroNote";

export function HeroSection() {
  return (
    <SectionContainer className="pt-8 pb-16 md:pt-12 md:pb-22">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="animate-fade-up-soft">
          <span className="inline-flex rounded-full border border-[var(--color-border-strong)] bg-white/70 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
            Estimate whether solar is worth it
          </span>
          <h1 className="font-display mt-5 max-w-4xl text-[2.95rem] leading-[0.96] tracking-[-0.055em] text-[var(--color-ink)] sm:text-5xl md:mt-6 md:text-7xl">
            A solar savings calculator built for homeowners, not lead funnels.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg md:mt-6 md:text-xl">
            Enter a few simple details and get a grounded estimate for monthly
            savings, payback period, tax credit value, and long-term cost
            impact. Clear assumptions included.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <CTAButton
              href="/solar-savings-calculator"
              className="w-full justify-center sm:w-auto"
            >
              Start the calculator
            </CTAButton>
            <CTAButton
              href="#how-it-works"
              variant="secondary"
              className="w-full justify-center sm:w-auto"
            >
              Learn how it works
            </CTAButton>
          </div>
          <TrustMicroNote className="mt-3 max-w-xl">
            Free educational estimate. No phone number required, and results
            are illustrative rather than a binding quote.
          </TrustMicroNote>
          <div className="mt-8 flex flex-col gap-3 text-sm text-[var(--color-muted)] sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-6">
            <span>No phone number required</span>
            <span>Transparent methodology</span>
            <span>Cash and loan comparison</span>
          </div>
        </div>

        <div className="card-surface animate-fade-up-soft-delay-1 relative overflow-hidden rounded-[2rem] p-5 sm:p-6 md:rounded-[2.2rem] md:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-6 top-0 h-40 rounded-full bg-[radial-gradient(circle,rgba(243,191,85,0.38),transparent_64%)] blur-3xl"
          />
          <div className="relative">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Monthly savings", "$84"],
                ["20-year savings", "$29,400"],
                ["Payback estimate", "8.9 yrs"],
                ["Federal credit", "$6,870"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-[1.5rem] border border-[var(--color-border)] bg-white p-5"
                >
                  <p className="text-sm text-[var(--color-muted)]">{label}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div
              id="how-it-works"
              className="mt-5 rounded-[1.6rem] bg-[linear-gradient(145deg,#17362e_0%,#244b41_100%)] p-6 text-white"
            >
              <p className="text-sm uppercase tracking-[0.18em] text-white/65">
                Trustworthy by design
              </p>
              <p className="mt-3 text-xl font-semibold tracking-tight">
                The result explains what drove it.
              </p>
              <p className="mt-3 text-sm leading-7 text-white/82">
                We show the production, rate, and cost assumptions behind the
                estimate so you can judge whether the output feels realistic for
                your home.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
