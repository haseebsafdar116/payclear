import type { MetadataRoute } from "next";
import {
  SITE_URL,
  TOP_US_STATE_SLUGS,
  UK_HOURLY_RATES,
  UK_SALARY_TIERS,
  US_COMBO_SALARIES,
  US_HOURLY_RATES,
  US_SALARY_TIERS,
} from "@/lib/seoData";
import { US_STATES } from "@/lib/usTax";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const coreRoutes = [
    "",
    "/compare/",
    "/about/",
    "/methodology/",
    "/privacy/",
    "/disclaimer/",
    "/contact/",
    "/uk/salary-calculator/",
    "/uk/ir35-calculator/",
    "/uk/100k-tax-trap/",
    "/uk/salaries/",
    "/uk/hourly/",
    "/us/paycheck-calculator/",
    "/us/salaries/",
    "/us/100k-salary-by-state/",
    "/us/states/",
    "/us/hourly/",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.9,
  }));

  const ukSalaryRoutes = UK_SALARY_TIERS.map((amt) => ({
    url: `${SITE_URL}/uk/salary/${amt}-after-tax/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const ukHourlyRoutes = UK_HOURLY_RATES.map((rate) => ({
    url: `${SITE_URL}/uk/hourly/${String(rate).replace(".", "-")}-an-hour-after-tax/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const usSalaryRoutes = US_SALARY_TIERS.map((amt) => ({
    url: `${SITE_URL}/us/salary/${amt}-after-tax/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const usStateRoutes = US_STATES.map((st) => ({
    url: `${SITE_URL}/us/${st.slug}-paycheck-calculator/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const usHourlyRoutes = US_HOURLY_RATES.map((rate) => ({
    url: `${SITE_URL}/us/hourly/${rate}-an-hour-after-tax/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const usComboRoutes: MetadataRoute.Sitemap = [];
  for (const stateSlug of TOP_US_STATE_SLUGS) {
    for (const amt of US_COMBO_SALARIES) {
      usComboRoutes.push({
        url: `${SITE_URL}/us/${stateSlug}/${amt}-after-tax/`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      });
    }
  }

  return [
    ...coreRoutes,
    ...ukSalaryRoutes,
    ...ukHourlyRoutes,
    ...usSalaryRoutes,
    ...usStateRoutes,
    ...usHourlyRoutes,
    ...usComboRoutes,
  ];
}
