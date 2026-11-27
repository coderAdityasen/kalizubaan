import Link from "next/link";
import { GenieMark } from "./Logo";

export function CtaBand({
  title = "Apne sawalon ke jawab paayein — aaj hi",
  subtitle = "Talk to an experienced astrologer on a free video call. No sign-up, no charges.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="container-kz py-14">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-300 via-brand-400 to-brand-500 px-6 py-10 md:px-14 md:py-12">
        <div className="kz-dots absolute inset-0" />
        <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
          <GenieMark size={110} className="shrink-0" />
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">{title}</h2>
            <p className="mt-2 text-ink-800/85">{subtitle}</p>
          </div>
          <Link href="/book" className="kz-btn-dark shrink-0 px-8 py-4 text-base">
            📹 Book Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
