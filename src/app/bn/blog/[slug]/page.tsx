import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPostMetadata } from "@/blog/metadata";
import { blogSlugs, getBlogPost } from "@/blog/posts";
import { BlogPostPage } from "@/components/pages/blog-pages";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

/** Every post has a Bangla version (checked by src/blog/blog.test.ts). */
export function generateStaticParams() {
  return blogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const post = getBlogPost((await params).slug, "bn");
  return post ? blogPostMetadata(post) : {};
}

export default async function BanglaBlogPostPage({ params }: { params: Params }) {
  const post = getBlogPost((await params).slug, "bn");
  if (!post) notFound();
  return <BlogPostPage post={post} />;
}
