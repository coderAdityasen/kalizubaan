import { GenieMark } from "./Logo";

export function LoadingDots() {
  return (
    <span className="inline-flex items-center gap-1 align-middle" aria-hidden>
      <span className="kz-dot" style={{ animationDelay: "0ms" }} />
      <span className="kz-dot" style={{ animationDelay: "150ms" }} />
      <span className="kz-dot" style={{ animationDelay: "300ms" }} />
    </span>
  );
}

/** Animated placeholder shown while consultation times load. */
export function SlotsSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className="kz-card" role="status" aria-label="Loading available times">
      <div className="flex items-center gap-3">
        <GenieMark size={40} className="animate-float" />
        <p className="text-sm font-semibold text-ink-700">
          Finding the best times for you <LoadingDots />
        </p>
      </div>
      {!compact && (
        <div className="mt-5 flex gap-2.5 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="kz-skel h-[78px] w-[72px] shrink-0 rounded-2xl" />
          ))}
        </div>
      )}
      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
        {Array.from({ length: compact ? 4 : 8 }).map((_, i) => (
          <div key={i} className="kz-skel h-12 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
