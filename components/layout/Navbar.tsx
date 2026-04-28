"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { useScrolled } from "@/hooks/useScrolled";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { siteConfig } from "@/lib/data/siteConfig";
import { cn } from "@/lib/utils/cn";

export function Navbar() {
  const scrolled = useScrolled(8);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useLockBodyScroll(open);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-stone-200/70 bg-stone-50/85 backdrop-blur"
          : "bg-transparent",
      )}
    >
      <Container size="xl">
        <div className="flex h-20 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {siteConfig.nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "text-amber-700"
                    : "text-stone-700 hover:text-stone-900",
                )}
              >
                {link.label}
                {isActive(link.href) ? (
                  <span className="absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-amber-600" />
                ) : null}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button href="/reservation" size="sm">
              Reserve a Table
            </Button>
          </div>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 text-stone-800 transition hover:border-amber-600 hover:text-amber-700 lg:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <span aria-hidden className="relative block h-3 w-5">
              <span
                className={cn(
                  "absolute left-0 top-0 h-0.5 w-full bg-current transition-transform",
                  open && "translate-y-1.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-0.5 w-full bg-current transition-transform",
                  open && "-translate-y-1 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-x-0 top-20 z-30 origin-top transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      >
        <div className="border-y border-stone-200 bg-stone-50 shadow-lg">
          <Container size="xl">
            <nav className="flex flex-col py-4">
              {siteConfig.nav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    isActive(link.href)
                      ? "bg-amber-50 text-amber-700"
                      : "text-stone-800 hover:bg-stone-100",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 border-t border-stone-200 pt-4">
                <Button
                  href="/reservation"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Reserve a Table
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      </div>
    </header>
  );
}
