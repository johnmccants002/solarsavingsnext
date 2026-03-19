import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-[rgba(244,245,242,0.78)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus-ring flex items-center gap-3 rounded-full pr-2"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,#f0c55b_0%,#d98a24_100%)] text-base font-bold text-[#1a2a22] shadow-[var(--shadow-glow)]">
            SS
          </span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Homeowner tool
            </p>
            <p className="text-base font-semibold tracking-tight text-[var(--color-ink)]">
              Solar Savings Calculator
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full px-1 py-2 text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/solar-savings-calculator"
          className="focus-ring rounded-full bg-[var(--color-forest)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-[#1d3931]"
        >
          Start estimate
        </Link>
      </div>
    </header>
  );
}
