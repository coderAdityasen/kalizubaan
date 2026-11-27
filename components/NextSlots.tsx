import Link from "next/link";
import { PublicSlot, groupByDay, formatDayKey, formatTime } from "@/lib/slots";
import { SectionTitle } from "./PageHeader";

function relativeDayLabel(key: string, iso: string) {
  const now = new Date();
  const today = formatDayKey(now.toISOString());
  const tomorrow = formatDayKey(new Date(now.getTime() + 86400000).toISOString());
  if (key === today) return "Today";
  if (key === tomorrow) return "Tomorrow";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
}

/** "Next available times" — rendered on the server, so it shows instantly. */
export function NextSlots({ slots }: { slots: PublicSlot[] }) {
  const days = groupByDay(slots).slice(0, 2);

  return (
    <section className="container-kz pt-12 sm:pt-16">
      <SectionTitle
        hindi="आज ही बात करें"
        title="Next available consultation times"
        subtitle="Tap a time to book instantly — it takes less than a minute."
      />

      {days.length === 0 ? (
        <div className="kz-card mx-auto mt-8 max-w-xl text-center">
          <p className="font-semibold text-ink-900">All times are currently booked.</p>
          <p className="mt-1 text-sm text-ink-600">New times are added regularly.</p>
          <Link href="/book" className="kz-btn mt-5">See availability</Link>
        </div>
      ) : (
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
          {days.map((d) => (
            <div key={d.key} className="kz-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-ink-900">
                  📅 {relativeDayLabel(d.key, d.slots[0].startsAt)}
                </p>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  {d.slots.length} {d.slots.length === 1 ? "time" : "times"} open
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {d.slots.slice(0, 6).map((s) => (
                  <Link
                    key={s.id}
                    href={`/book?slot=${s.id}`}
                    className="rounded-xl border-2 border-gray-200 py-2.5 text-center text-sm font-semibold text-ink-800 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {formatTime(s.startsAt)}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-6 text-center">
        <Link
          href="/book"
          className="text-sm font-semibold text-ink-900 underline decoration-brand-400 decoration-2 underline-offset-4"
        >
          See all available times →
        </Link>
      </p>
    </section>
  );
}

/** Small "Next available" line for the hero. */
export function NextAvailableBadge({ slot }: { slot?: PublicSlot }) {
  if (!slot) return null;
  const key = formatDayKey(slot.startsAt);
  return (
    <Link
      href={`/book?slot=${slot.id}`}
      className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 text-xs font-semibold text-ink-900 shadow-sm ring-1 ring-black/5 transition hover:bg-white sm:px-4 sm:text-sm"
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
      Next available: {relativeDayLabel(key, slot.startsAt)}, {formatTime(slot.startsAt)}
      <span className="text-brand-600">→</span>
    </Link>
  );
}
