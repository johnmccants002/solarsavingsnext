import Link from "next/link";
import { cn } from "@/lib/utils";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  className,
}: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "focus-ring inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold",
        variant === "primary"
          ? "bg-[linear-gradient(135deg,#e3a12b_0%,#d37716_100%)] text-[#18251f] shadow-[var(--shadow-glow)] hover:-translate-y-0.5"
          : "border border-[var(--color-border-strong)] bg-white/75 text-[var(--color-ink)] hover:bg-white",
        className,
      )}
    >
      {children}
    </Link>
  );
}
