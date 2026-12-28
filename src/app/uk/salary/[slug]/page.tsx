import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UKCalculator } from "@/components/UKCalculator";
import { DirectAnswerCard } from "@/components/DirectAnswerCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_URL, TAX_YEAR_UK, UK_SALARY_TIERS } from "@/lib/seoData";
import { calculateUKTax } from "@/lib/ukTax";
import { formatGBP, formatPercent } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return UK_SALARY_TIERS.map((amt) => ({
    slug: `${amt}-after-tax`,
  }));
}

function parseSalary(slug: string): number | null {
  const num = Number(slug.replace("-after-tax", ""));
  return UK_SALARY_TIERS.includes(num) ? num : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const salary = parseSalary(slug);
  if (!salary) return {};
  const eng = calculateUKTax({
    annualGross: salary,
    region: "england",
    pensionPercent: 0,
    pensionType: "salary_sacrifice",
    studentLoan: "none",
  });
  const shortK = `${(salary / 1000).toFixed(salary % 1000 === 0 ? 0 : 1)}k`;
  return {
    title: `£${shortK} After Tax UK (${TAX_YEAR_UK}) — ${formatGBP(eng.takeHomePay / 12)}/mo`,
    description: `${formatGBP(salary)} UK salary (${TAX_YEAR_UK}) leaves ${formatGBP(eng.takeHomePay)}/yr (${formatGBP(eng.takeHomePay / 12)}/mo) after Tax & NI.`,
    alternates: { canonical: `/uk/salary/${slug}/` },
  };
}

export default async function UKSalaryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const salary = parseSalary(slug);
  if (!salary) notFound();

  const eng = calculateUKTax({
    annualGross: salary,
    region: "england",
    pensionPercent: 0,
    pensionType: "salary_sacrifice",
    studentLoan: "none",
  });
  const sco = calculateUKTax({
    annualGross: salary,
    region: "scotland",
    pensionPercent: 0,
    pensionType: "salary_sacrifice",
    studentLoan: "none",
  });

  const idx = UK_SALARY_TIERS.indexOf(salary);
  const nearby = UK_SALARY_TIERS.slice(Math.max(0, idx - 3), Math.min(UK_SALARY_TIERS.length, idx + 4)).filter(
    (s) => s !== salary
  );

  const faqs = [
    {
      question: `How much is ${formatGBP(salary)} a year per month after tax in the UK?`,
      answer: `In England, Wales, and Northern Ireland (${TAX_YEAR_UK}, no pension or student loan), a ${formatGBP(salary)} salary leaves ${formatGBP(eng.takeHomePay / 12)} per month (${formatGBP(eng.takeHomePay)} per year) after ${formatGBP(eng.incomeTax)} in Income Tax and ${formatGBP(eng.nationalInsurance)} in National Insurance.`,
    },
    {
      question: `What is the effective tax rate on ${formatGBP(salary)}?`,
      answer: `Your effective tax and NI rate is ${formatPercent(eng.effectiveTaxRate)} in England/Wales/NI and ${formatPercent(sco.effectiveTaxRate)} in Scotland. Your marginal rate on the next £1 earned is ${formatPercent(eng.marginalRate, 0)}.`,
    },
    {
      question: `How much less is ${formatGBP(salary)} after tax in Scotland?`,
      answer: `In Scotland, take-home pay on ${formatGBP(salary)} is ${formatGBP(sco.takeHomePay)}/yr (${formatGBP(sco.takeHomePay / 12)}/mo) — a difference of ${formatGBP(eng.takeHomePay - sco.takeHomePay)} per year compared to England.`,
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
        { "@type": "ListItem", position: 2, name: "UK Salaries", item: `${SITE_URL}/uk/salaries/` },
        { "@type": "ListItem", position: 3, name: `${formatGBP(salary)} After Tax`, item: `${SITE_URL}/uk/salary/${slug}/` },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav className="text-xs font-medium text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-600">Home</Link>
        <span>/</span>
        <Link href="/uk/salaries/" className="hover:text-emerald-600">UK Salaries</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-semibold">{formatGBP(salary)} After Tax</span>
      </nav>

      {/* Hero Summary */}
      <div className="max-w-3xl space-y-2">
        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          🇬🇧 UK {TAX_YEAR_UK} Breakdown
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {formatGBP(salary)} After Tax in the UK
        </h1>
      </div>

      <DirectAnswerCard
        headline={`${formatGBP(salary)} UK Take-Home Summary (${TAX_YEAR_UK})`}
        answer={`On a ${formatGBP(salary)} annual salary in England, Wales, or Northern Ireland (no pension or student loan), your take-home pay is ${formatGBP(eng.takeHomePay)} per year (${formatGBP(eng.takeHomePay / 12)}/month or ${formatGBP(eng.takeHomePay / 52)}/week) after ${formatGBP(eng.incomeTax)} Income Tax and ${formatGBP(eng.nationalInsurance)} National Insurance.`}
        sourceLabel="GOV.UK"
        sourceUrl="https://www.gov.uk/income-tax-rates"
        stats={[
          { label: "Annual Take-Home", value: formatGBP(eng.takeHomePay), accent: true },
          { label: "Monthly Net", value: formatGBP(eng.takeHomePay / 12), accent: true },
          { label: "Scotland Net", value: formatGBP(sco.takeHomePay) },
          { label: "Eff. Tax Rate", value: formatPercent(eng.effectiveTaxRate) },
        ]}
      />

      {/* Pre-rendered England vs Scotland Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">England, Wales &amp; NI</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-1">
              {formatGBP(eng.takeHomePay)}<span className="text-sm font-medium text-slate-400"> /yr</span>
            </p>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {formatGBP(eng.takeHomePay / 12)}/mo · Tax &amp; NI: {formatGBP(eng.incomeTax + eng.nationalInsurance)}
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold tabular-nums">
            {formatPercent(eng.effectiveTaxRate)} eff.
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Scotland</p>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-1">
              {formatGBP(sco.takeHomePay)}<span className="text-sm font-medium text-slate-400"> /yr</span>
            </p>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {formatGBP(sco.takeHomePay / 12)}/mo · Tax &amp; NI: {formatGBP(sco.incomeTax + sco.nationalInsurance)}
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-bold tabular-nums">
            {formatPercent(sco.effectiveTaxRate)} eff.
          </span>
        </div>
      </div>

      {/* Interactive Calculator pre-loaded with this salary */}
      <UKCalculator initialSalary={salary} />

      {/* Nearby Salaries Internal Linking */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Compare Nearby UK Salaries
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {nearby.map((amt) => (
            <Link
              key={amt}
              href={`/uk/salary/${amt}-after-tax/`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-3 text-center hover:border-emerald-500 transition-colors"
            >
              <span className="block text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
                {formatGBP(amt)}
              </span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400">View breakdown</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {formatGBP(salary)} Salary FAQs
        </h2>
        <FaqAccordion items={faqs} />
      </section>
    </div>
  );
}
