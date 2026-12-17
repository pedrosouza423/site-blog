import type { Metadata } from "next";
import { BlogList } from "@/components/blog/blog-list";
import { Tag } from "@/components/ui/tag";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog | Site.Set",
  description: "Dicas e estratégias para impulsionar seu negócio",
};

export default function BlogPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 pt-10 md:pt-24">
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="flex flex-col items-start gap-3">
          <Tag tone="cyan">Blog</Tag>
          <h1 className="text-heading-lg md:text-heading-xl max-w-lg text-gray-100">
            Dicas e estratégias para impulsionar seu negócio
          </h1>
        </div>
        <BlogList posts={posts} />
      </div>
    </main>
  );
}
