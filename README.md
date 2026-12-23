# PayClear — UK & US Salary & Tax Calculators

Modern, fast, zero-clutter take-home pay calculators built for the **UK (2026/27 HMRC)** and **USA (2026 Federal, all 50 States & DC)**.

- **Live Site:** https://payclear-flax.vercel.app
- **Sitemap (223 URLs):** https://payclear-flax.vercel.app/sitemap.xml
- **AI Discovery (`llms.txt`):** https://payclear-flax.vercel.app/llms.txt

## Features
- **UK Salary Calculator (2026/27):** England/Wales/NI & Scotland 6-band tax, Personal Allowance taper, Class 1 NI, Salary Sacrifice / Net Pay pension, Student Loans (Plans 1, 2, 4, 5 & Postgrad), Bonus, and Hourly input mode.
- **UK IR35 Contractor Tool:** Side-by-side Outside IR35 (Limited Company) vs Inside IR35 (Umbrella) comparison.
- **US Paycheck Calculator (2026):** Federal brackets, all 50 states + DC, Filing Status, W-2 vs 1099 Self-Employed, 401(k), Health Insurance, and FICA.
- **Offer A vs Offer B Compare:** Instant visual comparison across US states or UK regions.
- **Programmatic SEO (223 Static HTML Pages):**
  - 35 UK salary breakdown pages (`£18k`–`£200k`)
  - 13 UK hourly-to-salary pages (`£12.21/hr`–`£50/hr`)
  - 51 US state paycheck pages (50 states + DC)
  - 96 US `State + Salary` combo pages (top 12 states × 8 tiers)
  - 14 US hourly-to-salary pages (`$15/hr`–`$100/hr`)
  - Trust & E-E-A-T pages (`About`, `Methodology`, `Privacy`, `Disclaimer`, `Contact`)
- **Modern UX:** Light & Dark mode, self-hosted `Plus Jakarta Sans` (`.woff2`), interactive SVG Donut Chart, `PDF`/Print summary, and shareable exact-URL query parameters.

## Tech Stack
- **Next.js 15.5.31** (App Router, `output: "export"` SSG)
- **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Lucide React**
- **Deployed on Vercel** with Vercel Web Analytics

## Local Development
\`\`\`bash
npm install
npm run dev
\`\`\`

## Production Build
\`\`\`bash
npm run build
\`\`\`
Outputs static files to \`out/\`.

> *Disclaimer: Estimates are for informational planning only and do not constitute formal tax or financial advice.*
