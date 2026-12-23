"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, Scale } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("payclear-theme", next ? "dark" : "light");
    } catch {}
  };

  const isUK = pathname.startsWith("/uk");
  const isUS = pathname.startsWith("/us");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="h-9 w-9 rounded-xl bg-[#0F172A] dark:bg-emerald-500 flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 13.5L9.5 19L20 6.5"
                stroke="#10B981"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              Pay<span className="text-emerald-600 dark:text-emerald-400">Clear</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              UK &amp; US Tax Hub
            </span>
          </div>
        </Link>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
          <Link
            href="/uk/salary-calculator/"
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              isUK
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            🇬🇧 UK Tax
          </Link>
          <Link
            href="/us/paycheck-calculator/"
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
              isUS
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            🇺🇸 US Tax
          </Link>
          <Link
            href="/compare/"
            className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
              pathname.startsWith("/compare")
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Scale className="w-3.5 h-3.5 text-emerald-500" />
            Compare Offers
          </Link>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          <Link
            href="/uk/ir35-calculator/"
            className={`hidden xl:inline-flex px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              pathname.startsWith("/uk/ir35")
                ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            IR35
          </Link>
          <Link
            href="/uk/hourly/"
            className="hidden lg:inline-flex px-2.5 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            UK Hourly
          </Link>
          <Link
            href="/us/hourly/"
            className="hidden lg:inline-flex px-2.5 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            US Hourly
          </Link>
          <Link
            href="/us/states/"
            className="hidden lg:inline-flex px-2.5 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            50 States
          </Link>
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-emerald-400 transition-colors cursor-pointer"
          >
            {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
            className="md:hidden h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-4 py-3 space-y-1">
          {[
            { href: "/uk/salary-calculator/", label: "🇬🇧 UK Take-Home Calculator" },
            { href: "/uk/ir35-calculator/", label: "💼 UK IR35 Contractor Tool" },
            { href: "/uk/hourly/", label: "⏱️ UK Hourly to Salary" },
            { href: "/uk/salaries/", label: "💷 UK Salaries After Tax" },
            { href: "/us/paycheck-calculator/", label: "🇺🇸 US Paycheck Calculator" },
            { href: "/us/hourly/", label: "⏱️ US Hourly to Salary" },
            { href: "/us/states/", label: "🗺️ All 50 US State Taxes" },
            { href: "/compare/", label: "⚖️ Offer A vs B Compare" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
