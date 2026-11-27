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
    // Atomically claim the slot: only succeeds if it's still free & active.
    const claimed = await prisma.slot.updateMany({
      where: { id: slotId, isBooked: false, isActive: true, startsAt: { gte: new Date() } },
      data: { isBooked: true },
    });
    if (claimed.count === 0) {
      return NextResponse.json(
        { error: "Sorry, that slot was just taken. Please pick another time." },
        { status: 409 },
      );
    }

    // One round-trip: create the booking and get its slot back.
    const booking = await prisma.booking.create({
      data: {
        name,
        phone: phoneRaw,
        concern: concern || null,
        slotId,
      },
      include: { slot: true },
    });
    const slot = booking.slot;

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
