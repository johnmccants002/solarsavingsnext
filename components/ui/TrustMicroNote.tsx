import { cn } from "@/lib/utils";

type TrustMicroNoteProps = {
  children: React.ReactNode;
  className?: string;
};

export function TrustMicroNote({
  children,
  className,
}: TrustMicroNoteProps) {
  return (
    <p
      className={cn(
        "inline-flex items-start gap-2 text-sm leading-6 text-[var(--color-muted)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="mt-2 h-2 w-2 rounded-full bg-[var(--color-accent)]"
      />
      <span>{children}</span>
    </p>
  );
}
