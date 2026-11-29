/**
 * Bazar Hisab: HisabBD's separate grocery-expense app (voice entry, monthly
 * reports). It is a different site because it keeps a personal list, which
 * HisabBD itself never does (AGENTS.md hard rules 1 and 8). HisabBD only
 * links to it: the nav link, the /bazar and /bn/bazar redirects
 * (next.config.ts) and the bazar-cost-tracking guide.
 *
 * Override with NEXT_PUBLIC_BAZAR_APP_URL if the app moves (e.g. to a custom domain).
 */
export const BAZAR_APP_URL = (process.env.NEXT_PUBLIC_BAZAR_APP_URL?.trim() || "https://bajar-hisab.pages.dev").replace(/\/+$/, "");

/** Opens the app in the given language; the app reads ?lang=en|bn once and then drops it from the address. */
export function bazarAppHref(locale: "en" | "bn"): string {
  return `${BAZAR_APP_URL}/?lang=${locale}`;
}
