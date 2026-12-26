import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, TAX_YEAR_UK } from "@/lib/seoData";
import { calculateUKTax } from "@/lib/ukTax";
import { formatGBP, formatPercent } from "@/lib/format";
import { DirectAnswerCard } from "@/components/DirectAnswerCard";
import { UKCalculator } from "@/components/UKCalculator";

export const metadata: Metadata = {
  title: `UK £100k Tax Trap Explained (${TAX_YEAR_UK})`,
  description: `How the UK 60% effective tax trap works between £100,000 and £125,140, and how salary sacrifice pension saves thousands.`,
  alternates: { canonical: "/uk/100k-tax-trap/" },
};

export default function UK100kTaxTrapPage() {
  const noPension = calculateUKTax({
    annualGross: 120000,
    region: "england",
    pensionPercent: 0,
    pensionType: "salary_sacrifice",
    studentLoan: "none",
  });
  const withSacrifice = calculateUKTax({
    annualGross: 120000,
    region: "england",
    pensionPercent: 16.67, // £20,000 into pension
    pensionType: "salary_sacrifice",
    studentLoan: "none",
  });

  const taxSaved =
    noPension.incomeTax +
    noPension.nationalInsurance -
    (withSacrifice.incomeTax + withSacrifice.nationalInsurance);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "UK Tax", item: `${SITE_URL}/uk/salary-calculator/` },
      { "@type": "ListItem", position: 3, name: "£100k Tax Trap", item: `${SITE_URL}/uk/100k-tax-trap/` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl space-y-2">
        <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold">
          🇬🇧 UK Tax Guide · {TAX_YEAR_UK}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Escape the UK £100k (60%) Tax Trap
        </h1>
      </div>

      <DirectAnswerCard
        headline="How Much You Save on £120,000"
        answer={`Between £100,000 and £125,140, every £2 earned removes £1 of your £12,570 Personal Allowance — creating a 60% effective Income Tax rate (62% with NI). Sacrificing £20,000 from a £120,000 salary into your pension puts ${formatGBP(withSacrifice.pensionContribution)} into retirement while saving ${formatGBP(taxSaved)} in immediate Tax & NI.`}
        sourceLabel="GOV.UK"
        sourceUrl="https://www.gov.uk/income-tax-rates/income-over-100000"
        stats={[
          { label: "Marginal Rate (£100k–£125k)", value: "62% w/ NI" },
          { label: "£120k Tax Saved", value: formatGBP(taxSaved), accent: true },
          { label: "Pension Added", value: formatGBP(withSacrifice.pensionContribution), accent: true },
          { label: "Net Take-Home Drop", value: formatGBP(noPension.takeHomePay - withSacrifice.takeHomePay) },
        ]}
      />

      <UKCalculator initialSalary={120000} />

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Explore Tax Trap Salary Points
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[100000, 110000, 120000, 125000].map((amt) => (
            <Link
              key={amt}
              href={`/uk/salary/${amt}-after-tax/`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-3 text-center hover:border-emerald-500"
            >
              <span className="block text-base font-extrabold text-slate-900 dark:text-white tabular-nums">
                {formatGBP(amt)}
              </span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400">
                View {formatPercent(calculateUKTax({ annualGross: amt, region: "england", pensionPercent: 0, pensionType: "salary_sacrifice", studentLoan: "none" }).effectiveTaxRate)} eff. rate →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
