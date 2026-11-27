"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/Logo";
import {
  formatDayLabel,
  formatRange,
  formatTime,
  groupByDay,
} from "@/lib/slots";

type SlotWithBooking = {
  id: string;
  startsAt: string;
  endsAt: string;
  isBooked: boolean;
  isActive: boolean;
  booking: Booking | null;
};

type Booking = {
  id: string;
  name: string;
  phone: string;
  concern: string | null;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  notified: boolean;
  createdAt: string;
  slot?: { startsAt: string; endsAt: string } | null;
};

const STATUS_STYLES: Record<Booking["status"], string> = {
  PENDING: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  CONFIRMED: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30",
  COMPLETED: "bg-sky-400/15 text-sky-300 border-sky-400/30",
  CANCELLED: "bg-rose-400/15 text-rose-300 border-rose-400/30",
};

function waLink(phone: string, name: string, startsAt?: string, endsAt?: string) {
  let d = (phone || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = d.replace(/^0+/, "");
  if (d.length === 10) d = "91" + d;
  const when =
    startsAt && endsAt
      ? `${new Date(startsAt).toLocaleString("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        })} IST`
      : "your scheduled time";
  const msg = `🙏 Namaste ${name}, this is Kalizubaan. Your FREE astrology video consultation is confirmed for ${when}. We'll share the video call link here shortly before your session. ✨`;
  return `https://wa.me/${d}?text=${encodeURIComponent(msg)}`;
}

export function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<"bookings" | "slots">("bookings");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [slots, setSlots] = useState<SlotWithBooking[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [b, s] = await Promise.all([
        fetch("/api/admin/bookings", { cache: "no-store" }).then((r) => r.json()),
        fetch("/api/admin/slots", { cache: "no-store" }).then((r) => r.json()),
      ]);
      setBookings(b.bookings || []);
      setSlots(s.slots || []);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  const stats = useMemo(() => {
    const pending = bookings.filter((b) => b.status === "PENDING").length;
    const confirmed = bookings.filter((b) => b.status === "CONFIRMED").length;
    const openSlots = slots.filter(
      (s) => !s.isBooked && s.isActive && new Date(s.startsAt) > new Date(),
    ).length;
    return { total: bookings.length, pending, confirmed, openSlots };
  }, [bookings, slots]);

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-night-950/85 backdrop-blur-xl">
        <div className="container-kz flex h-16 items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Logo size={32} tone="light" />
            <span className="hidden rounded-full border border-gold-400/30 bg-gold-400/10 px-2.5 py-0.5 text-xs font-semibold text-gold-300 sm:inline">
              Admin
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button onClick={load} className="btn-ghost px-3 text-sm sm:px-6" aria-label="Refresh">
              ↻<span className="hidden sm:inline"> Refresh</span>
            </button>
            <button onClick={logout} className="btn-secondary px-3.5 py-2 text-sm sm:px-6 sm:py-3">
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="container-kz py-6 sm:py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Stat label="Total bookings" value={stats.total} />
          <Stat label="Pending" value={stats.pending} accent="amber" />
          <Stat label="Confirmed" value={stats.confirmed} accent="emerald" />
          <Stat label="Open slots" value={stats.openSlots} accent="gold" />
        </div>

        {/* Tabs */}
        <div className="kz-scroll mt-8 flex gap-1 overflow-x-auto border-b border-white/10 sm:gap-2">
          {(["bookings", "slots"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium capitalize transition sm:px-4 ${
                tab === t
                  ? "border-gold-400 text-gold-300"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {t === "bookings"
                ? `Bookings (${bookings.length})`
                : `Manage Slots (${slots.length})`}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {loading ? (
            <p className="py-20 text-center text-slate-400">Loading…</p>
          ) : tab === "bookings" ? (
            <BookingsPanel bookings={bookings} onChange={load} />
          ) : (
            <SlotsPanel slots={slots} onChange={load} />
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "amber" | "emerald" | "gold";
}) {
  const color =
    accent === "amber"
      ? "text-amber-300"
      : accent === "emerald"
      ? "text-emerald-300"
      : accent === "gold"
      ? "text-gold-300"
      : "text-white";
  return (
    <div className="card p-4 sm:p-6">
      <div className={`font-display text-2xl font-bold sm:text-3xl ${color}`}>{value}</div>
      <div className="mt-1 text-sm text-slate-400">{label}</div>
    </div>
  );
}

/* --------------------------- BOOKINGS --------------------------- */

function csvCell(v: string | null | undefined): string {
  const s = (v ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

function exportLeadsCsv(bookings: Booking[]) {
  const header = [
    "Name",
    "WhatsApp Number",
    "Session Date (IST)",
    "Session Time (IST)",
    "Concern",
    "Status",
    "Booked On",
  ];
  const rows = bookings.map((b) => {
    const date = b.slot ? formatDayLabel(b.slot.startsAt) : "";
    const time = b.slot ? formatRange(b.slot.startsAt, b.slot.endsAt) : "";
    const bookedOn = new Date(b.createdAt).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });
    return [b.name, b.phone, date, time, b.concern || "", b.status, bookedOn]
      .map(csvCell)
      .join(",");
  });
  const csv = [header.map(csvCell).join(","), ...rows].join("\r\n");
  // Prepend BOM so Excel reads UTF-8 correctly.
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `kalizubaan-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function BookingsPanel({
  bookings,
  onChange,
}: {
  bookings: Booking[];
  onChange: () => void;
}) {
  const [filter, setFilter] = useState<"ALL" | Booking["status"]>("ALL");
  const filtered = bookings.filter((b) => filter === "ALL" || b.status === filter);

  async function setStatus(id: string, status: Booking["status"]) {
    await fetch(`/api/admin/bookings?id=${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    onChange();
  }

  async function remove(id: string) {
    if (!confirm("Delete this booking? This frees up the slot.")) return;
    await fetch(`/api/admin/bookings?id=${id}`, { method: "DELETE" });
    onChange();
  }

  if (bookings.length === 0) {
    return (
      <div className="card py-16 text-center text-slate-400">
        No bookings yet. Share your website link to start receiving free-session
        requests.
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["ALL", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"] as const).map(
            (f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                  filter === f
                    ? "border-gold-400/60 bg-gold-400/15 text-gold-200"
                    : "border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {f}
              </button>
            ),
          )}
        </div>
        <button
          onClick={() => exportLeadsCsv(filtered)}
          disabled={filtered.length === 0}
          className="btn-primary text-xs disabled:opacity-40"
          title="Download these leads as a CSV file to share with your team"
        >
          ⬇ Export leads ({filtered.length})
        </button>
      </div>

      <div className="space-y-3">
        {filtered.map((b) => (
          <div key={b.id} className="card p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 break-words">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {b.name}
                  </h3>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[b.status]}`}
                  >
                    {b.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-300">📱 {b.phone}</p>
                {b.slot && (
                  <p className="mt-0.5 text-sm text-gold-300">
                    🕉️ {formatDayLabel(b.slot.startsAt)} ·{" "}
                    {formatRange(b.slot.startsAt, b.slot.endsAt)} IST
                  </p>
                )}
                {b.concern && (
                  <p className="mt-2 max-w-prose rounded-lg bg-white/[0.04] px-3 py-2 text-sm text-slate-300">
                    💬 {b.concern}
                  </p>
                )}
                <p className="mt-2 text-xs text-slate-500">
                  Booked{" "}
                  {new Date(b.createdAt).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>

              <div className="flex w-full shrink-0 flex-col items-stretch gap-2 sm:w-auto">
                <a
                  href={waLink(b.phone, b.name, b.slot?.startsAt, b.slot?.endsAt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs"
                >
                  💬 Message on WhatsApp
                </a>
                <select
                  value={b.status}
                  onChange={(e) =>
                    setStatus(b.id, e.target.value as Booking["status"])
                  }
                  className="rounded-lg border border-white/15 bg-night-900 px-3 py-2 text-xs text-white"
                >
                  <option value="PENDING">Mark Pending</option>
                  <option value="CONFIRMED">Mark Confirmed</option>
                  <option value="COMPLETED">Mark Completed</option>
                  <option value="CANCELLED">Mark Cancelled</option>
                </select>
                <button
                  onClick={() => remove(b.id)}
                  className="text-xs text-rose-300/80 hover:text-rose-300"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- SLOTS ----------------------------- */

function istToISO(date: string, time: string): string {
  // Interpret the admin's date+time as India Standard Time (+05:30).
  return new Date(`${date}T${time}:00+05:30`).toISOString();
}

function SlotsPanel({
  slots,
  onChange,
}: {
  slots: SlotWithBooking[];
  onChange: () => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [times, setTimes] = useState("10:00, 11:00, 12:00, 16:00, 17:00, 18:00");
  const [duration, setDuration] = useState(15);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function addSlots() {
    setMsg(null);
    const list = times
      .split(/[,\n]/)
      .map((t) => t.trim())
      .filter((t) => /^\d{1,2}:\d{2}$/.test(t));
    if (!date || list.length === 0) {
      setMsg("Enter a date and at least one valid time (e.g. 14:30).");
      return;
    }
    setBusy(true);
    try {
      const payload = {
        slots: list.map((t) => ({
          startsAt: istToISO(date, t),
          durationMin: duration,
        })),
      };
      const res = await fetch("/api/admin/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        setMsg(
          `Added ${data.created} slot(s)${data.skipped ? `, skipped ${data.skipped} duplicate(s)` : ""}.`,
        );
        onChange();
      } else {
        setMsg(data.error || "Could not add slots.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function toggle(id: string, isActive: boolean) {
    await fetch(`/api/admin/slots?id=${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive }),
    });
    onChange();
  }

  async function remove(id: string, booked: boolean) {
    if (
      !confirm(
        booked
          ? "This slot is booked. Deleting it also removes the booking. Continue?"
          : "Delete this slot?",
      )
    )
      return;
    await fetch(`/api/admin/slots?id=${id}`, { method: "DELETE" });
    onChange();
  }

  const grouped = useMemo(() => {
    const sorted = [...slots].sort(
      (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
    );
    return groupByDay(sorted.map((s) => ({ id: s.id, startsAt: s.startsAt, endsAt: s.endsAt })));
  }, [slots]);

  const byId = useMemo(() => {
    const m = new Map<string, SlotWithBooking>();
    for (const s of slots) m.set(s.id, s);
    return m;
  }, [slots]);

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* Create panel */}
      <div className="lg:col-span-2">
        <div className="card sticky top-24">
          <h3 className="font-display text-xl font-semibold text-white">
            Add availability
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Create time slots (in IST) that visitors can book.
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label className="label-kz">Date</label>
              <input
                type="date"
                value={date}
                min={today}
                onChange={(e) => setDate(e.target.value)}
                className="input-kz"
              />
            </div>
            <div>
              <label className="label-kz">
                Times (24h, comma-separated)
              </label>
              <textarea
                value={times}
                onChange={(e) => setTimes(e.target.value)}
                className="input-kz min-h-[80px] resize-y"
                placeholder="10:00, 11:30, 17:00"
              />
            </div>
            <div>
              <label className="label-kz">Session length (minutes)</label>
              <input
                type="number"
                min={5}
                max={120}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="input-kz"
              />
            </div>
            {msg && (
              <div className="rounded-lg border border-mystic-400/30 bg-mystic-500/10 px-3 py-2 text-sm text-mystic-200">
                {msg}
              </div>
            )}
            <button onClick={addSlots} disabled={busy} className="btn-primary w-full">
              {busy ? "Adding…" : "+ Add slots"}
            </button>
          </div>
        </div>
      </div>

      {/* Existing slots */}
      <div className="lg:col-span-3">
        {grouped.length === 0 ? (
          <div className="card py-16 text-center text-slate-400">
            No slots yet. Add availability on the left so visitors can book.
          </div>
        ) : (
          <div className="space-y-6">
            {grouped.map((day) => (
              <div key={day.key}>
                <h4 className="mb-3 font-display text-lg font-semibold text-gold-300">
                  {day.label}
                </h4>
                <div className="space-y-2">
                  {day.slots.map((gs) => {
                    const s = byId.get(gs.id)!;
                    const past = new Date(s.startsAt) < new Date();
                    return (
                      <div
                        key={s.id}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
                          s.isBooked
                            ? "border-emerald-400/30 bg-emerald-400/5"
                            : s.isActive
                            ? "border-white/10 bg-white/[0.03]"
                            : "border-white/10 bg-white/[0.01] opacity-60"
                        }`}
                      >
                        <div>
                          <span className="font-medium text-white">
                            {formatTime(s.startsAt)} – {formatTime(s.endsAt)}
                          </span>
                          {past && (
                            <span className="ml-2 text-xs text-slate-500">past</span>
                          )}
                          {s.isBooked && s.booking ? (
                            <span className="ml-2 text-xs text-emerald-300">
                              Booked · {s.booking.name} ({s.booking.phone})
                            </span>
                          ) : s.isActive ? (
                            <span className="ml-2 text-xs text-slate-400">
                              Available
                            </span>
                          ) : (
                            <span className="ml-2 text-xs text-slate-500">
                              Hidden
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          {!s.isBooked && (
                            <button
                              onClick={() => toggle(s.id, !s.isActive)}
                              className="text-mystic-300 hover:text-white"
                            >
                              {s.isActive ? "Hide" : "Show"}
                            </button>
                          )}
                          <button
                            onClick={() => remove(s.id, s.isBooked)}
                            className="text-rose-300/80 hover:text-rose-300"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
