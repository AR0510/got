"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "The World", href: "/world" },
  { name: "Kingdoms", href: "/kingdoms" },
  { name: "Characters", href: "/characters" },
  { name: "History", href: "/history" },
  { name: "The Iron Throne", href: "/iron-throne" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#090b0e]/75 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12"
      >
        <Link
          href="/"
          className="text-base font-bold tracking-[0.2em] text-amber-100 md:text-lg"
        >
          THE IRON REALMS
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm tracking-wider transition-colors duration-200 ${
                  active
                    ? "text-amber-400"
                    : "text-gray-300 hover:text-amber-300"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/characters"
            className="hidden border border-amber-500/80 px-4 py-2 text-xs font-medium tracking-widest text-amber-400 transition duration-200 hover:bg-amber-500 hover:text-black sm:inline-block"
          >
            CHARACTERS
          </Link>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="border border-white/15 px-3 py-1.5 text-xs tracking-widest text-gray-200 transition hover:border-amber-400 hover:text-amber-300 lg:hidden"
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#090b0e]/95 px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-1 text-sm tracking-wider ${
                      active ? "text-amber-400" : "text-gray-300"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
