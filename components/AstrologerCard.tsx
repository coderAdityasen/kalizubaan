import Link from "next/link";
import { GenieMark } from "./Logo";
import { siteConfig } from "@/lib/site";

/** Astrotalk-style astrologer profile card, driven by siteConfig.astrologer. */
export function AstrologerCard({ compact = false }: { compact?: boolean }) {
  const a = siteConfig.astrologer;
  return (
    <div className="kz-card relative overflow-hidden p-0">
      <div className="flex gap-4 p-5">
        <div className="relative shrink-0">
          <div className="rounded-full bg-gradient-to-br from-brand-300 to-brand-500 p-[3px]">
            <div className="rounded-full bg-white p-1">
              <GenieMark size={compact ? 64 : 76} />
            </div>
          </div>
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">
            Video Call
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-lg font-bold text-ink-900">{a.name}</h3>
            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-sky-500 text-[9px] text-white" title="Real astrologer">
              ✓
            </span>
          </div>
          <p className="text-sm text-ink-500">{a.title}</p>
          <p className="mt-1.5 text-sm text-ink-700">
            <span className="text-ink-500">Expertise: </span>
            {a.expertise.join(", ")}
          </p>
          <p className="text-sm text-ink-700">
            <span className="text-ink-500">Languages: </span>
            {a.languages.join(", ")}
          </p>
          {a.experience && (
            <p className="text-sm text-ink-700">
              <span className="text-ink-500">Experience: </span>
              {a.experience}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-3">
        <p className="text-sm">
          <span className="font-bold text-emerald-700">FREE</span>
          <span className="ml-1.5 text-ink-500">first session (15 min)</span>
        </p>
        <Link href="/book" className="kz-btn-green px-5 py-2 text-sm">
          Book Now
        </Link>
      </div>
    </div>
  );
}
