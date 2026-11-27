import * as React from "react";

type LogoProps = {
  className?: string;
  /** Size in px for the emblem (icon). Text scales with container font-size. */
  size?: number;
  withWordmark?: boolean;
  wordmarkClassName?: string;
};

/**
 * Kalizubaan genie emblem — a mystic magic lamp with a genie wisp rising into
 * a crescent moon and stars. Pure SVG, scales crisply, themeable via gradients.
 */
export function GenieMark({
  className,
  size = 44,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Kalizubaan genie lamp emblem"
    >
      <defs>
        <linearGradient id="kz-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe8a3" />
          <stop offset="45%" stopColor="#f8d06a" />
          <stop offset="100%" stopColor="#d19a2a" />
        </linearGradient>
        <linearGradient id="kz-smoke" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="kz-disc" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#271657" />
          <stop offset="100%" stopColor="#120a2a" />
        </radialGradient>
      </defs>

      {/* Night disc backdrop */}
      <circle cx="32" cy="32" r="31" fill="url(#kz-disc)" />
      <circle
        cx="32"
        cy="32"
        r="30.5"
        stroke="url(#kz-gold)"
        strokeWidth="1.3"
        opacity="0.85"
      />

      {/* Crescent moon top-right */}
      <path
        d="M47.5 15.5a7 7 0 1 0 2.8 9.2 8.6 8.6 0 0 1-2.8-9.2z"
        fill="url(#kz-gold)"
        opacity="0.95"
      />

      {/* Stars */}
      <g fill="url(#kz-gold)">
        <path d="M20 17l1 2.6L23.6 21 21 22l-1 2.6L19 22l-2.6-1L19 19.6z" opacity="0.9" />
        <circle cx="42" cy="34" r="0.9" opacity="0.8" />
        <circle cx="16" cy="30" r="0.8" opacity="0.7" />
        <circle cx="39" cy="12.5" r="0.8" opacity="0.7" />
      </g>

      {/* Genie smoke wisp rising from the lamp spout */}
      <path
        d="M24 44c-3-2.5-4.5-5.5-2.5-8.5 1.8-2.7 5.2-2.3 6.4-4.6 1.3-2.4-.4-4.6-2.2-5.6 3.2-.2 6.2 1.8 6.2 4.8 0 3-3 4.2-3 6.3 0 1.9 1.7 2.7 3.1 3.1-2.3 1.3-5.6 1.1-7.4-.2-1.1-.8-1.4-2-1-3.1-1.9 1.6-1.6 5.2 0.4 7.9z"
        fill="url(#kz-smoke)"
      />

      {/* Genie head/turban emerging at the top of the wisp */}
      <g>
        <path
          d="M30 20.5c0-2.6 2.3-4.6 5.2-4.6 2.9 0 5.2 2 5.2 4.6 0 .6-.1 1.1-.3 1.6-1.5-1-3.2-1.5-4.9-1.5s-3.4.5-4.9 1.5c-.2-.5-.3-1-.3-1.6z"
          fill="url(#kz-gold)"
        />
        <circle cx="35.2" cy="14.8" r="1.5" fill="url(#kz-gold)" />
        <path
          d="M30.3 22.2c1.4-1.1 3.1-1.7 4.9-1.7s3.5.6 4.9 1.7c-.7 2.4-2.6 4-4.9 4s-4.2-1.6-4.9-4z"
          fill="#f8d06a"
          opacity="0.5"
        />
      </g>

      {/* Magic lamp body */}
      <g>
        <path
          d="M18 48c0-3.8 5-6.4 11.5-6.4S41 44.2 41 48c0 1.2-.6 2-1.8 2.4-2.3.7-5.7 1-9.7 1s-7.4-.3-9.7-1C18.6 50 18 49.2 18 48z"
          fill="url(#kz-gold)"
        />
        {/* Lamp spout */}
        <path
          d="M18 46.5c-3.5-.6-6.5-1.6-8-2.9 1.8-.6 4.4-.8 7.2-.6z"
          fill="url(#kz-gold)"
        />
        {/* Lamp lid + knob */}
        <ellipse cx="29.5" cy="41.4" rx="5.5" ry="1.8" fill="#d19a2a" />
        <circle cx="29.5" cy="39.3" r="1.4" fill="url(#kz-gold)" />
        {/* Handle */}
        <path
          d="M41 46.5c3-.2 5 1 5 3.1s-2 3.2-4.6 3"
          stroke="#d19a2a"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        {/* Lamp base */}
        <path
          d="M23 51.3c1.9.4 4.2.6 6.6.6s4.7-.2 6.6-.6l-1.2 2.4c-.3.6-.9 1-1.6 1h-7.6c-.7 0-1.3-.4-1.6-1z"
          fill="#d19a2a"
        />
        {/* Shine */}
        <path
          d="M23 46.6c1.3-1 3.5-1.7 6-1.9"
          stroke="#fff8e6"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>
    </svg>
  );
}

export function Logo({
  className = "",
  size = 44,
  withWordmark = true,
  wordmarkClassName = "",
  tone = "dark",
}: LogoProps & { tone?: "dark" | "light" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <GenieMark size={size} className="shrink-0" />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-xl font-extrabold tracking-tight ${
              tone === "light" ? "text-white" : "text-ink-900"
            } ${wordmarkClassName}`}
          >
            Kali<span className={tone === "light" ? "text-gold-400" : "text-brand-600"}>zubaan</span>
          </span>
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.18em] ${
              tone === "light" ? "text-slate-400" : "text-ink-500"
            }`}
          >
            Talk to Astrologer
          </span>
        </span>
      )}
    </span>
  );
}
