"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { siteConfig } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      {/* Top announcement strip */}
      <div className="bg-ink-900 text-white">
        <div className="container-kz flex h-9 items-center justify-center gap-6 text-[11px] sm:justify-between sm:text-xs">
          <p className="min-w-0 truncate">
            🙏 <span lang="hi">ज्योतिषी से सीधी बात करें</span>
            <span className="mx-2 text-brand-400">•</span>
            First session free on video call
          </p>
          <p className="hidden items-center gap-4 text-white/80 sm:flex">
            <span>🔒 100% Private</span>
            <span>⚡ No Sign-up</span>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_20px_rgba(0,0,0,0.08)]" : "border-b border-gray-100"
        }`}
      >
        <nav className="container-kz flex h-16 items-center justify-between md:h-[72px]">
          <Link href="/" aria-label="Kalizubaan home" className="min-w-0">
            <Logo size={38} className="sm:hidden" />
            <Logo size={42} className="hidden sm:inline-flex" />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition ${
                    active ? "text-ink-900" : "text-ink-600 hover:text-ink-900"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-400" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/book" className="kz-btn hidden sm:inline-flex">
              📹 Book Free Consultation
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-ink-900 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span className="relative block h-4 w-5">
                <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-all ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>

        <div
          className={`overflow-hidden border-gray-100 bg-white transition-all duration-300 lg:hidden ${
            open ? "max-h-[calc(100dvh-6rem)] overflow-y-auto border-t" : "max-h-0"
          }`}
        >
          <div className="container-kz flex flex-col gap-1 py-4">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-4 py-3 text-base font-medium text-ink-700 hover:bg-brand-50 hover:text-ink-900"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book" className="kz-btn mt-2">
              📹 Book Free Consultation
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
