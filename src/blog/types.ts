import type { Locale } from "@/i18n/locales";

/**
 * One language version of a blog post, read from
 * `content/blog/<slug>.<locale>.md` (front matter + Markdown body).
 *
 * Blog posts differ from guides (src/guides): a guide is an evergreen answer
 * to one question and leads to one calculator; a post is dated and timely
 * (Ramadan, the budget, exam season, the new year) and can point to several
 * calculators and guides. Every post has a Bangla version; English is optional.
 */
export interface BlogPost {
  /** From the file name; the URL segment, e.g. "ramadan-bazar-budget-2027". */
  slug: string;
  locale: Locale;
  /** H1 and card title. */
  title: string;
  /** `<title>` without the site name (20–60 characters). Defaults to `title`. */
  seoTitle: string;
  /** Meta description, card text and RSS summary. */
  description: string;
  /** YYYY-MM-DD. */
  publishedOn: string;
  /** Last substantive edit (YYYY-MM-DD), on or after publishedOn. */
  updatedOn?: string;
  /** Searches the post targets, in Bangla and in English/Banglish. */
  keywords: string[];
  /** Calculator slugs the post sends readers to; shown as calls to action and on those calculators' pages. */
  related: string[];
  /** Markdown body (see src/blog/markdown.ts for the supported subset). */
  body: string;
}
