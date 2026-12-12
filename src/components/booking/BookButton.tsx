"use client";

import { useBooking } from "./BookingProvider";

/** A button that opens the booking enquiry. `square-keep` opts out of old global button styles. */
export default function BookButton({
  department,
  className = "",
  children,
}: {
  department?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const openBooking = useBooking();
  return (
    <button type="button" className={`${className} square-keep`} onClick={() => openBooking(department)}>
      {children}
    </button>
  );
}
