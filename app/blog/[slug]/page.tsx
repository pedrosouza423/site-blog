import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRightIcon } from "@/components/icons";
import { ShareActions } from "@/components/blog/share-actions";
import { getPost, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: `${post.title} | Site.Set`, description: post.excerpt };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pt-6 md:pt-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="text-action-md flex items-center gap-2">
          <Link href="/blog" className="text-gray-100 transition-colors hover:text-blue-100">
            Blog
          </Link>
          <ChevronRightIcon size={16} className="text-gray-300" aria-hidden />
          <span aria-current="page" className="max-w-40 truncate text-blue-200 md:max-w-xs">
            {post.title}
          </span>
        </nav>
        <ShareActions />
      </div>

      <article className="overflow-hidden rounded-lg border border-gray-500 bg-gray-600">
        <div className="relative aspect-[3/1] md:aspect-[5/2]">
          <Image src={post.image} alt="" fill priority sizes="768px" className="object-cover" />
        </div>

        <div className="flex flex-col gap-6 p-6 md:p-10">
          <h1 className="text-heading-lg md:text-heading-xl text-gray-100">{post.title}</h1>

          <div className="flex items-center gap-3">
            <Image
              src={post.author.avatar}
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full"
            />
            <div>
              <p className="text-body-md text-gray-100">{post.author.name}</p>
              <p className="text-body-sm text-gray-300">Publicado em {post.date}</p>
            </div>
          </div>

          <div className="text-body-md flex flex-col gap-6 leading-8 text-gray-200">
            {post.content.map((block, i) =>
              block.type === "p" ? (
                <p key={i}>{block.text}</p>
              ) : (
                <ul key={i} className="ml-5 list-disc space-y-2 marker:text-gray-200">
                  {block.items.map((item) => (
                    <li key={item.title}>
                      <strong className="font-bold text-gray-100">{item.title}</strong>: {item.text}
                    </li>
                  ))}
                </ul>
              ),
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
