export type RoofShading = "low" | "medium" | "high";
export type SunExposure = "low" | "average" | "high";
export type PaymentMethod = "cash" | "loan";

export type CalculatorFormState = {
  monthlyBill: string;
  monthlyUsageKwh: string;
  utilityRate: string;
  roofShading: RoofShading;
  sunExposure: SunExposure;
  systemSizeKw: string;
  installCost: string;
  federalTaxCredit: string;
  utilityRateIncrease: string;
  paymentMethod: PaymentMethod;
  downPayment: string;
  loanTermYears: string;
  interestRate: string;
  location: string;
};

export type CalculatorField = keyof CalculatorFormState;

export type CalculatorInputs = {
  monthlyBill: number;
  monthlyUsageKwh?: number;
  utilityRate?: number;
  roofShading: RoofShading;
  sunExposure: SunExposure;
  systemSizeKw?: number;
  installCost?: number;
  federalTaxCredit: number;
  utilityRateIncrease: number;
  paymentMethod: PaymentMethod;
  downPayment?: number;
  loanTermYears?: number;
  interestRate?: number;
  location?: string;
};

export type CalculatorResults = {
  recommendedSystemSizeKw: number;
  systemSizeWasEstimated: boolean;
  annualSolarProductionKwh: number;
  monthlyOffsetPercent: number;
  monthlyOffsetKwh: number;
  monthlySavings: number;
  annualSavings: number;
  twentyYearSavings: number;
  paybackPeriodYears: number | null;
  taxCreditAmount: number;
  netCostAfterIncentives: number;
  grossInstallationCost: number;
  monthlyLoanPayment: number;
  monthlyUtilityWithoutSolar: number;
  monthlyUtilityWithSolar: number;
  twentyYearUtilityCost: number;
  twentyYearSolarCost: number;
  residualMonthlyUtilityBill: number;
  yearlyUtilityRate: number;
};

export type CalculatorViewModel = {
  errors: Partial<Record<CalculatorField, string>>;
  inputs?: CalculatorInputs;
  results?: CalculatorResults;
  assumptions: string[];
};
