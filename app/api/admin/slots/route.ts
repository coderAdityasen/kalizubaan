import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { refreshAvailabilityPages } from "@/lib/revalidate";

export const dynamic = "force-dynamic";

// GET /api/admin/slots — all slots (with booking info) for the dashboard.
export async function GET() {
  const slots = await prisma.slot.findMany({
    orderBy: { startsAt: "asc" },
    include: { booking: true },
  });
  return NextResponse.json({ slots });
}

type NewSlot = { startsAt?: string; durationMin?: number };

// POST /api/admin/slots — create one or many slots.
// Body: { startsAt, durationMin } OR { slots: [{ startsAt, durationMin }] }
export async function POST(req: NextRequest) {
  let body: NewSlot & { slots?: NewSlot[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const incoming: NewSlot[] = Array.isArray(body.slots)
    ? body.slots
    : [{ startsAt: body.startsAt, durationMin: body.durationMin }];

  const rows: { startsAt: Date; endsAt: Date }[] = [];
  for (const s of incoming) {
    if (!s.startsAt) continue;
    const start = new Date(s.startsAt);
    if (isNaN(start.getTime())) continue;
    const dur = Number(s.durationMin) > 0 ? Number(s.durationMin) : 15;
    rows.push({ startsAt: start, endsAt: new Date(start.getTime() + dur * 60000) });
  }

  if (rows.length === 0) {
    return NextResponse.json(
      { error: "No valid slots provided." },
      { status: 400 },
    );
  }

  // Skip exact-duplicate start times already in the DB.
  const existing = await prisma.slot.findMany({
    where: { startsAt: { in: rows.map((r) => r.startsAt) } },
    select: { startsAt: true },
  });
  const existingSet = new Set(existing.map((e) => e.startsAt.getTime()));
  const toCreate = rows.filter((r) => !existingSet.has(r.startsAt.getTime()));

  if (toCreate.length > 0) {
    await prisma.slot.createMany({ data: toCreate });
    refreshAvailabilityPages();
  }

  return NextResponse.json({
    ok: true,
    created: toCreate.length,
    skipped: rows.length - toCreate.length,
  });
}

// PATCH /api/admin/slots?id=xxx  { isActive }
export async function PATCH(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  let body: { isActive?: boolean };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const slot = await prisma.slot.update({
    where: { id },
    data: { isActive: Boolean(body.isActive) },
  });
  refreshAvailabilityPages();
  return NextResponse.json({ ok: true, slot });
}

// DELETE /api/admin/slots?id=xxx — remove a slot (and its booking, if any).
export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  await prisma.slot.delete({ where: { id } });
  refreshAvailabilityPages();
  return NextResponse.json({ ok: true });
}
