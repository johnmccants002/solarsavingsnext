import { cn } from "@/lib/utils";

type AppInputProps = {
  label: string;
  hint?: string;
  error?: string;
  suffix?: string;
  prefix?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix">;

export function AppInput({
  label,
  hint,
  error,
  suffix,
  prefix,
  className,
  ...props
}: AppInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[var(--color-ink)]">
        {label}
      </span>
      <div
        className={cn(
          "focus-within:ring-3 flex items-center rounded-[1.15rem] border bg-white px-4 py-3 shadow-sm focus-within:border-[var(--color-accent)] focus-within:ring-[rgba(216,139,34,0.18)]",
          error
            ? "border-red-300"
            : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]",
          className,
        )}
      >
        {prefix ? (
          <span className="mr-2 text-sm font-medium text-[var(--color-muted)]">
            {prefix}
          </span>
        ) : null}
        <input
          {...props}
          className="focus-ring min-w-0 flex-1 bg-transparent text-base text-[var(--color-ink)] outline-none placeholder:text-[var(--color-muted)]"
        />
        {suffix ? (
          <span className="ml-2 text-sm font-medium text-[var(--color-muted)]">
            {suffix}
          </span>
        ) : null}
      </div>
      {error ? (
        <span className="mt-2 block text-sm text-red-600">{error}</span>
      ) : hint ? (
        <span className="mt-2 block text-sm text-[var(--color-muted)]">
          {hint}
        </span>
      ) : null}
    </label>
  );
}
