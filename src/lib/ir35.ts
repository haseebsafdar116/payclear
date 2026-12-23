import { calculateUKTax, type UKRegion } from "@/lib/ukTax";

export interface IR35Input {
  dayRate: number;
  daysPerWeek: number;
  workingWeeks: number;
  annualExpenses: number;
  umbrellaFeeWeekly: number;
  region: UKRegion;
}

export interface IR35Side {
  grossContract: number;
  businessCosts: number;
  taxesTotal: number;
  corporationTax: number;
  employerNI: number;
  incomeTaxAndNI: number;
  dividendTax: number;
  takeHomePay: number;
  effectiveRate: number;
}

export interface IR35Result {
  outside: IR35Side;
  inside: IR35Side;
  difference: number;
}

export function calculateIR35(input: IR35Input): IR35Result {
  const grossContract =
    Math.max(0, input.dayRate) *
    Math.max(1, input.daysPerWeek) *
    Math.max(1, input.workingWeeks);
  const expenses = Math.max(0, input.annualExpenses);
  const umbrellaFee = Math.max(0, input.umbrellaFeeWeekly) * input.workingWeeks;

  // OUTSIDE IR35 (Limited Company: optimal £12,570 director salary + dividends)
  const directorSalary = Math.min(12570, Math.max(0, grossContract - expenses));
  // Employer NI above £5,000 secondary threshold (15% in 2025/26+)
  const outsideEmployerNI = Math.max(0, directorSalary - 5000) * 0.15;
  const companyProfit = Math.max(0, grossContract - expenses - directorSalary - outsideEmployerNI);

  // Corporation tax: 19% up to £50k, marginal 26.5% (£50k-£250k), 25% above £250k
  let corporationTax = 0;
  if (companyProfit <= 50000) {
    corporationTax = companyProfit * 0.19;
  } else if (companyProfit <= 250000) {
    corporationTax = 50000 * 0.19 + (companyProfit - 50000) * 0.265;
  } else {
    corporationTax = companyProfit * 0.25;
  }

  const availableDividends = Math.max(0, companyProfit - corporationTax);
  const personalAllowanceUsed = Math.min(12570, directorSalary);
  const unusedPA = Math.max(0, 12570 - personalAllowanceUsed);

  // Dividend tax (2026/27: £500 allowance, 8.75% basic, 33.75% higher, 39.35% additional)
  const taxableDividends = Math.max(0, availableDividends - unusedPA - 500);
  const basicBandRemaining = Math.max(0, 37700 - Math.max(0, directorSalary - 12570));
  const higherBandRemaining = 112570 - 37700;

  const divBasic = Math.min(taxableDividends, basicBandRemaining);
  const divHigher = Math.min(Math.max(0, taxableDividends - divBasic), higherBandRemaining);
  const divAddl = Math.max(0, taxableDividends - divBasic - divHigher);
  const dividendTax = divBasic * 0.0875 + divHigher * 0.3375 + divAddl * 0.3935;

  const outsideTakeHome = Math.max(0, directorSalary + availableDividends - dividendTax);
  const outsideTaxes = outsideEmployerNI + corporationTax + dividendTax;

  // INSIDE IR35 (Umbrella Company: Employer NI + Apprenticeship Levy + Umbrella fee deducted before gross pay)
  const netBeforeEmployerCosts = Math.max(0, grossContract - umbrellaFee);
  // Solve employee gross such that gross + employerNI (15% above £5k) + 0.5% levy = netBeforeEmployerCosts
  let employeeGross = 0;
  let insideEmployerNI = 0;
  if (netBeforeEmployerCosts > 5000) {
    employeeGross = (netBeforeEmployerCosts + 750) / 1.155;
    insideEmployerNI = Math.max(0, employeeGross - 5000) * 0.15 + employeeGross * 0.005;
  } else {
    employeeGross = netBeforeEmployerCosts;
  }

  const insideTax = calculateUKTax({
    annualGross: employeeGross,
    region: input.region,
    pensionPercent: 0,
    pensionType: "salary_sacrifice",
    studentLoan: "none",
  });

  const insideTakeHome = insideTax.takeHomePay;
  const insideTaxes = insideEmployerNI + insideTax.incomeTax + insideTax.nationalInsurance;

  return {
    outside: {
      grossContract,
      businessCosts: expenses,
      taxesTotal: outsideTaxes,
      corporationTax,
      employerNI: outsideEmployerNI,
      incomeTaxAndNI: 0,
      dividendTax,
      takeHomePay: outsideTakeHome,
      effectiveRate: grossContract > 0 ? ((grossContract - outsideTakeHome) / grossContract) * 100 : 0,
    },
    inside: {
      grossContract,
      businessCosts: umbrellaFee,
      taxesTotal: insideTaxes,
      corporationTax: 0,
      employerNI: insideEmployerNI,
      incomeTaxAndNI: insideTax.incomeTax + insideTax.nationalInsurance,
      dividendTax: 0,
      takeHomePay: insideTakeHome,
      effectiveRate: grossContract > 0 ? ((grossContract - insideTakeHome) / grossContract) * 100 : 0,
    },
    difference: outsideTakeHome - insideTakeHome,
  };
}
