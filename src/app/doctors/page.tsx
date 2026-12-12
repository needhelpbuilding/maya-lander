import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import shared from "@/components/lander/shared.module.css";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import DoctorCard from "@/components/site/DoctorCard";
import SitePage from "@/components/site/SitePage";
import styles from "@/components/site/site.module.css";
import { DOCTORS, HOSPITAL_INFO } from "@/data/hospitalData";
import { breadcrumbNode, clip, graph, hospitalNode, listNode, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Doctors in Lakhimpur Kheri | ${HOSPITAL_INFO.shortName}, Meerpur`,
  description: clip(
    `Doctors at ${HOSPITAL_INFO.shortName}, Meerpur, Lakhimpur Kheri: qualifications, OPD days and timings, and how to book an appointment.`,
  ),
  path: "/doctors",
});

const TRAIL: [string, string][] = [
  ["Home", "/"],
  ["Doctors", "/doctors"],
];

export default function DoctorsPage() {
  return (
    <SitePage>
      <JsonLd
        data={graph(
          hospitalNode(),
          breadcrumbNode(TRAIL),
          listNode("/doctors", DOCTORS.map((d) => [d.name, `/doctors/${d.slug}`])),
        )}
      />
      <div className={styles.hero}>
        <div className={shared.container}>
          <Breadcrumbs trail={TRAIL} />
          <div style={{ marginTop: 44 }}>
            <h1 className={styles.title}>Our doctors</h1>
            <p className={styles.lead}>
              Some doctors sit every day, others visit on certain Sundays. Check the days below before you plan your
              visit.
            </p>
          </div>
        </div>
      </div>

      <section className={styles.section} aria-label="Doctors">
        <div className={`${shared.container} ${styles.doctors}`}>
          {DOCTORS.map((d) => (
            <DoctorCard key={d.id} doctor={d} level={2} />
          ))}
        </div>
      </section>

      <BookBand />
    </SitePage>
  );
}
