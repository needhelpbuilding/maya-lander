import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import BookButton from "@/components/booking/BookButton";
import { tel } from "@/components/lander/content";
import shared from "@/components/lander/shared.module.css";
import ArticleLinks from "@/components/site/ArticleLinks";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import DoctorCard from "@/components/site/DoctorCard";
import SitePage from "@/components/site/SitePage";
import VisitCard from "@/components/site/VisitCard";
import styles from "@/components/site/site.module.css";
import { articlesFor } from "@/data/blog";
import { DEPARTMENT_COPY } from "@/data/departmentCopy";
import {
  DEPARTMENTS,
  HOSPITAL_INFO,
  getAllDepartmentSlugs,
  getDepartmentBySlug,
  getDoctorsByDepartment,
} from "@/data/hospitalData";
import { breadcrumbNode, clip, departmentNode, graph, hospitalNode, pageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Every real page is prerendered; any other address gets a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  // Include common aliases; their canonical link points at the main slug.
  return [...getAllDepartmentSlugs(), "gynecology", "obstetrics-gynaecology"].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const department = getDepartmentBySlug((await params).slug);
  if (!department) return { title: "Department not found | Maya Hospital" };
  return pageMetadata({
    title: DEPARTMENT_COPY[department.slug].title,
    description: clip(`${department.shortDesc} ${HOSPITAL_INFO.shortName}, Meerpur, Lakhimpur Kheri.`),
    path: `/departments/${department.slug}`,
    image: department.image,
    imageAlt: `${department.name} at ${HOSPITAL_INFO.shortName}, Meerpur`,
  });
}

export default async function DepartmentPage({ params }: PageProps) {
  const department = getDepartmentBySlug((await params).slug);
  if (!department) notFound();

  const copy = DEPARTMENT_COPY[department.slug];
  const doctors = getDoctorsByDepartment(department.slug);
  const articles = articlesFor(department.slug);
  const others = DEPARTMENTS.filter((d) => d.slug !== department.slug);
  const trail: [string, string][] = [
    ["Home", "/"],
    ["Departments", "/departments"],
    [department.name.replace(/ Department$/, ""), `/departments/${department.slug}`],
  ];

  return (
    <SitePage>
      <JsonLd data={graph(hospitalNode(), departmentNode(department), breadcrumbNode(trail))} />

      <div className={styles.hero}>
        <div className={shared.container}>
          <Breadcrumbs trail={trail} />
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.title}>{copy.heading}</h1>
              <p className={styles.hindi} lang="hi">
                {copy.hindi}
              </p>
              <p className={styles.lead}>{department.fullDesc}</p>
              <div className={styles.actions}>
                <BookButton department={department.slug} className={`${shared.button} ${shared.navy}`}>
                  Book an appointment
                </BookButton>
                <a href={tel(HOSPITAL_INFO.bookingPhone)} className={`${shared.button} ${shared.outlineAction}`}>
                  Call the booking desk
                </a>
              </div>
            </div>
            <VisitCard timing={department.timing} />
          </div>
        </div>
      </div>

      <section className={styles.section} aria-labelledby="treats">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="treats" className={styles.heading}>
            What we treat
          </h2>
          <ul className={styles.list}>
            {department.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="doctors">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="doctors" className={styles.heading}>
            {doctors.length > 1 ? "Your doctors" : "Your doctor"}
          </h2>
          <div className={doctors.length > 1 ? styles.doctors : undefined}>
            {doctors.map((d) => (
              <DoctorCard key={d.id} doctor={d} />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="questions">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="questions" className={styles.heading}>
            Before you come
          </h2>
          <div className={styles.faq}>
            <details open>
              <summary>Which days can I see the doctor?</summary>
              <p>{doctors.map((d) => `${d.name}: ${d.opdTimings}.`).join(" ")}</p>
            </details>
            <details>
              <summary>How do I get an appointment?</summary>
              <p>
                Send an enquiry on this page or call {HOSPITAL_INFO.bookingPhone}. Reception confirms your doctor, day
                and time. Please wait for that confirmation before you travel.
              </p>
            </details>
            <details>
              <summary>What should I bring?</summary>
              <p>
                Old reports and prescriptions, a list of the medicines you take now, and a photo ID. Try to arrive 15
                minutes early.
              </p>
            </details>
            <details>
              <summary>What if it is an emergency?</summary>
              <p>
                Do not wait for an appointment. Call {HOSPITAL_INFO.emergencyPhone} or come straight to the hospital.
                Emergency care is open 24 hours.
              </p>
            </details>
          </div>
        </div>
      </section>

      {articles.length > 0 && (
        <section className={styles.section} aria-labelledby="read">
          <div className={`${shared.container} ${styles.split}`}>
            <div>
              <h2 id="read" className={styles.heading}>
                Read about it first
              </h2>
              <p className={styles.headingNote}>Plain guides from Maya Wellness, our health blog.</p>
            </div>
            <ArticleLinks articles={articles} />
          </div>
        </section>
      )}

      <section className={styles.section} aria-labelledby="others">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="others" className={styles.heading}>
            Other departments
          </h2>
          <ul className={styles.articles}>
            {others.map((d) => (
              <li key={d.slug}>
                <Link href={`/departments/${d.slug}`}>
                  {DEPARTMENT_COPY[d.slug].heading}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookBand department={department.slug} />
    </SitePage>
  );
}
