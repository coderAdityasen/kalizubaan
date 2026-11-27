// WhatsApp notification helpers.
//
// Two modes, automatic based on your .env:
//   1. MANUAL (default): we build a wa.me click-to-chat link with a pre-filled
//      message so you (the astrologer/admin) open WhatsApp and message the
//      visitor in one tap. Shown in the admin dashboard + logged to the server.
//   2. AUTOMATED: if WHATSAPP_CLOUD_API_TOKEN + WHATSAPP_PHONE_NUMBER_ID are
//      set, we also try to auto-send messages via the official WhatsApp Cloud
//      API. Sending to a user who hasn't messaged you first requires an
//      approved template (set WHATSAPP_TEMPLATE_NAME).
//
// Nothing here ever throws into the booking flow — failures are logged only.

import { siteConfig } from "./site";

type NotifyInput = {
  name: string;
  phone: string;
  concern?: string | null;
  startsAt: Date;
  endsAt: Date;
};

/** Keep only digits; default a bare 10-digit Indian number to +91. */
export function normalizePhone(raw: string): string {
  let d = (raw || "").replace(/\D/g, "");
  if (d.startsWith("0")) d = d.replace(/^0+/, "");
  if (d.length === 10) d = "91" + d; // assume India if no country code
  return d;
}

export function formatSlot(startsAt: Date, endsAt: Date): string {
  const opts: Intl.DateTimeFormatOptions = {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };
  const start = new Intl.DateTimeFormat("en-IN", opts).format(startsAt);
  const end = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(endsAt);
  return `${start} – ${end} IST`;
}

/** Pre-filled confirmation message the admin sends to the visitor. */
export function buildUserMessage(b: NotifyInput): string {
  return (
    `🙏 Namaste ${b.name}, this is ${siteConfig.name}.\n\n` +
    `Your FREE ${siteConfig.freeSessionMinutes}-minute astrology video consultation is confirmed for:\n` +
    `🕉️ ${formatSlot(b.startsAt, b.endsAt)}\n\n` +
    `Please be ready a couple of minutes early. We will share the video call link here on WhatsApp just before your session.\n\n` +
    `✨ Looking forward to guiding you.`
  );
}

/** wa.me click-to-chat link the admin taps to message the visitor instantly. */
export function buildUserWaLink(b: NotifyInput): string {
  const to = normalizePhone(b.phone);
  return `https://wa.me/${to}?text=${encodeURIComponent(buildUserMessage(b))}`;
}

/** Message describing the new booking (for the admin's own alert). */
export function buildAdminMessage(b: NotifyInput): string {
  return (
    `🔔 New Kalizubaan booking!\n\n` +
    `👤 ${b.name}\n` +
    `📱 ${b.phone}\n` +
    `🕉️ ${formatSlot(b.startsAt, b.endsAt)}\n` +
    (b.concern ? `💬 Concern: ${b.concern}\n` : "") +
    `\nOpen the admin dashboard to confirm.`
  );
}

function cloudApiConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_CLOUD_API_TOKEN &&
      process.env.WHATSAPP_PHONE_NUMBER_ID,
  );
}

async function sendCloudText(to: string, body: string): Promise<boolean> {
  if (!cloudApiConfigured()) return false;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID!;
  const token = process.env.WHATSAPP_CLOUD_API_TOKEN!;
  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${phoneId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "text",
          text: { preview_url: false, body },
        }),
      },
    );
    if (!res.ok) {
      console.warn("[notify] WhatsApp Cloud API text failed:", await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.warn("[notify] WhatsApp Cloud API error:", err);
    return false;
  }
}

/**
 * Called after a booking is created. Returns a wa.me link for the admin and
 * whether an automated message was delivered. Never throws.
 */
export async function notifyNewBooking(b: NotifyInput): Promise<{
  userWaLink: string;
  autoSentToUser: boolean;
  autoSentToAdmin: boolean;
}> {
  const userWaLink = buildUserWaLink(b);
  let autoSentToUser = false;
  let autoSentToAdmin = false;

  // Always log so the admin sees it in server logs even without the dashboard.
  console.log("\n==================== NEW BOOKING ====================");
  console.log(buildAdminMessage(b));
  console.log("Tap to message the visitor:", userWaLink);
  console.log("====================================================\n");

  if (cloudApiConfigured()) {
    // Alert the admin's WhatsApp (works if it differs from the sender number).
    autoSentToAdmin = await sendCloudText(
      normalizePhone(siteConfig.whatsappNumber),
      buildAdminMessage(b),
    );
    // Try to confirm directly to the user. Outside the 24h window this needs an
    // approved template; plain text only works if they messaged you first.
    autoSentToUser = await sendCloudText(
      normalizePhone(b.phone),
      buildUserMessage(b),
    );
  }

  return { userWaLink, autoSentToUser, autoSentToAdmin };
}
