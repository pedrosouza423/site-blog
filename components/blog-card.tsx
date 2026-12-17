import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BlogCardProps = {
  href: string;
  image: ImageProps["src"];
  imageAlt?: string;
  /** Data já formatada, ex.: "20/12/24" */
  date: string;
  title: string;
  excerpt: string;
  author: { name: string; avatar: ImageProps["src"] };
  className?: string;
};

// Figma > Componentes > BlogCard (default / hover)
export function BlogCard({
  href,
  image,
  imageAlt = "",
  date,
  title,
  excerpt,
  author,
  className,
}: BlogCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex w-full flex-col gap-4 rounded-lg border border-gray-400 bg-gray-600 p-2 transition-colors outline-none hover:border-blue-200 focus-visible:border-blue-200",
        className,
      )}
    >
      <div className="relative aspect-[2/1] overflow-hidden rounded-md">
        <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
        <span className="text-body-xs absolute top-2 right-2 text-gray-200">{date}</span>
      </div>

      <div className="flex flex-col gap-2 px-2">
        <h3 className="text-heading-xs text-gray-100">{title}</h3>
        <p className="text-body-xs line-clamp-3 text-gray-300">{excerpt}</p>
      </div>

      <div className="mx-2 mb-2 flex items-center gap-2 border-t border-gray-400 pt-3">
        <Image
          src={author.avatar}
          alt=""
          width={20}
          height={20}
          className="size-5 rounded-full object-cover"
        />
        <span className="text-body-xs text-gray-300">{author.name}</span>
      </div>
    </Link>
  );
}
