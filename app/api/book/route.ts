import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { notifyNewBooking } from "@/lib/notify";
import { refreshAvailabilityPages } from "@/lib/revalidate";

export const dynamic = "force-dynamic";

function clean(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

// POST /api/book — create a free-session booking (no signup).
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.name);
  const phoneRaw = clean(body.phone);
  const concern = clean(body.concern);
  const slotId = clean(body.slotId);

  // --- Validation ---
  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 },
    );
  }
  const digits = phoneRaw.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return NextResponse.json(
      { error: "Please enter a valid WhatsApp number." },
      { status: 400 },
    );
  }
  if (!slotId) {
    return NextResponse.json(
      { error: "Please select a time slot." },
      { status: 400 },
    );
  }

  try {
    // ONE database round-trip: atomically claim the slot (only if it's still
    // free, active and in the future) and insert the booking in the same
    // statement. If the slot was taken, nothing is inserted.
    const bookingId = `bk_${crypto.randomUUID().replace(/-/g, "")}`;
    const rows = await prisma.$queryRaw<
      { id: string; startsAt: Date; endsAt: Date }[]
    >`
      WITH claimed AS (
        UPDATE "Slot" SET "isBooked" = true
        WHERE id = ${slotId} AND "isBooked" = false AND "isActive" = true
          AND "startsAt" >= now()
        RETURNING id, "startsAt", "endsAt"
      ),
      ins AS (
        INSERT INTO "Booking" (id, name, phone, concern, status, notified, "createdAt", "slotId")
        SELECT ${bookingId}, ${name}, ${phoneRaw}, ${concern || null},
               'PENDING'::"BookingStatus", false, now(), claimed.id
        FROM claimed
        RETURNING id, "slotId"
      )
      SELECT ins.id, claimed."startsAt", claimed."endsAt"
      FROM ins JOIN claimed ON claimed.id = ins."slotId"
    `;

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Sorry, that time was just booked. Please pick another time." },
        { status: 409 },
      );
    }
    const booking = { id: rows[0].id, name };
    const slot = { startsAt: rows[0].startsAt, endsAt: rows[0].endsAt };

    // Update cached pages so this time disappears for other visitors.
    refreshAvailabilityPages();

    // Notification runs in the background — the visitor never waits for it.
    void (async () => {
      try {
        const notify = await notifyNewBooking({
          name,
          phone: phoneRaw,
          concern,
          startsAt: slot.startsAt,
          endsAt: slot.endsAt,
        });
        if (notify.autoSentToUser || notify.autoSentToAdmin) {
          await prisma.booking.update({
            where: { id: booking.id },
            data: { notified: true },
          });
        }
      } catch (e) {
        console.warn("[api/book] notify failed:", e);
      }
    })();

    return NextResponse.json({
      ok: true,
      booking: {
        id: booking.id,
        name: booking.name,
        startsAt: slot.startsAt,
        endsAt: slot.endsAt,
      },
    });
  } catch (err) {
    console.error("[api/book] error:", err);
    return NextResponse.json(
      { error: "Something went wrong creating your booking. Please try again." },
      { status: 500 },
    );
  }
}
