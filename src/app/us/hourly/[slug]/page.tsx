import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { USCalculator } from "@/components/USCalculator";
import { TAX_YEAR_US, US_HOURLY_RATES } from "@/lib/seoData";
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
    title: `${formatUSD(rate)}/hr After Tax US (${TAX_YEAR_US})`,
    description: `${formatUSD(rate)}/hr equals ${formatUSD(gross)}/yr gross or ${formatUSD(res.takeHomePay / 26)} bi-weekly after federal and FICA taxes.`,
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

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-10">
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
          {formatUSD(rate)} an Hour Is How Much a Year After Tax?
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
          At 40 hours/week, <strong className="tabular-nums">{formatUSD(rate)}/hr</strong> is{" "}
          <strong className="tabular-nums">{formatUSD(annualGross)}/yr gross</strong> — leaving roughly{" "}
          <strong className="text-emerald-600 dark:text-emerald-400 tabular-nums">{formatUSD(res.takeHomePay / 26)} bi-weekly</strong> in a 0% state-tax state ({formatPercent(res.effectiveTaxRate)} effective tax). Select your state below:
        </p>
      </div>

      <USCalculator initialSalary={annualGross} initialStateCode="TX" />

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Other US Hourly Rates</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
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
