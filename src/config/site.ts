/**
 * Single source of truth for site-wide identity and URLs.
 * SEO metadata, canonical URLs, sitemap and structured data should all read from here.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    // Tolerate a value entered without a scheme, e.g. "example.com".
    const withScheme = /^https?:\/\//i.test(explicit) ? explicit : `https://${explicit}`;
    return withScheme.replace(/\/+$/, "");
  }

  // Provided automatically by Vercel (server-side only).
  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "HisabBD",
  tagline: "Free Online Calculators for Bangladesh",
  taglineBn: "বাংলাদেশের জন্য ফ্রি অনলাইন ক্যালকুলেটর",
  description:
    "Free online calculators for Bangladesh: age, BMI, GPA, CGPA, percentage, discount, profit and loss, loan EMI, salary and date difference. Fast, mobile friendly, no signup.",
  descriptionBn:
    "বাংলাদেশের জন্য ফ্রি অনলাইন ক্যালকুলেটর: বয়স, বিএমআই, জিপিএ, সিজিপিএ, শতকরা, ডিসকাউন্ট, লাভ-ক্ষতি, লোন ইএমআই, বেতন ও তারিখের ব্যবধান। দ্রুত, মোবাইল-বান্ধব, কোনো সাইনআপ লাগে না।",
  url: resolveSiteUrl(),
  locale: "en-BD",
  language: "en",
  currency: "BDT",
  timeZone: "Asia/Dhaka",
} as const;

/** The maker, for the console signature and the footer's tip link. */
export const AUTHOR = {
  name: "Saikat",
  portfolio: "https://saikatroy.netlify.app/",
  github: "https://github.com/saikatnjm",
  coffee: "https://buymeacoffee.com/njmsaikat",
} as const;

/** Builds an absolute URL from a site-relative path, e.g. "/age-calculator". */
export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? siteConfig.url : `${siteConfig.url}${normalized}`;
}
