/**
 * Static data for the Book Appointment flow (Figma "Appointment 01–08",
 * nodes 111:2068 … 111:2342).
 *
 * Doctor allocation, fees and availability are illustrative — the design is
 * labelled "Design preview · Example booking" and nothing here is sent to a
 * backend. Replace with real data before taking live bookings.
 */

export type Lang = "en" | "hi";

export type DepartmentKey =
  | "cardiology"
  | "neurology"
  | "orthopaedics"
  | "paediatrics"
  | "general-medicine"
  | "diagnostics";

export interface BookingDepartment {
  key: DepartmentKey;
  icon: { src: string; w: number; h: number };
  /** Placeholder care-team lead shown in steps 3, 6 and 8. */
  doctor: string;
}

const I = "/lander/booking";

export const BOOKING_DEPARTMENTS: BookingDepartment[] = [
  { key: "cardiology", icon: { src: `${I}/cardiology.svg`, w: 28.7543, h: 25.3917 }, doctor: "Dr. XYZ" },
  { key: "neurology", icon: { src: `${I}/neurology.svg`, w: 28.5728, h: 24.1719 }, doctor: "Dr. XYZ" },
  { key: "orthopaedics", icon: { src: `${I}/orthopaedics.svg`, w: 28.686, h: 28.3036 }, doctor: "Dr. XYZ" },
  { key: "paediatrics", icon: { src: `${I}/paediatrics.svg`, w: 28.5541, h: 23.7045 }, doctor: "Dr. XYZ" },
  { key: "general-medicine", icon: { src: `${I}/general-medicine.svg`, w: 27.1999, h: 28.7768 }, doctor: "Dr. XYZ" },
  { key: "diagnostics", icon: { src: `${I}/diagnostics.svg`, w: 24.2987, h: 28.6508 }, doctor: "Dr. XYZ" },
];

export const FALLBACK_DEPARTMENT: DepartmentKey = "general-medicine";

export const CONSULTATION_FEE = 500;
export const BOOKING_FEE = 0;
export const TOTAL_FEE = CONSULTATION_FEE + BOOKING_FEE;

export const DURATIONS = ["lt1w", "w1to2", "gt2w"] as const;
export type Duration = (typeof DURATIONS)[number];

export const SEVERITIES = ["mild", "moderate", "severe"] as const;
export type Severity = (typeof SEVERITIES)[number];

export const GENDERS = ["female", "male", "other", "na"] as const;
export type Gender = (typeof GENDERS)[number];

/** 24h slot times shown under "Available times". */
export const TIME_SLOTS = ["09:30", "10:30", "11:30", "14:00", "15:00", "16:00"] as const;

export const STEP_COUNT = 8;

/** "14:00" → "02:00 PM" (the design keeps a leading zero). */
export function formatTime(slot: string): string {
  const [h, m] = slot.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** The next `count` days, starting tomorrow (local time), as yyyy-mm-dd. */
export function upcomingDates(count = 4, from = new Date()): string[] {
  const out: string[] = [];
  for (let i = 1; i <= count; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    out.push(toIso(d));
  }
  return out;
}

function toIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function fromIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const LOCALE: Record<Lang, string> = { en: "en-GB", hi: "hi-IN" };

/** Date labels in the shapes the design uses: "WED", "18 Nov", "Wed, 18 Nov 2026", "NOVEMBER 2026". */
export function dateParts(iso: string, lang: Lang) {
  const d = fromIso(iso);
  const loc = LOCALE[lang];
  const weekday = new Intl.DateTimeFormat(loc, { weekday: "short" }).format(d);
  const dayMonth = new Intl.DateTimeFormat(loc, { day: "numeric", month: "short" }).format(d);
  return {
    weekday,
    weekdayUpper: lang === "en" ? weekday.toUpperCase() : weekday,
    dayMonth,
    full: `${weekday}, ${dayMonth} ${d.getFullYear()}`,
  };
}

export function monthLabel(isoDates: string[], lang: Lang): string {
  if (isoDates.length === 0) return "";
  const fmt = new Intl.DateTimeFormat(LOCALE[lang], { month: "long", year: "numeric" });
  const fmtMonth = new Intl.DateTimeFormat(LOCALE[lang], { month: "long" });
  const first = fromIso(isoDates[0]);
  const last = fromIso(isoDates[isoDates.length - 1]);
  let label: string;
  if (first.getMonth() === last.getMonth() && first.getFullYear() === last.getFullYear()) {
    label = fmt.format(first);
  } else if (first.getFullYear() === last.getFullYear()) {
    label = `${fmtMonth.format(first)} – ${fmt.format(last)}`;
  } else {
    label = `${fmt.format(first)} – ${fmt.format(last)}`;
  }
  return lang === "en" ? label.toUpperCase() : label;
}

/** "9876543210" → "+91 98••• ••210" */
export function maskMobile(digits: string): string {
  if (digits.length < 10) return `+91 ${digits}`;
  return `+91 ${digits.slice(0, 2)}••• ••${digits.slice(7)}`;
}

/** Example booking reference, e.g. "MAYA-DEMO-0184". */
export function demoReference(): string {
  return `MAYA-DEMO-${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`;
}

export const isValidMobile = (v: string) => /^[6-9]\d{9}$/.test(v);
export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isValidUpi = (v: string) => /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z][a-zA-Z0-9.-]{1,63}$/.test(v.trim());
export const isValidAge = (v: string) => /^\d{1,3}$/.test(v) && Number(v) >= 0 && Number(v) <= 120;
