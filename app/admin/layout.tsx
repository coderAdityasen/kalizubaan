// The admin panel keeps its own dark theme, separate from the public site.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-night-950 text-slate-100 [background-image:radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(124,58,237,0.22),transparent_60%)]">
      {children}
    </div>
  );
}
