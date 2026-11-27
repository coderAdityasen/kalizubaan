// Seed a few upcoming free-session slots so you can test the booking flow.
// Run with: npm run db:seed   (after the DB is connected and pushed)
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Build an IST datetime for a given day offset and "HH:MM" time.
function istSlot(dayOffset, hhmm) {
  const now = new Date();
  const base = new Date(now.getTime() + dayOffset * 86400000);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, "0");
  const d = String(base.getDate()).padStart(2, "0");
  return new Date(`${y}-${m}-${d}T${hhmm}:00+05:30`);
}

const TIMES = ["10:00", "11:00", "12:00", "16:00", "17:00", "18:00", "19:00"];
const DURATION_MIN = 15;

async function main() {
  const rows = [];
  // Next 5 days, skipping any slot already in the past.
  for (let day = 1; day <= 5; day++) {
    for (const t of TIMES) {
      const startsAt = istSlot(day, t);
      if (startsAt.getTime() <= Date.now()) continue;
      rows.push({
        startsAt,
        endsAt: new Date(startsAt.getTime() + DURATION_MIN * 60000),
      });
    }
  }

  // Avoid duplicates on re-run.
  const existing = await prisma.slot.findMany({
    where: { startsAt: { in: rows.map((r) => r.startsAt) } },
    select: { startsAt: true },
  });
  const seen = new Set(existing.map((e) => e.startsAt.getTime()));
  const toCreate = rows.filter((r) => !seen.has(r.startsAt.getTime()));

  if (toCreate.length) {
    await prisma.slot.createMany({ data: toCreate });
  }
  console.log(`Seeded ${toCreate.length} slot(s). (${rows.length - toCreate.length} already existed)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
