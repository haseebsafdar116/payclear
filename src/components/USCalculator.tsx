"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, Printer, Scale, SlidersHorizontal, TrendingUp } from "lucide-react";
import {
  calculateUSTax,
  US_STATES,
  type USFilingStatus,
  type USTaxYear,
} from "@/lib/usTax";
import {
  divideByFrequency,
  formatPercent,
  formatUSD,
  type PayFrequency,
} from "@/lib/format";
import { DonutChart } from "@/components/DonutChart";

interface USCalculatorProps {
  initialSalary?: number;
  initialStateCode?: string;
  compact?: boolean;
}

const FREQUENCIES: { value: PayFrequency; label: string }[] = [
  { value: "yearly", label: "Yearly" },
  { value: "monthly", label: "Monthly" },
  { value: "biweekly", label: "Bi-Weekly" },
  { value: "weekly", label: "Weekly" },
  { value: "daily", label: "Daily" },
  { value: "hourly", label: "Hourly" },
];

export function USCalculator({
  initialSalary = 85000,
  initialStateCode = "TX",
  compact = false,
}: USCalculatorProps) {
  const [inputMode, setInputMode] = useState<"annual" | "hourly">("annual");
  const [salary, setSalary] = useState<number>(initialSalary);
  const [hourlyRate, setHourlyRate] = useState<number>(Math.round((initialSalary / 2080) * 100) / 100);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(40);
  const [stateCode, setStateCode] = useState<string>(initialStateCode);
  const [filingStatus, setFilingStatus] = useState<USFilingStatus>("single");
  const [k401Percent, setK401Percent] = useState<number>(6);
  const [annualHealth, setAnnualHealth] = useState<number>(2400);
  const [isSelfEmployed, setIsSelfEmployed] = useState<boolean>(false);
  const [taxYear, setTaxYear] = useState<USTaxYear>("2027");
  const [frequency, setFrequency] = useState<PayFrequency>("biweekly");
  const [copied, setCopied] = useState(false);

  const annualGross =
    inputMode === "annual" ? salary : hourlyRate * hoursPerWeek * 52;

  const result = useMemo(
    () =>
      calculateUSTax({
        annualGross,
        stateCode,
        filingStatus,
        k401Percent,
        annualHealthDeduction: annualHealth,
        isSelfEmployed,
        taxYear,
      }),
    [annualGross, stateCode, filingStatus, k401Percent, annualHealth, isSelfEmployed, taxYear]
  );

  const div = (val: number) => divideByFrequency(val, frequency, hoursPerWeek);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sp = new URLSearchParams(window.location.search);
    const s = Number(sp.get("salary"));
    if (s > 0) setSalary(s);
    const st = sp.get("state");
    if (st && US_STATES.some((x) => x.code === st.toUpperCase())) setStateCode(st.toUpperCase());
    const k = sp.get("k401");
    if (k !== null && !Number.isNaN(Number(k))) setK401Percent(Math.max(0, Math.min(50, Number(k))));
    const fs = sp.get("filing");
    if (fs === "single" || fs === "married" || fs === "head") setFilingStatus(fs);
    if (sp.get("se") === "1") setIsSelfEmployed(true);
  }, []);

  const handleCopy = () => {
    if (typeof window === "undefined") return;
    const u = new URL(window.location.href);
    u.searchParams.set("salary", String(Math.round(annualGross)));
    u.searchParams.set("state", stateCode);
    u.searchParams.set("k401", String(k401Percent));
    u.searchParams.set("filing", filingStatus);
    if (isSelfEmployed) u.searchParams.set("se", "1");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(u.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
    try {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", "share_calculation", { country: "US", state: stateCode, salary: Math.round(annualGross) });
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
                  US Income Details
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {taxYear} Federal + {result.stateInfo.name}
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

          {inputMode === "annual" ? (
            <div className="mb-5">
              <label htmlFor="us-annual-salary" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Gross Annual Salary ($)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">
                  $
                </span>
                <input
                  id="us-annual-salary"
                  type="number"
                  min={0}
                  max={1000000}
                  step={1000}
                  value={salary}
                  onChange={(e) => setSalary(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 pl-9 pr-4 py-3.5 text-xl font-extrabold text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <input
                type="range"
                aria-label="Adjust US gross annual salary"
                min={25000}
                max={300000}
                step={1000}
                value={Math.min(300000, salary)}
                onChange={(e) => setSalary(Number(e.target.value))}
                className="payclear-slider w-full mt-3"
              />
              <div className="flex justify-between text-[11px] font-medium text-slate-400 mt-1 tabular-nums">
                <span>$25k</span>
                <span>$100k</span>
                <span>$200k</span>
                <span>$300k</span>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Hourly Wage ($)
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
                  step={1}
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Math.max(1, Number(e.target.value) || 40))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2.5 text-base font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}

          {/* State & Filing Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <label htmlFor="us-state-select" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                State
              </label>
              <select
                id="us-state-select"
                value={stateCode}
                onChange={(e) => setStateCode(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {US_STATES.map((st) => (
                  <option key={st.code} value={st.code}>
                    {st.name} {st.type === "none" ? "(0% Tax)" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Filing Status
              </label>
              <select
                value={filingStatus}
                onChange={(e) => setFilingStatus(e.target.value as USFilingStatus)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="single">Single</option>
                <option value="married">Married Filing Jointly</option>
                <option value="head">Head of Household</option>
              </select>
            </div>
          </div>

          {/* Tax Year Switcher (2026 / 2027) */}
          <div className="mb-4">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              IRS Tax Year
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["2027", "2026"] as const).map((yr) => (
                <button
                  key={yr}
                  onClick={() => setTaxYear(yr)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    taxYear === yr
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {yr} {yr === "2027" ? "(Latest)" : ""}
                </button>
              ))}
            </div>
          </div>

          {/* Employment Type */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => setIsSelfEmployed(false)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                !isSelfEmployed
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              W-2 Employee
            </button>
            <button
              onClick={() => setIsSelfEmployed(true)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                isSelfEmployed
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              }`}
            >
              1099 Self-Employed
            </button>
          </div>

          {/* 401k */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Pre-Tax 401(k)
              </label>
              <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {k401Percent}% ({formatUSD(result.k401Contribution / 12)}/mo)
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={25}
              step={1}
              value={k401Percent}
              onChange={(e) => setK401Percent(Number(e.target.value))}
              className="payclear-slider w-full"
            />
          </div>

          {/* Health Insurance */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Annual Health / Dental Pre-Tax ($)
            </label>
            <input
              type="number"
              min={0}
              step={200}
              value={annualHealth}
              onChange={(e) => setAnnualHealth(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-bold text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* RIGHT: RESULT CARD */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-7 shadow-sm">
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
                  onClick={() => {
                    try {
                      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
                      w.gtag?.("event", "print_pdf", { country: "US", state: stateCode });
                    } catch {}
                    if (typeof window !== "undefined") window.print();
                  }}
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

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold mb-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {result.stateInfo.name} · {FREQUENCIES.find((f) => f.value === frequency)?.label} Take-Home
                  </span>
                  <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums">
                    {formatUSD(div(result.takeHomePay), frequency === "hourly" ? 2 : 0)}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    You keep <strong className="text-emerald-600 dark:text-emerald-400">{formatPercent(100 - result.effectiveTaxRate)}</strong> of your{" "}
                    {formatUSD(div(result.grossIncome), frequency === "hourly" ? 2 : 0)} gross pay
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Federal Tax
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {formatUSD(div(result.federalTax), frequency === "hourly" ? 2 : 0)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      State ({result.stateInfo.code})
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {result.stateInfo.type === "none"
                        ? "$0"
                        : formatUSD(div(result.stateTax), frequency === "hourly" ? 2 : 0)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                      FICA Taxes
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {formatUSD(div(result.ficaTotal), frequency === "hourly" ? 2 : 0)}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-3.5 border border-slate-100 dark:border-slate-700/50">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      401(k) &amp; Health
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                      {formatUSD(div(result.preTaxDeductions), frequency === "hourly" ? 2 : 0)}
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
                      formattedValue: formatUSD(div(result.takeHomePay)),
                    },
                    {
                      label: "Federal Tax",
                      value: result.federalTax,
                      color: "#4F46E5",
                      formattedValue: formatUSD(div(result.federalTax)),
                    },
                    {
                      label: "State + FICA",
                      value: result.stateTax + result.ficaTotal,
                      color: "#F59E0B",
                      formattedValue: formatUSD(div(result.stateTax + result.ficaTotal)),
                    },
                    {
                      label: "401(k) / Health",
                      value: result.preTaxDeductions,
                      color: "#0EA5E9",
                      formattedValue: formatUSD(div(result.preTaxDeductions)),
                    },
                  ]}
                />
              </div>
            </div>
          </div>

          {!compact && (
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {result.stateInfo.name} Paycheck Breakdown
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Marginal Federal: <strong className="text-slate-900 dark:text-white">{result.marginalFederalRate}%</strong>
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <th className="text-left px-6 py-3">Item</th>
                      <th className="text-right px-4 py-3">Yearly</th>
                      <th className="text-right px-4 py-3">Monthly</th>
                      <th className="text-right px-6 py-3">Bi-Weekly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                    <tr className="font-semibold text-slate-900 dark:text-white">
                      <td className="px-6 py-3">Gross Income</td>
                      <td className="px-4 py-3 text-right">{formatUSD(result.grossIncome)}</td>
                      <td className="px-4 py-3 text-right">{formatUSD(result.grossIncome / 12)}</td>
                      <td className="px-6 py-3 text-right">{formatUSD(result.grossIncome / 26)}</td>
                    </tr>
                    <tr className="text-slate-600 dark:text-slate-300">
                      <td className="px-6 py-3">Federal Income Tax</td>
                      <td className="px-4 py-3 text-right text-indigo-600 dark:text-indigo-400">-{formatUSD(result.federalTax)}</td>
                      <td className="px-4 py-3 text-right text-indigo-600 dark:text-indigo-400">-{formatUSD(result.federalTax / 12)}</td>
                      <td className="px-6 py-3 text-right text-indigo-600 dark:text-indigo-400">-{formatUSD(result.federalTax / 26)}</td>
                    </tr>
                    <tr className="text-slate-600 dark:text-slate-300">
                      <td className="px-6 py-3">{result.stateInfo.name} State Tax</td>
                      <td className="px-4 py-3 text-right text-amber-600 dark:text-amber-400">-{formatUSD(result.stateTax)}</td>
                      <td className="px-4 py-3 text-right text-amber-600 dark:text-amber-400">-{formatUSD(result.stateTax / 12)}</td>
                      <td className="px-6 py-3 text-right text-amber-600 dark:text-amber-400">-{formatUSD(result.stateTax / 26)}</td>
                    </tr>
                    <tr className="text-slate-600 dark:text-slate-300">
                      <td className="px-6 py-3">Social Security ({isSelfEmployed ? "12.4%" : "6.2%"})</td>
                      <td className="px-4 py-3 text-right text-sky-600 dark:text-sky-400">-{formatUSD(result.socialSecurity)}</td>
                      <td className="px-4 py-3 text-right text-sky-600 dark:text-sky-400">-{formatUSD(result.socialSecurity / 12)}</td>
                      <td className="px-6 py-3 text-right text-sky-600 dark:text-sky-400">-{formatUSD(result.socialSecurity / 26)}</td>
                    </tr>
                    <tr className="text-slate-600 dark:text-slate-300">
                      <td className="px-6 py-3">Medicare ({isSelfEmployed ? "2.9%" : "1.45%"})</td>
                      <td className="px-4 py-3 text-right text-sky-600 dark:text-sky-400">-{formatUSD(result.medicare)}</td>
                      <td className="px-4 py-3 text-right text-sky-600 dark:text-sky-400">-{formatUSD(result.medicare / 12)}</td>
                      <td className="px-6 py-3 text-right text-sky-600 dark:text-sky-400">-{formatUSD(result.medicare / 26)}</td>
                    </tr>
                    {result.k401Contribution > 0 && (
                      <tr className="text-slate-600 dark:text-slate-300">
                        <td className="px-6 py-3">401(k) Contribution ({k401Percent}%)</td>
                        <td className="px-4 py-3 text-right text-slate-500">-{formatUSD(result.k401Contribution)}</td>
                        <td className="px-4 py-3 text-right text-slate-500">-{formatUSD(result.k401Contribution / 12)}</td>
                        <td className="px-6 py-3 text-right text-slate-500">-{formatUSD(result.k401Contribution / 26)}</td>
                      </tr>
                    )}
                    <tr className="bg-emerald-50/70 dark:bg-emerald-500/10 font-extrabold text-emerald-800 dark:text-emerald-300">
                      <td className="px-6 py-3.5">Net Take-Home Pay</td>
                      <td className="px-4 py-3.5 text-right">{formatUSD(result.takeHomePay)}</td>
                      <td className="px-4 py-3.5 text-right">{formatUSD(result.takeHomePay / 12)}</td>
                      <td className="px-6 py-3.5 text-right">{formatUSD(result.takeHomePay / 26)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Mobile Bar */}
      <div className="lg:hidden fixed bottom-3 left-3 right-3 z-40 rounded-2xl bg-[#0F172A] text-white px-4 py-3 shadow-xl flex items-center justify-between border border-slate-700">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
            Bi-Weekly Take-Home
          </span>
          <span className="text-lg font-extrabold tabular-nums text-emerald-400">
            {formatUSD(result.takeHomePay / 26)}
          </span>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
            {result.stateInfo.name}
          </span>
          <span className="text-sm font-bold tabular-nums">
            {formatPercent(result.effectiveTaxRate)} tax
          </span>
        </div>
      </div>
    </div>
  );
}
