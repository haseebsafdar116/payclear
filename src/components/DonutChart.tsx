"use client";

import { useState } from "react";

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
  formattedValue: string;
}

interface DonutChartProps {
  segments: DonutSegment[];
  centerLabel: string;
  centerValue: string;
}

export function DonutChart({ segments, centerLabel, centerValue }: DonutChartProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0) || 1;

  const size = 210;
  const stroke = 24;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const activeSegment = segments.find((s) => s.label === hovered);

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            className="text-slate-100 dark:text-slate-800"
            strokeWidth={stroke}
          />
          {segments.map((seg) => {
            const val = Math.max(0, seg.value);
            if (val <= 0) return null;
            const pct = val / total;
            const dash = pct * circumference;
            const offset = cumulativeOffset;
            cumulativeOffset += dash;
            const isHovered = hovered === seg.label;

            return (
              <circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHovered ? stroke + 4 : stroke}
                strokeDasharray={`${dash} ${circumference}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
                onMouseEnter={() => setHovered(seg.label)}
                onMouseLeave={() => setHovered(null)}
                className="transition-all duration-200 cursor-pointer"
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {activeSegment ? activeSegment.label : centerLabel}
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums mt-0.5">
            {activeSegment ? activeSegment.formattedValue : centerValue}
          </span>
          {activeSegment && (
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {((activeSegment.value / total) * 100).toFixed(1)}%
            </span>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-5 w-full grid grid-cols-1 gap-1.5">
        {segments
          .filter((s) => s.value > 0)
          .map((seg) => (
            <div
              key={seg.label}
              onMouseEnter={() => setHovered(seg.label)}
              onMouseLeave={() => setHovered(null)}
              className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                hovered === seg.label
                  ? "border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/70"
                  : "border-transparent"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap">
                  {seg.label}
                </span>
              </div>
              <span className="font-bold text-slate-900 dark:text-white tabular-nums shrink-0">
                {((seg.value / total) * 100).toFixed(0)}%
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
