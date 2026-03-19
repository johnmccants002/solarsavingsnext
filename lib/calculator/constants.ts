import type { CalculatorFormState } from "@/types/calculator";

export const DEFAULT_UTILITY_RATE = 0.18;
export const DEFAULT_SYSTEM_COST_PER_KW = 2950;
export const DEFAULT_PRODUCTION_PER_KW = 1450;
export const DEFAULT_MIN_UTILITY_BILL = 18;
export const DEFAULT_MAINTENANCE_RATE = 0.0035;

export const SUN_EXPOSURE_MULTIPLIERS = {
  low: 0.84,
  average: 1,
  high: 1.14,
} as const;

export const SHADING_MULTIPLIERS = {
  low: 1,
  medium: 0.9,
  high: 0.78,
} as const;

export const DEFAULT_CALCULATOR_FORM: CalculatorFormState = {
  monthlyBill: "",
  monthlyUsageKwh: "",
  utilityRate: "",
  roofShading: "medium",
  sunExposure: "average",
  systemSizeKw: "",
  installCost: "",
  federalTaxCredit: "30",
  utilityRateIncrease: "3",
  paymentMethod: "cash",
  downPayment: "0",
  loanTermYears: "25",
  interestRate: "6.49",
  location: "",
};
