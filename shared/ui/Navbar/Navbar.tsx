"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Asosiy bo'lim", href: "#home", id: "home" },
  { label: "Ustunliklarimiz", href: "#advantages", id: "advantages" },
  { label: "Hizmatlar", href: "#services", id: "services" },
  { label: "Manzil", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const pathname = usePathname(); // hozirgi route

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px", // section markazga kelganda active
      }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-cyan-700/80 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        
        {/* LOGO */}
        <Link href={isHome ? "#home" : "/"} className="text-lg font-bold text-white">
          STAMOTOLOG<span className="text-indigo-300">IA</span>
        </Link>

        {/* LINKS */}
        {isHome && (
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;

              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`
                    group relative text-sm transition-all duration-300
                    ${isActive ? "text-emerald-300" : "text-slate-200 hover:text-white"}
                  `}
                >
                  {link.label}

                  {/* underline */}
                  <span
                    className={`
                      absolute -bottom-1 left-0 h-[2px] w-full
                      bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-700
                      transition-transform duration-300
                      ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}
                    `}
                  />

                  {/* glow */}
                  {isActive && (
                    <span className="absolute inset-0 -z-10 rounded-md bg-indigo-500/20 blur-md" />
                  )}
                </Link>
              );
            })}
          </div>
        )}

        {/* ACTION */}
        {isHome ? (
          <Link
            href="tel:+998902787877"
            className="
              rounded-full border border-white/15 px-4 py-1.5 text-sm text-white
              transition hover:border-indigo-500 hover:bg-indigo-500
            "
          >
            Bog‘lanish
          </Link>
        ) : (
          <Link
            href="/"
            className="
              rounded-full border border-white/15 px-4 py-1.5 text-sm text-white
              transition hover:border-indigo-500 hover:bg-indigo-500
            "
          >
            Asosiy sahifaga o‘tish
          </Link>
        )}
      </nav>
    </header>
  );
}
