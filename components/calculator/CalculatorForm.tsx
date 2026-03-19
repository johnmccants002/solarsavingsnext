"use client";

import { AppInput } from "@/components/ui/AppInput";
import { CurrencyInput } from "@/components/ui/CurrencyInput";
import { PercentageInput } from "@/components/ui/PercentageInput";
import { ToggleGroup } from "@/components/ui/ToggleGroup";
import type { CalculatorFormState } from "@/types/calculator";

type CalculatorFormProps = {
  form: CalculatorFormState;
  errors: Partial<Record<keyof CalculatorFormState, string>>;
  onFieldChange: <TField extends keyof CalculatorFormState>(
    field: TField,
    value: CalculatorFormState[TField],
  ) => void;
};

export function CalculatorForm({
  form,
  errors,
  onFieldChange,
}: CalculatorFormProps) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        <CurrencyInput
          label="Monthly electric bill"
          name="monthlyBill"
          value={form.monthlyBill}
          error={errors.monthlyBill}
          onChange={(event) => onFieldChange("monthlyBill", event.target.value)}
          placeholder="180"
          hint="Required. This can be enough for a first estimate."
        />
        <AppInput
          label="Average monthly usage"
          name="monthlyUsageKwh"
          value={form.monthlyUsageKwh}
          error={errors.monthlyUsageKwh}
          onChange={(event) =>
            onFieldChange("monthlyUsageKwh", event.target.value)
          }
          placeholder="1,000"
          suffix="kWh"
          inputMode="decimal"
          hint="Optional. Leave blank if you only know your bill."
        />
        <AppInput
          label="Utility rate"
          name="utilityRate"
          value={form.utilityRate}
          error={errors.utilityRate}
          onChange={(event) => onFieldChange("utilityRate", event.target.value)}
          placeholder="0.18"
          prefix="$"
          inputMode="decimal"
          hint="Optional. We fall back to a default rate if omitted."
        />
        <AppInput
          label="Location"
          name="location"
          value={form.location}
          onChange={(event) => onFieldChange("location", event.target.value)}
          placeholder="Austin, TX"
          hint="Optional today. Reserved for future utility and solar API lookups."
        />
      </div>

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-ink)]">
            Roof shading
          </span>
          <select
            value={form.roofShading}
            onChange={(event) =>
              onFieldChange(
                "roofShading",
                event.target.value as CalculatorFormState["roofShading"],
              )
            }
            className="focus-ring w-full rounded-[1.15rem] border border-[var(--color-border)] bg-white px-4 py-3 text-base text-[var(--color-ink)] shadow-sm"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-[var(--color-ink)]">
            Sun exposure
          </span>
          <select
            value={form.sunExposure}
            onChange={(event) =>
              onFieldChange(
                "sunExposure",
                event.target.value as CalculatorFormState["sunExposure"],
              )
            }
            className="focus-ring w-full rounded-[1.15rem] border border-[var(--color-border)] bg-white px-4 py-3 text-base text-[var(--color-ink)] shadow-sm"
          >
            <option value="low">Low</option>
            <option value="average">Average</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[1.45rem] border border-[var(--color-border)] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                System size
              </p>
              <p className="text-sm leading-7 text-[var(--color-muted)]">
                Leave blank to let the calculator estimate a recommended size.
              </p>
            </div>
            <div className="w-28">
              <AppInput
                label=" "
                aria-label="System size in kilowatts"
                value={form.systemSizeKw}
                error={errors.systemSizeKw}
                onChange={(event) =>
                  onFieldChange("systemSizeKw", event.target.value)
                }
                placeholder="7.2"
                inputMode="decimal"
                suffix="kW"
              />
            </div>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            step="0.5"
            value={form.systemSizeKw || "7"}
            onChange={(event) => onFieldChange("systemSizeKw", event.target.value)}
            className="mt-4 w-full accent-[var(--color-accent)]"
          />
        </div>

        <CurrencyInput
          label="Installation cost before incentives"
          value={form.installCost}
          error={errors.installCost}
          onChange={(event) => onFieldChange("installCost", event.target.value)}
          placeholder="23,500"
          hint="Optional. If blank, we estimate cost from system size."
        />
      </div>

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        <PercentageInput
          label="Federal tax credit"
          value={form.federalTaxCredit}
          error={errors.federalTaxCredit}
          onChange={(event) =>
            onFieldChange("federalTaxCredit", event.target.value)
          }
        />
        <PercentageInput
          label="Estimated utility rate increase per year"
          value={form.utilityRateIncrease}
          error={errors.utilityRateIncrease}
          onChange={(event) =>
            onFieldChange("utilityRateIncrease", event.target.value)
          }
        />
      </div>

      <ToggleGroup
        label="Payment method"
        value={form.paymentMethod}
        onChange={(value) => onFieldChange("paymentMethod", value)}
        options={[
          { label: "Cash", value: "cash" },
          { label: "Loan", value: "loan" },
        ]}
      />

      {form.paymentMethod === "loan" ? (
        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          <CurrencyInput
            label="Down payment"
            value={form.downPayment}
            error={errors.downPayment}
            onChange={(event) => onFieldChange("downPayment", event.target.value)}
          />
          <AppInput
            label="Loan term"
            value={form.loanTermYears}
            error={errors.loanTermYears}
            onChange={(event) =>
              onFieldChange("loanTermYears", event.target.value)
            }
            suffix="years"
            inputMode="numeric"
          />
          <PercentageInput
            label="Interest rate"
            value={form.interestRate}
            error={errors.interestRate}
            onChange={(event) => onFieldChange("interestRate", event.target.value)}
          />
        </div>
      ) : null}

      <div className="rounded-[1.4rem] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] px-5 py-4 text-sm leading-7 text-[var(--color-muted)]">
        Results update automatically as you type. This MVP uses realistic
        placeholder assumptions today and is structured for future utility rate,
        geolocation, and proposal comparison integrations.
      </div>
    </div>
  );
}
