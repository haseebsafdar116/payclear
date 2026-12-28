import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { USCalculator } from "@/components/USCalculator";
import { DirectAnswerCard } from "@/components/DirectAnswerCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_URL, TAX_YEAR_US, TOP_US_STATE_SLUGS, US_COMBO_SALARIES } from "@/lib/seoData";
import { calculateUSTax, US_STATES } from "@/lib/usTax";
import { formatPercent, formatUSD } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { slug: string; salary: string }[] = [];
  for (const stateSlug of TOP_US_STATE_SLUGS) {
    for (const amt of US_COMBO_SALARIES) {
      params.push({
        slug: stateSlug,
        salary: `${amt}-after-tax`,
      });
    }
  }
  return params;
}

function parseCombo(slug: string, salaryParam: string) {
  if (!TOP_US_STATE_SLUGS.includes(slug)) return null;
  const st = US_STATES.find((s) => s.slug === slug);
  const amount = Number(salaryParam.replace("-after-tax", ""));
  if (!st || !US_COMBO_SALARIES.includes(amount)) return null;
  return { st, amount };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; salary: string }>;
}): Promise<Metadata> {
  const { slug, salary } = await params;
  const combo = parseCombo(slug, salary);
  if (!combo) return {};
  const res = calculateUSTax({
    annualGross: combo.amount,
    stateCode: combo.st.code,
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });
  const shortK = `${Math.round(combo.amount / 1000)}k`;
  return {
    title: `$${shortK} After Tax ${combo.st.name} (${TAX_YEAR_US}) — ${formatUSD(res.takeHomePay / 12)}/mo`,
    description: `${formatUSD(combo.amount)} in ${combo.st.name} (${TAX_YEAR_US}) leaves ${formatUSD(res.takeHomePay)}/yr, ${formatUSD(res.takeHomePay / 12)}/mo, or ${formatUSD(res.takeHomePay / 26)} biweekly.`,
    alternates: { canonical: `/us/${slug}/${salary}/` },
  };
}

export default async function USStateSalaryComboPage({
  params,
}: {
  params: Promise<{ slug: string; salary: string }>;
}) {
  const { slug, salary } = await params;
  const combo = parseCombo(slug, salary);
  if (!combo) notFound();

  const { st, amount } = combo;
  const res = calculateUSTax({
    annualGross: amount,
    stateCode: st.code,
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });

  const txCompare = calculateUSTax({
    annualGross: amount,
    stateCode: "TX",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });

  const caCompare = calculateUSTax({
    annualGross: amount,
    stateCode: "CA",
    filingStatus: "single",
    k401Percent: 0,
    annualHealthDeduction: 0,
  });

  const faqs = [
    {
      question: `How much is ${formatUSD(amount)} a year after tax in ${st.name}?`,
      answer: `For a single W-2 employee in ${st.name} (${TAX_YEAR_US}), ${formatUSD(amount)} gross leaves approximately ${formatUSD(res.takeHomePay)} per year (${formatUSD(res.takeHomePay / 12)}/mo or ${formatUSD(res.takeHomePay / 26)} bi-weekly) after taxes.`,
    },
    {
      question: `How much ${st.name} state income tax do I pay on ${formatUSD(amount)}?`,
      answer:
        st.type === "none"
          ? `${st.name} has $0 state personal income tax on wages.`
          : `Estimated ${st.name} state income tax on ${formatUSD(amount)} is about ${formatUSD(res.stateTax)} per year. Compared to a 0%-tax state like Texas (${formatUSD(txCompare.takeHomePay)}/yr take-home), the difference is roughly ${formatUSD(Math.abs(txCompare.takeHomePay - res.takeHomePay))}/yr.`,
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
        { "@type": "ListItem", position: 2, name: "US States", item: `${SITE_URL}/us/states/` },
        { "@type": "ListItem", position: 3, name: st.name, item: `${SITE_URL}/us/${slug}-paycheck-calculator/` },
        { "@type": "ListItem", position: 4, name: formatUSD(amount), item: `${SITE_URL}/us/${slug}/${salary}/` },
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
        <Link href="/us/states/" className="hover:text-emerald-600">US States</Link>
        <span>/</span>
        <Link href={`/us/${st.slug}-paycheck-calculator/`} className="hover:text-emerald-600">{st.name}</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-semibold">{formatUSD(amount)}</span>
      </nav>

      <div className="max-w-3xl space-y-2">
        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          🇺🇸 {st.name} ({st.code}) · {TAX_YEAR_US}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {formatUSD(amount)} After Tax in {st.name}
        </h1>
      </div>

      <DirectAnswerCard
        headline={`${formatUSD(amount)} Salary in ${st.name} (${TAX_YEAR_US})`}
        answer={`For a single W-2 filer in ${st.name}, a ${formatUSD(amount)} salary leaves approximately ${formatUSD(res.takeHomePay)} per year (${formatUSD(res.takeHomePay / 12)}/month or ${formatUSD(res.takeHomePay / 26)} bi-weekly) after ${formatUSD(res.federalTax)} Federal tax, ${st.type === "none" ? "$0" : formatUSD(res.stateTax)} state tax, and ${formatUSD(res.ficaTotal)} FICA.`}
        sourceLabel="IRS.gov"
        sourceUrl="https://www.irs.gov/filing/federal-income-tax-rates-and-brackets"
        stats={[
          { label: "Annual Take-Home", value: formatUSD(res.takeHomePay), accent: true },
          { label: "Monthly Net", value: formatUSD(res.takeHomePay / 12), accent: true },
          { label: "Bi-Weekly Net", value: formatUSD(res.takeHomePay / 26) },
          { label: "Eff. Tax Rate", value: formatPercent(res.effectiveTaxRate) },
        ]}
      />

      <USCalculator initialSalary={amount} initialStateCode={st.code} />

      {/* Unique State Comparison Strip (helps indexing & user decisions) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {st.name} vs Texas (0% Tax Benchmark)
          </p>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-1">
            {st.type === "none"
              ? "Same — $0 state income tax"
              : `${formatUSD(Math.abs(txCompare.takeHomePay - res.takeHomePay))}/yr less in ${st.name}`}
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            Texas take-home on {formatUSD(amount)}: {formatUSD(txCompare.takeHomePay)}/yr ({formatUSD(txCompare.takeHomePay / 26)} biweekly)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {st.name} vs California (High-Tax Benchmark)
          </p>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-1">
            {st.code === "CA"
              ? "California baseline shown above"
              : res.takeHomePay >= caCompare.takeHomePay
              ? `${formatUSD(res.takeHomePay - caCompare.takeHomePay)}/yr more in ${st.name}`
              : `${formatUSD(caCompare.takeHomePay - res.takeHomePay)}/yr less in ${st.name}`}
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            California take-home on {formatUSD(amount)}: {formatUSD(caCompare.takeHomePay)}/yr ({formatUSD(caCompare.takeHomePay / 26)} biweekly)
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Other Salaries in {st.name}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
          {US_COMBO_SALARIES.filter((s) => s !== amount).map((amt) => (
            <Link
              key={amt}
              href={`/us/${st.slug}/${amt}-after-tax/`}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-3 py-2.5 text-center text-sm font-bold text-slate-900 dark:text-white hover:border-emerald-500 tabular-nums"
            >
              {formatUSD(amt)}
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {formatUSD(amount)} in {st.name} — FAQs
        </h2>
        <FaqAccordion items={faqs} />
      </section>
    </div>
  );
}
