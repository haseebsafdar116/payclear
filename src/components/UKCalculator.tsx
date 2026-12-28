"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, Printer, Scale, SlidersHorizontal, TrendingUp } from "lucide-react";
import {
  calculateUKTax,
  UK_STUDENT_LOAN_OPTIONS,
  type UKPensionType,
  type UKRegion,
  type UKStudentLoanPlan,
} from "@/lib/ukTax";
import {
  divideByFrequency,
  formatGBP,
  formatPercent,
  type PayFrequency,
} from "@/lib/format";
import { DonutChart } from "@/components/DonutChart";

interface UKCalculatorProps {
  initialSalary?: number;
  initialRegion?: UKRegion;
  compact?: boolean;
}

const FREQUENCIES: { value: PayFrequency; label: string }[] = [
  { value: "yearly", label: "Yearly" },
  { value: "monthly", label: "Monthly" },
  { value: "biweekly", label: "2 Weeks" },
  { value: "weekly", label: "Weekly" },
  { value: "daily", label: "Daily" },
  { value: "hourly", label: "Hourly" },
];

export function UKCalculator({
  initialSalary = 45000,
  initialRegion = "england",
  compact = false,
}: UKCalculatorProps) {
  const [inputMode, setInputMode] = useState<"annual" | "hourly">("annual");
  const [salary, setSalary] = useState<number>(initialSalary);
  const [hourlyRate, setHourlyRate] = useState<number>(Math.round((initialSalary / 1950) * 100) / 100);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(37.5);
  const [region, setRegion] = useState<UKRegion>(initialRegion);
  const [pensionPercent, setPensionPercent] = useState<number>(5);
  const [pensionType, setPensionType] = useState<UKPensionType>("salary_sacrifice");
  const [studentLoan, setStudentLoan] = useState<UKStudentLoanPlan>("none");
  const [bonus, setBonus] = useState<number>(0);
  const [frequency, setFrequency] = useState<PayFrequency>("monthly");
  const [copied, setCopied] = useState(false);

  const annualGross =
    inputMode === "annual" ? salary : hourlyRate * hoursPerWeek * 52;

  const result = useMemo(
    () =>
      calculateUKTax({
        annualGross,
        region,
        pensionPercent,
        pensionType,
        studentLoan,
        bonus,
      }),
    [annualGross, region, pensionPercent, pensionType, studentLoan, bonus]
  );

  const div = (val: number) => divideByFrequency(val, frequency, hoursPerWeek);

  // Load shareable query parameters if present
  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const s = Number(sp.get("salary"));
    if (s > 0) setSalary(s);
    const reg = sp.get("region");
    if (reg === "scotland" || reg === "england") setRegion(reg);
    const p = sp.get("pension");
    if (p !== null && !Number.isNaN(Number(p))) setPensionPercent(Math.max(0, Math.min(60, Number(p))));
    const sl = sp.get("loan");
    if (sl && ["none", "plan1", "plan2", "plan4", "plan5", "postgrad"].includes(sl)) {
      setStudentLoan(sl as UKStudentLoanPlan);
    }
    const b = Number(sp.get("bonus"));
    if (b > 0) setBonus(b);
  }, []);

  const handleCopy = () => {
    if (typeof window === "undefined") return;
    const u = new URL(window.location.href);
    u.searchParams.set("salary", String(Math.round(annualGross)));
    u.searchParams.set("region", region);
    u.searchParams.set("pension", String(pensionPercent));
    u.searchParams.set("loan", studentLoan);
    if (bonus > 0) u.searchParams.set("bonus", String(bonus));
    if (navigator.clipboard) {
      navigator.clipboard.writeText(u.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", "share_calculation", { country: "UK", region, salary: Math.round(annualGross) });
    } catch {}
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: INPUT CARD */}
        <div className="lg:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <SlidersHorizontal className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                  UK Income Details
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  2026/27 HMRC Tax Year
                </p>
              </div>
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
              <button
                onClick={() => setInputMode("annual")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  inputMode === "annual"
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500"
                }`}
              >
                Annual
              </button>
              <button
                onClick={() => setInputMode("hourly")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  inputMode === "hourly"
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500"
                }`}
              >
                Hourly
              </button>
            </div>
          </div>

          {/* Gross Input */}
          {inputMode === "annual" ? (
            <div className="mb-5">
              <label htmlFor="uk-annual-salary" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Gross Annual Salary (£)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">
                  £
                </span>
                <input
                  id="uk-annual-salary"
                  type="number"
                  min={0}
                  max={1000000}
                  step={500}
                  value={salary}
                  onChange={(e) => setSalary(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 pl-9 pr-4 py-3.5 text-xl font-extrabold text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <input
                type="range"
                aria-label="Adjust UK gross annual salary"
                min={15000}
                max={200000}
                step={500}
                value={Math.min(200000, salary)}
                onChange={(e) => setSalary(Number(e.target.value))}
                className="payclear-slider w-full mt-3"
              />
              <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-1 tabular-nums">
                <span>£15k</span>
                <span>£50k</span>
                <span>£100k</span>
                <span>£200k</span>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Hourly Rate (£)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2.5 text-base font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Hours / Week
                </label>
                <input
                  type="number"
                  min={1}
                  max={80}
                  step={0.5}
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Math.max(1, Number(e.target.value) || 37.5))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2.5 text-base font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}

          {/* Region Toggle */}
          <div className="mb-4">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Tax Region
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "england" as const, label: "England, Wales & NI" },
                { value: "scotland" as const, label: "Scotland" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setRegion(opt.value)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    region === opt.value
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pension */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Workplace Pension
              </label>
              <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {pensionPercent}% ({formatGBP(result.pensionContribution / 12)}/mo)
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={25}
              step={1}
              value={pensionPercent}
              onChange={(e) => setPensionPercent(Number(e.target.value))}
              className="payclear-slider w-full"
            />
            <div className="flex gap-2 mt-2">
              {(["salary_sacrifice", "net_pay"] as const).map((pt) => (
                <button
                  key={pt}
                  onClick={() => setPensionType(pt)}
                  className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                    pensionType === pt
                      ? "border-slate-900 dark:border-emerald-400 bg-slate-900 dark:bg-emerald-500/20 text-white dark:text-emerald-300"
                      : "border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {pt === "salary_sacrifice" ? "Salary Sacrifice" : "Net Pay / Relief"}
                </button>
              ))}
            </div>
          </div>

          {/* Student Loan & Bonus */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="uk-student-loan" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Student Loan
              </label>
              <select
                id="uk-student-loan"
                value={studentLoan}
                onChange={(e) => setStudentLoan(e.target.value as UKStudentLoanPlan)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {UK_STUDENT_LOAN_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Annual Bonus (£)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={bonus}
                onChange={(e) => setBonus(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-bold text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* RIGHT: RESULT CARD */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-7 shadow-sm">
            {/* Frequency Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="inline-flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                {FREQUENCIES.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setFrequency(f.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      frequency === f.value
                        ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 no-print">
                <button
                  onClick={() => typeof window !== "undefined" && window.print()}
                  title="Print or Save as PDF"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-400 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  PDF
                </button>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-400 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Share
                    </>
                  )}
                </button>
                <Link
                  href="/compare/"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  <Scale className="w-3.5 h-3.5" />
                  Compare
                </Link>
              </div>
            </div>

            {/* Hero Take-Home + Chart */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold mb-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Estimated {FREQUENCIES.find((f) => f.value === frequency)?.label} Take-Home
                  </span>
                  <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
                    {formatGBP(div(result.takeHomePay), frequency === "hourly" ? 2 : 0)}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    You keep <strong className="text-emerald-600 dark:text-emerald-400">{formatPercent(100 - result.effectiveTaxRate)}</strong> of your{" "}
                    {formatGBP(div(result.grossIncome), frequency === "hourly" ? 2 : 0)} gross pay
                  </p>
                </div>

                {/* Key Stat Tiles */}
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Income Tax
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {formatGBP(div(result.incomeTax), frequency === "hourly" ? 2 : 0)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      National Ins.
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {formatGBP(div(result.nationalInsurance), frequency === "hourly" ? 2 : 0)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      Pension
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {formatGBP(div(result.pensionContribution), frequency === "hourly" ? 2 : 0)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Marginal Rate
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {formatPercent(result.marginalRate, 0)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 flex justify-center">
                <DonutChart
                  centerLabel="Take-Home"
                  centerValue={formatPercent(100 - result.effectiveTaxRate)}
                  segments={[
                    {
                      label: "Take-Home",
                      value: result.takeHomePay,
                      color: "#10B981",
                      formattedValue: formatGBP(div(result.takeHomePay)),
                    },
                    {
                      label: "Income Tax",
                      value: result.incomeTax,
                      color: "#4F46E5",
                      formattedValue: formatGBP(div(result.incomeTax)),
                    },
                    {
                      label: "National Ins.",
                      value: result.nationalInsurance,
                      color: "#F59E0B",
                      formattedValue: formatGBP(div(result.nationalInsurance)),
                    },
                    {
                      label: "Pension / Loan",
                      value: result.pensionContribution + result.studentLoan,
                      color: "#0EA5E9",
                      formattedValue: formatGBP(div(result.pensionContribution + result.studentLoan)),
                    },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Detailed Breakdown Table */}
          {!compact && (
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Full Pay Breakdown
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Personal Allowance: <strong className="text-slate-900 dark:text-white tabular-nums">{formatGBP(result.personalAllowance)}</strong>
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="text-left px-6 py-3">Item</th>
                      <th className="text-right px-4 py-3">Yearly</th>
                      <th className="text-right px-4 py-3">Monthly</th>
                      <th className="text-right px-6 py-3">Weekly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                    <tr className="font-semibold text-slate-900 dark:text-white">
                      <td className="px-6 py-3">Gross Income</td>
                      <td className="px-4 py-3 text-right">{formatGBP(result.grossIncome)}</td>
                      <td className="px-4 py-3 text-right">{formatGBP(result.grossIncome / 12)}</td>
                      <td className="px-6 py-3 text-right">{formatGBP(result.grossIncome / 52)}</td>
                    </tr>
                    <tr className="text-slate-600 dark:text-slate-300">
                      <td className="px-6 py-3">Income Tax</td>
                      <td className="px-4 py-3 text-right text-indigo-600 dark:text-indigo-400">-{formatGBP(result.incomeTax)}</td>
                      <td className="px-4 py-3 text-right text-indigo-600 dark:text-indigo-400">-{formatGBP(result.incomeTax / 12)}</td>
                      <td className="px-6 py-3 text-right text-indigo-600 dark:text-indigo-400">-{formatGBP(result.incomeTax / 52)}</td>
                    </tr>
                    <tr className="text-slate-600 dark:text-slate-300">
                      <td className="px-6 py-3">National Insurance (Class 1)</td>
                      <td className="px-4 py-3 text-right text-amber-600 dark:text-amber-400">-{formatGBP(result.nationalInsurance)}</td>
                      <td className="px-4 py-3 text-right text-amber-600 dark:text-amber-400">-{formatGBP(result.nationalInsurance / 12)}</td>
                      <td className="px-6 py-3 text-right text-amber-600 dark:text-amber-400">-{formatGBP(result.nationalInsurance / 52)}</td>
                    </tr>
                    {result.studentLoan > 0 && (
                      <tr className="text-slate-600 dark:text-slate-300">
                        <td className="px-6 py-3">Student Loan Repayment</td>
                        <td className="px-4 py-3 text-right text-sky-600 dark:text-sky-400">-{formatGBP(result.studentLoan)}</td>
                        <td className="px-4 py-3 text-right text-sky-600 dark:text-sky-400">-{formatGBP(result.studentLoan / 12)}</td>
                        <td className="px-6 py-3 text-right text-sky-600 dark:text-sky-400">-{formatGBP(result.studentLoan / 52)}</td>
                      </tr>
                    )}
                    {result.pensionContribution > 0 && (
                      <tr className="text-slate-600 dark:text-slate-300">
                        <td className="px-6 py-3">Pension Contribution ({pensionPercent}%)</td>
                        <td className="px-4 py-3 text-right text-sky-600 dark:text-sky-400">-{formatGBP(result.pensionContribution)}</td>
                        <td className="px-4 py-3 text-right text-sky-600 dark:text-sky-400">-{formatGBP(result.pensionContribution / 12)}</td>
                        <td className="px-6 py-3 text-right text-sky-600 dark:text-sky-400">-{formatGBP(result.pensionContribution / 52)}</td>
                      </tr>
                    )}
                    <tr className="bg-emerald-50/70 dark:bg-emerald-500/10 font-extrabold text-emerald-800 dark:text-emerald-300">
                      <td className="px-6 py-3.5">Net Take-Home Pay</td>
                      <td className="px-4 py-3.5 text-right">{formatGBP(result.takeHomePay)}</td>
                      <td className="px-4 py-3.5 text-right">{formatGBP(result.takeHomePay / 12)}</td>
                      <td className="px-6 py-3.5 text-right">{formatGBP(result.takeHomePay / 52)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Mobile Summary Bar */}
      <div className="lg:hidden fixed bottom-3 left-3 right-3 z-40 rounded-2xl bg-[#0F172A] text-white px-4 py-3 shadow-xl flex items-center justify-between border border-slate-700">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
            Monthly Take-Home
          </span>
          <span className="text-lg font-extrabold tabular-nums text-emerald-400">
            {formatGBP(result.takeHomePay / 12)}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
            Effective Tax
          </span>
          <span className="text-sm font-bold tabular-nums">
            {formatPercent(result.effectiveTaxRate)}
          </span>
        </div>
      </div>
    </div>
  );
}
