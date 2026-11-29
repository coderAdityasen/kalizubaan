"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { siteConfig } from "@/lib/site";
import { trustBadges } from "@/lib/content";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const year = new Date().getFullYear();

  return (
    <footer className="mt-20">
      {/* Trust strip */}
      <div className="border-y border-gray-200 bg-brand-50">
        <div className="container-kz grid grid-cols-1 gap-5 py-8 min-[420px]:grid-cols-2 md:grid-cols-4">
          {trustBadges.map((b) => (
            <div key={b.title} className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-brand-400 bg-white text-xl">
                {b.icon}
              </span>
              <div>
                <p className="text-sm font-bold text-ink-900">{b.title}</p>
                <p className="text-xs text-ink-500">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-ink-900 text-white">
        <div className="container-kz py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Logo size={40} tone="light" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
                Talk to an experienced Vedic astrologer on a free video call.
                Answers on marriage, love, career, kundli and more.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-400">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/65 hover:text-brand-400">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-400">
                Consultations
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                {["Marriage & Kundli Milan", "Love Problem Solution", "Career & Naukri", "Manglik & Kaal Sarp Dosh", "Shani Sade Sati"].map(
                  (t) => (
                    <li key={t}>
                      <Link href={`/book?topic=${encodeURIComponent(t)}`} className="hover:text-brand-400">
                        {t}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-brand-400">
                Legal & Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                <li><Link href="/privacy-policy" className="hover:text-brand-400">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-brand-400">Terms & Conditions</Link></li>
                <li><Link href="/disclaimer" className="hover:text-brand-400">Disclaimer</Link></li>
                <li className="pt-2">
                  Business queries:
                  <a href={`mailto:${siteConfig.author.email}`} className="mt-1 block break-all text-white hover:text-brand-400">
                    {siteConfig.author.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/45 sm:flex-row sm:text-left">
            <p>{`© ${year} ${siteConfig.name}. All rights reserved.`}</p>
            <p>
              Designed &amp; developed by{" "}
              <a href={`mailto:${siteConfig.author.email}`} className="font-medium text-white/80 hover:text-brand-400">
                {siteConfig.author.name}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
