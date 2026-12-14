// Server side only: calls a function of the hospital database with the public key.
// What that key may do is decided in reception/supabase/migrations.

export class NotConnected extends Error {}

export async function hospitalRpc(fn: string, args: Record<string, unknown>, timeoutMs = 10_000) {
  // The other Maya apps use the NEXT_PUBLIC_ names, so either pair works here.
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)?.trim().replace(/\/+$/, "");
  const key = (process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim();
  if (!url || !key) throw new NotConnected("The Supabase URL and publishable key are not set");
  const res = await fetch(`${url}/rest/v1/rpc/${fn}`, {
    method: "POST",
    cache: "no-store",
    headers: { apikey: key, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(timeoutMs),
    body: JSON.stringify(args),
  });
  // 204: a function that returns nothing, such as record_page_event.
  return { ok: res.ok, status: res.status, body: res.status === 204 ? null : await res.json() };
}

/** One day a department sees patients. `full` times are booked or the doctor is away. */
export interface CalendarDay {
  date: string;
  free: string[];
  full: string[];
}

/** Free and full times between two days, at most 45 days apart; null when the database cannot say. */
export async function bookingCalendar(department: string | null, from: string, to: string, timeoutMs?: number): Promise<CalendarDay[] | null> {
  try {
    const { ok, status, body } = await hospitalRpc("booking_calendar", { p_department: department, p_from: from, p_to: to }, timeoutMs);
    if (ok && Array.isArray(body)) return body as CalendarDay[];
    console.error("booking-calendar: database refused", status, body?.code);
  } catch (e) {
    console.error("booking-calendar: database unreachable", e instanceof Error ? e.name : "");
  }
  return null;
}
