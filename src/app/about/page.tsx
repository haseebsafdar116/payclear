import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Sparkles, Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "About PayClear — Clear UK & US Take-Home Pay Tools",
  description:
    "PayClear builds fast, accurate, ad-clutter-free take-home pay calculators for the UK and USA.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          About PayClear
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Modern tax clarity for the UK &amp; USA.
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Most legacy salary calculators feel stuck in 2012 — crowded corporate tables, confusing inputs, or aggressive popups. PayClear was built to give employees, contractors, and job seekers instant, transparent take-home pay answers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: Sparkles,
            title: "Zero Clutter",
            desc: "Instant answers above the fold on both desktop and mobile without disruptive popups.",
          },
          {
            icon: ShieldCheck,
            title: "Transparent Math",
            desc: "Every calculation uses published UK HMRC (2026/27) and US Federal/State (2026) rules.",
          },
          {
            icon: Scale,
            title: "Decision-Ready",
            desc: "Side-by-side Offer Compare and IR35 tools help you compare real net income before signing.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6"
          >
            <item.icon className="w-5 h-5 text-emerald-500 mb-3" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">{item.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-7 space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">How We Keep Data Updated</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          We review tax bands, National Insurance/FICA thresholds, personal allowances, and student loan repayment rules whenever official budgets take effect. Read our full{" "}
          <Link href="/methodology/" className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
            Tax Methodology
          </Link>{" "}
          for formulas and official government sources.
        </p>
      </div>
    </div>
  );
}
