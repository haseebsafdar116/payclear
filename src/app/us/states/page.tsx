import type { Metadata } from "next";
import Link from "next/link";
import { TAX_YEAR_US } from "@/lib/seoData";
import { calculateUSTax, US_STATES } from "@/lib/usTax";
import { formatPercent, formatUSD } from "@/lib/format";

export const metadata: Metadata = {
  title: `All 50 US State Paycheck Calculators (${TAX_YEAR_US})`,
  description: `Compare take-home pay on $85,000 across all 50 US states and DC for ${TAX_YEAR_US}. Highlighting the 9 zero-income-tax states.`,
};

export default function USStatesDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-8">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          🇺🇸 Complete 50-State Directory · {TAX_YEAR_US}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          US State Paycheck Calculators
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          See how much of an <strong>$85,000 single W-2 salary</strong> you keep in every US state (no 401(k)/health baseline). Click any state to run your exact numbers.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="text-left px-6 py-3.5">State</th>
                <th className="text-left px-4 py-3.5">Tax Type</th>
                <th className="text-right px-4 py-3.5">Est. Take-Home ($85k)</th>
                <th className="text-right px-4 py-3.5">State Tax</th>
                <th className="text-right px-6 py-3.5">Eff. Total Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {US_STATES.map((st) => {
                const res = calculateUSTax({
                  annualGross: 85000,
                  stateCode: st.code,
                  filingStatus: "single",
                  k401Percent: 0,
                  annualHealthDeduction: 0,
                });
                return (
                  <tr
                    key={st.code}
                    className="hover:bg-emerald-50/40 dark:hover:bg-emerald-500/5 transition-colors"
                  >
                    <td className="px-6 py-3.5">
                      <Link
                        href={`/us/${st.slug}-paycheck-calculator/`}
                        className="font-extrabold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                      >
                        {st.name} →
                      </Link>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          st.type === "none"
                            ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : st.type === "flat"
                            ? "bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {st.type === "none" ? "No Income Tax" : st.type === "flat" ? "Flat" : "Progressive"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold text-emerald-700 dark:text-emerald-400">
                      {formatUSD(res.takeHomePay)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-slate-500">
                      {st.type === "none" ? "$0" : formatUSD(res.stateTax)}
                    </td>
                    <td className="px-6 py-3.5 text-right font-semibold text-slate-600 dark:text-slate-300">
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
