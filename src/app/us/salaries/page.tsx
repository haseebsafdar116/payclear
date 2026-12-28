import type { Metadata } from "next";
import Link from "next/link";
import { TAX_YEAR_US, US_SALARY_TIERS } from "@/lib/seoData";
import { calculateUSTax } from "@/lib/usTax";
import { formatPercent, formatUSD } from "@/lib/format";

export const metadata: Metadata = {
  title: `US Salaries After Tax (${TAX_YEAR_US})`,
  description: `Pre-calculated ${TAX_YEAR_US} US take-home pay tables from $35k to $250k (yearly, monthly & biweekly) after Federal & FICA taxes.`,
  alternates: { canonical: "/us/salaries/" },
};

export default function USSalariesDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          🇺🇸 National Salary Directory · {TAX_YEAR_US}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          US Salaries After Taxes ({TAX_YEAR_US})
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Single W-2 baseline with 0% state tax (Texas/Florida/Washington). Click any salary to compare California, adjust 401(k), or switch between 2026 &amp; 2027 IRS brackets.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="text-left px-6 py-3.5">Annual Gross</th>
                <th className="text-right px-4 py-3.5">Yearly Net</th>
                <th className="text-right px-4 py-3.5">Monthly Net</th>
                <th className="text-right px-4 py-3.5">Biweekly Net</th>
                <th className="text-right px-6 py-3.5">Eff. Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {US_SALARY_TIERS.map((amt) => {
                const res = calculateUSTax({
                  annualGross: amt,
                  stateCode: "TX",
                  filingStatus: "single",
                  k401Percent: 0,
                  annualHealthDeduction: 0,
                });
                return (
                  <tr
                    key={amt}
                    className="hover:bg-emerald-50/40 dark:hover:bg-emerald-500/5 transition-colors"
                  >
                    <td className="px-6 py-3.5">
                      <Link
                        href={`/us/salary/${amt}-after-tax/`}
                        className="font-extrabold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                      >
                        {formatUSD(amt)} →
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold text-emerald-700 dark:text-emerald-400">
                      {formatUSD(res.takeHomePay)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-slate-800 dark:text-slate-200">
                      {formatUSD(res.takeHomePay / 12)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-slate-600 dark:text-slate-300">
                      {formatUSD(res.takeHomePay / 26)}
                    </td>
                    <td className="px-6 py-3.5 text-right text-slate-500">
                      {formatPercent(res.effectiveTaxRate)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
