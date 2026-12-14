import { LazyLink as Link } from "@/components/ui/lazy-link";
import { BLOG_FEED_PATH, BLOG_PATH, blogPostPath } from "@/blog/paths";
import { MarkdownView } from "@/blog/markdown-view";
import { blogListing } from "@/blog/posts";
import type { BlogPost } from "@/blog/types";
import { calculatorPath } from "@/calculators/paths";
import { getCalculator } from "@/calculators/registry";
import { CalculatorIconTile } from "@/components/calculator/calculator-icon";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonClasses } from "@/components/ui/button";
import { cardClasses } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { HTML_LANG, localePath, type Locale } from "@/i18n/locales";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/cn";
import { formatPlainDate } from "@/lib/format";
import { parsePlainDate } from "@/lib/plain-date";
import { blogPostingSchema, breadcrumbSchema, organizationSchema } from "@/lib/seo/structured-data";

function displayDate(iso: string, locale: Locale): string {
  const date = parsePlainDate(iso);
  return date ? formatPlainDate(date, { locale }) : iso;
}

function PageHeader({ locale, crumbs, children }: { locale: Locale; crumbs: { name: string; href?: string }[]; children: React.ReactNode }) {
  return (
    <div className="border-b border-brand-100 bg-brand-50 bg-graph">
      <Container className="py-5 sm:py-8">
        <Breadcrumbs items={[{ name: ui[locale].nav.home, href: localePath(locale, "/") }, ...crumbs]} />
        {children}
      </Container>
    </div>
  );
}

