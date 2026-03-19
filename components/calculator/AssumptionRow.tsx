type AssumptionRowProps = {
  text: string;
};

export function AssumptionRow({ text }: AssumptionRowProps) {
  return (
    <div className="flex gap-3 rounded-[1.2rem] border border-[var(--color-border)] bg-white px-4 py-4">
      <span
        aria-hidden="true"
        className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]"
      />
      <p className="text-sm leading-7 text-[var(--color-muted)]">{text}</p>
    </div>
  );
}
