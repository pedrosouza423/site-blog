import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLink } from "@/components/nav-link";
import { buttonVariants } from "@/components/ui/button";
import { navItems } from "@/lib/navigation";

const cta = buttonVariants({ variant: "secondary", tone: "light" });

// Figma > Navegação > Navbar (desktop / mobile)
export function Header() {
  return (
    <header className="relative z-50 border-b border-gray-500 bg-gray-700">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Site.Set — página inicial">
          <Image
            src="/assets/Brand-Logo.svg"
            alt="Site.Set"
            width={116}
            height={33}
            priority
            className="hidden md:block"
          />
          <Image
            src="/assets/Brand-Icon.svg"
            alt="Site.Set"
            width={37}
            height={40}
            priority
            className="md:hidden"
          />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
          <Link href="/comecar" className={cta}>
            Começar
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link href="/comecar" className={cta}>
            Começar
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
