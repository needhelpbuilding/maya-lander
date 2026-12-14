"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { sendPageEvent } from "@/lib/pageEvents";
import { getDepartmentBySlug, getDoctorBySlug } from "@/data/hospitalData";
import { useChosenLanguage } from "@/i18n/language";
import BookingFlow from "./BookingFlow";
import { BOOKING_DEPARTMENTS, type DepartmentKey } from "./data";

type OpenBooking = (department?: string | null) => void;

const BookingContext = createContext<OpenBooking>(() => {});

/** Opens the booking enquiry, optionally with a department already chosen. */
export const useBooking = () => useContext(BookingContext);

const asKey = (slug?: string | null): DepartmentKey | null =>
  BOOKING_DEPARTMENTS.find((d) => d.key === slug)?.key ?? null;

/** Department the current page is about, so links like /departments/urology#book start there. */
function departmentOfPage(): string | undefined {
  const [, section, slug] = window.location.pathname.split("/");
  if (section === "departments") return getDepartmentBySlug(slug ?? "")?.slug;
  if (section === "doctors") return getDoctorBySlug(slug ?? "")?.departmentSlug;
}

/**
 * One booking enquiry for the whole site. Any page opens it through
 * `useBooking()` or a link ending in #book (the blog uses those).
 */
export default function BookingProvider({ children }: { children: React.ReactNode }) {
  const asked = useChosenLanguage() !== null;
  const [open, setOpen] = useState(false);
  const [department, setDepartment] = useState<DepartmentKey | null>(null);

  const openBooking = useCallback<OpenBooking>((slug) => {
    setDepartment(asKey(slug));
    setOpen(true);
    sendPageEvent("booking_opened");
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === "#book") {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
  }, []);

  // A #book link on a first visit waits for the language question (Intro.tsx).
  useEffect(() => {
    if (!asked) return;
    const check = () => {
      if (window.location.hash === "#book") openBooking(departmentOfPage());
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [asked, openBooking]);

  return (
    <BookingContext.Provider value={openBooking}>
      {children}
      {/* A different department starts a fresh enquiry; the same one keeps its answers. */}
      <BookingFlow key={department ?? "any"} open={open} onClose={close} department={department} />
    </BookingContext.Provider>
  );
}
