import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogNotTranslatedMetadata, blogPostMetadata } from "@/blog/metadata";
import { blogSlugs, getBlogPost } from "@/blog/posts";
import { BlogNotTranslatedPage, BlogPostPage } from "@/components/pages/blog-pages";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

/** Every post has a page here: the English post, or a pointer to the Bangla one until it is translated. */
export function generateStaticParams() {
  return blogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug, "en");
  if (post) return blogPostMetadata(post);
  const bangla = getBlogPost(slug, "bn");
  return bangla ? blogNotTranslatedMetadata(bangla) : {};
}

export default async function EnglishBlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getBlogPost(slug, "en");
  if (post) return <BlogPostPage post={post} />;
  const bangla = getBlogPost(slug, "bn");
  if (!bangla) notFound();
  return <BlogNotTranslatedPage post={bangla} locale="en" />;
}
