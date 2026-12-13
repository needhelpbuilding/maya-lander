"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { lastBookingDay, monthOf, monthsBetween, nextMonth, plannedDays, toIso, type DayTimes, type DepartmentKey } from "./data";

interface Choice {
  date: string | null;
  time: string | null;
}

interface Loaded {
  key: string;
  days: Map<string, DayTimes>;
}

async function load(department: DepartmentKey, month: string): Promise<DayTimes[]> {
  try {
    const res = await fetch(`/api/booking-calendar?department=${department}&month=${month}`, { signal: AbortSignal.timeout(9_000) });
    const body = (await res.json()) as { days?: DayTimes[] };
    if (res.ok && Array.isArray(body.days)) return body.days;
  } catch {
    // Falls through to the visiting hours below.
  }
  // The database cannot say what is booked: offer the visiting hours, and
  // reception confirms the nearest free time as always.
  return plannedDays(department, month);
}

/**
 * The month on screen and which of its days and times are free. The chosen day
 * is always one on screen: turning the month moves to its first free day, and a
 * day or time that has been taken meanwhile is dropped.
 */
export function useBookingCalendar(department: DepartmentKey, choice: Choice, onChoice: (c: Choice) => void) {
  const [range] = useState(() => {
    const now = new Date();
    const first = toIso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
    return { first, last: lastBookingDay(now) };
  });
  const months = monthsBetween(range.first, range.last);
  const [month, setMonth] = useState(() => {
    const m = monthOf(choice.date ?? range.first);
    return months.includes(m) ? m : months[0];
  });
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const key = `${department}:${month}`;

  const latest = useRef({ choice, onChoice });
  const turned = useRef(false);
  useEffect(() => {
    latest.current = { choice, onChoice };
  });

  useEffect(() => {
    let live = true;
    load(department, month).then((list) => {
      if (!live) return;
      const days = new Map(list.filter((d) => d.date >= range.first && d.date <= range.last).map((d) => [d.date, d]));
      setLoaded({ key, days });

      const { choice: c, onChoice: choose } = latest.current;
      const day = c.date ? days.get(c.date) : undefined;
      if (day?.free.length) {
        if (c.time && !day.free.includes(c.time)) choose({ date: c.date, time: null });
        return;
      }
      const firstFree = [...days.values()].find((d) => d.free.length > 0);
      if (firstFree) choose({ date: firstFree.date, time: null });
      else {
        if (c.date) choose({ date: null, time: null });
        // Nothing free this month: show the next one, unless the patient turned here.
        const next = nextMonth(month);
        if (!turned.current && monthOf(range.last) >= next) setMonth(next);
      }
    });
    return () => {
      live = false;
    };
  }, [department, month, key, range]);

  const turnTo = useCallback((m: string) => {
    turned.current = true;
    setMonth(m);
  }, []);

  return { month, months, turnTo, loading: loaded?.key !== key, days: loaded?.key === key ? loaded.days : null };
}
