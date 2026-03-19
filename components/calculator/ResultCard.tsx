type ResultCardProps = {
  label: string;
  value: string;
  detail?: string;
};

export function ResultCard({ label, value, detail }: ResultCardProps) {
  return (
    <div className="rounded-[1.45rem] border border-[var(--color-border)] bg-white p-5 shadow-sm">
      <p className="text-sm text-[var(--color-muted)]">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)]">
        {value}
      </p>
      {detail ? (
        <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
          {detail}
        </p>
      ) : null}
    </div>
  );
}
