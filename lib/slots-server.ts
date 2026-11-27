// Server-only slot loading (used by server components and the slots API).
import { prisma } from "./db";
import type { PublicSlot } from "./slots";

/** Available (future, active, unbooked) slots as plain serialisable objects. */
export async function getAvailableSlots(limit = 200): Promise<PublicSlot[]> {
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
    // Never break the page if the DB is briefly unreachable — the client
    // refreshes availability in the background after load.
    console.error("[getAvailableSlots] failed:", err);
    return [];
  }
}
