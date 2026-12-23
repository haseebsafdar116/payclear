import type { Metadata } from "next";
import Link from "next/link";
import { TAX_YEAR_US, US_HOURLY_RATES } from "@/lib/seoData";
import { calculateUSTax } from "@/lib/usTax";
import { formatPercent, formatUSD } from "@/lib/format";

export const metadata: Metadata = {
  title: `US Hourly to Salary (${TAX_YEAR_US})`,
  description: `Convert US hourly wages ($15/hr to $100/hr) to annual, monthly, and bi-weekly take-home pay (${TAX_YEAR_US}).`,
};

export default function USHourlyDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          🇺🇸 Hourly Wages · {TAX_YEAR_US}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          US Hourly Wage to Salary After Tax
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Based on a full-time 40-hour week (2,080 hours/year), single W-2 baseline with 0% state tax (Texas). Click any rate to switch to your state.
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
                <th className="text-right px-4 py-3.5">Bi-Weekly</th>
                <th className="text-right px-6 py-3.5">Eff. Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {US_HOURLY_RATES.map((rate) => {
                const annualGross = rate * 40 * 52;
                const res = calculateUSTax({
                  annualGross,
                  stateCode: "TX",
                  filingStatus: "single",
                  k401Percent: 0,
                  annualHealthDeduction: 0,
                });
                return (
                  <tr key={rate} className="hover:bg-emerald-50/40 dark:hover:bg-emerald-500/5">
                    <td className="px-6 py-3.5">
                      <Link
                        href={`/us/hourly/${rate}-an-hour-after-tax/`}
                        className="font-extrabold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                      >
                        {formatUSD(rate)} / hour →
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-right text-slate-600 dark:text-slate-300">
                      {formatUSD(annualGross)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold text-emerald-700 dark:text-emerald-400">
                      {formatUSD(res.takeHomePay / 12)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-slate-800 dark:text-slate-200">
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
