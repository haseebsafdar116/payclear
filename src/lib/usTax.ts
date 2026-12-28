export type USFilingStatus = "single" | "married" | "head";
export type USTaxYear = "2026" | "2027";

export interface USStateTaxInfo {
  code: string;
  slug: string;
  name: string;
  rate: number; // Effective marginal top/representative rate
  type: "none" | "flat" | "progressive";
  note: string;
  avgSalary: number;
}

export const US_STATES: USStateTaxInfo[] = [
  { code: "AL", slug: "alabama", name: "Alabama", rate: 0.044, type: "progressive", note: "Graduated brackets from 2% to 5%.", avgSalary: 56000 },
  { code: "AK", slug: "alaska", name: "Alaska", rate: 0, type: "none", note: "No state personal income tax.", avgSalary: 68000 },
  { code: "AZ", slug: "arizona", name: "Arizona", rate: 0.025, type: "flat", note: "Flat 2.5% state income tax rate.", avgSalary: 63000 },
  { code: "AR", slug: "arkansas", name: "Arkansas", rate: 0.039, type: "progressive", note: "Top rate reduced to 3.9%.", avgSalary: 53000 },
  { code: "CA", slug: "california", name: "California", rate: 0.072, type: "progressive", note: "Progressive brackets from 1% up to 13.3% (14.4% w/ SDI).", avgSalary: 82000 },
  { code: "CO", slug: "colorado", name: "Colorado", rate: 0.044, type: "flat", note: "Flat 4.4% state income tax.", avgSalary: 71000 },
  { code: "CT", slug: "connecticut", name: "Connecticut", rate: 0.052, type: "progressive", note: "Progressive brackets ranging from 2% to 6.99%.", avgSalary: 74000 },
  { code: "DE", slug: "delaware", name: "Delaware", rate: 0.052, type: "progressive", note: "Graduated rates from 2.2% to 6.6%.", avgSalary: 65000 },
  { code: "DC", slug: "district-of-columbia", name: "District of Columbia", rate: 0.068, type: "progressive", note: "Graduated rates from 4% to 10.75%.", avgSalary: 95000 },
  { code: "FL", slug: "florida", name: "Florida", rate: 0, type: "none", note: "No state personal income tax.", avgSalary: 62000 },
  { code: "GA", slug: "georgia", name: "Georgia", rate: 0.0519, type: "flat", note: "Flat 5.19% state income tax rate.", avgSalary: 62000 },
  { code: "HI", slug: "hawaii", name: "Hawaii", rate: 0.074, type: "progressive", note: "Progressive rates up to 11%.", avgSalary: 64000 },
  { code: "ID", slug: "idaho", name: "Idaho", rate: 0.05695, type: "flat", note: "Flat state income tax rate.", avgSalary: 56000 },
  { code: "IL", slug: "illinois", name: "Illinois", rate: 0.0495, type: "flat", note: "Flat 4.95% state income tax.", avgSalary: 68000 },
  { code: "IN", slug: "indiana", name: "Indiana", rate: 0.03, type: "flat", note: "Flat 3.0% state tax (plus small county tax).", avgSalary: 58000 },
  { code: "IA", slug: "iowa", name: "Iowa", rate: 0.038, type: "flat", note: "Transitioned to a flat 3.8% state income tax.", avgSalary: 57000 },
  { code: "KS", slug: "kansas", name: "Kansas", rate: 0.049, type: "progressive", note: "Two-bracket system up to 5.58%.", avgSalary: 57000 },
  { code: "KY", slug: "kentucky", name: "Kentucky", rate: 0.04, type: "flat", note: "Flat 4.0% state income tax.", avgSalary: 55000 },
  { code: "LA", slug: "louisiana", name: "Louisiana", rate: 0.03, type: "flat", note: "Flat 3.0% state income tax rate.", avgSalary: 54000 },
  { code: "ME", slug: "maine", name: "Maine", rate: 0.064, type: "progressive", note: "Graduated rates from 5.8% to 7.15%.", avgSalary: 59000 },
  { code: "MD", slug: "maryland", name: "Maryland", rate: 0.057, type: "progressive", note: "State brackets 2%–5.75% plus local county tax.", avgSalary: 76000 },
  { code: "MA", slug: "massachusetts", name: "Massachusetts", rate: 0.05, type: "flat", note: "Flat 5.0% rate (+4% surtax over $1M).", avgSalary: 81000 },
  { code: "MI", slug: "michigan", name: "Michigan", rate: 0.0425, type: "flat", note: "Flat 4.25% state income tax.", avgSalary: 60000 },
  { code: "MN", slug: "minnesota", name: "Minnesota", rate: 0.065, type: "progressive", note: "Progressive rates from 5.35% to 9.85%.", avgSalary: 67000 },
  { code: "MS", slug: "mississippi", name: "Mississippi", rate: 0.044, type: "flat", note: "Flat 4.4% above $10,000.", avgSalary: 50000 },
  { code: "MO", slug: "missouri", name: "Missouri", rate: 0.044, type: "progressive", note: "Graduated brackets up to 4.7%.", avgSalary: 57000 },
  { code: "MT", slug: "montana", name: "Montana", rate: 0.052, type: "progressive", note: "Two-tier system up to 5.9%.", avgSalary: 56000 },
  { code: "NE", slug: "nebraska", name: "Nebraska", rate: 0.048, type: "progressive", note: "Progressive brackets stepping down toward 3.99%.", avgSalary: 58000 },
  { code: "NV", slug: "nevada", name: "Nevada", rate: 0, type: "none", note: "No state personal income tax.", avgSalary: 62000 },
  { code: "NH", slug: "new-hampshire", name: "New Hampshire", rate: 0, type: "none", note: "No state tax on earned wages.", avgSalary: 69000 },
  { code: "NJ", slug: "new-jersey", name: "New Jersey", rate: 0.061, type: "progressive", note: "Graduated rates from 1.4% up to 10.75%.", avgSalary: 77000 },
  { code: "NM", slug: "new-mexico", name: "New Mexico", rate: 0.044, type: "progressive", note: "Graduated rates from 1.7% to 5.9%.", avgSalary: 54000 },
  { code: "NY", slug: "new-york", name: "New York", rate: 0.068, type: "progressive", note: "Progressive 4%–10.9% (NYC adds local tax).", avgSalary: 79000 },
  { code: "NC", slug: "north-carolina", name: "North Carolina", rate: 0.0425, type: "flat", note: "Flat 4.25% state income tax.", avgSalary: 61000 },
  { code: "ND", slug: "north-dakota", name: "North Dakota", rate: 0.0195, type: "progressive", note: "Low two-bracket system (1.95% and 2.5%).", avgSalary: 60000 },
  { code: "OH", slug: "ohio", name: "Ohio", rate: 0.031, type: "progressive", note: "0% under $26,050; progressive up to 3.5%.", avgSalary: 59000 },
  { code: "OK", slug: "oklahoma", name: "Oklahoma", rate: 0.042, type: "progressive", note: "Graduated rates from 0.25% to 4.75%.", avgSalary: 54000 },
  { code: "OR", slug: "oregon", name: "Oregon", rate: 0.082, type: "progressive", note: "High progressive rates up to 9.9%.", avgSalary: 66000 },
  { code: "PA", slug: "pennsylvania", name: "Pennsylvania", rate: 0.0307, type: "flat", note: "Flat 3.07% state income tax.", avgSalary: 63000 },
  { code: "RI", slug: "rhode-island", name: "Rhode Island", rate: 0.045, type: "progressive", note: "Progressive brackets 3.75% to 5.99%.", avgSalary: 66000 },
  { code: "SC", slug: "south-carolina", name: "South Carolina", rate: 0.052, type: "progressive", note: "Graduated rates up to 6.2%.", avgSalary: 56000 },
  { code: "SD", slug: "south-dakota", name: "South Dakota", rate: 0, type: "none", note: "No state personal income tax.", avgSalary: 56000 },
  { code: "TN", slug: "tennessee", name: "Tennessee", rate: 0, type: "none", note: "No state personal income tax.", avgSalary: 58000 },
  { code: "TX", slug: "texas", name: "Texas", rate: 0, type: "none", note: "No state personal income tax.", avgSalary: 65000 },
  { code: "UT", slug: "utah", name: "Utah", rate: 0.0455, type: "flat", note: "Flat 4.55% state income tax.", avgSalary: 64000 },
  { code: "VT", slug: "vermont", name: "Vermont", rate: 0.056, type: "progressive", note: "Progressive brackets from 3.35% to 8.75%.", avgSalary: 62000 },
  { code: "VA", slug: "virginia", name: "Virginia", rate: 0.052, type: "progressive", note: "Progressive rates from 2% to 5.75%.", avgSalary: 73000 },
  { code: "WA", slug: "washington", name: "Washington", rate: 0, type: "none", note: "No state wage income tax (small WA Cares fee).", avgSalary: 78000 },
  { code: "WV", slug: "west-virginia", name: "West Virginia", rate: 0.044, type: "progressive", note: "Graduated brackets up to 4.82%.", avgSalary: 52000 },
  { code: "WI", slug: "wisconsin", name: "Wisconsin", rate: 0.05, type: "progressive", note: "Progressive brackets from 3.5% to 7.65%.", avgSalary: 60000 },
  { code: "WY", slug: "wyoming", name: "Wyoming", rate: 0, type: "none", note: "No state personal income tax.", avgSalary: 61000 },
];

