import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_ALT = `${siteConfig.name} — talk to a Vedic astrologer on video call, first session free`;

// Genie-lamp emblem (same artwork as app/icon.svg) as an inline data URI.
const EMBLEM = `<svg width="340" height="340" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe8a3"/><stop offset="50%" stop-color="#f8d06a"/><stop offset="100%" stop-color="#d19a2a"/></linearGradient><linearGradient id="s" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#a78bfa"/><stop offset="100%" stop-color="#c4b5fd" stop-opacity="0.55"/></linearGradient></defs><circle cx="32" cy="32" r="31" fill="#120a2a"/><circle cx="32" cy="32" r="30.5" stroke="url(#g)" stroke-width="1.3" opacity="0.85"/><path d="M47.5 15.5a7 7 0 1 0 2.8 9.2 8.6 8.6 0 0 1-2.8-9.2z" fill="url(#g)"/><path d="M24 44c-3-2.5-4.5-5.5-2.5-8.5 1.8-2.7 5.2-2.3 6.4-4.6 1.3-2.4-.4-4.6-2.2-5.6 3.2-.2 6.2 1.8 6.2 4.8 0 3-3 4.2-3 6.3 0 1.9 1.7 2.7 3.1 3.1-2.3 1.3-5.6 1.1-7.4-.2-1.1-.8-1.4-2-1-3.1-1.9 1.6-1.6 5.2 0.4 7.9z" fill="url(#s)"/><path d="M30 20.5c0-2.6 2.3-4.6 5.2-4.6 2.9 0 5.2 2 5.2 4.6 0 .6-.1 1.1-.3 1.6-1.5-1-3.2-1.5-4.9-1.5s-3.4.5-4.9 1.5c-.2-.5-.3-1-.3-1.6z" fill="url(#g)"/><circle cx="35.2" cy="14.8" r="1.5" fill="url(#g)"/><path d="M18 48c0-3.8 5-6.4 11.5-6.4S41 44.2 41 48c0 1.2-.6 2-1.8 2.4-2.3.7-5.7 1-9.7 1s-7.4-.3-9.7-1C18.6 50 18 49.2 18 48z" fill="url(#g)"/><path d="M18 46.5c-3.5-.6-6.5-1.6-8-2.9 1.8-.6 4.4-.8 7.2-.6z" fill="url(#g)"/><ellipse cx="29.5" cy="41.4" rx="5.5" ry="1.8" fill="#d19a2a"/><circle cx="29.5" cy="39.3" r="1.4" fill="url(#g)"/><path d="M23 51.3c1.9.4 4.2.6 6.6.6s4.7-.2 6.6-.6l-1.2 2.4c-.3.6-.9 1-1.6 1h-7.6c-.7 0-1.3-.4-1.6-1z" fill="#d19a2a"/></svg>`;
const EMBLEM_URI = `data:image/svg+xml;utf8,${encodeURIComponent(EMBLEM)}`;

/** 1200×630 PNG used for both Open Graph and Twitter cards. */
export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "linear-gradient(160deg, #271657 0%, #120a2a 55%, #0a0618 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#f8d06a",
            }}
          >
            KALIZUBAAN
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            <span>Talk to a Real</span>
            <span style={{ color: "#f8d06a" }}>Astrologer on Video</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#c4b5fd" }}>
            First session free (up to 15 min) · No sign-up
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 40,
              alignSelf: "flex-start",
              padding: "16px 36px",
              borderRadius: 999,
              background: "#ffcf06",
              color: "#120a2a",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            Book your free first session
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={EMBLEM_URI} width={340} height={340} alt="" />
      </div>
    ),
    { ...OG_SIZE },
  );
}
