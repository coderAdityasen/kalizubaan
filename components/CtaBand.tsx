import Link from "next/link";
import { GenieMark } from "./Logo";

export function CtaBand({
  title = "Apne sawalon ke jawab paayein — aaj hi",
  subtitle = "Talk to an experienced astrologer on a video call — your first session (up to 15 min) is free. No sign-up needed.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="container-kz py-14">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-300 via-brand-400 to-brand-500 px-5 py-9 sm:px-8 md:px-14 md:py-12">
        <div className="kz-dots absolute inset-0" />
        <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:gap-8 md:text-left">
          <GenieMark size={96} className="shrink-0 md:h-[110px] md:w-[110px]" />
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">{title}</h2>
            <p className="mt-2 text-ink-800/85">{subtitle}</p>
          </div>
          <Link href="/book" className="kz-btn-dark w-full shrink-0 px-8 py-4 text-base sm:w-auto">
            📹 Book Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
