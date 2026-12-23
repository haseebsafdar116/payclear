export type UKRegion = "england" | "scotland";
export type UKStudentLoanPlan = "none" | "plan1" | "plan2" | "plan4" | "plan5" | "postgrad";
export type UKPensionType = "salary_sacrifice" | "net_pay";

export interface UKTaxInput {
  annualGross: number;
  region: UKRegion;
  pensionPercent: number;
  pensionType: UKPensionType;
  studentLoan: UKStudentLoanPlan;
  bonus?: number;
  noNI?: boolean;
  blindPersonsAllowance?: boolean;
}

export interface TaxBandRow {
  label: string;
  rate: number;
  taxableAmount: number;
  taxDue: number;
}

export interface UKTaxResult {
  grossIncome: number;
  personalAllowance: number;
  taxableIncome: number;
  incomeTax: number;
  nationalInsurance: number;
  studentLoan: number;
  pensionContribution: number;
  totalDeductions: number;
  takeHomePay: number;
  effectiveTaxRate: number;
  marginalRate: number;
  taxBands: TaxBandRow[];
}

const ENGLAND_BANDS = [
  { label: "Basic Rate", limit: 37700, rate: 0.2 },
  { label: "Higher Rate", limit: 112570, rate: 0.4 },
  { label: "Additional Rate", limit: Infinity, rate: 0.45 },
];

const SCOTLAND_BANDS = [
  { label: "Starter Rate", limit: 2827, rate: 0.19 },
  { label: "Basic Rate", limit: 14921, rate: 0.2 },
  { label: "Intermediate Rate", limit: 31092, rate: 0.21 },
  { label: "Higher Rate", limit: 62430, rate: 0.42 },
  { label: "Advanced Rate", limit: 112570, rate: 0.45 },
  { label: "Top Rate", limit: Infinity, rate: 0.48 },
];

const STUDENT_LOAN_CONFIG: Record<
  Exclude<UKStudentLoanPlan, "none">,
  { threshold: number; rate: number; label: string }
> = {
  plan1: { threshold: 26065, rate: 0.09, label: "Plan 1" },
  plan2: { threshold: 28470, rate: 0.09, label: "Plan 2" },
  plan4: { threshold: 32745, rate: 0.09, label: "Plan 4 (Scotland)" },
  plan5: { threshold: 25000, rate: 0.09, label: "Plan 5" },
  postgrad: { threshold: 21000, rate: 0.06, label: "Postgraduate Loan" },
};

export function calculateUKTax(input: UKTaxInput): UKTaxResult {
  const baseGross = Math.max(0, input.annualGross) + Math.max(0, input.bonus ?? 0);
  const pensionContribution = baseGross * (Math.max(0, Math.min(60, input.pensionPercent)) / 100);

  // Salary sacrifice reduces both taxable and NI-able pay
  const incomeForTax = Math.max(0, baseGross - pensionContribution);
  const incomeForNI =
    input.pensionType === "salary_sacrifice" ? Math.max(0, baseGross - pensionContribution) : baseGross;

  // Personal allowance taper over £100,000
  let personalAllowance = 12570;
  if (incomeForTax > 100000) {
    personalAllowance = Math.max(0, 12570 - Math.floor((incomeForTax - 100000) / 2));
  }
  if (input.blindPersonsAllowance) {
    personalAllowance += 3130;
  }

  const taxableIncome = Math.max(0, incomeForTax - personalAllowance);
  const bands = input.region === "scotland" ? SCOTLAND_BANDS : ENGLAND_BANDS;

  let remaining = taxableIncome;
  let prevLimit = 0;
  let incomeTax = 0;
  let marginalTaxRate = 0;
  const taxBands: TaxBandRow[] = [];

  for (const band of bands) {
    const bandWidth = band.limit === Infinity ? Infinity : band.limit - prevLimit;
    const taxableInBand = Math.max(0, Math.min(remaining, bandWidth));
    const taxInBand = taxableInBand * band.rate;

    taxBands.push({
      label: band.label,
      rate: band.rate * 100,
      taxableAmount: taxableInBand,
      taxDue: taxInBand,
    });

    if (taxableInBand > 0) {
      marginalTaxRate = band.rate * 100;
    }

    incomeTax += taxInBand;
    remaining -= taxableInBand;
    prevLimit = band.limit;
    if (remaining <= 0) break;
  }

  // Handle effective 60% / 62% personal allowance taper zone
  if (incomeForTax > 100000 && incomeForTax <= 125140) {
    marginalTaxRate = input.region === "scotland" ? 67.5 : 60;
  }

  // Employee Class 1 National Insurance (2026/27: 8% between £12,570 and £50,270, 2% above)
  let nationalInsurance = 0;
  let marginalNI = 0;
  if (!input.noNI && incomeForNI > 12570) {
    const niMain = Math.min(incomeForNI, 50270) - 12570;
    const niUpper = Math.max(0, incomeForNI - 50270);
    nationalInsurance = niMain * 0.08 + niUpper * 0.02;
    marginalNI = incomeForNI > 50270 ? 2 : 8;
  }

  // Student loan repayment
  let studentLoan = 0;
  let marginalSL = 0;
  if (input.studentLoan !== "none") {
    const cfg = STUDENT_LOAN_CONFIG[input.studentLoan];
    if (incomeForNI > cfg.threshold) {
      studentLoan = (incomeForNI - cfg.threshold) * cfg.rate;
      marginalSL = cfg.rate * 100;
    }
  }

  const totalDeductions = incomeTax + nationalInsurance + studentLoan + pensionContribution;
  const takeHomePay = Math.max(0, baseGross - totalDeductions);
  const effectiveTaxRate = baseGross > 0 ? (totalDeductions / baseGross) * 100 : 0;
  const marginalRate = marginalTaxRate + marginalNI + marginalSL;

  return {
    grossIncome: baseGross,
    personalAllowance,
    taxableIncome,
    incomeTax,
    nationalInsurance,
    studentLoan,
    pensionContribution,
    totalDeductions,
    takeHomePay,
    effectiveTaxRate,
    marginalRate,
    taxBands,
  };
}

export const UK_STUDENT_LOAN_OPTIONS: { value: UKStudentLoanPlan; label: string; threshold: string }[] = [
  { value: "none", label: "No Student Loan", threshold: "—" },
  { value: "plan1", label: "Plan 1 (Pre-2012 Eng/Wal, NI)", threshold: "£26,065" },
  { value: "plan2", label: "Plan 2 (2012–2023 Eng/Wal)", threshold: "£28,470" },
  { value: "plan4", label: "Plan 4 (Scotland)", threshold: "£32,745" },
  { value: "plan5", label: "Plan 5 (2023+ England)", threshold: "£25,000" },
  { value: "postgrad", label: "Postgraduate Loan", threshold: "£21,000" },
];
