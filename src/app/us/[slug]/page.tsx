import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { USCalculator } from "@/components/USCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_URL, TAX_YEAR_US, TOP_US_STATE_SLUGS, US_COMBO_SALARIES } from "@/lib/seoData";
import { calculateUSTax, US_STATES } from "@/lib/usTax";
import { formatPercent, formatUSD } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return US_STATES.map((st) => ({
    slug: `${st.slug}-paycheck-calculator`,
  }));
}

function findState(slug: string) {
  const stateSlug = slug.replace("-paycheck-calculator", "");
  return US_STATES.find((s) => s.slug === stateSlug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const st = findState(slug);
  if (!st) return {};
  return {
    title: `${st.name} Paycheck Calculator (${TAX_YEAR_US})`,
    description: `${st.name} paycheck calculator (${TAX_YEAR_US}). ${st.note} Estimate Federal, state tax, FICA, and 401(k) pay.`,
    alternates: { canonical: `/us/${slug}/` },
  };
}

export default async function USStateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const st = findState(slug);
  if (!st) notFound();

  const sampleSalaries = [50000, 75000, 100000, 150000];
  const sampleResults = sampleSalaries.map((amt) =>
    calculateUSTax({
      annualGross: amt,
      stateCode: st.code,
      filingStatus: "single",
      k401Percent: 0,
      annualHealthDeduction: 0,
    })
  );

  const faqs = [
    {
      question: `Does ${st.name} have a state income tax in ${TAX_YEAR_US}?`,
      answer: `${st.name}: ${st.note}`,
    },
    {
      question: `How much is a $100,000 salary after tax in ${st.name}?`,
      answer: `For a single W-2 filer in ${st.name} with no pre-tax deductions, a $100,000 salary results in approximately ${formatUSD(sampleResults[2].takeHomePay)} per year (${formatUSD(sampleResults[2].takeHomePay / 26)} bi-weekly) after Federal, State, and FICA taxes.`,
    },
    {
      question: `Can I compare ${st.name} with another state like ${
        st.code === "TX" ? "California or Florida" : st.code === "FL" ? "California or Texas" : "Texas or Florida"
      }?`,
      answer: `Yes! Open PayClear's Offer Compare tool to compare two exact salaries and states side by side.`,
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
        { "@type": "ListItem", position: 3, name: st.name, item: `${SITE_URL}/us/${slug}/` },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-xs font-medium text-slate-500 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-600">Home</Link>
        <span>/</span>
        <Link href="/us/states/" className="hover:text-emerald-600">US States</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-white font-semibold">{st.name}</span>
      </nav>

      <div className="max-w-3xl space-y-3">
        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          🇺🇸 {st.name} ({st.code}) · {TAX_YEAR_US}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {st.name} Paycheck Calculator
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
          {st.note} Calculate your exact bi-weekly, monthly, and annual take-home pay with 2026 Federal, FICA, and 401(k) rules.
        </p>
      </div>

      {/* Interactive Calculator pre-loaded with this state */}
      <USCalculator initialSalary={st.avgSalary} initialStateCode={st.code} />

      {/* Pre-rendered Sample Salary Table for SEO */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {st.name} Take-Home Pay Examples (Single W-2, {TAX_YEAR_US})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="text-left px-6 py-3">Gross Salary</th>
                <th className="text-right px-4 py-3">Take-Home / Year</th>
                <th className="text-right px-4 py-3">Bi-Weekly</th>
                <th className="text-right px-4 py-3">State Tax</th>
                <th className="text-right px-6 py-3">Eff. Total Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
              {sampleResults.map((r) => (
                <tr key={r.grossIncome}>
                  <td className="px-6 py-3 font-extrabold text-slate-900 dark:text-white">
                    {formatUSD(r.grossIncome)}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-emerald-700 dark:text-emerald-400">
                    {formatUSD(r.takeHomePay)}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-700 dark:text-slate-200">
                    {formatUSD(r.takeHomePay / 26)}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-500">
                    {st.type === "none" ? "$0" : formatUSD(r.stateTax)}
                  </td>
                  <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-300">
                    {formatPercent(r.effectiveTaxRate)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {TOP_US_STATE_SLUGS.includes(st.slug) && (
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Popular {st.name} Salary Breakdowns
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5">
            {US_COMBO_SALARIES.map((amt) => (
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
      )}

      <section className="max-w-3xl space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {st.name} Tax FAQs
        </h2>
        <FaqAccordion items={faqs} />
      </section>
    </div>
  );
}
