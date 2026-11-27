import { revalidatePath } from "next/cache";

/** Rebuild the cached pages that show availability, right after it changes. */
export function refreshAvailabilityPages() {
  try {
    revalidatePath("/");
    revalidatePath("/book");
  } catch (err) {
    console.warn("[revalidate] failed:", err);
  }
}
