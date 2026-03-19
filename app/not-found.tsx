import Link from "next/link";
import { SectionContainer } from "@/components/ui/SectionContainer";

export default function NotFound() {
  return (
    <SectionContainer className="py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
          404
        </p>
        <h1 className="font-display mt-4 text-5xl tracking-[-0.05em] text-[var(--color-ink)] md:text-6xl">
          That page could not be found.
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-muted)]">
          The page may have moved, or the link may be out of date. You can head
          back to the homepage or jump straight into the calculator.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="focus-ring rounded-full bg-[var(--color-forest)] px-6 py-3.5 text-sm font-semibold text-white"
          >
            Go home
          </Link>
          <Link
            href="/solar-savings-calculator"
            className="focus-ring rounded-full border border-[var(--color-border-strong)] bg-white/80 px-6 py-3.5 text-sm font-semibold text-[var(--color-ink)]"
          >
            Open calculator
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}
