import { AssumptionRow } from "@/components/calculator/AssumptionRow";
import { ComparisonCard } from "@/components/calculator/ComparisonCard";
import { ResultCard } from "@/components/calculator/ResultCard";
import {
  formatCurrency,
  formatNumber,
  formatPercentage,
} from "@/lib/formatters";
import type { CalculatorViewModel } from "@/types/calculator";

type CalculatorResultsProps = {
  viewModel: CalculatorViewModel;
  animateResults?: boolean;
};

export function CalculatorResults({
  viewModel,
  animateResults = false,
}: CalculatorResultsProps) {
  if (!viewModel.results) {
    return (
      <div className="card-surface animate-fade-in-soft rounded-[1.7rem] p-5 sm:p-7 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
          Your estimate
        </p>
        <h2 className="mt-4 text-[1.9rem] font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
          Enter your monthly electric bill to unlock the calculator.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-8 text-[var(--color-muted)]">
          We only require one input to get started. You can add utility rate,
          usage, financing, and roof details afterward to refine the result.
        </p>
      </div>
    );
  }

  const { results } = viewModel;

  return (
    <div
      className={animateResults ? "animate-fade-up-soft space-y-5 sm:space-y-6" : "space-y-5 sm:space-y-6"}
    >
      <div className="card-surface rounded-[1.7rem] p-5 sm:p-7 md:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
              Estimate summary
            </p>
            <h2 className="mt-3 text-[1.9rem] font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
              A cleaner baseline for your solar decision.
            </h2>
          </div>
          <div className="rounded-full bg-[var(--color-surface-muted)] px-4 py-2 text-sm font-medium text-[var(--color-muted)]">
            {results.systemSizeWasEstimated
              ? "System size estimated from your bill"
              : "Using your specified system size"}
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:mt-7 sm:gap-4 md:grid-cols-2 xl:grid-cols-4">
          <ResultCard
            label="Recommended system size"
            value={`${results.recommendedSystemSizeKw} kW`}
            detail="Sized to offset a meaningful share of annual usage."
          />
          <ResultCard
            label="Annual solar production"
            value={`${formatNumber(results.annualSolarProductionKwh)} kWh`}
            detail="Adjusted for your selected sun exposure and shading."
          />
          <ResultCard
            label="Estimated monthly savings"
            value={formatCurrency(results.monthlySavings)}
            detail="Current bill compared with estimated solar scenario."
          />
          <ResultCard
            label="Estimated payback"
            value={
              results.paybackPeriodYears
                ? `${results.paybackPeriodYears} years`
                : "Longer than model window"
            }
            detail="Simple payback based on net cost after incentives."
          />
        </div>
      </div>

      <div className="grid gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">
        <ResultCard
          label="Estimated monthly offset"
          value={`${formatPercentage(results.monthlyOffsetPercent)}%`}
          detail={`${formatNumber(results.monthlyOffsetKwh)} kWh of monthly usage`}
        />
        <ResultCard
          label="Estimated annual savings"
          value={formatCurrency(results.annualSavings)}
          detail="Useful for comparing against project cost and financing."
        />
        <ResultCard
          label="Estimated 20-year savings"
          value={formatCurrency(results.twentyYearSavings)}
          detail="Projected against utility-only costs with rate inflation."
        />
        <ResultCard
          label="Estimated tax credit amount"
          value={formatCurrency(results.taxCreditAmount)}
          detail="Based on your current federal tax credit setting."
        />
        <ResultCard
          label="Net cost after incentives"
          value={formatCurrency(results.netCostAfterIncentives)}
          detail={`Pre-incentive cost: ${formatCurrency(results.grossInstallationCost)}`}
        />
        <ResultCard
          label="Estimated monthly loan payment"
          value={
            results.monthlyLoanPayment > 0
              ? formatCurrency(results.monthlyLoanPayment)
              : "Cash purchase"
          }
          detail="Shown when financing is selected."
        />
      </div>

      <div className="card-surface rounded-[1.7rem] p-5 sm:p-7 md:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
          Utility versus solar
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
          Comparing the status quo against a modeled solar scenario helps keep
          the estimate honest. Both views include residual utility spend, and
          the solar case includes cash or financing assumptions.
        </p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <ComparisonCard
            title="Stay with utility only"
            monthly={formatCurrency(results.monthlyUtilityWithoutSolar)}
            longTerm={formatCurrency(results.twentyYearUtilityCost)}
            detail={`Assumes ${formatPercentage(results.yearlyUtilityRate)}% annual utility inflation over 20 years.`}
          />
          <ComparisonCard
            title="Install solar"
            monthly={formatCurrency(results.monthlyUtilityWithSolar)}
            longTerm={formatCurrency(results.twentyYearSolarCost)}
            detail={`Includes an estimated residual utility bill of ${formatCurrency(results.residualMonthlyUtilityBill)} per month.`}
            emphasis="accent"
          />
        </div>
      </div>

      <div className="card-surface rounded-[1.7rem] p-5 sm:p-7 md:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
          Assumptions and methodology
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
          This model uses practical placeholder formulas that are intentionally
          easy to swap for utility APIs, installer pricing feeds, and more
          detailed production data later.
        </p>
        <div className="mt-6 space-y-3">
          {viewModel.assumptions.map((assumption) => (
            <AssumptionRow key={assumption} text={assumption} />
          ))}
        </div>
      </div>
    </div>
  );
}
