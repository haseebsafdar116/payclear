"use client";

import { useState } from "react";
import { UKCalculator } from "@/components/UKCalculator";
import { USCalculator } from "@/components/USCalculator";

export function HomeCalculatorHub() {
  const [market, setMarket] = useState<"uk" | "us">("uk");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex rounded-2xl bg-slate-200/80 dark:bg-slate-800 p-1.5 gap-1 self-start">
          <button
            onClick={() => setMarket("uk")}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              market === "uk"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            🇬🇧 UK Salary (2026/27)
          </button>
          <button
            onClick={() => setMarket("us")}
            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              market === "us"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            🇺🇸 US Paycheck (2026)
          </button>
        </div>

        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {market === "uk"
            ? "Includes Income Tax, NI, Scotland bands, Pension & Student Loans"
            : "Includes Federal, all 50 States, FICA, 401(k) & W-2 / 1099"}
        </p>
      </div>

      <div className="animate-fade-in">
        {market === "uk" ? <UKCalculator /> : <USCalculator />}
      </div>
    </div>
  );
}
