"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Trophy } from "lucide-react";
import { calculateUKTax, type UKRegion } from "@/lib/ukTax";
import { calculateUSTax, US_STATES } from "@/lib/usTax";
import { formatGBP, formatPercent, formatUSD } from "@/lib/format";

export function OfferCompare() {
  const [market, setMarket] = useState<"us" | "uk">("us");

  // US state offer compare
  const [usSalaryA, setUsSalaryA] = useState(110000);
  const [usStateA, setUsStateA] = useState("CA");
  const [us401A, setUs401A] = useState(6);

  const [usSalaryB, setUsSalaryB] = useState(96000);
  const [usStateB, setUsStateB] = useState("TX");
  const [us401B, setUs401B] = useState(6);

  // UK offer compare
  const [ukSalaryA, setUkSalaryA] = useState(55000);
  const [ukRegionA, setUkRegionA] = useState<UKRegion>("england");
  const [ukPensionA, setUkPensionA] = useState(5);

  const [ukSalaryB, setUkSalaryB] = useState(58000);
  const [ukRegionB, setUkRegionB] = useState<UKRegion>("scotland");
  const [ukPensionB, setUkPensionB] = useState(5);

  const usResA = useMemo(
    () =>
      calculateUSTax({
        annualGross: usSalaryA,
        stateCode: usStateA,
        filingStatus: "single",
        k401Percent: us401A,
        annualHealthDeduction: 2400,
      }),
    [usSalaryA, usStateA, us401A]
  );

  const usResB = useMemo(
    () =>
      calculateUSTax({
        annualGross: usSalaryB,
        stateCode: usStateB,
        filingStatus: "single",
        k401Percent: us401B,
        annualHealthDeduction: 2400,
      }),
    [usSalaryB, usStateB, us401B]
  );

  const ukResA = useMemo(
    () =>
      calculateUKTax({
        annualGross: ukSalaryA,
        region: ukRegionA,
        pensionPercent: ukPensionA,
        pensionType: "salary_sacrifice",
        studentLoan: "none",
      }),
    [ukSalaryA, ukRegionA, ukPensionA]
  );

  const ukResB = useMemo(
    () =>
      calculateUKTax({
        annualGross: ukSalaryB,
        region: ukRegionB,
        pensionPercent: ukPensionB,
        pensionType: "salary_sacrifice",
        studentLoan: "none",
      }),
    [ukSalaryB, ukRegionB, ukPensionB]
  );

  const fmt = market === "us" ? formatUSD : formatGBP;
  const netA = market === "us" ? usResA.takeHomePay : ukResA.takeHomePay;
  const netB = market === "us" ? usResB.takeHomePay : ukResB.takeHomePay;
  const effA = market === "us" ? usResA.effectiveTaxRate : ukResA.effectiveTaxRate;
  const effB = market === "us" ? usResB.effectiveTaxRate : ukResB.effectiveTaxRate;
  const winner = netA === netB ? "tie" : netA > netB ? "A" : "B";
  const diff = Math.abs(netA - netB);
  const maxNet = Math.max(netA, netB, 1);

  return (
    <div className="space-y-6">
      {/* Market Toggle */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-2xl bg-slate-200/70 dark:bg-slate-800 p-1.5 gap-1">
          <button
            onClick={() => setMarket("us")}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              market === "us"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            🇺🇸 Compare US Offers
          </button>
          <button
            onClick={() => setMarket("uk")}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              market === "uk"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            🇬🇧 Compare UK Offers
          </button>
        </div>
      </div>

      {/* Winner Banner */}
      <div className="rounded-3xl bg-[#0F172A] dark:bg-slate-900 border border-slate-800 text-white p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {winner === "tie" ? "Exact Tie" : `Offer ${winner} Wins`}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold tabular-nums">
              {winner === "tie"
                ? "Both offers give the exact same take-home pay"
                : `${fmt(diff)} more per year (${fmt(diff / 12)}/mo)`}
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-300 tabular-nums">
          <span>A: {fmt(netA)}</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
          <span>B: {fmt(netB)}</span>
        </div>
      </div>

      {/* Side-by-Side Offer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* OFFER A */}
        <div
          className={`rounded-3xl border p-6 bg-white dark:bg-slate-900/70 transition-all ${
            winner === "A"
              ? "border-emerald-500 ring-2 ring-emerald-500/20"
              : "border-slate-200 dark:border-slate-800"
          }`}
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Offer A
            </h3>
            {winner === "A" && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                Higher Take-Home
              </span>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Annual Gross ({market === "us" ? "$" : "£"})
              </label>
              <input
                type="number"
                step={1000}
                value={market === "us" ? usSalaryA : ukSalaryA}
                onChange={(e) => {
                  const v = Math.max(0, Number(e.target.value) || 0);
                  market === "us" ? setUsSalaryA(v) : setUkSalaryA(v);
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-lg font-extrabold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {market === "us" ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    State
                  </label>
                  <select
                    value={usStateA}
                    onChange={(e) => setUsStateA(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold"
                  >
                    {US_STATES.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    401(k) %
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={25}
                    value={us401A}
                    onChange={(e) => setUs401A(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-bold tabular-nums"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    UK Region
                  </label>
                  <select
                    value={ukRegionA}
                    onChange={(e) => setUkRegionA(e.target.value as UKRegion)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold"
                  >
                    <option value="england">England / Wales / NI</option>
                    <option value="scotland">Scotland</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Pension %
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={40}
                    value={ukPensionA}
                    onChange={(e) => setUkPensionA(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-bold tabular-nums"
                  />
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-500">
                <span>Annual Take-Home</span>
                <span>Effective Deductions: {formatPercent(effA)}</span>
              </div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                {fmt(netA)}
                <span className="text-sm font-semibold text-slate-400"> /yr</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${(netA / maxNet) * 100}%` }}
                />
              </div>
              <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {fmt(netA / 12)} / month
              </p>
            </div>
          </div>
        </div>

        {/* OFFER B */}
        <div
          className={`rounded-3xl border p-6 bg-white dark:bg-slate-900/70 transition-all ${
            winner === "B"
              ? "border-emerald-500 ring-2 ring-emerald-500/20"
              : "border-slate-200 dark:border-slate-800"
          }`}
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Offer B
            </h3>
            {winner === "B" && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                Higher Take-Home
              </span>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Annual Gross ({market === "us" ? "$" : "£"})
              </label>
              <input
                type="number"
                step={1000}
                value={market === "us" ? usSalaryB : ukSalaryB}
                onChange={(e) => {
                  const v = Math.max(0, Number(e.target.value) || 0);
                  market === "us" ? setUsSalaryB(v) : setUkSalaryB(v);
                }}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-lg font-extrabold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {market === "us" ? (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    State
                  </label>
                  <select
                    value={usStateB}
                    onChange={(e) => setUsStateB(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold"
                  >
                    {US_STATES.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    401(k) %
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={25}
                    value={us401B}
                    onChange={(e) => setUs401B(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-bold tabular-nums"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    UK Region
                  </label>
                  <select
                    value={ukRegionB}
                    onChange={(e) => setUkRegionB(e.target.value as UKRegion)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold"
                  >
                    <option value="england">England / Wales / NI</option>
                    <option value="scotland">Scotland</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Pension %
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={40}
                    value={ukPensionB}
                    onChange={(e) => setUkPensionB(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-bold tabular-nums"
                  />
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-500">
                <span>Annual Take-Home</span>
                <span>Effective Deductions: {formatPercent(effB)}</span>
              </div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                {fmt(netB)}
                <span className="text-sm font-semibold text-slate-400"> /yr</span>
              </div>
              <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                  style={{ width: `${(netB / maxNet) * 100}%` }}
                />
              </div>
              <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                {fmt(netB / 12)} / month
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
