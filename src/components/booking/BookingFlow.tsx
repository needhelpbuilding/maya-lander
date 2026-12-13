"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import styles from "./BookingFlow.module.css";
import { BOOKING_COPY } from "./copy";
import { STEP, STEP_COUNT, timesFor, upcomingDates, type DepartmentKey } from "./data";
import {
  StepDateTime,
  StepDepartment,
  StepLanguage,
  StepPatient,
  StepReview,
  StepSent,
  StepSymptoms,
  type BookingState,
  type StepProps,
} from "./steps";

const LEAVE_MS = 200;
const CLOSE_MS = 280;

/** Offer the department's next four days; keep a chosen day or time still on offer. */
function withFreshDates(s: BookingState): BookingState {
  const dates = upcomingDates(s.department);
  return {
    ...s,
    dates,
    date: s.date && dates.includes(s.date) ? s.date : dates[0],
    time: s.time && timesFor(s.department).includes(s.time) ? s.time : null,
  };
}

function initialState(department: DepartmentKey | null): BookingState {
  // Dates are filled in when the patient reaches the time step (an event handler), so
  // nothing reads the clock during prerender.
  const dates: string[] = [];
  return {
    lang: "en",
    langChosen: false,
    department,
    concern: "",
    duration: null,
    severity: null,
    dates,
    date: null,
    time: null,
    forWhom: "self",
    name: "",
    age: "",
    gender: "",
    mobile: "",
    email: "",
    consent: false,
    reference: "",
    whatsapp: false,
  };
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Booking enquiry flow, from Figma "Appointment 01 … 08" (nodes 111:2068 → 111:2342)
 * without its specialist and payment steps: reception confirms the booking.
 *
 * A full-screen dialog over the current page: header with progress, one
 * question per step, footer. Steps reveal with a staggered spring; nothing
 * scales. Exiting mid-way keeps answers so the patient can pick up where they
 * left off; finishing resets the flow.
 */
export default function BookingFlow({
  open,
  onClose,
  department = null,
}: {
  open: boolean;
  onClose: () => void;
  /** Department already chosen by the page the patient came from. */
  department?: DepartmentKey | null;
}) {
  const [state, setState] = useState<BookingState>(() => initialState(department));
  const [step, setStep] = useState(1); // target step: progress bar + crumb
  const [view, setView] = useState(1); // step currently on screen
  const [leaving, setLeaving] = useState(false);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [closing, setClosing] = useState(false);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const returnFocus = useRef<HTMLElement | null>(null);

  const t = BOOKING_COPY[state.lang];
  const set = useCallback((patch: Partial<BookingState>) => setState((s) => ({ ...s, ...patch })), []);

  const stepRef = useRef(1);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const focusHeading = useCallback(
    () =>
      requestAnimationFrame(() =>
        scrollerRef.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus({ preventScroll: true }),
      ),
    [],
  );

  const go = useCallback(
    (next: number) => {
      const current = stepRef.current;
      if (next === current) return;
      stepRef.current = next;
      if (next === STEP.time) setState(withFreshDates);
      setDir(next > current ? "fwd" : "back");
      setStep(next);
      setLeaving(true);
      const swap = () => {
        setView(next);
        setLeaving(false);
        scrollerRef.current?.scrollTo({ top: 0 });
        focusHeading();
      };
      if (prefersReducedMotion()) swap();
      else later(swap, LEAVE_MS);
    },
    [focusHeading, later],
  );

  const requestClose = useCallback(() => {
    if (closing) return;
    const finished = step === STEP_COUNT;
    const done = () => {
      setClosing(false);
      onClose();
      if (finished) {
        setState(initialState(department));
        stepRef.current = 1;
        setStep(1);
        setView(1);
        setDir("fwd");
      }
    };
    if (prefersReducedMotion()) {
      done();
      return;
    }
    setClosing(true);
    later(done, CLOSE_MS);
  }, [closing, department, later, onClose, step]);

  // While open: lock page scroll, make the page behind inert, manage focus.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const portal = scrollerRef.current;
    const inerted: Element[] = [];
    Array.from(document.body.children).forEach((el) => {
      if (portal && el.contains(portal)) return;
      if (el.hasAttribute("inert") || el.tagName === "SCRIPT") return;
      el.setAttribute("inert", "");
      inerted.push(el);
    });

    focusHeading();

    return () => {
      root.style.overflow = prevOverflow;
      inerted.forEach((el) => el.removeAttribute("inert"));
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, focusHeading]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && !e.defaultPrevented) {
      e.preventDefault();
      requestClose();
    }
  };

  if (!open || typeof document === "undefined") return null;

  const crumb = t.crumbs[step - 1];
  const stepProps: StepProps = { s: state, set, t, go, crumb: t.crumbs[view - 1] };

  return createPortal(
    <div
      ref={scrollerRef}
      className={styles.overlay}
      data-state={closing ? "closing" : "open"}
      data-booking-root=""
      role="dialog"
      aria-modal="true"
      aria-label={t.dialogLabel}
      lang={state.lang}
      onKeyDown={onKeyDown}
    >
      <div className={styles.page}>
        <div className={styles.bar}>
          <div className={styles.barInner}>
            <div className={styles.brand}>
              <img className={styles.emblem} src="/lander/maya-emblem.webp" alt="" width={45} height={52} />
              <p className={styles.wordmark} lang="en">
                <span className={styles.wordmarkTitle}>Maya Hospital</span>
                <span className={styles.wordmarkSub}>AND MULTI-SPECIALITY CENTRE</span>
              </p>
            </div>

            <p className={styles.crumb}>
              <span key={crumb} className={styles.crumbLabel}>
                {crumb}
              </span>
            </p>

            <button type="button" className={`${styles.exit} square-keep`} onClick={requestClose} aria-label={t.exitLabel}>
              <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div
            className={styles.track}
            role="progressbar"
            aria-label={t.progress(step, STEP_COUNT)}
            aria-valuemin={1}
            aria-valuemax={STEP_COUNT}
            aria-valuenow={step}
          >
            <div className={styles.fill} style={{ "--progress": `${(step / STEP_COUNT) * 100}%` } as CSSProperties} />
          </div>
        </div>

        <main className={styles.main}>
          <div className={styles.frame}>
            <div className={styles.column}>
              <div key={view} className={styles.stage} data-step={view} data-dir={dir} data-leaving={leaving || undefined}>
                {view === STEP.language && <StepLanguage {...stepProps} />}
                {view === STEP.department && <StepDepartment {...stepProps} />}
                {view === STEP.symptoms && <StepSymptoms {...stepProps} />}
                {view === STEP.time && <StepDateTime {...stepProps} />}
                {view === STEP.patient && <StepPatient {...stepProps} />}
                {view === STEP.review && <StepReview {...stepProps} />}
                {view === STEP.sent && <StepSent {...stepProps} onFinish={requestClose} />}
              </div>
            </div>
          </div>
        </main>

        <div className={styles.footer} role="contentinfo">
          <div className={styles.footerInner}>
            <p>{t.footerNote}</p>
            <p>{t.footerPreview}</p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
