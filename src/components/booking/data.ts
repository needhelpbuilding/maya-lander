/**
 * Static data for the booking enquiry flow (from Figma "Appointment 01–08").
 *
 * The patient sends an enquiry, not a booking: reception confirms the doctor
 * and slot, and the fee is paid at the hospital. Department keys are the slugs
 * in the hospital database (`departments.slug`) and on the website.
 */

export type Lang = "en" | "hi";

export type DepartmentKey =
  | "general-surgery"
  | "gynecology-obstetrics"
  | "urology"
  | "neurosurgery"
  | "anorectal-surgery"
  | "not-sure";

export interface BookingDepartment {
  key: DepartmentKey;
  icon: { src: string; w: number; h: number };
  /** Only on these days: 0 = Sunday; `weeks` = which such weekday of the month. */
  visits?: { weekday: number; weeks?: number[] };
  /** Visiting hours, first and last, as in `doctor_schedules`. */
  hours: [from: string, to: string];
}

const I = "/lander/booking";

// Visiting days and hours mirror `doctor_schedules` in the hospital database.
export const BOOKING_DEPARTMENTS: BookingDepartment[] = [
  { key: "general-surgery", icon: { src: `${I}/general-medicine.svg`, w: 27.1999, h: 28.7768 }, hours: ["09:00", "18:00"] },
  { key: "gynecology-obstetrics", icon: { src: `${I}/gynecology-obstetrics.svg`, w: 28, h: 28 }, hours: ["09:30", "17:00"] },
  { key: "urology", icon: { src: `${I}/urology.svg`, w: 28, h: 28 }, hours: ["10:00", "16:00"], visits: { weekday: 0 } },
  { key: "neurosurgery", icon: { src: `${I}/neurology.svg`, w: 28.5728, h: 24.1719 }, hours: ["10:00", "16:00"], visits: { weekday: 0, weeks: [2, 4] } },
  { key: "anorectal-surgery", icon: { src: `${I}/anorectal-surgery.svg`, w: 28, h: 28 }, hours: ["10:00", "17:00"] },
  { key: "not-sure", icon: { src: `${I}/not-sure.svg`, w: 28, h: 28 }, hours: ["09:00", "18:00"] },
];

export const DURATIONS = ["lt1w", "w1to2", "gt2w"] as const;
export type Duration = (typeof DURATIONS)[number];

export const SEVERITIES = ["mild", "moderate", "severe"] as const;
export type Severity = (typeof SEVERITIES)[number];

export const GENDERS = ["female", "male", "other", "na"] as const;
export type Gender = (typeof GENDERS)[number];

/** The order of the booking, one question per page. Crumbs in copy.ts follow it. */
export const STEP = { language: 1, department: 2, symptoms: 3, time: 4, patient: 5, review: 6, sent: 7 } as const;
export const STEP_COUNT = STEP.sent;

/** "14:00" → "02:00 PM" (the design keeps a leading zero). */
export function formatTime(slot: string): string {
  const [h, m] = slot.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}

/* ---------- Calendar ---------- */

/** Free and full times of one day, as "HH:MM". A day that is not listed is not a visiting day. */
export interface DayTimes {
  date: string;
  free: string[];
  full: string[];
}

/** An enquiry can ask for a day up to this far ahead (checked again by the database). */
const DAYS_AHEAD = 90;
const SLOT_MINUTES = 15;

export const lastBookingDay = (now: Date) => toIso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + DAYS_AHEAD));

/** "2026-12-20" → "2026-12" */
export const monthOf = (iso: string) => iso.slice(0, 7);

export function nextMonth(month: string): string {
  const [y, m] = month.split("-").map(Number);
  return monthOf(toIso(new Date(y, m, 1)));
}

export function monthsBetween(first: string, last: string): string[] {
  const out = [monthOf(first)];
  while (out[out.length - 1] < monthOf(last)) out.push(nextMonth(out[out.length - 1]));
  return out;
}

/** The days of a month in weeks that start on Sunday; null fills the first week. */
export function monthCells(month: string): (string | null)[] {
  const [y, m] = month.split("-").map(Number);
  const blanks: null[] = Array(new Date(y, m - 1, 1).getDay()).fill(null);
  const days = Array.from({ length: new Date(y, m, 0).getDate() }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
  return [...blanks, ...days];
}

/** A month from the visiting days and hours alone, for when the database cannot be asked what is booked. */
export function plannedDays(key: DepartmentKey, month: string): DayTimes[] {
  const dept = BOOKING_DEPARTMENTS.find((d) => d.key === key);
  if (!dept) return [];
  const { visits, hours } = dept;
  const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const free: string[] = [];
  for (let m = minutes(hours[0]); m + SLOT_MINUTES <= minutes(hours[1]); m += SLOT_MINUTES) {
    free.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return monthCells(month)
    .filter((iso): iso is string => {
      if (!iso) return false;
      const d = fromIso(iso);
      return !visits || (d.getDay() === visits.weekday && (!visits.weeks || visits.weeks.includes(Math.ceil(d.getDate() / 7))));
    })
    .map((date) => ({ date, free, full: [] }));
}

/** Twelve quarter-hours or fewer in each part, so a part fits on one screen. */
export const PARTS = ["morning", "afternoon", "evening"] as const;
export type PartOfDay = (typeof PARTS)[number];
export const partOf = (slot: string): PartOfDay => (slot < "12:00" ? "morning" : slot < "15:00" ? "afternoon" : "evening");

export function toIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function fromIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const LOCALE: Record<Lang, string> = { en: "en-GB", hi: "hi-IN" };

/** Date labels: "Wed", "18 Nov" and "Wed, 18 Nov 2026". */
export function dateParts(iso: string, lang: Lang) {
  const d = fromIso(iso);
  const loc = LOCALE[lang];
  const weekday = new Intl.DateTimeFormat(loc, { weekday: "short" }).format(d);
  const dayMonth = new Intl.DateTimeFormat(loc, { day: "numeric", month: "short" }).format(d);
  return {
    weekday,
    dayMonth,
    full: `${weekday}, ${dayMonth} ${d.getFullYear()}`,
  };
}

/** "2026-12" → "December 2026" */
export const monthName = (month: string, lang: Lang) =>
  new Intl.DateTimeFormat(LOCALE[lang], { month: "long", year: "numeric" }).format(fromIso(`${month}-01`));

/** Sunday first. */
export function weekdayNames(lang: Lang): string[] {
  const fmt = new Intl.DateTimeFormat(LOCALE[lang], { weekday: "short" });
  // 2 August 2026 is a Sunday.
  return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2026, 7, 2 + i)));
}

/** "9876543210" → "+91 98••• ••210" */
export function maskMobile(digits: string): string {
  if (digits.length < 10) return `+91 ${digits}`;
  return `+91 ${digits.slice(0, 2)}••• ••${digits.slice(7)}`;
}

export const isValidMobile = (v: string) => /^[6-9]\d{9}$/.test(v);
export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isValidAge = (v: string) => /^\d{1,3}$/.test(v) && Number(v) >= 0 && Number(v) <= 120;
