// Passes a website booking enquiry to the hospital database (the same one
// reception uses). The database checks every field again, limits repeat
// enquiries and queues the patient's WhatsApp message.
// See reception/supabase/migrations/20261212000000_booking_enquiries.sql.

import { BOOKING_DEPARTMENTS } from "@/components/booking/data";
import { NotConnected, bookingCalendar, hospitalRpc } from "@/lib/hospitalDb";

const GENDERS: Record<string, string> = { female: "Female", male: "Male", other: "Other" };
const MAX_BODY = 8_000;

const fail = (error: string, status: number) => Response.json({ error }, { status });
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail("invalid", 413);

  let b: Record<string, unknown>;
  try {
    b = JSON.parse(raw);
    if (!b || typeof b !== "object") throw new Error();
  } catch {
    return fail("invalid", 400);
  }

  const name = text(b.name, 120);
  const phone = text(b.phone, 10);
  const date = text(b.date, 10);
  const time = text(b.time, 5);
  const age = b.age;
  if (
    name.length < 2 ||
    !/^[6-9]\d{9}$/.test(phone) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !/^\d{2}:\d{2}$/.test(time) ||
    typeof age !== "number" ||
    !Number.isInteger(age) ||
    age < 0 ||
    age > 120 ||
    b.consent !== true
  ) {
    return fail("invalid", 400);
  }

  const asked = text(b.department, 60);
  const department = asked !== "not-sure" && BOOKING_DEPARTMENTS.some((d) => d.key === asked) ? asked : null;
  // Someone else may have got this time while the patient filled in the form.
  // If the calendar cannot be read the enquiry still goes through: reception
  // confirms the nearest free time.
  const days = await bookingCalendar(department, date, date, 4_000);
  if (days?.some((d) => d.date === date && d.full.includes(time))) return fail("slot_taken", 409);

  try {
    const { ok, status, body } = await hospitalRpc("submit_booking_enquiry", {
      p_name: name,
      p_phone: phone,
      p_age: age,
      p_preferred_date: date,
      p_preferred_time: time,
      p_consent: true,
      p_department: department,
      p_gender: GENDERS[text(b.gender, 10)] ?? null,
      p_email: text(b.email, 254) || null,
      p_booked_for: b.bookedFor === "other" ? "other" : "self",
      p_concern: text(b.concern, 600) || null,
      p_duration: text(b.duration, 40) || null,
      p_severity: text(b.severity, 40) || null,
      p_language: b.language === "hi" ? "hi" : "en",
    });
    if (ok && typeof body === "string") {
      return Response.json({ reference: body, whatsapp: process.env.WHATSAPP_CONNECTED === "true" });
    }
    if (body?.message === "rate_limited") return fail("rate_limited", 429);
    // Codes only: never log what the patient wrote.
    console.error("booking-enquiry: database refused", status, body?.code);
    return fail("failed", 502);
  } catch (e) {
    if (e instanceof NotConnected) {
      console.error(`booking-enquiry: ${e.message}`);
      return fail("unavailable", 503);
    }
    console.error("booking-enquiry: database unreachable", e instanceof Error ? e.name : "");
    return fail("failed", 502);
  }
}
