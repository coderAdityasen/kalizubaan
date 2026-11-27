"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Mobile-only bottom bar so ad visitors always see the booking button. */
export function StickyBookBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/book")) return null;

  return (
    <>
      <div className="h-20 md:hidden" aria-hidden />
      <div className="kz-safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white/95 px-4 pt-3 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
        <Link href="/book" className="kz-btn w-full py-3.5 text-[15px]">
          📹 Talk to Astrologer — Book Free
        </Link>
      </div>
    </>
  );
}
