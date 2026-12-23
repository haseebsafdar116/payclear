import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tax Disclaimer — PayClear",
  description: "Important disclaimer regarding estimates calculated by PayClear.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Legal
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Tax &amp; Financial Disclaimer
        </h1>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-7 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          All calculations, comparisons, charts, and tax breakdowns provided by <strong>PayClear</strong> are strictly for informational and planning purposes only. They do not constitute formal tax, accounting, legal, or financial advice.
        </p>
        <p>
          While we make every effort to keep UK HMRC (2026/27) and US Federal/State (2026) rates accurate and current, individual tax situations vary significantly based on local city/county taxes, tax codes, benefits in kind, IR35 status determinations, marriage allowances, and retirement plan rules.
        </p>
        <p>
          Before making major employment, relocation, or incorporation decisions, please consult a qualified Chartered Accountant (UK), CPA (US), HMRC, or the IRS.
        </p>
      </div>
    </div>
  );
}
