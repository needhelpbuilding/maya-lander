// Passes a website booking enquiry to the hospital database (the same one
// reception uses). The database checks every field again, limits repeat
// enquiries and queues the patient's WhatsApp message.
// See reception/supabase/migrations/20261212000000_booking_enquiries.sql.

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

  // The other Maya apps use the NEXT_PUBLIC_ names, so either pair works here.
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)?.trim().replace(/\/+$/, "");
  const key = (process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim();
  if (!url || !key) {
    console.error("booking-enquiry: the Supabase URL and publishable key are not set");
    return fail("unavailable", 503);
  }

  const department = text(b.department, 60);
  try {
    const res = await fetch(`${url}/rest/v1/rpc/submit_booking_enquiry`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        p_name: name,
        p_phone: phone,
        p_age: age,
        p_preferred_date: date,
        p_preferred_time: time,
        p_consent: true,
        p_department: department && department !== "not-sure" ? department : null,
        p_gender: GENDERS[text(b.gender, 10)] ?? null,
        p_email: text(b.email, 254) || null,
        p_booked_for: b.bookedFor === "other" ? "other" : "self",
        p_concern: text(b.concern, 600) || null,
        p_duration: text(b.duration, 40) || null,
        p_severity: text(b.severity, 40) || null,
        p_language: b.language === "hi" ? "hi" : "en",
      }),
    });
    const body = await res.json();
    if (res.ok && typeof body === "string") {
      return Response.json({ reference: body, whatsapp: process.env.WHATSAPP_CONNECTED === "true" });
    }
    if (body?.message === "rate_limited") return fail("rate_limited", 429);
    // Codes only: never log what the patient wrote.
    console.error("booking-enquiry: database refused", res.status, body?.code);
    return fail("failed", 502);
  } catch (e) {
    console.error("booking-enquiry: database unreachable", e instanceof Error ? e.name : "");
    return fail("failed", 502);
  }
}
