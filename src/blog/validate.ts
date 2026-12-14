import { LOCALES } from "@/i18n/locales";
import { markdownLinks, markdownWordCount, parseMarkdown } from "./markdown";
import type { BlogPost } from "./types";

/*
 * Rules every post must meet (AGENTS.md hard rules 2 and 10, applied to the
 * blog). src/blog/posts.test.ts runs this on content/blog, so a post that
 * breaks a rule fails `npm run check` and CI.
 *
 *  1. Every post has a Bangla version (Bangla-first); English is optional.
 *  2. Title, description, publish date and at least one related calculator.
 *  3. <title> 20–60 characters without the site name; description 90–175
 *     characters (Bangla) or 100–165 (English), as for every other page.
 *  4. Keywords target both Bangla and English/Banglish searches.
 *  5. The body is a real article (at least MIN_WORDS words), has no # H1 (the
 *     title is the H1), and links to at least MIN_INTERNAL_LINKS pages on the
 *     site. Every internal link resolves, written without /bn (the page adds
 *     it); external links use https.
 *  6. Titles are unique within a language.
 */

export const MIN_WORDS = 350;
export const MIN_INTERNAL_LINKS = 2;

const BANGLA = /[ঀ-৿]/;
const LATIN = /[A-Za-z]/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const STATIC_PAGES = new Set(["/", "/calculators", "/guides", "/blog", "/about", "/methodology", "/privacy", "/terms"]);

function isValidIsoDate(value: string): boolean {
  if (!DATE.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export interface BlogSiteIndex {
  calculatorSlugs: readonly string[];
  guideSlugs: readonly string[];
  categoryIds: readonly string[];
}

/** Whether a site-relative link (without /bn) points at a page that exists. */
export function isKnownSitePath(href: string, site: BlogSiteIndex, postSlugs: ReadonlySet<string>): boolean {
  const pathOnly = href.split("#")[0] || "/";
  if (STATIC_PAGES.has(pathOnly)) return true;
  const [, section, slug, extra] = pathOnly.split("/");
  if (!slug || extra !== undefined) return false;
  if (section === "calculators") return site.calculatorSlugs.includes(slug);
  if (section === "guides") return site.guideSlugs.includes(slug);
  if (section === "categories") return site.categoryIds.includes(slug);
  if (section === "blog") return postSlugs.has(slug);
  return false;
}

/** Returns a list of problems; empty means every post is valid. */
export function validateBlogPosts(posts: readonly BlogPost[], site: BlogSiteIndex): string[] {
  const errors: string[] = [];
  const slugs = new Set(posts.map((post) => post.slug));

  for (const slug of slugs) {
    if (!SLUG.test(slug)) errors.push(`${slug}: slug must be lowercase-with-dashes`);
    if (!posts.some((post) => post.slug === slug && post.locale === "bn")) errors.push(`${slug}: needs a Bangla version (${slug}.bn.md)`);
  }

  for (const locale of LOCALES) {
    const titles = posts.filter((post) => post.locale === locale).map((post) => post.seoTitle);
    for (const title of new Set(titles.filter((t, i) => titles.indexOf(t) !== i))) {
      errors.push(`${locale}: two posts share the title "${title}"`);
    }
  }

  for (const post of posts) {
    const label = `${post.slug}.${post.locale}.md`;
    const [minDescription, maxDescription] = post.locale === "en" ? [100, 165] : [90, 175];

    if (!post.title) errors.push(`${label}: title is empty`);
    if (post.seoTitle.length < 20 || post.seoTitle.length > 60) {
      errors.push(`${label}: seoTitle (or title) is ${post.seoTitle.length} chars (20–60)`);
    }
    if (/HisabBD/i.test(post.seoTitle)) errors.push(`${label}: seoTitle includes the site name (the layout adds it)`);
    if (post.locale === "bn" && !BANGLA.test(post.title)) errors.push(`${label}: Bangla title has no Bangla`);
    if (post.description.length < minDescription || post.description.length > maxDescription) {
      errors.push(`${label}: description is ${post.description.length} chars (${minDescription}–${maxDescription})`);
    }

    if (!isValidIsoDate(post.publishedOn)) errors.push(`${label}: publishedOn must be a real YYYY-MM-DD date`);
    if (post.updatedOn !== undefined) {
      if (!isValidIsoDate(post.updatedOn)) errors.push(`${label}: updatedOn must be a real YYYY-MM-DD date`);
      else if (post.updatedOn < post.publishedOn) errors.push(`${label}: updatedOn is before publishedOn`);
    }

    if (!post.keywords.some((k) => BANGLA.test(k)) || !post.keywords.some((k) => LATIN.test(k))) {
      errors.push(`${label}: keywords need at least one Bangla and one English/Banglish search`);
    }

    if (post.related.length === 0) errors.push(`${label}: related needs at least one calculator slug`);
    for (const slug of post.related) {
      if (!site.calculatorSlugs.includes(slug)) errors.push(`${label}: related calculator "${slug}" does not exist`);
    }

    const blocks = parseMarkdown(post.body);
    if (blocks.some((block) => block.type === "h1")) errors.push(`${label}: use ## for headings; the title is the H1`);
    const words = markdownWordCount(blocks);
    if (words < MIN_WORDS) errors.push(`${label}: body has ${words} words (at least ${MIN_WORDS})`);

    let internal = 0;
    for (const href of markdownLinks(blocks)) {
      if (href.startsWith("/")) {
        if (href === "/bn" || href.startsWith("/bn/")) errors.push(`${label}: write link ${href} without /bn (added per language)`);
        else if (!isKnownSitePath(href, site, slugs)) errors.push(`${label}: link ${href} does not match a page on the site`);
        else if (href.split("#")[0] !== `/blog/${post.slug}`) internal += 1;
      } else if (!href.startsWith("https://")) {
        errors.push(`${label}: link ${href} must be a site path (/calculators/…) or an https:// URL`);
      }
    }
    if (internal < MIN_INTERNAL_LINKS) {
      errors.push(`${label}: links to ${internal} page(s) on the site (at least ${MIN_INTERNAL_LINKS} calculators or guides)`);
    }
  }

  return errors;
}
