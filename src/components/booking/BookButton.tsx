"use client";

import { useBooking } from "./BookingProvider";
import { useT } from "@/i18n/T";

/** A button that opens the booking enquiry. `square-keep` opts out of old global button styles. */
export default function BookButton({
  department,
  className = "",
  about,
  children,
}: {
  department?: string;
  className?: string;
  /** What the visit is for, told to screen readers when the button repeats on a page. */
  about?: string;
  children: React.ReactNode;
}) {
  const openBooking = useBooking();
  const t = useT();
  return (
    <button
      type="button"
      className={`${className} square-keep`}
      onClick={() => openBooking(department)}
      aria-label={about && `${t("Book a visit")}: ${t(about)}`}
    >
      {children}
    </button>
  );
}
