type ComparisonCardProps = {
  title: string;
  monthly: string;
  longTerm: string;
  detail: string;
  emphasis?: "default" | "accent";
};

export function ComparisonCard({
  title,
  monthly,
  longTerm,
  detail,
  emphasis = "default",
}: ComparisonCardProps) {
  return (
    <div
      className={
        emphasis === "accent"
          ? "rounded-[1.6rem] border border-[rgba(216,139,34,0.28)] bg-[linear-gradient(180deg,rgba(243,191,85,0.16),rgba(255,255,255,0.95))] p-6 shadow-sm"
          : "rounded-[1.6rem] border border-[var(--color-border)] bg-white p-6 shadow-sm"
      }
    >
      <h3 className="text-xl font-semibold tracking-tight text-[var(--color-ink)]">
        {title}
      </h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-sm text-[var(--color-muted)]">Estimated monthly cost</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
            {monthly}
          </p>
        </div>
        <div>
          <p className="text-sm text-[var(--color-muted)]">Estimated 20-year cost</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
            {longTerm}
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">{detail}</p>
    </div>
  );
}
