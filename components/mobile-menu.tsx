"use client";

import { useState } from "react";
import { CircleXIcon, MenuIcon } from "@/components/icons";
import { NavLink } from "@/components/nav-link";
import { navItems } from "@/lib/navigation";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="flex size-10 items-center justify-center rounded-full bg-gray-400 text-gray-100 transition-colors outline-none hover:bg-gray-300 focus-visible:ring-2 focus-visible:ring-blue-200"
      >
        {open ? <CircleXIcon size={20} aria-hidden /> : <MenuIcon size={20} aria-hidden />}
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className="absolute inset-x-0 top-full flex flex-col gap-4 border-b border-gray-400 bg-gray-500 px-6 py-6"
        >
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} onNavigate={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </>
  );
}
