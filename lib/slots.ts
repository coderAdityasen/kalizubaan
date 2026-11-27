// Shared helpers for formatting and grouping time slots.

export type PublicSlot = {
  id: string;
  startsAt: string; // ISO string
  endsAt: string; // ISO string
};

const IST = "Asia/Kolkata";

export function formatDayLabel(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(d);
}

export function formatDayKey(iso: string): string {
  // Stable per-day key in IST (YYYY-MM-DD) for grouping.
  const d = new Date(iso);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: IST,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: IST,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(d);
}

export function formatRange(startIso: string, endIso: string): string {
  return `${formatTime(startIso)} – ${formatTime(endIso)}`;
}

export function groupByDay(slots: PublicSlot[]): {
  key: string;
  label: string;
  slots: PublicSlot[];
}[] {
  const map = new Map<string, PublicSlot[]>();
  for (const s of slots) {
    const key = formatDayKey(s.startsAt);
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(s);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, list]) => ({
      key,
      label: formatDayLabel(list[0].startsAt),
      slots: list.sort(
        (a, b) =>
          new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
      ),
    }));
}
