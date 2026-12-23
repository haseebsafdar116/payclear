import type { Metadata } from "next";
import Link from "next/link";
import { UKCalculator } from "@/components/UKCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TAX_YEAR_UK, UK_SALARY_TIERS } from "@/lib/seoData";
import { formatGBP } from "@/lib/format";

export const metadata: Metadata = {
  title: `UK Salary Calculator (${TAX_YEAR_UK})`,
  description: `Free UK take-home pay calculator for ${TAX_YEAR_UK}. Includes Income Tax, NI, Scotland, Pension & Student Loans.`,
};

const UK_FAQS = [
  {
    question: `What is the UK Personal Allowance for ${TAX_YEAR_UK}?`,
    answer:
      "The standard Personal Allowance is £12,570. Income above £100,000 reduces your Personal Allowance by £1 for every £2 earned, reaching £0 at £125,140.",
  },
  {
    question: "How does Salary Sacrifice pension save extra money?",
    answer:
      "Salary sacrifice reduces both your taxable income and your National Insurance-able pay, so you save Income Tax and Class 1 Employee NI on every pound contributed.",
  },
  {
    question: "Are Scottish income tax rates different from England?",
    answer:
      "Yes. Scotland has six income tax bands (19% Starter, 20% Basic, 21% Intermediate, 42% Higher, 45% Advanced, and 48% Top). National Insurance rates are the same across the UK.",
  },
];

export default function UKSalaryCalculatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-12">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          🇬🇧 UK Tax Calculator · {TAX_YEAR_UK}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          UK Salary &amp; Take-Home Pay Calculator
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Instant calculation for England, Wales, Northern Ireland, and Scotland. Adjust pension, student loans, hourly rates, and bonuses live.
        </p>
      </div>

      <UKCalculator />

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Jump to an Exact UK Salary Breakdown
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
          {UK_SALARY_TIERS.slice(0, 21).map((amt) => (
            <Link
              key={amt}
              href={`/uk/salary/${amt}-after-tax/`}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-3 py-2 text-center text-sm font-bold text-slate-800 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-600 tabular-nums transition-colors"
            >
              {formatGBP(amt)}
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={UK_FAQS} />
      </section>
    </div>
  );
}
