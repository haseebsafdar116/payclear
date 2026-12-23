import type { Metadata } from "next";
import { IR35Calculator } from "@/components/IR35Calculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TAX_YEAR_UK } from "@/lib/seoData";

export const metadata: Metadata = {
  title: `UK IR35 Calculator (${TAX_YEAR_UK})`,
  description: `Compare UK contractor take-home pay Inside IR35 (Umbrella) vs Outside IR35 (Ltd Co.) for ${TAX_YEAR_UK}.`,
};

const FAQS = [
  {
    question: "Why is Inside IR35 take-home pay lower than Outside IR35?",
    answer:
      "Inside IR35 contractors pay Employer NI, Apprenticeship Levy, umbrella fees, full Income Tax, and Employee NI from the gross contract rate. Outside IR35 limited company contractors typically extract a tax-efficient salary plus dividends after Corporation Tax.",
  },
  {
    question: "How much higher does an Inside IR35 day rate need to be?",
    answer:
      "As a rough rule of thumb, many UK contractors ask for 20%–30% more per day on an Inside IR35 umbrella role to match the net take-home pay of an Outside IR35 contract.",
  },
];

export default function IR35Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-12">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          🇬🇧 UK Contractor Tool · {TAX_YEAR_UK}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          IR35 Inside vs Outside Calculator
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Enter your contract day rate to instantly compare Limited Company (Outside IR35) against Umbrella Company (Inside IR35) take-home pay.
        </p>
      </div>

      <IR35Calculator />

      <section className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">IR35 FAQs</h2>
        <FaqAccordion items={FAQS} />
      </section>
    </div>
  );
}
