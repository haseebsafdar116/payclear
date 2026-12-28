import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { USCalculator } from "@/components/USCalculator";
import { DirectAnswerCard } from "@/components/DirectAnswerCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_URL, TAX_YEAR_US, US_HOURLY_RATES } from "@/lib/seoData";
import { calculateUSTax } from "@/lib/usTax";
import { formatPercent, formatUSD } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return US_HOURLY_RATES.map((rate) => ({
    slug: `${rate}-an-hour-after-tax`,
  }));
}

function parseRate(slug: string): number | null {
  const num = Number(slug.replace("-an-hour-after-tax", ""));
  return US_HOURLY_RATES.includes(num) ? num : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rate = parseRate(slug);
  if (!rate) return {};
  const gross = rate * 40 * 52;
  const res = calculateUSTax({
    annualGross: gross,
    stateCode: "TX",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });
  return {
    title: `${formatUSD(rate)}/hr After Taxes (${TAX_YEAR_US}) — ${formatUSD(res.takeHomePay)}/yr`,
    description: `${formatUSD(rate)} an hour is ${formatUSD(res.takeHomePay)}/yr, ${formatUSD(res.takeHomePay / 12)}/mo, or ${formatUSD(res.takeHomePay / 26)} biweekly after taxes.`,
    alternates: { canonical: `/us/hourly/${slug}/` },
  };
}

export default async function USHourlyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rate = parseRate(slug);
  if (!rate) notFound();

  const annualGross = rate * 40 * 52;
  const res = calculateUSTax({
    annualGross,
    stateCode: "TX",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });

  const caRes = calculateUSTax({
    annualGross,
    stateCode: "CA",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });

  const faqs = [
    {
      question: `${formatUSD(rate)} an hour is how much a year after taxes?`,
      answer: `Working full-time (40 hours/week, 52 weeks/year = 2,080 hours), ${formatUSD(rate)} per hour equals ${formatUSD(annualGross)} gross per year. In a 0% state-tax state (like Texas, Florida, or Washington), net take-home pay is roughly ${formatUSD(res.takeHomePay)}/year after Federal and FICA taxes (vs about ${formatUSD(caRes.takeHomePay)}/year in California).`,
    },
    {
      question: `${formatUSD(rate)} an hour is how much a month after taxes?`,
      answer: `After Federal and FICA taxes in a no-income-tax state, ${formatUSD(rate)} an hour leaves approximately ${formatUSD(res.takeHomePay / 12)} per month in your bank account. In California, monthly take-home is roughly ${formatUSD(caRes.takeHomePay / 12)}.`,
    },
    {
      question: `${formatUSD(rate)} an hour is how much biweekly after taxes?`,
      answer: `Paid every two weeks (26 paychecks/year), ${formatUSD(rate)} an hour comes out to about ${formatUSD(res.takeHomePay / 26)} biweekly after taxes in a 0% state-tax state (around ${formatUSD(caRes.takeHomePay / 26)} biweekly in California).`,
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
        { "@type": "ListItem", position: 2, name: "US Hourly Wages", item: `${SITE_URL}/us/hourly/` },
        { "@type": "ListItem", position: 3, name: `${formatUSD(rate)}/hr`, item: `${SITE_URL}/us/hourly/${slug}/` },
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
        <Link href="/us/hourly/" className="hover:text-emerald-600">US Hourly Wages</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-semibold">{formatUSD(rate)}/hr</span>
      </nav>

      <div className="max-w-3xl space-y-3">
        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          🇺🇸 US Hourly Breakdown · {TAX_YEAR_US}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {formatUSD(rate)} an Hour After Taxes: Yearly, Monthly &amp; Biweekly
        </h1>
      </div>

      <DirectAnswerCard
        headline={`${formatUSD(rate)}/hr Take-Home Summary (${TAX_YEAR_US})`}
        answer={`At 40 hours/week, ${formatUSD(rate)} an hour equals ${formatUSD(annualGross)} gross per year. In a 0% state-tax state (Texas, Florida, Washington), you keep approximately ${formatUSD(res.takeHomePay)}/year, ${formatUSD(res.takeHomePay / 12)}/month, or ${formatUSD(res.takeHomePay / 26)} biweekly after Federal and FICA taxes.`}
        sourceLabel="IRS.gov"
        sourceUrl="https://www.irs.gov/filing/federal-income-tax-rates-and-brackets"
        stats={[
          { label: "Yearly Net", value: formatUSD(res.takeHomePay), accent: true },
          { label: "Monthly Net", value: formatUSD(res.takeHomePay / 12), accent: true },
          { label: "Biweekly Net", value: formatUSD(res.takeHomePay / 26) },
          { label: "California Net/yr", value: formatUSD(caRes.takeHomePay) },
        ]}
      />

      <USCalculator initialSalary={annualGross} initialStateCode="TX" />

      <section className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {formatUSD(rate)}/hr After Tax — FAQs
        </h2>
        <FaqAccordion items={faqs} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Other US Hourly Rates</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
          {US_HOURLY_RATES.filter((r) => r !== rate).map((r) => (
            <Link
              key={r}
              href={`/us/hourly/${r}-an-hour-after-tax/`}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-3 py-2.5 text-center text-sm font-bold text-slate-900 dark:text-white hover:border-emerald-500 tabular-nums"
            >
              {formatUSD(r)}/hr
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
