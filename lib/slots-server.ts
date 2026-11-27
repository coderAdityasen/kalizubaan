// Server-only slot loading (used by server components and the slots API).
import { prisma } from "./db";
import type { PublicSlot } from "./slots";

/** Available (future, active, unbooked) slots as plain serialisable objects. */
export async function getAvailableSlots(limit = 200): Promise<PublicSlot[]> {
  // Retry briefly so a momentary network blip doesn't produce an empty page.
  const attempts = 3;
  for (let i = 1; i <= attempts; i++) {
    try {
      const rows = await prisma.slot.findMany({
        where: { isActive: true, isBooked: false, startsAt: { gte: new Date() } },
        orderBy: { startsAt: "asc" },
        select: { id: true, startsAt: true, endsAt: true },
        take: limit,
      });
      return rows.map((r) => ({
        id: r.id,
        startsAt: r.startsAt.toISOString(),
        endsAt: r.endsAt.toISOString(),
      }));
    } catch (err) {
      if (i === attempts) {
        // Never break the page — the booking page re-checks availability in
        // the background after load.
        console.error("[getAvailableSlots] failed after retries:", err);
        return [];
      }
      await new Promise((r) => setTimeout(r, 400 * i));
    }
  }
  return [];
}
