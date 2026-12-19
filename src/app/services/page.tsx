/* eslint-disable @next/next/no-img-element */
import {
  Ambulance,
  Baby,
  BedDouble,
  Bone,
  Camera,
  Check,
  Clock,
  Ear,
  HeartHandshake,
  HeartPulse,
  Pill,
  Siren,
  Stethoscope,
  Thermometer,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import BookButton from "@/components/booking/BookButton";
import { DEPARTMENT_CARDS, PHONE, tel } from "@/components/lander/content";
import shared from "@/components/lander/shared.module.css";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import SitePage from "@/components/site/SitePage";
import site from "@/components/site/site.module.css";
import styles from "@/components/site/trust.module.css";
import { DEPARTMENT_COPY } from "@/data/departmentCopy";
import { getDepartmentBySlug, getDoctorsByDepartment, visitingHours } from "@/data/hospitalData";
import { FACILITIES, MORE_SERVICES, type FacilityId, type ServiceId } from "@/data/hospitalServices";
import { DEPARTMENT_TREATS, PAYMENT_METHODS } from "@/data/servicesPage";
import T from "@/i18n/T";
import { breadcrumbNode, clip, graph, hospitalNode, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services at Maya Hospital | Lakhimpur Kheri",
  description: clip(
    "All services at Maya Hospital, Meerpur, Lakhimpur Kheri: general surgery, delivery and women’s health, urology, brain and spine, piles and fistula, 24-hour emergency, free ambulance, ICU and NICU.",
  ),
  path: "/services",
});

const TRAIL: [string, string][] = [
  ["Home", "/"],
  ["Services", "/services"],
];

const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  laparoscopy: Camera,
  laser: Zap,
  infertility: HeartHandshake,
  bones: Bone,
  children: Baby,
  ent: Ear,
  longterm: HeartPulse,
  fever: Thermometer,
};

const FACILITY_ICONS: Record<FacilityId, LucideIcon> = {
  ambulance: Ambulance,
  icu: HeartPulse,
  pharmacy: Pill,
  rooms: BedDouble,
};

const TONES = ["cardiology", "neurology", "orthopaedics", "paediatrics", "general-medicine", "diagnostics"] as const;

/** Departments in the order of the home page cards. */
const BLOCKS = DEPARTMENT_CARDS.flatMap((card) => {
  const department = card.slug ? getDepartmentBySlug(card.slug) : undefined;
  if (!department || !card.slug) return [];
  return [{ card, department, copy: DEPARTMENT_COPY[card.slug], doctors: getDoctorsByDepartment(card.slug) }];
});

