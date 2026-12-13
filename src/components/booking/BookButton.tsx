"use client";

import { useBooking } from "./BookingProvider";

/** A button that opens the booking enquiry. `square-keep` opts out of old global button styles. */
export default function BookButton({
  department,
  className = "",
  label,
  children,
}: {
  department?: string;
  className?: string;
  /** Fuller name for screen readers when the same button repeats on a page. */
  label?: string;
  children: React.ReactNode;
}) {
  const openBooking = useBooking();
  return (
    <button type="button" className={`${className} square-keep`} onClick={() => openBooking(department)} aria-label={label}>
      {children}
    </button>
  );
}
