import Link from "next/link";

export function DisclaimerNotice() {
  return (
    <div className="card-surface rounded-[2rem] p-6 md:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
        Important note
      </p>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
        This tool is educational, not a binding solar quote.
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-8 text-[var(--color-muted)]">
        Real pricing and solar production vary with roof geometry, equipment,
        utility billing rules, installer design choices, financing terms, and
        local regulations. Review our full{" "}
        <Link
          href="/disclaimer"
          className="font-medium text-[var(--color-accent-strong)] underline underline-offset-4"
        >
          disclaimer
        </Link>{" "}
        before using any estimate to make a purchase decision.
      </p>
    </div>
  );
}
