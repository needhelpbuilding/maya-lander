// The booking calendar's own dates and times, used when the database cannot be asked.
import { test } from "node:test";
import assert from "node:assert/strict";

// As a value, because the type checker does not take imports that end in .ts.
const DATA = "../src/components/booking/data.ts";
const { PARTS, lastBookingDay, monthCells, monthsBetween, nextMonth, partOf, plannedDays } = (await import(DATA)) as typeof import("../src/components/booking/data");

test("a month starts under the right weekday and has every day", () => {
  const cells = monthCells("2026-12"); // 1 December 2026 is a Tuesday
  assert.deepEqual(cells.slice(0, 3), [null, null, "2026-12-01"]);
  assert.equal(cells.filter(Boolean).length, 31);
  assert.equal(monthCells("2028-02").filter(Boolean).length, 29);
});

test("bookings reach 90 days ahead, across the new year", () => {
  const last = lastBookingDay(new Date(2026, 11, 13));
  assert.equal(last, "2027-03-13");
  assert.deepEqual(monthsBetween("2026-12-14", last), ["2026-12", "2027-01", "2027-02", "2027-03"]);
  assert.equal(nextMonth("2026-12"), "2027-01");
});

test("visiting doctors are offered only on their days", () => {
  assert.deepEqual(plannedDays("neurosurgery", "2026-12").map((d) => d.date), ["2026-12-13", "2026-12-27"]);
  assert.deepEqual(plannedDays("urology", "2026-12").map((d) => d.date), ["2026-12-06", "2026-12-13", "2026-12-20", "2026-12-27"]);
  assert.equal(plannedDays("general-surgery", "2026-12").length, 31);
});

test("times are quarter-hours inside the visiting hours, twelve or fewer in a part", () => {
  const [day] = plannedDays("general-surgery", "2026-12");
  assert.equal(day.free[0], "09:00");
  assert.equal(day.free.at(-1), "17:45");
  for (const part of PARTS) assert.ok(day.free.filter((t) => partOf(t) === part).length <= 12);
});
