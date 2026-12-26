import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { LAST_VERIFIED } from "@/lib/seoData";

interface DirectAnswerCardProps {
  headline: string;
  answer: string;
  sourceLabel: string;
  sourceUrl: string;
  stats: { label: string; value: string; accent?: boolean }[];
}

export function DirectAnswerCard({
  headline,
  answer,
  sourceLabel,
  sourceUrl,
  stats,
}: DirectAnswerCardProps) {
  return (
    <div className="rounded-3xl border border-emerald-200/80 dark:border-emerald-500/25 bg-emerald-50/50 dark:bg-emerald-500/5 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="w-4 h-4" />
          Quick Answer · Verified {LAST_VERIFIED}
        </span>
        <span className="text-slate-500 dark:text-slate-400">
          Source:{" "}
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-700 dark:text-slate-200 underline hover:text-emerald-600"
          >
            {sourceLabel}
          </a>{" "}
          ·{" "}
          <Link href="/methodology/" className="underline hover:text-emerald-600">
            Methodology
          </Link>
        </span>
      </div>

      <div className="space-y-1">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {headline}
        </h2>
        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
          {answer}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 px-3.5 py-2.5"
          >
            <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {s.label}
            </span>
            <span
              className={`block text-base sm:text-lg font-extrabold tabular-nums mt-0.5 ${
                s.accent
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-slate-900 dark:text-white"
              }`}
            >
              {s.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
