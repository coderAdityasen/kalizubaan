import type { Metadata } from "next";

// Never index the admin area (login + dashboard). No canonical on purpose.
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false, nocache: true },
};

// The admin panel keeps its own dark theme, separate from the public site.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-night-950 text-slate-100 [background-image:radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(124,58,237,0.22),transparent_60%)]">
      {children}
    </div>
  );
}
