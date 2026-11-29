"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { GenieMark } from "./Logo";
import { SlotsSkeleton } from "./SlotsSkeleton";
import { PublicSlot, groupByDay, formatTime } from "@/lib/slots";
import { siteConfig } from "@/lib/site";

type Phase = "loading" | "choose" | "details" | "success" | "empty";

const QUICK_CONCERNS = [
  "Marriage / Shaadi",
  "Love problem",
  "Career / Naukri",
  "Business",
  "Kundli dosh",
  "Health & family",
];

function dayParts(iso: string) {
  const d = new Date(iso);
  const tz = "Asia/Kolkata";
  return {
    wd: new Intl.DateTimeFormat("en-IN", { timeZone: tz, weekday: "short" }).format(d),
    day: new Intl.DateTimeFormat("en-IN", { timeZone: tz, day: "numeric" }).format(d),
    mon: new Intl.DateTimeFormat("en-IN", { timeZone: tz, month: "short" }).format(d),
  };
}

function longDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Asia/Kolkata",
  });
}

export function BookingFlow({ initialSlots = [] }: { initialSlots?: PublicSlot[] }) {
  // Times arrive pre-rendered from the server, so the grid shows instantly.
  const [phase, setPhase] = useState<Phase>(initialSlots.length ? "choose" : "empty");
  const [slots, setSlots] = useState<PublicSlot[]>(initialSlots);
  const [activeDay, setActiveDay] = useState<string | null>(
    groupByDay(initialSlots)[0]?.key ?? null,
  );
  const [selected, setSelected] = useState<PublicSlot | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{ name: string; startsAt: string } | null>(null);

  // Keep refs so the background refresh can see the latest selection.
  const selectedRef = useRef<PublicSlot | null>(null);
  selectedRef.current = selected;
  const phaseRef = useRef<Phase>(phase);
  phaseRef.current = phase;

  /** Re-check availability. Silent by default (no spinner, no layout jump). */
  const refresh = useCallback(async (visible = false) => {
    if (visible) setRefreshing(true);
    try {
      const res = await fetch("/api/slots", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const now = Date.now();
      const list: PublicSlot[] = (data.slots || []).filter(
        (s: PublicSlot) => new Date(s.startsAt).getTime() > now,
      );
      setSlots(list);

      const days = groupByDay(list);
      setActiveDay((cur) => (cur && days.some((d) => d.key === cur) ? cur : days[0]?.key ?? null));

      const sel = selectedRef.current;
      if (sel && !list.some((s) => s.id === sel.id)) {
        setSelected(null);
        if (phaseRef.current === "details") setPhase("choose");
        setError("Sorry, that time was just booked by someone else. Please pick another time.");
      }
      if (phaseRef.current === "empty" && list.length) setPhase("choose");
      if (phaseRef.current === "choose" && !list.length) setPhase("empty");
    } catch {
      /* keep showing what we have */
    } finally {
      if (visible) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    // Apply ?topic= and ?slot= from links on the home page.
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("topic");
    if (topic) setConcern(topic);
    const slotId = params.get("slot");
    if (slotId) {
      const s = initialSlots.find((x) => x.id === slotId);
      if (s) {
        setActiveDay(groupByDay([s])[0].key);
        setSelected(s);
        setPhase("details");
      }
    }

    refresh();
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const days = useMemo(() => groupByDay(slots), [slots]);
  const activeSlots = useMemo(
    () => days.find((d) => d.key === activeDay)?.slots ?? [],
    [days, activeDay],
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, concern, slotId: selected.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        if (res.status === 409) {
          setSelected(null);
          setPhase("choose");
          refresh();
        }
        return;
      }
      setConfirmed({ name: data.booking.name, startsAt: data.booking.startsAt });
      setPhase("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  /* ----------------------------- STATES ----------------------------- */

  if (phase === "loading" || (phase === "empty" && refreshing)) {
    return <SlotsSkeleton />;
  }

  if (phase === "empty") {
    return (
      <div className="kz-card mx-auto max-w-xl py-12 text-center">
        <GenieMark size={80} className="mx-auto" />
        <h3 className="mt-4 text-2xl font-bold text-ink-900">All times are booked right now</h3>
        <p className="mx-auto mt-2 max-w-md text-ink-600">
          New consultation times are added regularly. Please check back soon, or
          message us on WhatsApp and we&apos;ll arrange a time for you.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => refresh(true)} className="kz-btn-outline">↻ Check again</button>
          <a
            href={
              siteConfig.whatsappNumber
                ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                    "Namaste Kalizubaan, I'd like to book a free first astrology consultation.",
                  )}`
                : "/contact"
            }
            {...(siteConfig.whatsappNumber
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="kz-btn-green"
          >
            💬 Message on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  if (phase === "success" && confirmed) {
    return (
      <div className="kz-card mx-auto max-w-xl overflow-hidden p-0 text-center">
        <div className="bg-gradient-to-br from-brand-300 to-brand-500 px-6 py-8">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-3xl text-emerald-600 shadow">✓</div>
          <h3 className="mt-4 text-2xl font-extrabold text-ink-900">
            Booking confirmed, {confirmed.name.split(" ")[0]}! 🙏
          </h3>
          <p className="mt-1 text-ink-800">आपकी बुकिंग हो गई है</p>
        </div>
        <div className="p-6">
          <p className="text-sm text-ink-500">Your video consultation</p>
          <p className="mt-1 text-xl font-bold text-ink-900">{longDate(confirmed.startsAt)}</p>
          <p className="text-lg font-semibold text-brand-600">{formatTime(confirmed.startsAt)} IST</p>
          <div className="mt-6 rounded-xl bg-emerald-50 p-4 text-left text-sm text-emerald-900 ring-1 ring-emerald-200">
            <p className="font-semibold">📱 What happens next?</p>
            <p className="mt-1">
              We&apos;ll message you on WhatsApp to confirm and share the video
              call link. Keep your date, time and place of birth ready.
            </p>
          </div>
          <Link href="/" className="kz-btn-outline mt-6">← Back to home</Link>
        </div>
      </div>
    );
  }

  /* ----------------------------- MAIN FLOW ----------------------------- */

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="kz-card min-w-0 p-0">
        {/* Stepper */}
        <div className="flex border-b border-gray-100">
          {["Choose time", "Your details"].map((label, i) => {
            const active = (phase === "details" ? 2 : 1) >= i + 1;
            return (
              <div
                key={label}
                className={`flex flex-1 items-center justify-center gap-2 py-3.5 text-[13px] font-semibold sm:py-4 sm:text-sm ${
                  active ? "text-ink-900" : "text-ink-400"
                } ${i === (phase === "details" ? 1 : 0) ? "border-b-[3px] border-brand-400" : ""}`}
              >
                <span
                  className={`grid h-6 w-6 place-items-center rounded-full text-xs ${
                    active ? "bg-brand-400 text-ink-900" : "bg-gray-100 text-ink-400"
                  }`}
                >
                  {i + 1}
                </span>
                {label}
              </div>
            );
          })}
        </div>

        <div className="p-4 min-[400px]:p-5 sm:p-6">
          {phase === "choose" && (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-ink-900">Select a date</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Live availability
                </span>
              </div>
              <div className="kz-scroll -mx-4 mt-3 flex gap-2.5 overflow-x-auto px-4 pb-2 min-[400px]:-mx-5 min-[400px]:px-5 sm:-mx-6 sm:px-6">
                {days.map((d) => {
                  const p = dayParts(d.slots[0].startsAt);
                  const isActive = activeDay === d.key;
                  return (
                    <button
                      key={d.key}
                      onClick={() => {
                        setActiveDay(d.key);
                        setSelected(null);
                      }}
                      className={`flex w-[72px] shrink-0 flex-col items-center rounded-2xl border-2 py-2.5 transition ${
                        isActive
                          ? "border-brand-400 bg-brand-400 text-ink-900"
                          : "border-gray-200 bg-white text-ink-700 hover:border-brand-300"
                      }`}
                    >
                      <span className="text-xs font-medium uppercase">{p.wd}</span>
                      <span className="text-2xl font-extrabold leading-tight">{p.day}</span>
                      <span className="text-xs">{p.mon}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-sm font-semibold text-ink-900">Select a time (IST)</p>
              <div key={activeDay} className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {activeSlots.map((s, i) => {
                  const isSel = selected?.id === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSelected(s);
                        setError(null);
                      }}
                      style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}
                      className={`kz-pop-in rounded-xl border-2 px-2 py-3 text-sm font-semibold transition ${
                        isSel
                          ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                          : "border-gray-200 bg-white text-ink-800 hover:border-brand-400 hover:bg-brand-50"
                      }`}
                    >
                      {formatTime(s.startsAt)}
                    </button>
                  );
                })}
              </div>

              {error && (
                <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">{error}</div>
              )}

              <button
                disabled={!selected}
                onClick={() => {
                  setError(null);
                  setPhase("details");
                }}
                className="kz-btn mt-7 w-full py-4 text-base"
              >
                Continue →
              </button>
            </>
          )}

          {phase === "details" && selected && (
            <form onSubmit={submit} className="space-y-5">
              <div className="flex items-center justify-between gap-3 rounded-xl bg-brand-50 px-4 py-3 ring-1 ring-brand-200">
                <div className="min-w-0 text-sm">
                  <p className="text-ink-500">Your consultation</p>
                  <p className="font-bold text-ink-900">
                    {longDate(selected.startsAt)} · {formatTime(selected.startsAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPhase("choose")}
                  className="shrink-0 text-sm font-semibold text-ink-900 underline decoration-brand-400 decoration-2 underline-offset-4"
                >
                  Change
                </button>
              </div>

              <div>
                <label htmlFor="name" className="kz-label">
                  Your name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  className="kz-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  autoComplete="name"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="kz-label">
                  WhatsApp number <span className="text-red-500">*</span>
                </label>
                <div className="flex">
                  <span className="inline-flex items-center rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 px-3 text-sm font-semibold text-ink-700">
                    🇮🇳 +91
                  </span>
                  <input
                    id="phone"
                    className="kz-input min-w-0 flex-1 rounded-l-none"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                  />
                </div>
                <p className="mt-1.5 text-xs text-ink-500">
                  Confirmation &amp; video call link will be sent on this WhatsApp number.
                </p>
              </div>

              <div>
                <label htmlFor="concern" className="kz-label">
                  Your question <span className="font-normal text-ink-400">(optional)</span>
                </label>
                <div className="mb-2.5 flex flex-wrap gap-2">
                  {QUICK_CONCERNS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setConcern(c)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        concern === c
                          ? "border-brand-500 bg-brand-400 text-ink-900"
                          : "border-gray-300 text-ink-600 hover:border-brand-400"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <textarea
                  id="concern"
                  className="kz-input min-h-[90px] resize-y"
                  value={concern}
                  onChange={(e) => setConcern(e.target.value)}
                  placeholder="Apna sawal likhein — e.g. Shaadi kab hogi? Naukri mein problem…"
                  maxLength={500}
                />
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">{error}</div>
              )}

              <button type="submit" disabled={submitting} className="kz-btn-green w-full py-4 text-base">
                {submitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-white/40 border-t-white" />
                    Confirming your booking…
                  </>
                ) : (
                  "✓ Confirm Free Booking"
                )}
              </button>
              <p className="text-center text-xs text-ink-500">
                🔒 Your details are 100% private. By booking you agree to our{" "}
                <Link href="/terms" className="underline">Terms</Link> &amp;{" "}
                <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Sidebar */}
      <aside className="space-y-4">
        <div className="kz-card">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-gradient-to-br from-brand-300 to-brand-500 p-[3px]">
              <div className="rounded-full bg-white p-0.5">
                <GenieMark size={52} />
              </div>
            </div>
            <div>
              <p className="font-bold text-ink-900">{siteConfig.astrologer.name}</p>
              <p className="text-sm text-ink-500">{siteConfig.astrologer.title}</p>
              <p className="text-xs text-ink-500">{siteConfig.astrologer.languages.join(" · ")}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 ring-1 ring-emerald-200">
            <span className="text-sm text-emerald-900">First session (up to 15 min)</span>
            <span className="text-lg font-extrabold text-emerald-700">FREE</span>
          </div>
        </div>
        <div className="kz-card">
          <ul className="space-y-3 text-sm text-ink-700">
            {[
              ["📹", "Live video call with a real astrologer"],
              ["⚡", "No sign-up or app needed"],
              ["💬", "Confirmation on WhatsApp"],
              ["🔒", "100% private & confidential"],
            ].map(([i, t]) => (
              <li key={t} className="flex items-start gap-3">
                <span>{i}</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
