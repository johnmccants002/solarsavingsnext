import { SectionContainer } from "@/components/ui/SectionContainer";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: FAQItem[];
};

export function FAQSection({
  eyebrow,
  title,
  description,
  items,
}: FAQSectionProps) {
  return (
    <SectionContainer className="py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
            {eyebrow}
          </span>
          <h2 className="font-display mt-4 text-4xl tracking-[-0.04em] text-[var(--color-ink)] md:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
            {description}
          </p>
        </div>
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.question}
              className="card-surface rounded-[1.6rem] p-6"
            >
              <h3 className="text-xl font-semibold tracking-tight text-[var(--color-ink)]">
                {item.question}
              </h3>
              <p className="mt-3 text-base leading-8 text-[var(--color-muted)]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
