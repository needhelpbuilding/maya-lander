/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import BookButton from "@/components/booking/BookButton";
import { BOOKING_DEPARTMENTS } from "@/components/booking/data";
import shared from "@/components/lander/shared.module.css";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import SitePage from "@/components/site/SitePage";
import styles from "@/components/site/site.module.css";
import { DEPARTMENT_COPY } from "@/data/departmentCopy";
import { DEPARTMENTS, HOSPITAL_INFO, visitingHours } from "@/data/hospitalData";
import { DEPARTMENTS_DESCRIPTION, breadcrumbNode, graph, hospitalNode, listNode, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Hospital Departments in Lakhimpur Kheri | ${HOSPITAL_INFO.shortName}`,
  description: DEPARTMENTS_DESCRIPTION,
  path: "/departments",
});

const TRAIL: [string, string][] = [
  ["Home", "/"],
  ["Departments", "/departments"],
];

export default function DepartmentsPage() {
  return (
    <SitePage>
      <JsonLd
        data={graph(
          hospitalNode(),
          breadcrumbNode(TRAIL),
          listNode("/departments", DEPARTMENTS.map((d) => [d.name, `/departments/${d.slug}`])),
        )}
      />
      <div className={styles.hero}>
        <div className={shared.container}>
          <Breadcrumbs trail={TRAIL} />
          <div style={{ marginTop: 44 }}>
            <h1 className={styles.title}>Our departments</h1>
            <p className={styles.lead}>
              Five departments in Meerpur, Lakhimpur Kheri. Open one to see what it treats, who the doctor is and which
              days they sit.
            </p>
          </div>
        </div>
      </div>

      <section className={styles.section} aria-label="Departments">
        <div className={shared.container}>
          <ul className={styles.departments}>
            {DEPARTMENTS.map((d) => {
              const icon = BOOKING_DEPARTMENTS.find((b) => b.key === d.slug)?.icon;
              return (
                <li key={d.slug}>
                  <span className={styles.departmentIcon}>
                    {icon && <img src={icon.src} alt="" width={30} height={30} />}
                  </span>
                  <div>
                    <h2 className={styles.departmentName}>
                      <Link href={`/departments/${d.slug}`}>{DEPARTMENT_COPY[d.slug].heading}</Link>
                    </h2>
                    <p className={styles.departmentText}>{d.shortDesc}</p>
                  </div>
                  <p className={styles.departmentTiming}>
                    {visitingHours(d.timing)}
                    <br />
                    {d.timing.match(/\((.*)\)$/)?.[1]}
                  </p>
                  <BookButton
                    department={d.slug}
                    label={`Book a visit: ${DEPARTMENT_COPY[d.slug].heading}`}
                    className={`${shared.button} ${shared.navy} ${styles.departmentBook}`}
                  >
                    Book a visit
                  </BookButton>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <BookBand />
    </SitePage>
  );
}
