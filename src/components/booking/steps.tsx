"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import Select from "@/components/ui/Select";
import styles from "./BookingFlow.module.css";
import type { BookingCopy } from "./copy";
import {
  BOOKING_DEPARTMENTS,
  BOOKING_FEE,
  CONSULTATION_FEE,
  DURATIONS,
  FALLBACK_DEPARTMENT,
  GENDERS,
  SEVERITIES,
  TIME_SLOTS,
  TOTAL_FEE,
  dateParts,
  demoReference,
  formatTime,
  isValidAge,
  isValidEmail,
  isValidMobile,
  isValidUpi,
  maskMobile,
  monthLabel,
  type DepartmentKey,
  type Duration,
  type Gender,
  type Lang,
  type Severity,
} from "./data";

export interface BookingState {
  lang: Lang;
  langChosen: boolean;
  department: DepartmentKey | null;
  concern: string;
  duration: Duration | null;
  severity: Severity | null;
  dates: string[];
  date: string | null;
  time: string | null;
  forWhom: "self" | "other";
  name: string;
  age: string;
  gender: Gender | "";
  mobile: string;
  email: string;
  consent: boolean;
  upi: string;
  reference: string;
}

export interface StepProps {
  s: BookingState;
  set: (patch: Partial<BookingState>) => void;
  t: BookingCopy;
  go: (step: number) => void;
  /** Crumb text shown beside the step number on narrow screens. */
  crumb: string;
}

/* ---------- Small building blocks ---------- */

/** Props that stagger an element into view when its step mounts. */
const rv = (i: number) => ({ "data-reveal": "", style: { "--i": i } as CSSProperties });

const Arrow = ({ className }: { className?: string }) => (
  <span className={`${styles.arrow} ${className ?? ""}`} aria-hidden="true">
    →
  </span>
);

/** Explicit design line breaks that collapse into running text on phones. */
const Lines = ({ lines }: { lines: string[] }) => (
  <>
    {lines.map((line, i) => (
      <span key={i} className={styles.line}>
        {line}
        {i < lines.length - 1 ? " " : ""}
      </span>
    ))}
  </>
);

function StepIndex({ n, crumb }: { n: number; crumb: string }) {
  return (
    <span className={styles.index} aria-hidden="true">
      {String(n).padStart(2, "0")}
      {"  "}
      <Arrow />
      <span className={styles.indexCrumb}>{crumb}</span>
    </span>
  );
}

function Heading({ n, crumb, children, size, i = 0 }: { n: number; crumb: string; children: ReactNode; size?: "sm" | "md"; i?: number }) {
  return (
    <div className={styles.titleRow} {...rv(i)}>
      <StepIndex n={n} crumb={crumb} />
      <h2
        className={`${styles.title} ${size === "sm" ? styles.titleSm : size === "md" ? styles.titleMd : ""}`}
        data-step-heading=""
        tabIndex={-1}
      >
        {children}
      </h2>
    </div>
  );
}

function PrimaryButton({
  children,
  width,
  type = "button",
  onClick,
  busy,
  i,
}: {
  children: ReactNode;
  width: number;
  type?: "button" | "submit";
  onClick?: () => void;
  busy?: boolean;
  i: number;
}) {
  return (
    <button
      type={type}
      className={`${styles.primary} square-keep`}
      style={{ "--w": `${width}px`, "--i": i } as CSSProperties}
      data-reveal=""
      onClick={onClick}
      aria-busy={busy || undefined}
      data-busy={busy || undefined}
    >
      {children}
    </button>
  );
}

function Nav({
  t,
  onBack,
  i,
  children,
}: {
  t: BookingCopy;
  onBack: () => void;
  i: number;
  children: ReactNode;
}) {
  return (
    <div className={styles.nav}>
      <button type="button" className={`${styles.back} square-keep`} onClick={onBack} {...rv(i)}>
        <span className={styles.backArrow} aria-hidden="true">
          ←
        </span>{" "}
        {t.back}
      </button>
      {children}
    </div>
  );
}

