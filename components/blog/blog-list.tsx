"use client";

import { useState } from "react";
import { BlogCard } from "@/components/blog-card";
import { SearchInput } from "@/components/ui/search-input";
import type { Post } from "@/lib/posts";

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function BlogList({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const q = normalize(query.trim());
  const filtered = q
    ? posts.filter((p) => normalize(`${p.title} ${p.excerpt}`).includes(q))
    : posts;

  return (
    <>
      <SearchInput
        placeholder="Buscar"
        aria-label="Buscar posts"
        onChange={(e) => setQuery(e.target.value)}
        className="md:w-80"
      />

      <div className="col-span-full mt-4 md:mt-8">
        {filtered.length === 0 ? (
          <p className="text-body-md py-16 text-center text-gray-300">
            Nenhum post encontrado para &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <BlogCard
                key={post.slug}
                href={`/blog/${post.slug}`}
                image={post.image}
                date={post.date}
                title={post.title}
                excerpt={post.excerpt}
                author={post.author}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
