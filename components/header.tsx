import Image from "next/image";
import Link from "next/link";
import { NavLink } from "@/components/nav-link";

export function Header() {
  return (
    <header className="border-b border-gray-400 bg-gray-500">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Site.Set — página inicial">
          <Image src="/assets/Brand-Logo.svg" alt="Site.Set" width={116} height={33} priority />
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-8">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/blog">Blog</NavLink>
          <Link
            href="/comecar"
            className="text-action-md rounded-full bg-gray-100 px-5 py-3 text-gray-500 transition-colors hover:bg-gray-200"
          >
            Começar
          </Link>
        </nav>
      </div>
    </header>
  );
}
