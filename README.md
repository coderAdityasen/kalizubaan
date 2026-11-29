# 🔮 Kalizubaan

A free astrology consultation website where visitors connect with a **real astrologer over a live video call** — no sign-up required. Visitors pick a time slot, leave their name + WhatsApp number, and get notified on WhatsApp. Includes a password-protected **admin dashboard** to manage time slots and bookings.

Built by **Aditya Sen** · `developer.adityasen@gmail.com`

---

## ✨ Features

- **No-signup booking flow** — pick a slot → name + WhatsApp number → done.
- **Mystical, conversion-focused UI** with a custom genie logo.
- **Admin dashboard** (`/admin`) — create/hide/delete time slots, view & manage bookings, one-tap WhatsApp replies, status tracking.
- **WhatsApp notifications** — automatic via the official WhatsApp Cloud API (optional), plus one-tap `wa.me` reply links.
- **SEO-optimised** — metadata, Open Graph, JSON-LD (Organization, FAQ, ReserveAction), sitemap, robots.
- **Legal pages** — Privacy Policy (with the 1 free 15-min session clause), Terms, Disclaimer.
- Tech: **Next.js 15 (App Router) · TypeScript · Tailwind CSS · Prisma · Supabase (Postgres)**.

---

## 🚀 Getting started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your canonical public URL — the host that actually serves the site (e.g. `https://www.kalizubaan.fun`) |
| `DATABASE_URL` | Supabase **pooled** connection string (port 6543, add `?pgbouncer=true`) |
| `DIRECT_URL` | Supabase **direct** connection string (port 5432) |
| `ADMIN_PASSWORD` | Password to log into `/admin` |
| `ADMIN_SESSION_SECRET` | Long random string that signs the admin cookie |
| `ADMIN_WHATSAPP_NUMBER` | Your WhatsApp number for booking alerts (digits only, e.g. `9198...`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Same number, exposed to the browser for the "Message on WhatsApp" links (must be `NEXT_PUBLIC_`) |
| `WHATSAPP_CLOUD_API_TOKEN` | *(optional)* for automated WhatsApp sending |
| `WHATSAPP_PHONE_NUMBER_ID` | *(optional)* WhatsApp Cloud API phone number ID |

> **Supabase connection strings:** Supabase dashboard → Project → **Settings → Database → Connection string**. Use the *Transaction* pooler URL for `DATABASE_URL` and the *Session/direct* URL for `DIRECT_URL`.

### 3. Create the database tables
```bash
npx prisma db push
```

### 4. (Optional) Seed sample slots for testing
```bash
npm run db:seed
```

### 5. Run it
```bash
npm run dev
```
- Website → http://localhost:3000
- Admin → http://localhost:3000/admin (log in with `ADMIN_PASSWORD`)

---

## 📱 WhatsApp notifications

**Manual mode (default):** When a booking comes in, the admin dashboard shows a **“Message on WhatsApp”** button that opens WhatsApp with a pre-written confirmation to the visitor — one tap to send. The server also logs every booking.

**Automated mode (optional):** Set `WHATSAPP_CLOUD_API_TOKEN` and `WHATSAPP_PHONE_NUMBER_ID` (from a [Meta WhatsApp Business](https://developers.facebook.com) app) to auto-send messages. Note: messaging a user who hasn't contacted you first requires an approved message **template** (`WHATSAPP_TEMPLATE_NAME`).

---

## 🔭 Managing availability

Log into `/admin` → **Manage Slots** → pick a date, enter times (e.g. `10:00, 11:30, 17:00`), set the session length, and **Add slots**. Those appear instantly on the public `/book` page. Each free session defaults to **15 minutes**.

---

## 🧱 Project structure

```
app/            Next.js routes (pages + API)
  api/          slots, booking, admin endpoints
  admin/        dashboard + login
  book/         booking flow page
  (content)/    services, how-it-works, about, faq, contact, legal
components/     Logo (genie), Navbar, Footer, BookingFlow, AdminDashboard, ...
lib/            db (Prisma), auth, notify (WhatsApp), slots, site config, content
prisma/         schema.prisma + seed
```

---

## 🌐 Deploying

Works great on **Vercel**. Set all the `.env` variables in the Vercel project settings, keep Supabase as your database, and the `build` script runs `prisma generate && prisma db push && next build` automatically.

---

© Kalizubaan. Designed & developed by Aditya Sen.
