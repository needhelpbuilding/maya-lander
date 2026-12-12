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
              <h1 className={styles.title}>Book a visit</h1>
              <p className={styles.hindi} lang="hi">
                डॉक्टर से मिलने का समय लें
              </p>
              <p className={styles.lead}>
                Send a short enquiry in English or Hindi. You pay at the hospital, not here.
              </p>
              <div className={styles.actions}>
                <BookButton className={`${shared.button} ${shared.navy}`}>Start your enquiry</BookButton>
                <a href={tel(HOSPITAL_INFO.bookingPhone)} className={`${shared.button} ${shared.outlineAction}`}>
                  Call the booking desk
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
            How booking works
          </h2>
          <ol className={`${styles.list} ${styles.steps}`}>
            <li>Choose a department, or tell us you are not sure. Add the day and time you prefer.</li>
            <li>Reception gets your enquiry and checks the doctor’s free times.</li>
            <li>Reception confirms your doctor, day and time. Please wait for this before you travel.</li>
          </ol>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="timings">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="timings" className={styles.heading}>
            Doctor timings
          </h2>
          <table className={styles.timetable}>
            <thead>
              <tr>
                <th scope="col">Doctor</th>
                <th scope="col">Department</th>
                <th scope="col">OPD</th>
              </tr>
            </thead>
            <tbody>
              {DOCTORS.map((d) => (
                <tr key={d.id}>
                  <th scope="row">
                    <Link href={`/doctors/${d.slug}`} className={styles.textLink}>
                      {d.name}
                    </Link>
                  </th>
                  <td>{d.department}</td>
                  <td>{d.opdTimings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="bring">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="bring" className={styles.heading}>
            What to bring
          </h2>
          <ul className={styles.list}>
            <li>Old reports, scans and prescriptions</li>
            <li>A list of the medicines you take now</li>
            <li>A photo ID, and your Ayushman Bharat or insurance card if you have one</li>
            <li>Someone to come with you, if you may need a procedure</li>
          </ul>
        </div>
      </section>

      <BookBand />
    </SitePage>
  );
}
