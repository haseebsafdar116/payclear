import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — PayClear",
  description: "PayClear Privacy Policy covering data handling, cookies, analytics, and advertising disclosures.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Legal
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-7 space-y-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Your Calculations Stay Private</h2>
          <p>
            All salary, tax, pension, and 401(k) calculations on PayClear run directly in your browser. We do not collect, store, or sell your personal income figures on our servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Local Storage &amp; Cookies</h2>
          <p>
            We use lightweight browser local storage solely to remember your preferred display theme (Light or Dark mode). Third-party advertising partners (such as Google AdSense, if enabled) may use cookies to serve relevant ads in accordance with your browser and consent settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Analytics</h2>
          <p>
            We may use privacy-respecting analytics to understand overall page performance and improve calculator accuracy across the UK and US.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. Contact</h2>
          <p>
            If you have privacy questions, please reach us at <strong>hello@payclear.io</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
