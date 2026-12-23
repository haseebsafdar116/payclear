import type { Metadata } from "next";
import { OfferCompare } from "@/components/OfferCompare";
import { TAX_YEAR_UK, TAX_YEAR_US } from "@/lib/seoData";

export const metadata: Metadata = {
  title: `Offer Comparison Calculator (UK & US)`,
  description:
    "Compare two job offers side by side across US states or UK regions to see which gives higher take-home pay.",
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-8">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Side-by-Side Tool
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Compare Two Job Offers
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          A higher gross salary doesn&apos;t always mean more money in the bank. Compare state taxes, regional bands, and pension/401(k) contributions side by side.
        </p>
      </div>

      <OfferCompare />
    </div>
  );
}
