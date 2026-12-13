// Free and full times of one department in one month, for the booking calendar.
// Times only: the database function never returns patients, doctors or counts.
// See reception/supabase/migrations/20261213300000_booking_calendar.sql.
import { BOOKING_DEPARTMENTS } from "@/components/booking/data";
import { bookingCalendar } from "@/lib/hospitalDb";

const DEPARTMENTS = new Set<string>(BOOKING_DEPARTMENTS.map((d) => d.key));

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const department = params.get("department") ?? "";
  const month = params.get("month") ?? "";
  if (!DEPARTMENTS.has(department) || !/^20\d{2}-(0[1-9]|1[0-2])$/.test(month)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const [y, m] = month.split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const days = await bookingCalendar(department === "not-sure" ? null : department, `${month}-01`, `${month}-${last}`, 8_000);
  if (!days) return Response.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  // Patients looking at the same month within a few seconds share one answer.
  return Response.json({ days }, { headers: { "Cache-Control": "public, max-age=0, s-maxage=10" } });
}