export const US_STANDARD_DEDUCTION_BY_YEAR: Record<USTaxYear, Record<USFilingStatus, number>> = {
  "2026": {
    single: 16100,
    married: 32200,
    head: 24150,
  },
  "2027": {
    single: 16600,
    married: 33200,
    head: 24925,
  },
};

export const US_STANDARD_DEDUCTION: Record<USFilingStatus, number> = US_STANDARD_DEDUCTION_BY_YEAR["2027"];

const FEDERAL_BRACKETS_BY_YEAR: Record<
  USTaxYear,
  Record<USFilingStatus, { limit: number; rate: number }[]>
> = {
  "2026": {
    single: [
      { limit: 12400, rate: 0.1 },
      { limit: 50400, rate: 0.12 },
      { limit: 105700, rate: 0.22 },
      { limit: 201775, rate: 0.24 },
      { limit: 256225, rate: 0.32 },
      { limit: 640600, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
    married: [
      { limit: 24800, rate: 0.1 },
      { limit: 100800, rate: 0.12 },
      { limit: 211400, rate: 0.22 },
      { limit: 403550, rate: 0.24 },
      { limit: 512450, rate: 0.32 },
      { limit: 768700, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
    head: [
      { limit: 17700, rate: 0.1 },
      { limit: 67450, rate: 0.12 },
      { limit: 105700, rate: 0.22 },
      { limit: 201750, rate: 0.24 },
      { limit: 256200, rate: 0.32 },
      { limit: 640600, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
  },
  // Official IRS Rev. Proc. 2026-35 (IR-2026-133)
  "2027": {
    single: [
      { limit: 12800, rate: 0.1 },
      { limit: 52025, rate: 0.12 },
      { limit: 109125, rate: 0.22 },
      { limit: 208325, rate: 0.24 },
      { limit: 264550, rate: 0.32 },
      { limit: 661375, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
    married: [
      { limit: 25600, rate: 0.1 },
      { limit: 104050, rate: 0.12 },
      { limit: 218250, rate: 0.22 },
      { limit: 416650, rate: 0.24 },
      { limit: 529100, rate: 0.32 },
      { limit: 793650, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
    head: [
      { limit: 18250, rate: 0.1 },
      { limit: 69650, rate: 0.12 },
      { limit: 109100, rate: 0.22 },
      { limit: 208300, rate: 0.24 },
      { limit: 264550, rate: 0.32 },
      { limit: 661350, rate: 0.35 },
      { limit: Infinity, rate: 0.37 },
    ],
  },
};

export interface USTaxInput {
  annualGross: number;
  stateCode: string;
  filingStatus: USFilingStatus;
  k401Percent: number;
  annualHealthDeduction: number;
  isSelfEmployed?: boolean;
  taxYear?: USTaxYear;
}

export interface USTaxBandRow {
  label: string;
  rate: number;
  taxableAmount: number;
  taxDue: number;
}

export interface USTaxResult {
  grossIncome: number;
  standardDeduction: number;
  preTaxDeductions: number;
  taxableIncome: number;
  federalTax: number;
  stateTax: number;
  socialSecurity: number;
  medicare: number;
  ficaTotal: number;
  k401Contribution: number;
  healthDeduction: number;
  totalDeductions: number;
  takeHomePay: number;
  effectiveTaxRate: number;
  marginalFederalRate: number;
  stateInfo: USStateTaxInfo;
  federalBands: USTaxBandRow[];
}

export function calculateUSTax(input: USTaxInput): USTaxResult {
  const gross = Math.max(0, input.annualGross);
  const stateInfo = US_STATES.find((s) => s.code === input.stateCode) ?? US_STATES.find((s) => s.code === "TX")!;

  const k401Contribution = Math.min(24500, gross * (Math.max(0, Math.min(50, input.k401Percent)) / 100));
  const healthDeduction = Math.max(0, input.annualHealthDeduction);
  const preTaxDeductions = k401Contribution + healthDeduction;

  const year: USTaxYear = input.taxYear ?? "2027";
  const standardDeduction = US_STANDARD_DEDUCTION_BY_YEAR[year][input.filingStatus];
  const taxableIncome = Math.max(0, gross - preTaxDeductions - standardDeduction);

  const brackets = FEDERAL_BRACKETS_BY_YEAR[year][input.filingStatus];
  let remaining = taxableIncome;
  let prev = 0;
  let federalTax = 0;
  let marginalFederalRate = 10;
  const federalBands: USTaxBandRow[] = [];

  for (const b of brackets) {
    const width = b.limit === Infinity ? Infinity : b.limit - prev;
    const inBand = Math.max(0, Math.min(remaining, width));
    const due = inBand * b.rate;
    federalBands.push({
      label: `${Math.round(b.rate * 100)}% Bracket`,
      rate: b.rate * 100,
      taxableAmount: inBand,
      taxDue: due,
    });
    if (inBand > 0) marginalFederalRate = b.rate * 100;
    federalTax += due;
    remaining -= inBand;
    prev = b.limit;
    if (remaining <= 0) break;
  }

  // State Tax (applied on AGI minus pre-tax deductions and a state standard allowance)
  const stateTaxable = Math.max(0, gross - preTaxDeductions - (stateInfo.type === "progressive" ? 5000 : 2500));
  let stateTax = 0;
  if (stateInfo.type !== "none") {
    if (stateInfo.type === "progressive") {
      // Gentle progressive curve around the state's typical effective marginal rate
      const lowTier = Math.min(stateTaxable, 40000);
      const midTier = Math.max(0, Math.min(stateTaxable, 150000) - 40000);
      const highTier = Math.max(0, stateTaxable - 150000);
      stateTax = lowTier * (stateInfo.rate * 0.65) + midTier * stateInfo.rate + highTier * (stateInfo.rate * 1.25);
    } else {
      stateTax = stateTaxable * stateInfo.rate;
    }
  }

  // FICA (Social Security + Medicare)
  const ficaWageBase = Math.max(0, gross - healthDeduction);
  const ssCap = 184500;
  const ssRate = input.isSelfEmployed ? 0.124 : 0.062;
  const medRate = input.isSelfEmployed ? 0.029 : 0.0145;

  const socialSecurity = Math.min(ficaWageBase, ssCap) * ssRate;
  const addlMedThreshold = input.filingStatus === "married" ? 250000 : 200000;
  const medicare =
    ficaWageBase * medRate + Math.max(0, ficaWageBase - addlMedThreshold) * 0.009;
  const ficaTotal = socialSecurity + medicare;

  const totalDeductions = federalTax + stateTax + ficaTotal + k401Contribution + healthDeduction;
  const takeHomePay = Math.max(0, gross - totalDeductions);
  const effectiveTaxRate = gross > 0 ? (totalDeductions / gross) * 100 : 0;

  return {
    grossIncome: gross,
    standardDeduction,
    preTaxDeductions,
    taxableIncome,
    federalTax,
    stateTax,
    socialSecurity,
    medicare,
    ficaTotal,
    k401Contribution,
    healthDeduction,
    totalDeductions,
    takeHomePay,
    effectiveTaxRate,
    marginalFederalRate,
    stateInfo,
    federalBands,
  };
}
