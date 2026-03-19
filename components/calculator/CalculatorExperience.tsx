"use client";

import { useDeferredValue, useState } from "react";
import { CalculatorForm } from "@/components/calculator/CalculatorForm";
import { CalculatorResults } from "@/components/calculator/CalculatorResults";
import { TrustMicroNote } from "@/components/ui/TrustMicroNote";
import {
  getDefaultCalculatorForm,
  getCalculatorViewModel,
} from "@/lib/calculator/engine";
import { formatCurrency } from "@/lib/formatters";
import type { CalculatorFormState } from "@/types/calculator";

export function CalculatorExperience() {
  const [form, setForm] = useState(getDefaultCalculatorForm);
  const deferredForm = useDeferredValue(form);
  const viewModel = getCalculatorViewModel(deferredForm);
  const hasResults = Boolean(viewModel.results);
  // TODO: Persist scenarios so users can save estimates, compare quotes, and export PDF summaries.

  function handleFieldChange<TField extends keyof CalculatorFormState>(
    field: TField,
    value: CalculatorFormState[TField],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[0.96fr_1.04fr] lg:items-start xl:gap-6">
        <div
          id="calculator-form"
          className="card-surface rounded-[1.7rem] p-5 sm:p-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:rounded-[2rem] lg:p-7"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
            Interactive calculator
          </p>
          <h2 className="mt-3 text-[1.9rem] font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
            Estimate solar savings with a few inputs.
          </h2>
          <p className="mt-3 text-sm leading-7 text-[var(--color-muted)] sm:text-base sm:leading-8">
            Start with your monthly bill, then refine the model with usage,
            financing, roof, and utility assumptions.
          </p>
          <TrustMicroNote className="mt-3 max-w-xl">
            Educational estimate only. Use it to get grounded before comparing
            installer quotes.
          </TrustMicroNote>
          <div className="mt-6">
            <CalculatorForm
              form={form}
              errors={viewModel.errors}
              onFieldChange={handleFieldChange}
            />
          </div>
        </div>
        <div id="estimate-results">
          <CalculatorResults viewModel={viewModel} animateResults={hasResults} />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-[rgba(244,245,242,0.95)] px-4 py-3 shadow-[0_-14px_30px_rgba(16,32,27,0.08)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[var(--color-ink)]">
              {hasResults && viewModel.results
                ? `Estimated monthly savings ${formatCurrency(viewModel.results.monthlySavings)}`
                : "Start with your monthly bill"}
            </p>
            <p className="text-xs leading-5 text-[var(--color-muted)]">
              No phone number required. Illustrative estimate only.
            </p>
          </div>
          <a
            href="#calculator-form"
            className="focus-ring inline-flex shrink-0 rounded-full bg-[linear-gradient(135deg,#e3a12b_0%,#d37716_100%)] px-5 py-3 text-sm font-semibold text-[#18251f] shadow-[var(--shadow-glow)]"
          >
            {hasResults ? "Adjust estimate" : "Start estimate"}
          </a>
        </div>
      </div>
    </>
  );
}
