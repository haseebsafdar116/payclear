import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_NAME, SITE_URL } from "@/lib/seoData";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "rrr0Hcd74YIZTbGJ_WgDiaxj8Nqzijob7LOJ5croAro",
  },
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${SITE_NAME} — UK & US Salary & Tax Calculators`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Instant take-home pay calculators for the UK (2026/27 HMRC, Scotland, IR35) and all 50 US states (Federal, State, FICA, 401k).",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — UK & US Take-Home Pay Calculators`,
    description:
      "Calculate exact UK or US take-home pay, tax bands, pension/401k, and compare two job offers instantly.",
    url: SITE_URL,
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "PayClear — UK & US Take-Home Pay Calculators" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — UK & US Take-Home Pay Calculators`,
    description:
      "Instant take-home pay, tax bands, IR35, and Offer A vs B comparisons for the UK and USA.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('payclear-theme');
                  if (t === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "PayClear Tax",
                alternateName: "PayClear",
                url: SITE_URL,
              },
              {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                name: "PayClear Tax",
                url: SITE_URL,
                applicationCategory: "FinanceApplication",
                operatingSystem: "Any",
                offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
                description:
                  "Free UK (2026/27) and US (2026/2027 IRS) take-home pay, salary, hourly, IR35, and job offer comparison calculators.",
              },
            ]),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-53Z87C65VQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-53Z87C65VQ');
          `}
        </Script>
      </body>
    </html>
  );
}
