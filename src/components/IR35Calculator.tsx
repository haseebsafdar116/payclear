"use client";

import { useMemo, useState } from "react";
import { Briefcase, ShieldCheck, Trophy } from "lucide-react";
import { calculateIR35 } from "@/lib/ir35";
import type { UKRegion } from "@/lib/ukTax";
import { formatGBP, formatPercent } from "@/lib/format";

export function IR35Calculator() {
  const [dayRate, setDayRate] = useState(550);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [workingWeeks, setWorkingWeeks] = useState(46);
  const [expenses, setExpenses] = useState(2500);
  const [umbrellaFee, setUmbrellaFee] = useState(25);
  const [region, setRegion] = useState<UKRegion>("england");

  const result = useMemo(
    () =>
      calculateIR35({
        dayRate,
        daysPerWeek,
        workingWeeks,
        annualExpenses: expenses,
        umbrellaFeeWeekly: umbrellaFee,
        region,
      }),
    [dayRate, daysPerWeek, workingWeeks, expenses, umbrellaFee, region]
  );

  const maxNet = Math.max(result.outside.takeHomePay, result.inside.takeHomePay, 1);

  return (
    <div className="space-y-6">
      {/* Inputs */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-7 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Contract Day Rate (£)
            </label>
            <input
              type="number"
              min={100}
              max={3000}
              step={25}
              value={dayRate}
              onChange={(e) => setDayRate(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-lg font-extrabold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Days / Week
            </label>
            <input
              type="number"
              min={1}
              max={7}
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Math.max(1, Math.min(7, Number(e.target.value) || 5)))}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-base font-bold tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Weeks / Year
            </label>
            <input
              type="number"
              min={1}
              max={52}
              value={workingWeeks}
              onChange={(e) => setWorkingWeeks(Math.max(1, Math.min(52, Number(e.target.value) || 46)))}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-base font-bold tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Ltd Expenses (£)
            </label>
            <input
              type="number"
              min={0}
              step={250}
              value={expenses}
              onChange={(e) => setExpenses(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-base font-bold tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              UK Region
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as UKRegion)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold"
            >
              <option value="england">England / Wales / NI</option>
              <option value="scotland">Scotland</option>
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Gross Contract Revenue:{" "}
            <strong className="text-slate-900 dark:text-white tabular-nums">
              {formatGBP(result.outside.grossContract)} / yr
            </strong>
          </span>
          <label className="inline-flex items-center gap-2">
            Umbrella Margin (£/wk):
            <input
              type="number"
              min={0}
              max={100}
              value={umbrellaFee}
              onChange={(e) => setUmbrellaFee(Math.max(0, Number(e.target.value) || 0))}
              className="w-16 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-1 text-xs font-bold tabular-nums"
            />
          </label>
        </div>
      </div>

      {/* Difference Banner */}
      <div className="rounded-3xl bg-[#0F172A] dark:bg-slate-900 border border-slate-800 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Outside IR35 Advantage
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold tabular-nums">
              {formatGBP(Math.abs(result.difference))} more per year ({formatGBP(Math.abs(result.difference) / 12)}/mo)
            </h2>
          </div>
        </div>
        <span className="text-xs text-slate-300">
          On a {formatGBP(dayRate)}/day contract
        </span>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* OUTSIDE IR35 */}
        <div className="rounded-3xl border border-emerald-500 ring-2 ring-emerald-500/15 bg-white dark:bg-slate-900/70 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Outside IR35 (Ltd Co.)
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold tabular-nums">
              Keep {formatPercent(100 - result.outside.effectiveRate)}
            </span>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Estimated Annual Take-Home
            </span>
            <div className="text-4xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
              {formatGBP(result.outside.takeHomePay)}
            </div>
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
              {formatGBP(result.outside.takeHomePay / 12)} / month
            </p>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mt-3">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${(result.outside.takeHomePay / maxNet) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-2 text-sm tabular-nums pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between">
              <span className="text-slate-500">Corporation Tax</span>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">-{formatGBP(result.outside.corporationTax)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Employer NI (Director)</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">-{formatGBP(result.outside.employerNI)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Personal Dividend Tax</span>
              <span className="font-semibold text-sky-600 dark:text-sky-400">-{formatGBP(result.outside.dividendTax)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Business Expenses</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">-{formatGBP(result.outside.businessCosts)}</span>
            </div>
          </div>
        </div>

        {/* INSIDE IR35 */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-indigo-500" />
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Inside IR35 (Umbrella)
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold tabular-nums">
              Keep {formatPercent(100 - result.inside.effectiveRate)}
            </span>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Estimated Annual Take-Home
            </span>
            <div className="text-4xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
              {formatGBP(result.inside.takeHomePay)}
            </div>
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums mt-0.5">
              {formatGBP(result.inside.takeHomePay / 12)} / month
            </p>
            <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mt-3">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                style={{ width: `${(result.inside.takeHomePay / maxNet) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-2 text-sm tabular-nums pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between">
              <span className="text-slate-500">Income Tax &amp; Employee NI</span>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">-{formatGBP(result.inside.incomeTaxAndNI)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Employer NI &amp; Levy</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">-{formatGBP(result.inside.employerNI)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Umbrella Margin</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">-{formatGBP(result.inside.businessCosts)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
