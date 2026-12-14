import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { isLocale, LOCALES, type Locale } from "@/i18n/locales";
import { parseFrontMatter, type FrontMatterValue } from "./frontmatter";
import type { BlogPost } from "./types";

/**
 * Blog posts live as Markdown files in content/blog/, one per language:
 * `<slug>.bn.md` (required) and `<slug>.en.md` (optional). They are read
 * from disk while the site is built (every blog page is static), so adding a
 * post is adding a file: no registry to edit. See docs/blog.md.
 *
 * Server-only: this module uses node:fs. Client components must not import it.
 */

export const BLOG_CONTENT_DIR = path.join(process.cwd(), "content", "blog");

const FILE_NAME = /^([a-z0-9]+(?:-[a-z0-9]+)*)\.([a-z]+)\.md$/;

export interface BlogLoadResult {
  posts: BlogPost[];
  /** Files that could not be read as posts (shown by the tests). */
  errors: string[];
}

function text(data: Record<string, FrontMatterValue>, key: string): string | undefined {
  const value = data[key];
  return typeof value === "string" ? value.trim() : undefined;
}

function list(data: Record<string, FrontMatterValue>, key: string): string[] {
  const value = data[key];
  if (Array.isArray(value)) return value.map((item) => item.trim()).filter(Boolean);
  return typeof value === "string" && value.trim() ? [value.trim()] : [];
}

const KNOWN_KEYS = new Set(["title", "seoTitle", "description", "publishedOn", "updatedOn", "keywords", "related"]);

/** Parses one post file. Exported for tests. */
export function parsePostFile(fileName: string, source: string): { ok: true; post: BlogPost } | { ok: false; error: string } {
  const name = FILE_NAME.exec(fileName);
  if (!name) return { ok: false, error: `${fileName}: name must be <slug>.<bn|en>.md, slug in lowercase-with-dashes` };
  const slug = name[1] ?? "";
  const locale = name[2] ?? "";
  if (!isLocale(locale)) return { ok: false, error: `${fileName}: unknown language "${locale}" (use ${LOCALES.join(" or ")})` };

  const parsed = parseFrontMatter(source);
  if (!parsed.ok) return { ok: false, error: `${fileName}: ${parsed.error}` };
  const { data, body } = parsed;
  const unknown = Object.keys(data).filter((key) => !KNOWN_KEYS.has(key));
  if (unknown.length > 0) return { ok: false, error: `${fileName}: unknown front matter key(s): ${unknown.join(", ")}` };

  const title = text(data, "title") ?? "";
  return {
    ok: true,
    post: {
      slug,
      locale,
      title,
      seoTitle: text(data, "seoTitle") || title,
      description: text(data, "description") ?? "",
      publishedOn: text(data, "publishedOn") ?? "",
      updatedOn: text(data, "updatedOn") || undefined,
      keywords: list(data, "keywords"),
      related: list(data, "related"),
      body,
    },
  };
}

/** Reads every post file in a directory. Newest first, then by slug. */
export function loadBlogPosts(dir: string = BLOG_CONTENT_DIR): BlogLoadResult {
  let files: string[];
  try {
    files = readdirSync(dir).filter((file) => file.endsWith(".md") && file !== "README.md");
  } catch {
    return { posts: [], errors: [] };
  }
  const posts: BlogPost[] = [];
  const errors: string[] = [];
  for (const file of files.sort()) {
    const result = parsePostFile(file, readFileSync(path.join(dir, file), "utf8"));
    if (result.ok) posts.push(result.post);
    else errors.push(result.error);
  }
  posts.sort((a, b) => b.publishedOn.localeCompare(a.publishedOn) || a.slug.localeCompare(b.slug));
  return { posts, errors };
}

let cache: BlogPost[] | undefined;

/** All post files (every language), newest first. Read once per build. */
export function allBlogPosts(): readonly BlogPost[] {
  cache ??= loadBlogPosts().posts;
  return cache;
}

/** A post in one language, if that version exists. */
export function getBlogPost(slug: string, locale: Locale): BlogPost | undefined {
  return allBlogPosts().find((post) => post.slug === slug && post.locale === locale);
}

/** Posts written in one language, newest first. */
export function blogPostsIn(locale: Locale): BlogPost[] {
  return allBlogPosts().filter((post) => post.locale === locale);
}

/** Every post slug, newest first. */
export function blogSlugs(): string[] {
  return [...new Set(allBlogPosts().map((post) => post.slug))];
}

/** Languages a post is available in. */
export function blogPostLocales(slug: string): Locale[] {
  return LOCALES.filter((locale) => getBlogPost(slug, locale));
}

/**
 * One entry per post for a locale's index and feed: the post in that
 * language, or in the other one when it has not been translated (every post
 * has a Bangla version, so English pages list Bangla-only posts too).
 */
export function blogListing(locale: Locale): BlogPost[] {
  return blogSlugs()
    .map((slug) => getBlogPost(slug, locale) ?? LOCALES.map((other) => getBlogPost(slug, other)).find(Boolean))
    .filter((post): post is BlogPost => post !== undefined);
}

/** Posts in a language that send readers to a calculator, newest first. */
export function blogPostsForCalculator(calculatorSlug: string, locale: Locale): BlogPost[] {
  return blogPostsIn(locale).filter((post) => post.related.includes(calculatorSlug));
}
