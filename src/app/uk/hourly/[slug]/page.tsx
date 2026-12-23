import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UKCalculator } from "@/components/UKCalculator";
import { TAX_YEAR_UK, UK_HOURLY_RATES } from "@/lib/seoData";
import { calculateUKTax } from "@/lib/ukTax";
import { formatGBP, formatPercent } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return UK_HOURLY_RATES.map((rate) => ({
    slug: `${String(rate).replace(".", "-")}-an-hour-after-tax`,
  }));
}

function parseRate(slug: string): number | null {
  const clean = slug.replace("-an-hour-after-tax", "").replace("-", ".");
  const num = Number(clean);
  return UK_HOURLY_RATES.includes(num) ? num : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rate = parseRate(slug);
  if (!rate) return {};
  const gross = rate * 37.5 * 52;
  const res = calculateUKTax({
    annualGross: gross,
    region: "england",
    pensionPercent: 0,
    pensionType: "salary_sacrifice",
    studentLoan: "none",
  });
  return {
    title: `${formatGBP(rate, rate % 1 === 0 ? 0 : 2)}/hr After Tax UK (${TAX_YEAR_UK})`,
    description: `${formatGBP(rate, rate % 1 === 0 ? 0 : 2)}/hr equals ${formatGBP(gross)}/yr gross or ${formatGBP(res.takeHomePay / 12)}/mo after tax in the UK (${TAX_YEAR_UK}).`,
    alternates: { canonical: `/uk/hourly/${slug}/` },
  };
}

export default async function UKHourlyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rate = parseRate(slug);
  if (!rate) notFound();

  const annualGross = rate * 37.5 * 52;
  const res = calculateUKTax({
    annualGross,
    region: "england",
    pensionPercent: 0,
    pensionType: "salary_sacrifice",
    studentLoan: "none",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-10">
      <nav className="text-xs font-medium text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-600">Home</Link>
        <span>/</span>
        <Link href="/uk/hourly/" className="hover:text-emerald-600">UK Hourly Wages</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-semibold">{formatGBP(rate, rate % 1 === 0 ? 0 : 2)}/hr</span>
      </nav>

      <div className="max-w-3xl space-y-3">
        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          🇬🇧 UK Hourly Breakdown · {TAX_YEAR_UK}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {formatGBP(rate, rate % 1 === 0 ? 0 : 2)} an Hour After Tax in the UK
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Working 37.5 hours/week gives you <strong className="tabular-nums">{formatGBP(annualGross)}</strong> gross per year — leaving{" "}
          <strong className="text-emerald-600 dark:text-emerald-400 tabular-nums">{formatGBP(res.takeHomePay / 12)}/month</strong> ({formatGBP(res.takeHomePay / 52)}/week) after{" "}
          {formatPercent(res.effectiveTaxRate)} effective tax &amp; NI.
        </p>
      </div>

      <UKCalculator initialSalary={Math.round(annualGross)} />

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Other UK Hourly Rates</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
          {UK_HOURLY_RATES.filter((r) => r !== rate).map((r) => (
            <Link
              key={r}
              href={`/uk/hourly/${String(r).replace(".", "-")}-an-hour-after-tax/`}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-3 py-2.5 text-center text-sm font-bold text-slate-900 dark:text-white hover:border-emerald-500 tabular-nums"
            >
              {formatGBP(r, r % 1 === 0 ? 0 : 2)}/hr
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
