import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-white/60">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-2xl tracking-[-0.04em] text-[var(--color-ink)]">
              Solar Savings Calculator
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              Educational estimates for homeowners comparing solar savings,
              payback, and financing. Built to help you get grounded before you
              request quotes.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-[var(--color-muted)]">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring rounded-full px-2 py-1 hover:text-[var(--color-ink)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-6 text-sm leading-7 text-[var(--color-muted)] md:flex-row md:items-center md:justify-between">
          <p>
            Estimates are illustrative only and not a binding quote. Savings
            vary by utility, roof, equipment, financing, and location.
          </p>
          <p>© 2026 Solar Savings Calculator</p>
        </div>
      </div>
    </footer>
  );
}
