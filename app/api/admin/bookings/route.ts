import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { refreshAvailabilityPages } from "@/lib/revalidate";

export const dynamic = "force-dynamic";

const STATUSES = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"] as const;
type Status = (typeof STATUSES)[number];

// GET /api/admin/bookings — all bookings with their slot.
export async function GET() {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: { slot: true },
  });
  return NextResponse.json({ bookings });
}

// PATCH /api/admin/bookings?id=xxx  { status }
export async function PATCH(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });

  let body: { status?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.status || !STATUSES.includes(body.status as Status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const booking = await prisma.booking.update({
    where: { id },
    data: { status: body.status as Status },
    include: { slot: true },
  });

  // If cancelled, free the slot up again so others can book it.
  if (body.status === "CANCELLED" && booking.slot) {
    await prisma.slot.update({
      where: { id: booking.slotId },
      data: { isBooked: false },
    });
    refreshAvailabilityPages();
  }

  return NextResponse.json({ ok: true, booking });
}

// DELETE /api/admin/bookings?id=xxx — delete a booking and free its slot.
export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });

  const booking = await prisma.booking.findUnique({ where: { id } });
  if (booking) {
    await prisma.slot.update({
      where: { id: booking.slotId },
      data: { isBooked: false },
    });
    await prisma.booking.delete({ where: { id } });
    refreshAvailabilityPages();
  }
  return NextResponse.json({ ok: true });
}
