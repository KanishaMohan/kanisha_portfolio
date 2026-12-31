"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="glass-panel mx-auto flex max-w-5xl items-center justify-between rounded-2xl border-[#383D3D]/80 px-4 py-2.5"
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F2EFE8]"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF4E26] font-mono text-xs font-bold text-[#080A0A] shadow-sm transition-transform duration-200 group-hover:scale-105">
            KM
          </span>
          <span className="hidden sm:inline-block">
            Kanisha <span className="font-normal text-[#F2EFE8]/60">Mohan</span>
          </span>
        </Link>

        {/* Desktop Links with shared layoutId indicator */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={cn(
                    "relative z-10 flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                    active
                      ? "text-[#F2EFE8]"
                      : "text-[#F2EFE8]/60 hover:text-[#F2EFE8]"
                  )}
                >
                  {link.label}
                </Link>
                {active && (
                  <m.span
                    layoutId="active-nav-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                    className="absolute inset-0 rounded-xl border border-[#FF4E26]/45 bg-[#FF4E26]/15"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Hire Me + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <MagneticButton strength={0.25} className="hidden sm:inline-block">
            <Link
              href="/hire-me"
              className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-[#FF4E26] px-4 py-1.5 text-xs font-bold text-[#080A0A] shadow-[0_0_20px_rgba(255,78,38,0.35)] transition-shadow duration-200 hover:shadow-[0_0_28px_rgba(255,78,38,0.55)] active:scale-95"
            >
              <m.span
                aria-hidden="true"
                initial={{ x: "-130%" }}
                animate={{ x: "230%" }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 3,
                  duration: 1.1,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent will-change-transform"
              />
              <span className="relative z-10">Hire Me</span>
            </Link>
          </MagneticButton>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-[#383D3D] p-2 text-[#F2EFE8]/80 hover:bg-[#1C2223] hover:text-[#F2EFE8]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="glass-panel mx-auto mt-2 max-w-5xl rounded-2xl border-[#383D3D] p-3 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-[#FF4E26]/15 text-[#F2EFE8] border border-[#FF4E26]/30"
                          : "text-[#F2EFE8]/70 hover:bg-[#1C2223] hover:text-[#F2EFE8]"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
