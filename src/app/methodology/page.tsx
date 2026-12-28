import type { Metadata } from "next";
import { TAX_YEAR_UK, TAX_YEAR_US } from "@/lib/seoData";

export const metadata: Metadata = {
  title: `Tax Methodology & Sources`,
  description:
    "How PayClear calculates UK (2026/27 HMRC) and US (2026 Federal, State & FICA) take-home pay using official sources.",
};

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          E-E-A-T &amp; Transparency
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Tax Methodology &amp; Sources
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Updated for the UK {TAX_YEAR_UK} HMRC tax year and the US {TAX_YEAR_US} federal/state tax year.
        </p>
      </div>

      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-7 space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">🇬🇧 United Kingdom ({TAX_YEAR_UK})</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <li><strong>Personal Allowance:</strong> £12,570, tapered by £1 for every £2 earned above £100,000 (down to £0 at £125,140).</li>
          <li><strong>England, Wales &amp; NI Bands:</strong> 20% Basic (to £37,700 taxable), 40% Higher (to £112,570 taxable), 45% Additional (above £112,570).</li>
          <li><strong>Scotland Bands:</strong> 19% Starter, 20% Basic, 21% Intermediate, 42% Higher, 45% Advanced, 48% Top.</li>
          <li><strong>Employee Class 1 NI:</strong> 0% up to £12,570, 8% between £12,570 and £50,270, 2% above £50,270.</li>
          <li><strong>Student Loans:</strong> Plan 1 (9% over £26,065), Plan 2 (9% over £28,470), Plan 4 (9% over £32,745), Plan 5 (9% over £25,000), Postgrad (6% over £21,000).</li>
          <li><strong>Official Reference:</strong> <a href="https://www.gov.uk/income-tax-rates" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline">GOV.UK Income Tax Rates</a></li>
        </ul>
      </section>

      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-7 space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">🇺🇸 United States (2026 &amp; {TAX_YEAR_US})</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <li><strong>2027 Standard Deduction (IRS Rev. Proc. 2026-35):</strong> Single $16,600 · Married Filing Jointly $33,200 · Head of Household $24,925.</li>
          <li><strong>2026 Standard Deduction (IRS Rev. Proc. 2025-32):</strong> Single $16,100 · Married Filing Jointly $32,200 · Head of Household $24,150.</li>
          <li><strong>Federal Income Tax:</strong> Progressive 7-bracket schedule (10%, 12%, 22%, 24%, 32%, 35%, 37%) with interactive 2026/2027 year switching.</li>
          <li><strong>FICA (W-2):</strong> 6.2% Social Security + 1.45% Medicare (+0.9% Additional Medicare over $200,000 single / $250,000 MFJ). 1099 contractors double the base SS/Medicare rates.</li>
          <li><strong>State Income Tax:</strong> Models all 50 states + DC, distinguishing zero-tax states (TX, FL, WA, NV, NH, SD, TN, AK, WY), flat-tax states, and progressive states.</li>
          <li><strong>Official Reference:</strong> <a href="https://www.irs.gov/filing/federal-income-tax-rates-and-brackets" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline">IRS Federal Tax Brackets</a></li>
        </ul>
      </section>

      <section className="rounded-3xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 p-6 text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
        <strong>Note on Precision:</strong> PayClear provides high-accuracy planning estimates. Actual paychecks may vary slightly based on municipal/local city taxes (e.g., NYC, Philadelphia), employer benefit rules, tax codes (non-1257L), or W-4 adjustments. Always verify final figures with a licensed accountant or payroll provider.
      </section>
    </div>
  );
}
