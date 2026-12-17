"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

// Figma > Navegação > Menu (default: gray-100, hover: blue-100, active: blue-200)
export function NavLink({
  href,
  children,
  onNavigate,
}: {
  href: string;
  children: React.ReactNode;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "text-action-md transition-colors",
        active ? "text-blue-200" : "text-gray-100 hover:text-blue-100",
      )}
    >
      {children}
    </Link>
  );
}
