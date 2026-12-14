import { blogIndexMetadata } from "@/blog/metadata";
import { BlogIndexPage } from "@/components/pages/blog-pages";

export const metadata = blogIndexMetadata("bn");

export default function BanglaBlogPage() {
  return <BlogIndexPage locale="bn" />;
}
