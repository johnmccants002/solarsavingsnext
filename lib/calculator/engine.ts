import {
  DEFAULT_CALCULATOR_FORM,
  DEFAULT_MAINTENANCE_RATE,
  DEFAULT_MIN_UTILITY_BILL,
  DEFAULT_PRODUCTION_PER_KW,
  DEFAULT_SYSTEM_COST_PER_KW,
  DEFAULT_UTILITY_RATE,
  SHADING_MULTIPLIERS,
  SUN_EXPOSURE_MULTIPLIERS,
} from "@/lib/calculator/constants";
import type {
  CalculatorField,
  CalculatorFormState,
  CalculatorInputs,
  CalculatorResults,
  CalculatorViewModel,
} from "@/types/calculator";

function parseNumber(value: string) {
  if (value.trim() === "") {
    return undefined;
  }

  const normalized = Number(value.replace(/,/g, ""));
  return Number.isFinite(normalized) ? normalized : NaN;
}

function isBlank(value: string) {
  return value.trim().length === 0;
}

function addRangeError(
  errors: Partial<Record<CalculatorField, string>>,
  field: CalculatorField,
  value: number | undefined,
  message: string,
  predicate: (current: number) => boolean,
) {
  if (value === undefined) {
    return;
  }

  if (Number.isNaN(value) || !predicate(value)) {
    errors[field] = message;
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function round(value: number, digits = 0) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function calculateLoanPayment(
  principal: number,
  annualRatePercent: number,
  termYears: number,
) {
  if (principal <= 0 || annualRatePercent <= 0 || termYears <= 0) {
    return principal > 0 && termYears > 0 ? principal / (termYears * 12) : 0;
  }

  const monthlyRate = annualRatePercent / 100 / 12;
  const payments = termYears * 12;
  return (
    (principal * monthlyRate) /
    (1 - Math.pow(1 + monthlyRate, -payments))
  );
}

function projectEscalatedCost(
  startingAnnualCost: number,
  escalationRate: number,
  years: number,
) {
  let total = 0;

  for (let year = 0; year < years; year += 1) {
    total += startingAnnualCost * Math.pow(1 + escalationRate, year);
  }

  return total;
}

function buildAssumptions(inputs: CalculatorInputs, results: CalculatorResults) {
  const utilityRate = inputs.utilityRate ?? DEFAULT_UTILITY_RATE;
  const systemCostPerKw =
    inputs.installCost && results.recommendedSystemSizeKw > 0
      ? inputs.installCost / results.recommendedSystemSizeKw
      : DEFAULT_SYSTEM_COST_PER_KW;

  return [
    `Utility rate assumed at $${utilityRate.toFixed(2)} per kWh.`,
    `Annual utility inflation modeled at ${inputs.utilityRateIncrease.toFixed(1)}%.`,
    `Solar production based on ${DEFAULT_PRODUCTION_PER_KW.toLocaleString()} kWh per kW per year, adjusted for sun exposure and shading.`,
    `Installed cost modeled at about $${Math.round(systemCostPerKw).toLocaleString()} per kW before incentives.`,
    `Results exclude roof work, panel degradation, battery storage, and local incentives beyond the federal credit.`,
  ];
}

export function getDefaultCalculatorForm() {
  return DEFAULT_CALCULATOR_FORM;
}

export function getCalculatorViewModel(
  form: CalculatorFormState,
): CalculatorViewModel {
  const errors: Partial<Record<CalculatorField, string>> = {};

  const monthlyBill = parseNumber(form.monthlyBill);
  const monthlyUsageKwh = parseNumber(form.monthlyUsageKwh);
  const utilityRate = parseNumber(form.utilityRate);
  const systemSizeKw = parseNumber(form.systemSizeKw);
  const installCost = parseNumber(form.installCost);
  const federalTaxCredit = parseNumber(form.federalTaxCredit);
  const utilityRateIncrease = parseNumber(form.utilityRateIncrease);
  const downPayment = parseNumber(form.downPayment);
  const loanTermYears = parseNumber(form.loanTermYears);
  const interestRate = parseNumber(form.interestRate);

  if (isBlank(form.monthlyBill)) {
    errors.monthlyBill = "Enter your monthly electric bill to see results.";
  } else if (monthlyBill === undefined || Number.isNaN(monthlyBill) || monthlyBill <= 0) {
    errors.monthlyBill = "Use a positive dollar amount.";
  }

  addRangeError(
    errors,
    "monthlyUsageKwh",
    monthlyUsageKwh,
    "Usage must be a positive number.",
    (value) => value > 0 && value <= 6000,
  );
  addRangeError(
    errors,
    "utilityRate",
    utilityRate,
    "Enter a realistic rate between $0.05 and $1.00 per kWh.",
    (value) => value >= 0.05 && value <= 1,
  );
  addRangeError(
    errors,
    "systemSizeKw",
    systemSizeKw,
    "System size should be between 1 and 30 kW.",
    (value) => value >= 1 && value <= 30,
  );
  addRangeError(
    errors,
    "installCost",
    installCost,
    "Installation cost must be a positive number.",
    (value) => value > 0 && value <= 250000,
  );
  addRangeError(
    errors,
    "federalTaxCredit",
    federalTaxCredit,
    "Federal tax credit should be between 0% and 100%.",
    (value) => value >= 0 && value <= 100,
  );
  addRangeError(
    errors,
    "utilityRateIncrease",
    utilityRateIncrease,
    "Utility rate increase should be between 0% and 10%.",
    (value) => value >= 0 && value <= 10,
  );

  if (form.paymentMethod === "loan") {
    addRangeError(
      errors,
      "downPayment",
      downPayment,
      "Down payment cannot be negative.",
      (value) => value >= 0 && value <= 100000,
    );
    addRangeError(
      errors,
      "loanTermYears",
      loanTermYears,
      "Loan term should be between 1 and 30 years.",
      (value) => value >= 1 && value <= 30,
    );
    addRangeError(
      errors,
      "interestRate",
      interestRate,
      "Interest rate should be between 0% and 20%.",
      (value) => value >= 0 && value <= 20,
    );
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      assumptions: [
        "Enter your monthly electric bill to unlock a personalized estimate.",
        "Optional fields can refine the estimate, but the tool works with a bill amount alone.",
      ],
    };
  }

  const inputs: CalculatorInputs = {
    monthlyBill: monthlyBill as number,
    monthlyUsageKwh:
      monthlyUsageKwh && !Number.isNaN(monthlyUsageKwh)
        ? monthlyUsageKwh
        : undefined,
    utilityRate:
      utilityRate && !Number.isNaN(utilityRate) ? utilityRate : undefined,
    roofShading: form.roofShading,
    sunExposure: form.sunExposure,
    systemSizeKw:
      systemSizeKw && !Number.isNaN(systemSizeKw) ? systemSizeKw : undefined,
    installCost:
      installCost && !Number.isNaN(installCost) ? installCost : undefined,
    federalTaxCredit: federalTaxCredit ?? 30,
    utilityRateIncrease: utilityRateIncrease ?? 3,
    paymentMethod: form.paymentMethod,
    downPayment:
      downPayment && !Number.isNaN(downPayment) ? downPayment : undefined,
    loanTermYears:
      loanTermYears && !Number.isNaN(loanTermYears) ? loanTermYears : undefined,
    interestRate:
      interestRate && !Number.isNaN(interestRate) ? interestRate : undefined,
    location: form.location.trim() || undefined,
  };

  // TODO: Replace this fallback with utility-specific rate lookup once location and utility APIs are connected.
  const effectiveUtilityRate = inputs.utilityRate ?? DEFAULT_UTILITY_RATE;
  const estimatedUsage =
    inputs.monthlyUsageKwh ?? inputs.monthlyBill / effectiveUtilityRate;
  const productionFactor =
    DEFAULT_PRODUCTION_PER_KW *
    SUN_EXPOSURE_MULTIPLIERS[inputs.sunExposure] *
    SHADING_MULTIPLIERS[inputs.roofShading];

  const estimatedSystemSize = clamp(
    (estimatedUsage * 12) / productionFactor,
    2.5,
    22,
  );
  const recommendedSystemSize = clamp(
    inputs.systemSizeKw ?? estimatedSystemSize,
    1,
    30,
  );
  const annualSolarProduction = recommendedSystemSize * productionFactor;
  const annualUsage = estimatedUsage * 12;
  const monthlyOffsetPercent = clamp(annualSolarProduction / annualUsage, 0, 1.05);
  const monthlyOffsetKwh = estimatedUsage * Math.min(monthlyOffsetPercent, 1);
  const grossInstallationCost =
    inputs.installCost ?? recommendedSystemSize * DEFAULT_SYSTEM_COST_PER_KW;
  const taxCreditAmount = grossInstallationCost * (inputs.federalTaxCredit / 100);
  const netCostAfterIncentives = Math.max(grossInstallationCost - taxCreditAmount, 0);
  const residualMonthlyUtilityBill = Math.max(
    inputs.monthlyBill * (1 - Math.min(monthlyOffsetPercent, 0.97)),
    DEFAULT_MIN_UTILITY_BILL,
  );
  const financedPrincipal = Math.max(
    netCostAfterIncentives - (inputs.downPayment ?? 0),
    0,
  );
  const monthlyLoanPayment =
    inputs.paymentMethod === "loan"
      ? calculateLoanPayment(
          financedPrincipal,
          inputs.interestRate ?? 0,
          inputs.loanTermYears ?? 25,
        )
      : 0;
  const monthlyUtilityWithSolar =
    residualMonthlyUtilityBill +
    (inputs.paymentMethod === "loan" ? monthlyLoanPayment : 0);
  const monthlySavings = inputs.monthlyBill - monthlyUtilityWithSolar;
  const annualSavings = monthlySavings * 12;
  const paybackPeriodYears =
    annualSavings > 0 ? netCostAfterIncentives / annualSavings : null;
  const twentyYearUtilityCost = projectEscalatedCost(
    inputs.monthlyBill * 12,
    inputs.utilityRateIncrease / 100,
    20,
  );
  const residualUtilityTwentyYearCost = projectEscalatedCost(
    residualMonthlyUtilityBill * 12,
    inputs.utilityRateIncrease / 100,
    20,
  );
  const maintenanceCostTwentyYears =
    grossInstallationCost * DEFAULT_MAINTENANCE_RATE * 20;
  const loanPaymentsWithinTwentyYears =
    monthlyLoanPayment * 12 * Math.min(inputs.loanTermYears ?? 0, 20);
  const twentyYearSolarCost =
    residualUtilityTwentyYearCost +
    maintenanceCostTwentyYears +
    (inputs.paymentMethod === "cash"
      ? netCostAfterIncentives
      : (inputs.downPayment ?? 0) + loanPaymentsWithinTwentyYears);
  const twentyYearSavings = twentyYearUtilityCost - twentyYearSolarCost;
  // TODO: Expand the long-term model with panel degradation, battery scenarios, and local incentive stacking.

  const results: CalculatorResults = {
    recommendedSystemSizeKw: round(recommendedSystemSize, 1),
    systemSizeWasEstimated: !inputs.systemSizeKw,
    annualSolarProductionKwh: round(annualSolarProduction),
    monthlyOffsetPercent: round(monthlyOffsetPercent * 100, 1),
    monthlyOffsetKwh: round(monthlyOffsetKwh),
    monthlySavings: round(monthlySavings),
    annualSavings: round(annualSavings),
    twentyYearSavings: round(twentyYearSavings),
    paybackPeriodYears:
      paybackPeriodYears === null ? null : round(paybackPeriodYears, 1),
    taxCreditAmount: round(taxCreditAmount),
    netCostAfterIncentives: round(netCostAfterIncentives),
    grossInstallationCost: round(grossInstallationCost),
    monthlyLoanPayment: round(monthlyLoanPayment),
    monthlyUtilityWithoutSolar: round(inputs.monthlyBill),
    monthlyUtilityWithSolar: round(monthlyUtilityWithSolar),
    twentyYearUtilityCost: round(twentyYearUtilityCost),
    twentyYearSolarCost: round(twentyYearSolarCost),
    residualMonthlyUtilityBill: round(residualMonthlyUtilityBill),
    yearlyUtilityRate: inputs.utilityRateIncrease,
  };

  return {
    errors: {},
    inputs,
    results,
    assumptions: buildAssumptions(inputs, results),
  };
}