function FieldError({ id, show, children }: { id: string; show: boolean; children: ReactNode }) {
  if (!show) return null;
  return (
    <p id={id} className={styles.error} role="alert">
      {children}
    </p>
  );
}

function focusFirstInvalid() {
  requestAnimationFrame(() => {
    document.querySelector<HTMLElement>("[data-booking-root] [aria-invalid='true']")?.focus();
  });
}

const deptOf = (s: BookingState) =>
  BOOKING_DEPARTMENTS.find((d) => d.key === (s.department ?? FALLBACK_DEPARTMENT)) ?? BOOKING_DEPARTMENTS[4];

/* ---------- 01 · Language & your concern ---------- */

export function StepConcern({ s, set, t, go, crumb }: StepProps) {
  const chooseLang = (lang: Lang) => {
    set({ lang, langChosen: true });
    // On small screens bring the next question into view once a language is picked.
    requestAnimationFrame(() => {
      const target = document.getElementById("booking-dept-title");
      if (target && target.getBoundingClientRect().top > window.innerHeight * 0.7) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const chooseDept = (key: DepartmentKey) => {
    set({ department: key });
    go(2);
  };

  return (
    <>
      <section className={styles.language} aria-labelledby="booking-lang-title">
        <h2 id="booking-lang-title" className={styles.langTitle} data-step-heading="" tabIndex={-1} {...rv(0)}>
          First, choose your language.
        </h2>
        <p id="booking-lang-lead" className={styles.langLead} {...rv(1)}>
          <span lang="hi">अपनी भाषा चुनें</span>
          {"  /  "}
          <span lang="en">Choose the language you’re comfortable with.</span>
        </p>
        <div className={styles.langGrid} role="radiogroup" aria-labelledby="booking-lang-title">
          <label className={`${styles.choice} ${styles.langCard} ${styles.langEn}`} lang="en" {...rv(2)}>
            <input
              className={styles.srInput}
              type="radio"
              name="booking-lang"
              value="en"
              checked={s.langChosen && s.lang === "en"}
              onChange={() => chooseLang("en")}
            />
            <span className={styles.langName}>English</span>
            <span className={styles.langGo}>
              Continue in English{"  "}
              <Arrow />
            </span>
          </label>
          <label className={`${styles.choice} ${styles.langCard} ${styles.langHi}`} lang="hi" {...rv(3)}>
            <input
              className={styles.srInput}
              type="radio"
              name="booking-lang"
              value="hi"
              checked={s.langChosen && s.lang === "hi"}
              onChange={() => chooseLang("hi")}
            />
            <span className={styles.langName}>हिंदी</span>
            <span className={styles.langGo}>
              हिंदी में आगे बढ़ें{"  "}
              <Arrow />
            </span>
          </label>
        </div>
      </section>

      <section className={styles.question} aria-labelledby="booking-dept-title">
        <div className={styles.titleRow} {...rv(4)}>
          <StepIndex n={1} crumb={crumb} />
          <h2 id="booking-dept-title" className={`${styles.title} ${styles.titleSm}`}>
            {t.deptTitle}
          </h2>
        </div>
        <p className={`${styles.lead} ${styles.leadLoose}`} {...rv(5)}>
          {t.deptLead}
        </p>

        <div className={styles.deptGrid}>
          {BOOKING_DEPARTMENTS.map((d, i) => (
            <button
              key={d.key}
              type="button"
              className={`${styles.choice} ${styles.dept} square-keep`}
              aria-pressed={s.department === d.key}
              onClick={() => chooseDept(d.key)}
              {...rv(6 + i)}
            >
              <span className={styles.deptIcon}>
                <img src={d.icon.src} alt="" width={d.icon.w} height={d.icon.h} />
              </span>
              <span className={styles.deptName}>{t.departments[d.key]}</span>
              <Arrow className={styles.deptArrow} />
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`${styles.textLink} ${styles.notSure} square-keep`}
          onClick={() => chooseDept(FALLBACK_DEPARTMENT)}
          {...rv(12)}
        >
          {t.notSure}
          {"  "}
          <Arrow />
        </button>

        <div className={styles.urgent} role="note" {...rv(13)}>
          <p className={styles.urgentTitle}>{t.urgentTitle}</p>
          <p className={styles.urgentBody}>
            <Lines lines={t.urgentBody} />
          </p>
        </div>
      </section>
    </>
  );
}

/* ---------- 02 · Your symptoms ---------- */

export function StepSymptoms({ s, set, t, go, crumb }: StepProps) {
  const [tried, setTried] = useState(false);
  const durationMissing = tried && !s.duration;
  const severityMissing = tried && !s.severity;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!s.duration || !s.severity) {
      setTried(true);
      focusFirstInvalid();
      return;
    }
    go(3);
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <Heading n={2} crumb={crumb} size="md">
        {t.concernTitle}
      </Heading>
      <p className={`${styles.lead} ${styles.leadTight}`} {...rv(1)}>
        {t.concernLead}
      </p>
      <p className={styles.deptTag} {...rv(2)}>
        {t.departments[deptOf(s).key]}
      </p>

      <label htmlFor="booking-concern" className={styles.question14} {...rv(3)}>
        {t.concernLabel}
      </label>
      <textarea
        id="booking-concern"
        className={styles.concern}
        value={s.concern}
        placeholder={t.concernPlaceholder}
        maxLength={600}
        onChange={(e) => set({ concern: e.target.value })}
        {...rv(4)}
      />

      <p id="booking-duration-label" className={`${styles.question14} ${styles.groupLabel}`} {...rv(5)}>
        {t.durationLabel}
      </p>
      <div
        className={styles.chips}
        role="radiogroup"
        aria-labelledby="booking-duration-label"
        aria-describedby={durationMissing ? "booking-duration-error" : undefined}
      >
        {DURATIONS.map((d, i) => (
          <label key={d} className={`${styles.choice} ${styles.chip}`} {...rv(6 + i)}>
            <input
              className={styles.srInput}
              type="radio"
              name="booking-duration"
              value={d}
              checked={s.duration === d}
              aria-invalid={durationMissing && i === 0 ? true : undefined}
              onChange={() => set({ duration: d })}
            />
            {t.durations[d]}
          </label>
        ))}
      </div>
      <FieldError id="booking-duration-error" show={durationMissing}>
        {t.errDuration}
      </FieldError>

      <p id="booking-severity-label" className={`${styles.question14} ${styles.groupLabelWide}`} {...rv(9)}>
        {t.severityLabel}
      </p>
      <div
        className={styles.chips}
        role="radiogroup"
        aria-labelledby="booking-severity-label"
        aria-describedby={severityMissing ? "booking-severity-error" : undefined}
      >
        {SEVERITIES.map((v, i) => (
          <label key={v} className={`${styles.choice} ${styles.chip}`} {...rv(10 + i)}>
            <input
              className={styles.srInput}
              type="radio"
              name="booking-severity"
              value={v}
              checked={s.severity === v}
              aria-invalid={severityMissing && !durationMissing && i === 0 ? true : undefined}
              onChange={() => set({ severity: v })}
            />
            {t.severities[v]}
          </label>
        ))}
      </div>
      <FieldError id="booking-severity-error" show={severityMissing}>
        {t.errSeverity}
      </FieldError>

      <p className={styles.selectedRow} aria-live="polite" {...rv(13)}>
        <span className={styles.selectedLabel}>{t.selected}</span>
        <span className={styles.selectedValue}>{s.duration ? t.durations[s.duration] : "—"}</span>
        <span className={styles.selectedValue}>{s.severity ? t.severities[s.severity] : "—"}</span>
      </p>

      <Nav t={t} onBack={() => go(1)} i={14}>
        <PrimaryButton type="submit" width={230} i={15}>
          {t.continue}
          {"  "}
          <Arrow />
        </PrimaryButton>
      </Nav>
    </form>
  );
}

/* ---------- 03 · Your specialist ---------- */

export function StepSpecialist({ s, t, go, crumb }: StepProps) {
  const dept = deptOf(s);
  return (
    <>
      <Heading n={3} crumb={crumb}>
        {t.specialistTitle}
      </Heading>
      <p className={styles.lead} {...rv(1)}>
        {t.specialistLead}
      </p>

      <div className={styles.careCard} {...rv(2)}>
        <p className={styles.careName}>{dept.doctor}</p>
        <p className={styles.careDept}>{t.departments[dept.key]}</p>
        <p className={styles.careLoc}>
          <span className={styles.lineKeep}>{t.inPerson}</span>
          <span className={styles.lineKeep}>{t.location}</span>
        </p>
        <p className={styles.careFee}>{t.feeLine(CONSULTATION_FEE)}</p>
      </div>

      <p className={styles.careNote} {...rv(3)}>
        <Lines lines={t.specialistNote} />
      </p>

      <Nav t={t} onBack={() => go(2)} i={4}>
        <PrimaryButton width={264} onClick={() => go(4)} i={5}>
          {t.chooseTime}
          {"  "}
          <Arrow />
        </PrimaryButton>
      </Nav>
    </>
  );
}

/* ---------- 04 · Date and time ---------- */

export function StepDateTime({ s, set, t, go, crumb }: StepProps) {
  const [tried, setTried] = useState(false);
  const timeMissing = tried && !s.time;
  const chosen = s.date ? dateParts(s.date, s.lang) : null;

  const next = () => {
    if (!s.date || !s.time) {
      setTried(true);
      focusFirstInvalid();
      return;
    }
    go(5);
  };

  return (
    <>
      <Heading n={4} crumb={crumb}>
        {t.timeTitle}
      </Heading>
      <p className={styles.lead} {...rv(1)}>
        {t.timeLead}
      </p>

      <p id="booking-month" className={styles.eyebrow} {...rv(2)}>
        {monthLabel(s.dates, s.lang)}
      </p>
      <div className={styles.dates} role="radiogroup" aria-labelledby="booking-month">
        {s.dates.map((iso, i) => {
          const p = dateParts(iso, s.lang);
          return (
            <label key={iso} className={`${styles.choice} ${styles.dateCard}`} {...rv(3 + i)}>
              <input
                className={styles.srInput}
                type="radio"
                name="booking-date"
                value={iso}
                checked={s.date === iso}
                aria-label={p.full}
                onChange={() => set({ date: iso })}
              />
              <span className={styles.dateDay} aria-hidden="true">
                {p.weekdayUpper}
              </span>
              <span className={styles.dateNum} aria-hidden="true">
                {p.dayMonth}
              </span>
            </label>
          );
        })}
      </div>

      <p id="booking-times" className={`${styles.eyebrow} ${styles.eyebrowTimes}`} {...rv(7)}>
        {t.availableTimes}
      </p>
      <div
        className={styles.times}
        role="radiogroup"
        aria-labelledby="booking-times"
        aria-describedby={timeMissing ? "booking-time-error" : undefined}
      >
        {TIME_SLOTS.map((slot, i) => (
          <label key={slot} className={`${styles.choice} ${styles.time}`} {...rv(8 + i)}>
            <input
              className={styles.srInput}
              type="radio"
              name="booking-time"
              value={slot}
              checked={s.time === slot}
              aria-invalid={timeMissing && i === 0 ? true : undefined}
              onChange={() => set({ time: slot })}
            />
            {formatTime(slot)}
          </label>
        ))}
      </div>
      <FieldError id="booking-time-error" show={timeMissing}>
        {t.errTime}
      </FieldError>

      <div className={styles.slot} aria-live="polite" {...rv(14)}>
        <span>{chosen?.full}</span>
        <span className={s.time ? undefined : styles.slotPrompt}>{s.time ? formatTime(s.time) : t.slotPrompt}</span>
      </div>
      <p className={styles.noteSm} {...rv(15)}>
        {t.timeNote}
      </p>

      <Nav t={t} onBack={() => go(3)} i={16}>
        <PrimaryButton width={232} onClick={next} i={17}>
          {t.continue}
          {"  "}
          <Arrow />
        </PrimaryButton>
      </Nav>
    </>
  );
}

/* ---------- 05 · Patient details ---------- */

export function StepPatient({ s, set, t, go, crumb }: StepProps) {
  const [tried, setTried] = useState(false);
  const errors = {
    name: s.name.trim().length < 2,
    age: !isValidAge(s.age),
    mobile: !isValidMobile(s.mobile),
    email: s.email.trim() !== "" && !isValidEmail(s.email.trim()),
    consent: !s.consent,
  };
  const show = (k: keyof typeof errors) => tried && errors[k];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (Object.values(errors).some(Boolean)) {
      setTried(true);
      focusFirstInvalid();
      return;
    }
    go(6);
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <Heading n={5} crumb={crumb}>
        {t.patientTitle}
      </Heading>
      <p className={styles.lead} {...rv(1)}>
        {t.patientLead}
      </p>

      <div className={styles.whom} role="radiogroup" aria-label={t.forWhomLabel} {...rv(2)}>
        {(["self", "other"] as const).map((v, i) => (
          <span key={v} className={styles.whomItem}>
            {i === 1 && (
              <span className={styles.whomSep} aria-hidden="true">
                /
              </span>
            )}
            <label className={styles.whomOption}>
              <input
                className={styles.srInput}
                type="radio"
                name="booking-for"
                value={v}
                checked={s.forWhom === v}
                onChange={() => set({ forWhom: v })}
              />
              {v === "self" ? t.myself : t.someoneElse}
              <span className={styles.whomTick} aria-hidden="true">
                ✓
              </span>
            </label>
          </span>
        ))}
      </div>

      <div {...rv(3)}>
        <label htmlFor="booking-name" className={styles.fieldLabel}>
          {t.nameLabel}
        </label>
        <div className={styles.field} data-invalid={show("name") || undefined}>
          <input
            id="booking-name"
            className={styles.input}
            value={s.name}
            placeholder={t.namePlaceholder}
            autoComplete="name"
            aria-invalid={show("name") || undefined}
            aria-describedby={show("name") ? "booking-name-error" : undefined}
            onChange={(e) => set({ name: e.target.value })}
          />
        </div>
        <FieldError id="booking-name-error" show={show("name")}>
          {t.errName}
        </FieldError>
      </div>

      <div className={styles.pair}>
        <div {...rv(4)}>
          <label htmlFor="booking-age" className={`${styles.fieldLabel} ${styles.fieldLabelSpaced}`}>
            {t.ageLabel}
          </label>
          <div className={`${styles.field} ${styles.fieldAge}`} data-invalid={show("age") || undefined}>
            <input
              id="booking-age"
              className={styles.input}
              style={s.age ? { width: `${s.age.length}ch`, flex: "none" } : undefined}
              value={s.age}
              placeholder={t.agePlaceholder}
              inputMode="numeric"
              maxLength={3}
              aria-invalid={show("age") || undefined}
              aria-describedby={show("age") ? "booking-age-error" : undefined}
              onChange={(e) => set({ age: e.target.value.replace(/\D/g, "").slice(0, 3) })}
            />
            {s.age && (
              <span className={styles.suffix} aria-hidden="true">
                {t.years}
              </span>
            )}
          </div>
          <FieldError id="booking-age-error" show={show("age")}>
            {t.errAge}
          </FieldError>
        </div>

        <div className={styles.raise} {...rv(5)}>
          <span id="booking-gender-label" className={`${styles.fieldLabel} ${styles.fieldLabelSpaced}`}>
            {t.genderLabel}
          </span>
          <div className={styles.selectWrap}>
            <Select<Gender>
              id="booking-gender"
              value={s.gender}
              placeholder={t.genderPlaceholder}
              options={GENDERS.map((g) => ({ value: g, label: t.genders[g] }))}
              onChange={(gender) => set({ gender })}
              triggerClassName={`${styles.field} ${styles.fieldSelect}`}
              aria-labelledby="booking-gender-label"
            />
          </div>
        </div>

        <div {...rv(6)}>
          <label htmlFor="booking-mobile" className={`${styles.fieldLabel} ${styles.fieldLabelSpaced}`}>
            {t.mobileLabel}
          </label>
          <div className={styles.field} data-invalid={show("mobile") || undefined}>
            <span className={styles.prefix} aria-hidden="true">
              +91
            </span>
            <input
              id="booking-mobile"
              className={styles.input}
              type="tel"
              value={s.mobile}
              placeholder={t.mobilePlaceholder}
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              aria-invalid={show("mobile") || undefined}
              aria-describedby={show("mobile") ? "booking-mobile-error" : undefined}
              onChange={(e) => set({ mobile: e.target.value.replace(/\D/g, "").slice(-10) })}
            />
          </div>
          <FieldError id="booking-mobile-error" show={show("mobile")}>
            {t.errMobile}
          </FieldError>
        </div>

        <div {...rv(7)}>
          <label htmlFor="booking-email" className={`${styles.fieldLabel} ${styles.fieldLabelSpaced}`}>
            {t.emailLabel}
          </label>
          <div className={styles.field} data-invalid={show("email") || undefined}>
            <input
              id="booking-email"
              className={styles.input}
              type="email"
              value={s.email}
              placeholder={t.emailPlaceholder}
              autoComplete="email"
              aria-invalid={show("email") || undefined}
              aria-describedby={show("email") ? "booking-email-error" : undefined}
              onChange={(e) => set({ email: e.target.value })}
            />
          </div>
          <FieldError id="booking-email-error" show={show("email")}>
            {t.errEmail}
          </FieldError>
        </div>
      </div>

      <label className={styles.consent} {...rv(8)}>
        <input
          className={styles.srInput}
          type="checkbox"
          checked={s.consent}
          aria-invalid={show("consent") || undefined}
          aria-describedby={show("consent") ? "booking-consent-error" : undefined}
          onChange={(e) => set({ consent: e.target.checked })}
        />
        <span className={styles.consentBox} aria-hidden="true">
          <span className={styles.consentTick}>✓</span>
        </span>
        <span>{t.consent}</span>
      </label>
      <FieldError id="booking-consent-error" show={show("consent")}>
        {t.errConsent}
      </FieldError>
      <p className={`${styles.noteSm} ${styles.patientNote}`} {...rv(9)}>
        {t.patientNote}
      </p>

      <Nav t={t} onBack={() => go(4)} i={10}>
        <PrimaryButton type="submit" width={320} i={11}>
          {t.reviewCta}
          {"  "}
          <Arrow />
        </PrimaryButton>
      </Nav>
    </form>
  );
}

/* ---------- 06 · Review ---------- */

function patientLine(s: BookingState, t: BookingCopy) {
  const parts = [s.name.trim(), `${s.age} ${t.years}`];
  if (s.gender && s.gender !== "na") parts.push(t.genders[s.gender]);
  return parts.join(" · ");
}

/** A short label for the concern so the masked mobile number stays visible. */
function concernSummary(s: BookingState, t: BookingCopy) {
  const text = s.concern.trim().replace(/\s+/g, " ");
  if (!text) return t.noConcern;
  if (text.length <= 34) return text;
  const cut = text.slice(0, 34);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 16 ? cut.lastIndexOf(" ") : 34).replace(/[,.;:]$/, "")}…`;
}

export function StepReview({ s, t, go, crumb }: StepProps) {
  const dept = deptOf(s);
  const when = s.date ? dateParts(s.date, s.lang).full : "";
  return (
    <>
      <Heading n={6} crumb={crumb}>
        {t.reviewTitle}
      </Heading>
      <p className={styles.lead} {...rv(1)}>
        {t.reviewLead}
      </p>

      <div className={styles.summary} {...rv(2)}>
        <div className={styles.summaryHead}>
          <p className={styles.cardEyebrow}>{t.yourVisit}</p>
          <button type="button" className={`${styles.textLink} ${styles.editLink} square-keep`} onClick={() => go(4)}>
            {t.editTime}
          </button>
        </div>
        <p className={styles.summaryName}>{dept.doctor}</p>
        <p className={styles.summaryDept}>{t.departments[dept.key]}</p>
        <p className={`${styles.when} ${styles.whenReview}`}>
          <span>{when}</span>
          <span>{s.time ? formatTime(s.time) : ""}</span>
        </p>
        <p className={styles.summaryPlace}>{t.reviewPlace}</p>
      </div>

      <div className={styles.split}>
        <div className={styles.patientCard} {...rv(3)}>
          <p className={styles.patientName}>{patientLine(s, t)}</p>
          <p className={styles.patientMeta}>
            {concernSummary(s, t)} · <span className={styles.nowrap}>{maskMobile(s.mobile)}</span>
          </p>
          <p className={styles.patientChoice}>
            <span>{s.duration ? t.durations[s.duration] : "—"}</span>
            <span>{s.severity ? t.severities[s.severity] : "—"}</span>
          </p>
          <button type="button" className={`${styles.textLink} ${styles.editSmall} square-keep`} onClick={() => go(5)}>
            {t.editPatient}
            {"  "}
            <Arrow />
          </button>
        </div>

        <div className={styles.feeCard} {...rv(4)}>
          <dl className={styles.feeLines}>
            <dt>{t.consultation}</dt>
            <dd>₹{CONSULTATION_FEE}</dd>
            <dt>{t.bookingFee}</dt>
            <dd>₹{BOOKING_FEE}</dd>
          </dl>
          <p className={styles.feeTotal}>
            <span>{t.totalToPay}</span>
            <span>₹{TOTAL_FEE}</span>
          </p>
        </div>
      </div>

      <p className={`${styles.noteSm} ${styles.reviewNote}`} {...rv(5)}>
        {t.reviewNote}
      </p>

      <Nav t={t} onBack={() => go(5)} i={6}>
        <PrimaryButton width={322} onClick={() => go(7)} i={7}>
          {t.toPayment}
          {"  "}
          <Arrow />
        </PrimaryButton>
      </Nav>
    </>
  );
}

/* ---------- 07 · Payment ---------- */

export function StepPayment({ s, set, t, go, crumb }: StepProps) {
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const invalid = tried && !isValidUpi(s.upi);
  const dept = deptOf(s);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!isValidUpi(s.upi)) {
      setTried(true);
      focusFirstInvalid();
      return;
    }
    setBusy(true);
    // Demo only: nothing is charged. Pause briefly so the hand-off feels deliberate.
    window.setTimeout(() => {
      set({ reference: demoReference() });
      go(8);
    }, 1100);
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <Heading n={7} crumb={crumb}>
        {t.payTitle}
      </Heading>
      <p className={styles.lead} {...rv(1)}>
        {t.payLead}
      </p>

      <div className={styles.payGrid}>
        <div className={styles.payCard} {...rv(2)}>
          <p className={styles.cardEyebrow}>{t.paymentMethod}</p>
          <p className={styles.method}>
            <span aria-hidden="true">◉{"  "}</span>
            {t.payUpi}
          </p>
          <p className={styles.methodHint}>{t.upiHint}</p>
          <label htmlFor="booking-upi" className={`${styles.fieldLabel} ${styles.upiLabel}`}>
            {t.upiLabel}
          </label>
          <div className={`${styles.field} ${styles.fieldUpi}`} data-invalid={invalid || undefined}>
            <input
              id="booking-upi"
              className={styles.input}
              value={s.upi}
              placeholder={t.upiPlaceholder}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? "booking-upi-error" : undefined}
              onChange={(e) => set({ upi: e.target.value })}
            />
          </div>
          <FieldError id="booking-upi-error" show={invalid}>
            {t.errUpi}
          </FieldError>
          <p className={`${styles.noteSm} ${styles.upiNote}`}>{t.upiNote}</p>
          <p className={styles.upiSafety}>
            <Lines lines={t.upiSafety} />
          </p>
        </div>

        <div className={styles.amountCard} {...rv(3)}>
          <p className={styles.cardEyebrow}>{t.yourAppointment}</p>
          <p className={styles.amountDept}>{t.departments[dept.key]}</p>
          <p className={styles.amountWhen}>{s.date ? dateParts(s.date, s.lang).full : ""}</p>
          <p className={`${styles.amountWhen} ${styles.amountTime}`}>{s.time ? formatTime(s.time) : ""}</p>
          <dl className={`${styles.feeLines} ${styles.amountLines}`}>
            <dt>{t.consultation}</dt>
            <dd>₹{CONSULTATION_FEE}</dd>
            <dt>{t.bookingFee}</dt>
            <dd>₹{BOOKING_FEE}</dd>
          </dl>
          <div className={styles.divider} />
          <p className={styles.amountTotal}>
            <span>{t.total}</span>
            <span className={styles.amountFigure}>₹{TOTAL_FEE}</span>
          </p>
          <p className={styles.amountNote}>{t.amountNote}</p>
        </div>
      </div>

      <p className={styles.terms} {...rv(4)}>
        <Lines lines={t.terms} />
      </p>

      <Nav t={t} onBack={() => go(6)} i={5}>
        <PrimaryButton type="submit" width={322} busy={busy} i={6}>
          {busy ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              {t.processing}
            </>
          ) : (
            <>
              {t.pay(TOTAL_FEE)}
              {"  "}
              <Arrow />
            </>
          )}
        </PrimaryButton>
      </Nav>
    </form>
  );
}

/* ---------- 08 · Confirmed ---------- */

export function StepConfirmed({ s, t, crumb, onFinish }: StepProps & { onFinish: () => void }) {
  const dept = deptOf(s);
  const first = s.name.trim().split(/\s+/)[0] || s.name.trim();
  return (
    <>
      <div className={styles.titleRow} {...rv(0)}>
        <StepIndex n={8} crumb={crumb} />
        <div className={styles.success} aria-hidden="true">
          <span className={styles.successTick}>✓</span>
        </div>
      </div>
      <h2 className={`${styles.title} ${styles.confirmedTitle}`} data-step-heading="" tabIndex={-1} {...rv(1)}>
        {t.confirmedTitle}
      </h2>
      <p className={`${styles.lead} ${styles.leadTight}`} {...rv(2)}>
        {t.confirmedLead(first, s.forWhom === "self")}
      </p>

      <div className={styles.confirmCard} {...rv(3)}>
        <p className={styles.cardEyebrow}>{t.bookingRef(s.reference)}</p>
        <p className={styles.confirmName}>{dept.doctor}</p>
        <p className={styles.summaryDept}>{t.departments[dept.key]}</p>
        <p className={`${styles.when} ${styles.whenConfirm}`}>
          <span>{s.date ? dateParts(s.date, s.lang).full : ""}</span>
          <span>{s.time ? formatTime(s.time) : ""}</span>
        </p>
        <p className={styles.confirmFoot}>
          <span>{t.confirmedPlace}</span>
          <span>{t.demoPaid(TOTAL_FEE)}</span>
        </p>
      </div>

      <h3 className={styles.beforeTitle} {...rv(4)}>
        {t.beforeVisit}
      </h3>
      <p className={styles.beforeBody} {...rv(5)}>
        <Lines lines={t.beforeVisitBody} />
      </p>

      <div className={styles.homeRow}>
        <PrimaryButton width={340} onClick={onFinish} i={6}>
          {t.backHome}
          {"  "}
          <Arrow />
        </PrimaryButton>
      </div>
    </>
  );
}
