import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact PayClear",
  description: "Report a tax rate update, suggest a new UK/US calculator, or reach the PayClear team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Get In Touch
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Contact PayClear
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Found a tax rate update, want a new calculator added, or interested in partnering? Drop us a note anytime.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-7 space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">General &amp; Feedback</p>
          <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">hello@payclear.io</p>
        </div>
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Partnerships &amp; Corrections</p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            When reporting a tax update or discrepancy, please include the country (UK or US), state/region, tax year, and gross salary so we can verify and update our tables quickly.
          </p>
        </div>
      </div>
    </div>
  );
}
