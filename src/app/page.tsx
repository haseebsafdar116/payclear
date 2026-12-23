import Link from "next/link";
import { ArrowRight, CheckCircle2, Scale, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { HomeCalculatorHub } from "@/components/HomeCalculatorHub";
import { UK_SALARY_TIERS, TAX_YEAR_UK, TAX_YEAR_US } from "@/lib/seoData";
import { US_STATES } from "@/lib/usTax";
import { formatGBP } from "@/lib/format";

export default function HomePage() {
  const popularUK = [25000, 30000, 35000, 40000, 45000, 50000, 60000, 75000, 100000, 120000];
  const topStates = US_STATES.filter((s) =>
    ["CA", "TX", "FL", "NY", "WA", "IL", "PA", "OH", "GA", "NC", "NJ", "MA"].includes(s.code)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 space-y-16">
      {/* Compact Hero */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/70 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Updated for UK {TAX_YEAR_UK} &amp; US {TAX_YEAR_US} Tax Years
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Know your exact{" "}
            <span className="text-emerald-600 dark:text-emerald-400">take-home pay</span>{" "}
            in seconds.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Built for clarity — no popups, no corporate clutter. Instant tax breakdowns, interactive charts, and side-by-side job offer comparisons for the UK and all 50 US states.
          </p>
        </div>

        {/* Instant Above-the-Fold Calculator Hub */}
        <HomeCalculatorHub />
      </section>

      {/* Why PayClear Beats Legacy Sites */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: Zap,
            title: "Instant & Zero Clutter",
            desc: "Results update live as you slide or type — zero lead-gen popups blocking your numbers.",
          },
          {
            icon: Scale,
            title: "Side-by-Side Offer Compare",
            desc: "Compare two salaries across California vs Texas or England vs Scotland in one glance.",
          },
          {
            icon: ShieldCheck,
            title: "Localized Accuracy",
            desc: "Handles Scottish tax bands, Student Loan plans 1–5, Salary Sacrifice, US 50 states, FICA & 401(k).",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 shadow-sm"
          >
            <div className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
              <item.icon className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
              {item.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Popular UK Salary Links (Programmatic SEO Internal Linking) */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
              🇬🇧 United Kingdom ({TAX_YEAR_UK})
            </p>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Popular UK Salaries After Tax
            </h2>
          </div>
          <Link
            href="/uk/salaries/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            View all {UK_SALARY_TIERS.length} salaries <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {popularUK.map((amount) => (
            <Link
              key={amount}
              href={`/uk/salary/${amount}-after-tax/`}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:border-emerald-500 px-4 py-3 transition-all"
            >
              <span className="text-base font-extrabold text-slate-900 dark:text-white tabular-nums group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                {formatGBP(amount)}
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">After tax →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular US State Links */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
              🇺🇸 United States ({TAX_YEAR_US})
            </p>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              State Paycheck Calculators
            </h2>
          </div>
          <Link
            href="/us/states/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            All 50 states + DC <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {topStates.map((st) => (
            <Link
              key={st.code}
              href={`/us/${st.slug}-paycheck-calculator/`}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:border-emerald-500 px-4 py-3.5 transition-all flex items-center justify-between"
            >
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 block">
                  {st.name}
                </span>
                <span className="text-xs text-slate-500">
                  {st.type === "none" ? "0% State Tax" : st.type === "flat" ? "Flat Tax" : "Progressive"}
                </span>
              </div>
              {st.type === "none" && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Offer Compare CTA */}
      <section className="rounded-3xl bg-[#0F172A] dark:bg-slate-900 border border-slate-800 p-8 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Side-by-Side Comparison
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Deciding between two job offers?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Compare $110k in California vs $96k in Texas — or £55k in England vs £58k in Scotland — and see which paycheck actually leaves more in your pocket.
          </p>
        </div>
        <Link
          href="/compare/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition-colors shrink-0"
        >
          Open Offer Compare <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
