import type { Metadata } from "next";
import Link from "next/link";
import { USCalculator } from "@/components/USCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TAX_YEAR_US } from "@/lib/seoData";
import { US_STATES } from "@/lib/usTax";

export const metadata: Metadata = {
  title: `US Paycheck Calculator (${TAX_YEAR_US})`,
  description: `Free ${TAX_YEAR_US} US paycheck calculator for all 50 states. Includes Federal, State, FICA, 401(k) & W-2/1099.`,
};

const US_FAQS = [
  {
    question: "Which US states have 0% personal income tax?",
    answer:
      "Nine states have no personal income tax on earned wages: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming.",
  },
  {
    question: "How does pre-tax 401(k) reduce my paycheck taxes?",
    answer:
      "Traditional 401(k) contributions are deducted before federal and most state income taxes are calculated, lowering your taxable income immediately.",
  },
  {
    question: "What is the difference between W-2 and 1099 FICA taxes?",
    answer:
      "W-2 employees split FICA taxes with their employer (6.2% Social Security + 1.45% Medicare). 1099 independent contractors pay both halves (12.4% + 2.9%).",
  },
];

export default function USPaycheckCalculatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-12">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          🇺🇸 US Tax Calculator · {TAX_YEAR_US}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          US Paycheck &amp; Take-Home Pay Calculator
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Estimate your bi-weekly, monthly, or yearly paycheck across all 50 states + DC. Switch between W-2 and 1099 self-employed instantly.
        </p>
      </div>

      <USCalculator />

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Browse by State
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
          {US_STATES.slice(0, 18).map((st) => (
            <Link
              key={st.code}
              href={`/us/${st.slug}-paycheck-calculator/`}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-3 py-2 text-center text-sm font-bold text-slate-800 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-600 transition-colors"
            >
              {st.name}
            </Link>
          ))}
        </div>
        <Link
          href="/us/states/"
          className="inline-block text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          View all 50 states + DC →
        </Link>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={US_FAQS} />
      </section>
    </div>
  );
}
