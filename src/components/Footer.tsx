import Link from "next/link";
import { TAX_YEAR_UK, TAX_YEAR_US } from "@/lib/seoData";

export function Footer() {
  return (
    <footer className="mt-20 pb-24 lg:pb-0 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-lg bg-[#0F172A] dark:bg-emerald-500 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 13.5L9.5 19L20 6.5"
                    stroke="#10B981"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">
                Pay<span className="text-emerald-600 dark:text-emerald-400">Clear</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Clear, instant take-home pay calculators built for the UK ({TAX_YEAR_UK}) and USA ({TAX_YEAR_US}). Zero popup clutter.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              UK Calculators
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><Link href="/uk/salary-calculator/" className="hover:text-emerald-600 transition-colors">UK Salary Calculator</Link></li>
              <li><Link href="/uk/ir35-calculator/" className="hover:text-emerald-600 transition-colors">IR35 Contractor Tool</Link></li>
              <li><Link href="/uk/100k-tax-trap/" className="hover:text-emerald-600 transition-colors">£100k Tax Trap Guide</Link></li>
              <li><Link href="/uk/hourly/" className="hover:text-emerald-600 transition-colors">UK Hourly to Salary</Link></li>
              <li><Link href="/uk/salaries/" className="hover:text-emerald-600 transition-colors">Salaries After Tax Directory</Link></li>
              <li><Link href="/uk/salary/50000-after-tax/" className="hover:text-emerald-600 transition-colors">£50,000 After Tax</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              US Calculators
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><Link href="/us/paycheck-calculator/" className="hover:text-emerald-600 transition-colors">US Paycheck Calculator</Link></li>
              <li><Link href="/us/salaries/" className="hover:text-emerald-600 transition-colors">US Salaries After Tax</Link></li>
              <li><Link href="/us/100k-salary-by-state/" className="hover:text-emerald-600 transition-colors">$100k by State Ranking</Link></li>
              <li><Link href="/us/hourly/" className="hover:text-emerald-600 transition-colors">US Hourly to Salary</Link></li>
              <li><Link href="/us/states/" className="hover:text-emerald-600 transition-colors">All 50 State Tax Pages</Link></li>
              <li><Link href="/us/texas/100000-after-tax/" className="hover:text-emerald-600 transition-colors">$100k in Texas</Link></li>
              <li><Link href="/us/california/100000-after-tax/" className="hover:text-emerald-600 transition-colors">$100k in California</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Company &amp; Trust
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><Link href="/compare/" className="hover:text-emerald-600 transition-colors">Offer A vs B Compare</Link></li>
              <li><Link href="/about/" className="hover:text-emerald-600 transition-colors">About PayClear</Link></li>
              <li><Link href="/methodology/" className="hover:text-emerald-600 transition-colors">Tax Methodology</Link></li>
              <li><Link href="/privacy/" className="hover:text-emerald-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/disclaimer/" className="hover:text-emerald-600 transition-colors">Disclaimer</Link></li>
              <li><Link href="/contact/" className="hover:text-emerald-600 transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} PayClear. Estimates are for informational planning only and do not constitute formal tax advice.</p>
          <p>Updated for UK {TAX_YEAR_UK} &amp; US {TAX_YEAR_US} Tax Years</p>
        </div>
      </div>
    </footer>
  );
}
