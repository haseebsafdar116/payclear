import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { USCalculator } from "@/components/USCalculator";
import { DirectAnswerCard } from "@/components/DirectAnswerCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_URL, TAX_YEAR_US, US_SALARY_TIERS } from "@/lib/seoData";
import { calculateUSTax } from "@/lib/usTax";
import { formatPercent, formatUSD } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return US_SALARY_TIERS.map((amt) => ({
    slug: `${amt}-after-tax`,
  }));
}

function parseSalary(slug: string): number | null {
  const num = Number(slug.replace("-after-tax", ""));
  return US_SALARY_TIERS.includes(num) ? num : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const salary = parseSalary(slug);
  if (!salary) return {};
  const tx = calculateUSTax({
    annualGross: salary,
    stateCode: "TX",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });
  const shortK = `${Math.round(salary / 1000)}k`;
  return {
    title: `$${shortK} After Taxes (${TAX_YEAR_US}) — ${formatUSD(tx.takeHomePay / 12)}/mo`,
    description: `${formatUSD(salary)} a year is ${formatUSD(tx.takeHomePay / 12)}/mo (${formatUSD(tx.takeHomePay / 26)} biweekly) after taxes in 0% tax states (${TAX_YEAR_US}).`,
    alternates: { canonical: `/us/salary/${slug}/` },
  };
}

export default async function USSalaryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const salary = parseSalary(slug);
  if (!salary) notFound();

  const tx = calculateUSTax({
    annualGross: salary,
    stateCode: "TX",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });
  const ca = calculateUSTax({
    annualGross: salary,
    stateCode: "CA",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });
  const ny = calculateUSTax({
    annualGross: salary,
    stateCode: "NY",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });

  const idx = US_SALARY_TIERS.indexOf(salary);
  const nearby = US_SALARY_TIERS.slice(
    Math.max(0, idx - 3),
    Math.min(US_SALARY_TIERS.length, idx + 4)
  ).filter((s) => s !== salary);

  const shortK = `${Math.round(salary / 1000)}k`;

  const faqs = [
    {
      question: `${shortK} a year is how much a month after taxes?`,
      answer: `For a single W-2 filer in ${TAX_YEAR_US} (0% state income tax such as Texas, Florida, or Washington), ${formatUSD(salary)} a year leaves about ${formatUSD(tx.takeHomePay / 12)} per month (${formatUSD(tx.takeHomePay / 26)} biweekly). In California it is roughly ${formatUSD(ca.takeHomePay / 12)}/mo, and in New York about ${formatUSD(ny.takeHomePay / 12)}/mo.`,
    },
    {
      question: `How much is ${formatUSD(salary)} biweekly after taxes?`,
      answer: `Paid every two weeks (26 paychecks/year), ${formatUSD(salary)} comes out to roughly ${formatUSD(tx.takeHomePay / 26)} biweekly in a no-income-tax state after ${formatUSD(tx.federalTax)} Federal tax and ${formatUSD(tx.ficaTotal)} FICA.`,
    },
    {
      question: `What is the effective tax rate on a ${formatUSD(salary)} salary in ${TAX_YEAR_US}?`,
      answer: `Using official ${TAX_YEAR_US} IRS Rev. Proc. 2026-35 brackets, your effective Federal + FICA tax rate is ${formatPercent(tx.effectiveTaxRate)} in 0%-tax states, ${formatPercent(ca.effectiveTaxRate)} in California, and ${formatPercent(ny.effectiveTaxRate)} in New York.`,
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "US Salaries", item: `${SITE_URL}/us/salaries/` },
        { "@type": "ListItem", position: 3, name: `$${shortK} After Taxes`, item: `${SITE_URL}/us/salary/${slug}/` },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-xs font-medium text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-600">Home</Link>
        <span>/</span>
        <Link href="/us/salaries/" className="hover:text-emerald-600">US Salaries</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-semibold">{formatUSD(salary)}</span>
      </nav>

      <div className="max-w-3xl space-y-2">
        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          🇺🇸 US {TAX_YEAR_US} IRS Breakdown (Rev. Proc. 2026-35)
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          ${shortK} a Year Is How Much a Month After Taxes? ({TAX_YEAR_US})
        </h1>
      </div>

      <DirectAnswerCard
        headline={`${formatUSD(salary)} Take-Home Summary (${TAX_YEAR_US})`}
        answer={`In a 0% state-tax state (Texas, Florida, Washington), a ${formatUSD(salary)} single W-2 salary leaves approximately ${formatUSD(tx.takeHomePay)}/year, ${formatUSD(tx.takeHomePay / 12)}/month, or ${formatUSD(tx.takeHomePay / 26)} biweekly after Federal and FICA taxes.`}
        sourceLabel="IRS.gov"
        sourceUrl="https://www.irs.gov/filing/federal-income-tax-rates-and-brackets"
        stats={[
          { label: "0% State (Monthly)", value: formatUSD(tx.takeHomePay / 12), accent: true },
          { label: "0% State (Biweekly)", value: formatUSD(tx.takeHomePay / 26), accent: true },
          { label: "California (Monthly)", value: formatUSD(ca.takeHomePay / 12) },
          { label: "New York (Monthly)", value: formatUSD(ny.takeHomePay / 12) },
        ]}
      />

      <USCalculator initialSalary={salary} initialStateCode="TX" />

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Compare Nearby US Salaries
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {nearby.map((amt) => (
            <Link
              key={amt}
              href={`/us/salary/${amt}-after-tax/`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-3 text-center hover:border-emerald-500 transition-colors"
            >
              <span className="block text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
                {formatUSD(amt)}
              </span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400">View breakdown</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          ${shortK} Salary After Taxes — FAQs
        </h2>
        <FaqAccordion items={faqs} />
      </section>
    </div>
  );
}
