import { cn } from "@/lib/utils";

type ToggleOption<TValue extends string> = {
  label: string;
  value: TValue;
};

type ToggleGroupProps<TValue extends string> = {
  label: string;
  value: TValue;
  onChange: (value: TValue) => void;
  options: ToggleOption<TValue>[];
};

export function ToggleGroup<TValue extends string>({
  label,
  value,
  onChange,
  options,
}: ToggleGroupProps<TValue>) {
  return (
    <div>
      <span className="mb-2 block text-sm font-semibold text-[var(--color-ink)]">
        {label}
      </span>
      <div className="inline-flex rounded-[1.15rem] border border-[var(--color-border)] bg-white p-1 shadow-sm">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "focus-ring rounded-[0.9rem] px-4 py-2.5 text-sm font-semibold",
              value === option.value
                ? "bg-[var(--color-forest)] text-white shadow-sm"
                : "text-[var(--color-muted)] hover:text-[var(--color-ink)]",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
