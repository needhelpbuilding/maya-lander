import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import BookButton from "@/components/booking/BookButton";
import { tel } from "@/components/lander/content";
import shared from "@/components/lander/shared.module.css";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import SitePage from "@/components/site/SitePage";
import VisitCard from "@/components/site/VisitCard";
import styles from "@/components/site/site.module.css";
import { DOCTORS, HOSPITAL_INFO } from "@/data/hospitalData";
import { breadcrumbNode, clip, graph, hospitalNode, pageMetadata } from "@/lib/seo";
import T from "@/i18n/T";

export const metadata: Metadata = pageMetadata({
  title: `Book a Doctor's Appointment | ${HOSPITAL_INFO.shortName}, Lakhimpur`,
  description: clip(
    `How to book at ${HOSPITAL_INFO.shortName}, Meerpur, Lakhimpur Kheri: send an enquiry, reception confirms your time. Doctor timings and what to bring.`,
  ),
  path: "/consultancy",
});

const TRAIL: [string, string][] = [
  ["Home", "/"],
  ["Book a visit", "/consultancy"],
];

export default function ConsultancyPage() {
  return (
    <SitePage>
      <JsonLd data={graph(hospitalNode(), breadcrumbNode(TRAIL))} />

      <div className={styles.hero}>
        <div className={shared.container}>
          <Breadcrumbs trail={TRAIL} />
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.title}><T>Book a visit</T></h1>
              <p className={styles.hindi} lang="hi">
                डॉक्टर से मिलने का समय लें
              </p>
              <p className={styles.lead}>
                <T>Send a short enquiry in English or Hindi. You pay at the hospital, not here.</T>
              </p>
              <div className={styles.actions}>
                <BookButton className={`${shared.button} ${shared.navy}`}><T>Start your enquiry</T></BookButton>
                <a href={tel(HOSPITAL_INFO.bookingPhone)} className={`${shared.button} ${shared.outlineAction}`}>
                  <T>Call the booking desk</T>
                </a>
              </div>
            </div>
            <VisitCard timing="Hospital open 24 hours. Doctor timings are below." />
          </div>
        </div>
      </div>

      <section className={styles.section} aria-labelledby="how">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="how" className={styles.heading}>
            <T>How booking works</T>
          </h2>
          <ol className={`${styles.list} ${styles.steps}`}>
            <li><T>Choose a department, or tell us you are not sure. Add the day and time you prefer.</T></li>
            <li><T>Reception gets your enquiry and checks the doctor’s free times.</T></li>
            <li><T>Reception confirms your doctor, day and time. Please wait for this before you travel.</T></li>
          </ol>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="timings">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="timings" className={styles.heading}>
            <T>Doctor timings</T>
          </h2>
          <table className={styles.timetable}>
            <thead>
              <tr>
                <th scope="col"><T>Doctor</T></th>
                <th scope="col"><T>Department</T></th>
                <th scope="col"><T>OPD</T></th>
              </tr>
            </thead>
            <tbody>
              {DOCTORS.map((d) => (
                <tr key={d.id}>
                  <th scope="row">
                    <Link href={`/doctors/${d.slug}`} className={styles.textLink}>
                      <T>{d.name}</T>
                    </Link>
                  </th>
                  <td><T>{d.department}</T></td>
                  <td><T>{d.opdTimings}</T></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="bring">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="bring" className={styles.heading}>
            <T>What to bring</T>
          </h2>
          <ul className={styles.list}>
            <li><T>Old reports, scans and prescriptions</T></li>
            <li><T>A list of the medicines you take now</T></li>
            <li><T>A photo ID, and your Ayushman Bharat or insurance card if you have one</T></li>
            <li><T>Someone to come with you, if you may need a procedure</T></li>
          </ul>
        </div>
      </section>

      <BookBand />
    </SitePage>
  );
}
