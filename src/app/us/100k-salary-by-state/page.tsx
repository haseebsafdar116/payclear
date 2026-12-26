import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, TAX_YEAR_US } from "@/lib/seoData";
import { calculateUSTax, US_STATES } from "@/lib/usTax";
import { formatPercent, formatUSD } from "@/lib/format";
import { DirectAnswerCard } from "@/components/DirectAnswerCard";

export const metadata: Metadata = {
  title: `$100k After Tax in Every US State (${TAX_YEAR_US})`,
  description: `2026 ranking of a $100,000 salary after tax across all 50 US states & DC, from highest take-home to lowest.`,
  alternates: { canonical: "/us/100k-salary-by-state/" },
};

export default function US100kRankingPage() {
  const ranked = US_STATES.map((st) => {
    const res = calculateUSTax({
      annualGross: 100000,
      stateCode: st.code,
      filingStatus: "single",
      k401Percent: 0,
      annualHealthDeduction: 0,
    });
    return { st, res };
  }).sort((a, b) => b.res.takeHomePay - a.res.takeHomePay);

  const highest = ranked[0];
  const lowest = ranked[ranked.length - 1];
  const gap = highest.res.takeHomePay - lowest.res.takeHomePay;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "US States", item: `${SITE_URL}/us/states/` },
      { "@type": "ListItem", position: 3, name: "$100k by State Ranking", item: `${SITE_URL}/us/100k-salary-by-state/` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl space-y-2">
        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          📊 2026 Data Study · All 50 States + DC
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          $100,000 After Tax in Every US State (Ranked)
        </h1>
      </div>

      <DirectAnswerCard
        headline="Key Finding (Single W-2, 2026)"
        answer={`On a $100,000 salary in ${TAX_YEAR_US}, zero-income-tax states (like Texas, Florida, and Washington) leave ${formatUSD(highest.res.takeHomePay)}/yr — up to ${formatUSD(gap)} more per year (${formatUSD(gap / 12)}/mo) than the highest-tax state (${lowest.st.name}: ${formatUSD(lowest.res.takeHomePay)}/yr).`}
        sourceLabel="IRS.gov"
        sourceUrl="https://www.irs.gov/filing/federal-income-tax-rates-and-brackets"
        stats={[
          { label: "Highest Net (0% States)", value: formatUSD(highest.res.takeHomePay), accent: true },
          { label: `Lowest (${lowest.st.code})`, value: formatUSD(lowest.res.takeHomePay) },
          { label: "Annual Gap", value: formatUSD(gap), accent: true },
          { label: "0% Tax States", value: "9 States" },
        ]}
      />

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="text-left px-5 py-3.5">Rank</th>
                <th className="text-left px-4 py-3.5">State</th>
                <th className="text-right px-4 py-3.5">Annual Take-Home</th>
                <th className="text-right px-4 py-3.5">Monthly Net</th>
                <th className="text-right px-4 py-3.5">State Tax</th>
                <th className="text-right px-5 py-3.5">Eff. Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {ranked.map(({ st, res }, idx) => (
                <tr key={st.code} className="hover:bg-emerald-50/40 dark:hover:bg-emerald-500/5">
                  <td className="px-5 py-3 font-bold text-slate-400">#{idx + 1}</td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/us/${st.slug}-paycheck-calculator/`}
                      className="font-extrabold text-slate-900 dark:text-white hover:text-emerald-600"
                    >
                      {st.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700 dark:text-emerald-400">
                    {formatUSD(res.takeHomePay)}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700 dark:text-slate-200">
                    {formatUSD(res.takeHomePay / 12)}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-500">
                    {st.type === "none" ? "$0" : formatUSD(res.stateTax)}
                  </td>
                  <td className="px-5 py-3 text-right text-slate-600 dark:text-slate-300">
                    {formatPercent(res.effectiveTaxRate)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
