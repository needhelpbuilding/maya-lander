"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import Select from "@/components/ui/Select";
import type { BookingCopy } from "./copy";
import {
  PARTS,
  dateParts,
  formatTime,
  monthCells,
  monthName,
  partOf,
  weekdayNames,
  type DayTimes,
  type DepartmentKey,
  type Lang,
  type PartOfDay,
} from "./data";
import { useBookingCalendar } from "./useBookingCalendar";
import styles from "./Calendar.module.css";

interface CalendarProps {
  department: DepartmentKey;
  date: string | null;
  time: string | null;
  lang: Lang;
  t: BookingCopy;
  /** id of the message shown when no time is chosen; marks the times as invalid. */
  errorId?: string;
  onChange: (choice: { date: string | null; time: string | null }) => void;
}

/** Month calendar with the times of the chosen day beside it. Full days and times cannot be chosen. */
export default function Calendar({ department, date, time, lang, t, errorId, onChange }: CalendarProps) {
  const { month, months, turnTo, days, loading } = useBookingCalendar(department, { date, time }, onChange);
  const at = months.indexOf(month);
  const day = date ? days?.get(date) : undefined;
  // The last free times stay up while another month loads.
  const [kept, setKept] = useState<DayTimes | undefined>(undefined);
  if (day && day !== kept) setKept(day);
  const shownDay = day ?? (kept && kept.date === date ? kept : undefined);

  return (
    <div className={styles.calendar}>
      <section className={styles.month} aria-label={t.calendarLabel} aria-busy={loading}>
        <div className={styles.head}>
          <button type="button" className={`${styles.turn} square-keep`} aria-label={t.previousMonth} disabled={at <= 0} onClick={() => turnTo(months[at - 1])}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div className={styles.pick}>
            <span id="booking-month" className={styles.srOnly}>
              {t.monthLabel}
            </span>
            <Select
              value={month}
              placeholder={t.monthLabel}
              options={months.map((m) => ({ value: m, label: monthName(m, lang) }))}
              onChange={turnTo}
              triggerClassName={styles.pickTrigger}
              aria-labelledby="booking-month"
            />
          </div>
          <button
            type="button"
            className={`${styles.turn} square-keep`}
            aria-label={t.nextMonth}
            disabled={at >= months.length - 1}
            onClick={() => turnTo(months[at + 1])}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.week} aria-hidden="true">
          {weekdayNames(lang).map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <div key={month} className={styles.days} role="radiogroup" aria-label={monthName(month, lang)} data-loading={loading || undefined}>
          {monthCells(month).map((iso, i) => {
            if (!iso) return <span key={`blank-${i}`} aria-hidden="true" />;
            const times = days?.get(iso);
            const state = !times ? "closed" : times.free.length > 0 ? "free" : "full";
            return (
              <label key={iso} className={styles.day} data-state={state}>
                <input
                  className={styles.input}
                  type="radio"
                  name="booking-date"
                  value={iso}
                  checked={date === iso}
                  disabled={state !== "free"}
                  aria-label={`${dateParts(iso, lang).full}${state === "full" ? `, ${t.full}` : ""}`}
                  onChange={() => onChange({ date: iso, time: null })}
                />
                <span aria-hidden="true">{Number(iso.slice(8))}</span>
              </label>
            );
          })}
        </div>

        <ul className={styles.legend} aria-hidden="true">
          <li data-state="free">{t.free}</li>
          <li data-state="full">{t.full}</li>
          <li data-state="closed">{t.closed}</li>
        </ul>
      </section>

      <section className={styles.times} aria-labelledby="booking-times" aria-live="polite">
        <h3 id="booking-times" className={styles.timesTitle}>
          {date && shownDay ? dateParts(date, lang).full : t.preferredTimes}
        </h3>
        {date && shownDay ? (
          <Times key={`${department}:${date}`} day={shownDay} time={time} t={t} errorId={errorId} onTime={(slot) => onChange({ date, time: slot })} />
        ) : (
          <p className={styles.empty}>{loading ? t.loadingTimes : t.noFreeDays}</p>
        )}
      </section>
    </div>
  );
}

function Times({ day, time, t, errorId, onTime }: { day: DayTimes; time: string | null; t: BookingCopy; errorId?: string; onTime: (slot: string) => void }) {
  const parts = PARTS.map((part) => {
    const times = [...day.free.map((slot) => ({ slot, full: false })), ...day.full.map((slot) => ({ slot, full: true }))]
      .filter((x) => partOf(x.slot) === part)
      .sort((a, b) => a.slot.localeCompare(b.slot));
    return { part, times, open: times.some((x) => !x.full) };
  }).filter((p) => p.times.length > 0);

  const [picked, setPicked] = useState<PartOfDay | null>(() => (time ? partOf(time) : null));
  const shown = parts.find((p) => p.part === picked && p.open) ?? parts.find((p) => p.open) ?? parts[0];
  if (!shown) return null;

  return (
    <>
      <div className={styles.parts} role="group" aria-label={t.partOfDay}>
        {parts.map(({ part, open }) => (
          <button key={part} type="button" className={`${styles.part} square-keep`} aria-pressed={part === shown.part} disabled={!open} onClick={() => setPicked(part)}>
            {t.parts[part]}
          </button>
        ))}
      </div>
      <div key={shown.part} className={styles.slots} role="radiogroup" aria-labelledby="booking-times" aria-describedby={errorId}>
        {shown.times.map(({ slot, full }, i) => (
          <label key={slot} className={styles.slot} data-full={full || undefined}>
            <input
              className={styles.input}
              type="radio"
              name="booking-time"
              value={slot}
              checked={time === slot}
              disabled={full}
              aria-label={full ? `${formatTime(slot)}, ${t.full}` : undefined}
              aria-invalid={errorId && i === 0 ? true : undefined}
              onChange={() => onTime(slot)}
            />
            <span>{formatTime(slot)}</span>
            {full && (
              <span className={styles.fullNote} aria-hidden="true">
                {t.full}
              </span>
            )}
          </label>
        ))}
      </div>
    </>
  );
}
