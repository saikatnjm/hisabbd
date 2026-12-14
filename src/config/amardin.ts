import type { Locale } from "@/i18n/locales";

/**
 * AmarDin (আমারদিন): HisabBD's everyday-life app (voice expense log, bazar
 * list, tasks, notes). It is a separate site because it keeps personal
 * records, which HisabBD itself never does (AGENTS.md hard rules 1 and 8).
 * HisabBD only links to its landing page, from the main menu and footer.
 *
 * Override with NEXT_PUBLIC_AMARDIN_URL if the site moves (e.g. to a custom domain).
 */
export const AMARDIN_SITE_URL = (process.env.NEXT_PUBLIC_AMARDIN_URL?.trim() || "https://amardin-site.pages.dev").replace(
  /\/+$/,
  "",
);

/** The landing page in the visitor's language (Bangla at "/", English at "/en/"). */
export function amardinHref(locale: Locale): string {
  return locale === "bn" ? `${AMARDIN_SITE_URL}/` : `${AMARDIN_SITE_URL}/en/`;
}
