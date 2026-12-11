"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";
import { Logo } from "./Logo";
import { EnquiryLink } from "./ui/EnquiryLink";
import { LinkButton } from "./ui/Button";

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const href = (h: string) => (onHome ? h : `/${h}`);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-[border-color,box-shadow] supports-[backdrop-filter]:bg-white/75 ${
        scrolled ? "border-line shadow-[0_1px_12px_rgb(30_39_97/0.06)]" : "border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px]">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={href(l.href)}
                  className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-navy"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/jobs"
                aria-current={pathname === "/jobs" ? "page" : undefined}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-navy aria-[current=page]:text-navy"
              >
                Jobs
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            {onHome ? (
              <EnquiryLink mode="hiring" className="min-h-10 px-5 text-sm">
                Hire with us
              </EnquiryLink>
            ) : (
              <LinkButton href="/#contact" className="min-h-10 px-5 text-sm">
                Hire with us
              </LinkButton>
            )}
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-navy-50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line bg-white px-5 pt-2 pb-6 sm:px-8 lg:hidden"
      >
        <ul className="divide-y divide-line">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={href(l.href)} onClick={() => setOpen(false)} className="block py-3.5 text-base font-medium text-navy">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/jobs" className="block py-3.5 text-base font-medium text-navy">
              Jobs
            </Link>
          </li>
        </ul>
        <div className="mt-4 sm:hidden">
          {onHome ? (
            <EnquiryLink mode="hiring" className="w-full" onClick={() => setOpen(false)}>
              Start a hiring conversation
            </EnquiryLink>
          ) : (
            <LinkButton href="/#contact" className="w-full">
              Start a hiring conversation
            </LinkButton>
          )}
        </div>
      </nav>
    </header>
  );
}
