import type { Metadata } from "next";
import Link from "next/link";
import { TAX_YEAR_UK, UK_HOURLY_RATES } from "@/lib/seoData";
import { calculateUKTax } from "@/lib/ukTax";
import { formatGBP, formatPercent } from "@/lib/format";

export const metadata: Metadata = {
  title: `UK Hourly to Salary (${TAX_YEAR_UK})`,
  description: `Convert UK hourly wages (£12.21/hr to £50/hr) to annual, monthly, and weekly take-home pay (${TAX_YEAR_UK}).`,
};

export default function UKHourlyDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          🇬🇧 Hourly Wages · {TAX_YEAR_UK}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          UK Hourly Wage to Salary After Tax
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Based on a standard 37.5-hour working week (1,950 hours/year). Click any rate for a full interactive breakdown.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="text-left px-6 py-3.5">Hourly Rate</th>
                <th className="text-right px-4 py-3.5">Annual Gross</th>
                <th className="text-right px-4 py-3.5">Monthly Take-Home</th>
                <th className="text-right px-4 py-3.5">Weekly Take-Home</th>
                <th className="text-right px-6 py-3.5">Eff. Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {UK_HOURLY_RATES.map((rate) => {
                const annualGross = rate * 37.5 * 52;
                const res = calculateUKTax({
                  annualGross,
                  region: "england",
                  pensionPercent: 0,
                  pensionType: "salary_sacrifice",
                  studentLoan: "none",
                });
                const slug = String(rate).replace(".", "-");
                return (
                  <tr key={rate} className="hover:bg-emerald-50/40 dark:hover:bg-emerald-500/5">
                    <td className="px-6 py-3.5">
                      <Link
                        href={`/uk/hourly/${slug}-an-hour-after-tax/`}
                        className="font-extrabold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                      >
                        {formatGBP(rate, rate % 1 === 0 ? 0 : 2)} / hour →
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-right text-slate-600 dark:text-slate-300">
                      {formatGBP(annualGross)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold text-emerald-700 dark:text-emerald-400">
                      {formatGBP(res.takeHomePay / 12)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-slate-800 dark:text-slate-200">
                      {formatGBP(res.takeHomePay / 52)}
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
