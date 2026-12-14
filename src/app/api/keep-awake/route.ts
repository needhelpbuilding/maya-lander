// Called by Vercel about every 4 hours (vercel.json). Supabase pauses a free
// project after a week with too few database requests, and all Maya apps share
// this one. It reads the public booking calendar, a real query on real tables.
// The free Vercel plan allows many jobs, each once a day, hence the six entries.
import { bookingCalendar } from "@/lib/hospitalDb";

export async function GET() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  // A failure is already logged by bookingCalendar, and shows as failed in Vercel.
  const awake = (await bookingCalendar(null, today, today, 25_000)) !== null;
  return Response.json({ awake }, { status: awake ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}

export const dynamic = "force-dynamic";
export const maxDuration = 30;
