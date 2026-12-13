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
}

const I = "/lander/booking";

// Visiting days mirror `doctor_schedules` in the hospital database.
export const BOOKING_DEPARTMENTS: BookingDepartment[] = [
  { key: "general-surgery", icon: { src: `${I}/general-medicine.svg`, w: 27.1999, h: 28.7768 } },
  { key: "gynecology-obstetrics", icon: { src: `${I}/gynecology-obstetrics.svg`, w: 28, h: 28 } },
  { key: "urology", icon: { src: `${I}/urology.svg`, w: 28, h: 28 }, visits: { weekday: 0 } },
  { key: "neurosurgery", icon: { src: `${I}/neurology.svg`, w: 28.5728, h: 24.1719 }, visits: { weekday: 0, weeks: [2, 4] } },
  { key: "anorectal-surgery", icon: { src: `${I}/anorectal-surgery.svg`, w: 28, h: 28 } },
  { key: "not-sure", icon: { src: `${I}/not-sure.svg`, w: 28, h: 28 } },
];

export const DURATIONS = ["lt1w", "w1to2", "gt2w"] as const;
export type Duration = (typeof DURATIONS)[number];

export const SEVERITIES = ["mild", "moderate", "severe"] as const;
export type Severity = (typeof SEVERITIES)[number];

export const GENDERS = ["female", "male", "other", "na"] as const;
export type Gender = (typeof GENDERS)[number];

/** Times a patient can ask for. Visiting specialists start later and finish earlier. */
const TIME_SLOTS = ["09:30", "10:30", "11:30", "14:00", "15:00", "16:00"];

export function timesFor(key: DepartmentKey | null): string[] {
  const visiting = BOOKING_DEPARTMENTS.find((d) => d.key === key)?.visits;
  return visiting ? TIME_SLOTS.slice(1, -1) : TIME_SLOTS;
}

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

/** The next `count` days the department sees patients, starting tomorrow, as yyyy-mm-dd. */
export function upcomingDates(key: DepartmentKey | null, count = 4, from = new Date()): string[] {
  const visits = BOOKING_DEPARTMENTS.find((d) => d.key === key)?.visits;
  const out: string[] = [];
  for (let i = 1; out.length < count && i <= 120; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    const week = Math.ceil(d.getDate() / 7);
    if (visits && (d.getDay() !== visits.weekday || (visits.weeks && !visits.weeks.includes(week)))) continue;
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

export const isValidMobile = (v: string) => /^[6-9]\d{9}$/.test(v);
export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const isValidAge = (v: string) => /^\d{1,3}$/.test(v) && Number(v) >= 0 && Number(v) <= 120;
