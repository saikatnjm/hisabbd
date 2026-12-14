import { blogIndexMetadata } from "@/blog/metadata";
import { BlogIndexPage } from "@/components/pages/blog-pages";

export const metadata = blogIndexMetadata("en");

export default function BlogPage() {
  return <BlogIndexPage locale="en" />;
}
