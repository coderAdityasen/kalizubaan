import { SlotsSkeleton } from "@/components/SlotsSkeleton";

// Shown instantly while the booking page is being prepared.
export default function Loading() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-300 to-brand-400">
        <div className="container-kz py-10 text-center md:py-12">
          <div className="kz-skel mx-auto h-9 w-3/4 max-w-lg rounded-lg" />
          <div className="kz-skel mx-auto mt-3 h-5 w-1/2 max-w-sm rounded-lg" />
        </div>
      </section>
      <section className="container-kz pb-8 pt-10">
        <SlotsSkeleton />
      </section>
    </>
  );
}
