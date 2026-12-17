import Image from "next/image";
import Link from "next/link";
import { TextLink } from "@/components/ui/text-link";
import { footerLinks } from "@/lib/navigation";

// Figma > Navegação > Footer (desktop: em linha / mobile: links empilhados)
export function Footer() {
  return (
    <footer className="bg-gray-600">
      <div className="mx-auto flex w-full max-w-6xl flex-row items-start gap-8 px-6 py-8 md:items-center md:justify-between md:py-10">
        <Link href="/" aria-label="Site.Set — página inicial" className="shrink-0">
          <Image src="/assets/Brand-Logo.svg" alt="Site.Set" width={116} height={33} />
        </Link>

        <nav
          aria-label="Rodapé"
          className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8"
        >
          {footerLinks.map((link) => (
            <TextLink key={link.href} href={link.href}>
              {link.label}
            </TextLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