/** /blog and /bn/blog: every post, newest first. Posts not yet translated are listed in their own language. */
export function BlogIndexPage({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const posts = blogListing(locale);

  return (
    <>
      <JsonLd
        schemas={[
          breadcrumbSchema([
            { name: t.nav.home, path: localePath(locale, "/") },
            { name: t.nav.blog, path: localePath(locale, BLOG_PATH) },
          ]),
        ]}
      />
      <PageHeader locale={locale} crumbs={[{ name: t.nav.blog }]}>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">{t.blog.hubTitle}</h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-700">{t.blog.hubIntro}</p>
        <p className="mt-3 text-sm">
          <a href={localePath(locale, BLOG_FEED_PATH)} className="font-semibold text-brand-700 underline underline-offset-4">
            {t.blog.rss}
          </a>
        </p>
      </PageHeader>
      <Container className="py-10 sm:py-14">
        <ul className="grid max-w-3xl gap-4">
          {posts.map((post) => (
            <BlogPostCard key={post.slug} post={post} locale={locale} />
          ))}
        </ul>
      </Container>
    </>
  );
}

function BlogPostCard({ post, locale }: { post: BlogPost; locale: Locale }) {
  const t = ui[locale];
  const foreign = post.locale !== locale;
  return (
    <li>
      <Link
        href={localePath(post.locale, blogPostPath(post.slug))}
        hrefLang={foreign ? HTML_LANG[post.locale] : undefined}
        className={cn(cardClasses, "flex h-full flex-col gap-2 p-5 transition-colors hover:border-brand-300 hover:bg-brand-50")}
      >
        <p className="text-sm text-slate-600">
          {t.guides.published(displayDate(post.publishedOn, locale))}
          {foreign && (
            <span className="ml-2 rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-800">
              {t.blog.otherLanguage}
            </span>
          )}
        </p>
        <h2 lang={foreign ? HTML_LANG[post.locale] : undefined} className="font-display text-xl leading-snug font-semibold text-slate-900">
          {post.title}
        </h2>
        <p lang={foreign ? HTML_LANG[post.locale] : undefined} className="text-slate-700">
          {post.description}
        </p>
      </Link>
    </li>
  );
}

/**
 * One post: breadcrumb, H1, description and dates, the Markdown body, the
 * calculators it uses, and more posts. BlogPosting and BreadcrumbList
 * structured data match what is shown.
 */
export function BlogPostPage({ post }: { post: BlogPost }) {
  const locale = post.locale;
  const t = ui[locale];
  const bn = locale === "bn";
  const calculators = post.related.map((slug) => getCalculator(slug)).filter((c) => c !== undefined);
  const others = blogListing(locale)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 5);
  const crumbs = [
    { name: t.nav.home, path: localePath(locale, "/") },
    { name: t.nav.blog, path: localePath(locale, BLOG_PATH) },
    { name: post.title, path: localePath(locale, blogPostPath(post.slug)) },
  ];

  return (
    <article>
      <JsonLd schemas={[organizationSchema(), blogPostingSchema(post), breadcrumbSchema(crumbs)]} />
      <PageHeader locale={locale} crumbs={[{ name: t.nav.blog, href: localePath(locale, BLOG_PATH) }, { name: post.title }]}>
        <h1 className="mt-4 max-w-3xl font-display text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:mt-6 sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-pretty text-slate-700">{post.description}</p>
        <p className="mt-2 text-sm text-slate-600">
          {t.guides.published(displayDate(post.publishedOn, locale))}
          {post.updatedOn && ` · ${t.guides.updated(displayDate(post.updatedOn, locale))}`}
        </p>
      </PageHeader>

      <Container className="py-8 sm:py-12">
        <div className="max-w-3xl space-y-10 sm:space-y-12">
          <MarkdownView source={post.body} locale={locale} />

          {calculators.length > 0 && (
            <nav aria-labelledby="post-calculators-heading">
              <h2 id="post-calculators-heading" className="font-display text-xl font-bold text-slate-900">
                {t.blog.tryCalculators}
              </h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {calculators.map((calculator) => (
                  <li key={calculator.slug}>
                    <Link
                      href={localePath(locale, calculatorPath(calculator.slug))}
                      className="group flex items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-3 font-semibold text-slate-900 transition-colors hover:border-brand-400"
                    >
                      <CalculatorIconTile icon={calculator.icon} category={calculator.category} className="bg-white" />
                      <span className="min-w-0 flex-1 font-display leading-snug">{bn ? calculator.nameBn : calculator.name}</span>
                      <ArrowRightIcon className="size-5 shrink-0 text-brand-700 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {others.length > 0 && (
            <nav aria-labelledby="more-posts-heading">
              <h2 id="more-posts-heading" className="font-display text-xl font-bold text-slate-900">
                {t.blog.morePosts}
              </h2>
              <ul className="mt-3 space-y-2">
                {others.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={localePath(p.locale, blogPostPath(p.slug))}
                      hrefLang={p.locale !== locale ? HTML_LANG[p.locale] : undefined}
                      lang={p.locale !== locale ? HTML_LANG[p.locale] : undefined}
                      className="font-semibold text-brand-700 underline underline-offset-4"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </Container>
    </article>
  );
}

/**
 * The page at a post's URL in a language it has not been written in yet
 * (so the language switch never leads to a 404). Not indexed; it points to
 * the version that exists.
 */
export function BlogNotTranslatedPage({ post, locale }: { post: BlogPost; locale: Locale }) {
  const t = ui[locale];
  return (
    <>
      <PageHeader locale={locale} crumbs={[{ name: t.nav.blog, href: localePath(locale, BLOG_PATH) }, { name: post.title }]}>
        <h1 lang={HTML_LANG[post.locale]} className="mt-4 max-w-3xl font-display text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:mt-6 sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-700">{t.blog.notTranslated}</p>
      </PageHeader>
      <Container className="py-8 sm:py-12">
        <div className="flex flex-wrap gap-4">
          <Link
            href={localePath(post.locale, blogPostPath(post.slug))}
            hrefLang={HTML_LANG[post.locale]}
            className={buttonClasses()}
          >
            {t.blog.readInOtherLanguage}
            <ArrowRightIcon className="size-5" />
          </Link>
          <Link href={localePath(locale, BLOG_PATH)} className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline underline-offset-4">
            {t.blog.backToBlog}
          </Link>
        </div>
      </Container>
    </>
  );
}