export default function ServicesPage() {
  return (
    <SitePage>
      <JsonLd data={graph(hospitalNode(), breadcrumbNode(TRAIL))} />

      <div className={site.hero}>
        <div className={shared.container}>
          <Breadcrumbs trail={TRAIL} />
          <div className={styles.heroGrid}>
            <div>
              <h1 className={site.title}>
                <T>Services at Maya Hospital</T>
              </h1>
              <p className={site.lead}>
                <T>Everything treated at Maya Hospital in Meerpur, Lakhimpur Kheri, one department at a time. Each one lists its doctor, OPD days and what is treated.</T>
              </p>
              <ul className={styles.jump} aria-label="Departments">
                {BLOCKS.map(({ card, copy }) => (
                  <li key={card.slug}>
                    <a href={`#${card.slug}`}>
                      <T>{copy?.heading ?? card.name}</T>
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#also">
                    <T>Also treated here</T>
                  </a>
                </li>
                <li>
                  <a href="#facilities">
                    <T>Facilities</T>
                  </a>
                </li>
              </ul>
            </div>
            <a className={styles.emergencyCard} href={tel(PHONE.emergency)}>
              <span className={styles.emergencyIcon}>
                <Siren size={28} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span>
                <span className={styles.emergencyTitle}>
                  <T>Emergency? Do not read, call us.</T>
                </span>
                <span className={styles.emergencyPhone}>{PHONE.emergency}</span>
                <span className={styles.emergencyNote}>
                  <T>Open 24 hours. The ambulance is free.</T>
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <section className={styles.section} aria-labelledby="departments-title">
        <div className={shared.container}>
          <h2 id="departments-title" className={styles.sectionTitle}>
            <T>Departments and what they treat</T>
          </h2>
          <p className={styles.sectionNote}>
            <T>Book with the department you need. If you are not sure which one, call reception and we will guide you.</T>
          </p>
          <ul className={styles.departments}>
            {BLOCKS.map(({ card, department, copy, doctors }) => (
              <li key={card.slug} id={card.slug ?? undefined} className={styles.department} data-tone={card.tone}>
                <div className={styles.departmentHead}>
                  <span className={styles.medallion} aria-hidden="true">
                    <span className={styles.art}>
                      {card.art.map((l) => (
                        <img key={l.src} src={l.src} alt="" width={l.w} height={l.h} style={{ left: l.x, top: l.y }} />
                      ))}
                    </span>
                  </span>
                  <h3 className={styles.departmentName}>
                    <T>{copy?.heading ?? card.name}</T>
                  </h3>
                  <ul className={styles.facts}>
                    {doctors.map((d) => (
                      <li key={d.slug}>
                        <Stethoscope size={20} strokeWidth={1.6} aria-hidden="true" />
                        <Link href={`/doctors/${d.slug}`}>
                          <T>{d.name}</T>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Clock size={20} strokeWidth={1.6} aria-hidden="true" />
                      <T>{visitingHours(department.timing)}</T>
                    </li>
                  </ul>
                  <div className={styles.departmentActions}>
                    <BookButton
                      department={card.slug ?? undefined}
                      about={card.name}
                      className={`${shared.button} ${shared.navy}`}
                    >
                      <T>Book a visit</T>
                    </BookButton>
                    <Link href={`/departments/${card.slug}`} className={`${shared.button} ${shared.white}`}>
                      <T>See details</T>
                    </Link>
                  </div>
                </div>
                <ul className={styles.treats} aria-label="What is treated">
                  {(DEPARTMENT_TREATS[card.slug ?? ""] ?? []).map((item) => (
                    <li key={item}>
                      <Check size={20} strokeWidth={2} aria-hidden="true" />
                      <T>{item}</T>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="also" className={`${styles.section} ${styles.washed}`} aria-labelledby="also-title">
        <div className={shared.container}>
          <h2 id="also-title" className={styles.sectionTitle}>
            <T>Also treated here</T>
          </h2>
          <p className={styles.sectionNote}>
            <T phone={<a href={tel(PHONE.booking)}>{PHONE.booking}</a>}>
              {"Call reception on {phone} to ask which day the doctor sits."}
            </T>
          </p>
          <ul className={`${styles.tiles} ${styles.four}`}>
            {MORE_SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[s.id];
              return (
                <li key={s.id} className={styles.tile} data-tone={TONES[i % TONES.length]}>
                  <span className={styles.tileIcon}>
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className={styles.tileTitle}>
                    {s.department ? (
                      <Link href={`/departments/${s.department}`}>
                        <T>{s.title}</T>
                      </Link>
                    ) : (
                      <T>{s.title}</T>
                    )}
                  </h3>
                  <p className={styles.tileText}>
                    <T>{s.text}</T>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="facilities" className={styles.section} aria-labelledby="facilities-title">
        <div className={shared.container}>
          <h2 id="facilities-title" className={styles.sectionTitle}>
            <T>Ready at any hour</T>
          </h2>
          <p className={styles.sectionNote}>
            <T>What the hospital has inside, so that families do not have to run around.</T>
          </p>
          <ul className={styles.tiles}>
            <li className={`${styles.tile} ${styles.wide}`} data-tone="cardiology">
              <span className={styles.tileIcon}>
                <Siren size={26} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className={styles.tileTitle}>
                <T>24-hour emergency</T>
              </h3>
              <p className={styles.tileText}>
                <T>Accidents, severe pain, trouble breathing or a delivery at night. Come straight in, no appointment needed.</T>
              </p>
            </li>
            {FACILITIES.map((f, i) => {
              const Icon = FACILITY_ICONS[f.id];
              return (
                <li key={f.id} className={styles.tile} data-tone={TONES[(i + 1) % TONES.length]}>
                  <span className={styles.tileIcon}>
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className={styles.tileTitle}>
                    <T>{f.title}</T>
                  </h3>
                  <p className={styles.tileText}>
                    <T>{f.text}</T>
                  </p>
                </li>
              );
            })}
          </ul>

          <h2 className={styles.sectionTitle} style={{ marginTop: 72 }}>
            <T>Ways to pay</T>
          </h2>
          <ul className={styles.payments}>
            {PAYMENT_METHODS.map((m) => (
              <li key={m}>
                <T>{m}</T>
              </li>
            ))}
          </ul>
          <div className={styles.center}>
            <Link href="/review" className={`${shared.button} ${shared.navy}`}>
              <T>Read patient reviews</T>
            </Link>
            <Link href="/patient-guide" className={`${shared.button} ${shared.white} ${styles.outlined}`}>
              <T>Read the patient guide</T>
            </Link>
          </div>
        </div>
      </section>

      <BookBand />
    </SitePage>
  );
}
