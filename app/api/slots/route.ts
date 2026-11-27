import { NextResponse } from "next/server";
import { getAvailableSlots } from "@/lib/slots-server";

export const dynamic = "force-dynamic";

// GET /api/slots — public list of available slots (used for background refresh).
export async function GET() {
  const slots = await getAvailableSlots();
  return NextResponse.json(
    { slots },
    { headers: { "Cache-Control": "no-store" } },
  );
}
