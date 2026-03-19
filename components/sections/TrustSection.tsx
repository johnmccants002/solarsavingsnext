import { SectionContainer } from "@/components/ui/SectionContainer";

const items = [
  {
    title: "Transparent inputs",
    description:
      "You can estimate from a monthly bill alone, then refine the model with utility rates, roof shading, system size, and financing inputs.",
  },
  {
    title: "Trust-building outputs",
    description:
      "See the numbers homeowners care about most: monthly savings, annual savings, tax credit value, payback period, and 20-year comparison.",
  },
  {
    title: "Built for future growth",
    description:
      "The structure is ready for utility data lookups, saved scenarios, PDF reports, and location-based landing pages.",
  },
];

export function TrustSection() {
  return (
    <SectionContainer className="py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
            Why people trust the tool
          </span>
          <h2 className="font-display mt-4 text-4xl tracking-[-0.045em] text-[var(--color-ink)] md:text-5xl">
            Designed to feel credible before it ever asks for a next step.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
            Premium design matters, but trust really comes from transparent
            assumptions, restrained copy, and a calculator that does not try to
            hide the math.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="card-surface rounded-[1.8rem] p-6 md:min-h-[15rem]"
            >
              <h3 className="text-xl font-semibold tracking-tight text-[var(--color-ink)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
