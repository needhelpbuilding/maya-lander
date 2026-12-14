import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import BookButton from "@/components/booking/BookButton";
import { tel } from "@/components/lander/content";
import shared from "@/components/lander/shared.module.css";
import ArticleLinks from "@/components/site/ArticleLinks";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import SitePage from "@/components/site/SitePage";
import VisitCard from "@/components/site/VisitCard";
import styles from "@/components/site/site.module.css";
import { articlesFor } from "@/data/blog";
import { HOSPITAL_INFO, getAllDoctorSlugs, getDepartmentBySlug, getDoctorBySlug } from "@/data/hospitalData";
import { breadcrumbNode, clip, doctorNode, graph, hospitalNode, pageMetadata } from "@/lib/seo";
import T from "@/i18n/T";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Every real page is prerendered; any other address gets a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  // dr-rajiv-singh is an alias; its canonical link points at the main slug.
  return [...getAllDoctorSlugs(), "dr-rajiv-singh"].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const doctor = getDoctorBySlug((await params).slug);
  if (!doctor) return { title: "Doctor not found | Maya Hospital" };
  return pageMetadata({
    title: `${doctor.name}, ${doctor.department} | ${HOSPITAL_INFO.shortName}`,
    description: clip(
      `${doctor.name} (${doctor.shortDegrees || doctor.degrees}) at ${HOSPITAL_INFO.shortName}, Meerpur, Lakhimpur Kheri. OPD: ${doctor.opdTimings}. Book an appointment.`,
    ),
    path: `/doctors/${doctor.slug}`,
    image: doctor.image,
    imageAlt: doctor.name,
  });
}

export default async function DoctorPage({ params }: PageProps) {
  const doctor = getDoctorBySlug((await params).slug);
  if (!doctor) notFound();

  const department = getDepartmentBySlug(doctor.departmentSlug);
  const articles = articlesFor(doctor.departmentSlug);
  const trail: [string, string][] = [
    ["Home", "/"],
    ["Doctors", "/doctors"],
    [doctor.name, `/doctors/${doctor.slug}`],
  ];

  return (
    <SitePage>
      <JsonLd data={graph(hospitalNode(), doctorNode(doctor), breadcrumbNode(trail))} />

      <div className={styles.hero}>
        <div className={shared.container}>
          <Breadcrumbs trail={trail} />
          <div className={styles.portraitGrid}>
            <Image
              className={styles.portrait}
              src={doctor.image}
              alt={`Photo of ${doctor.name}`}
              width={1080}
              height={1350}
              sizes="(max-width: 640px) 240px, 360px"
              preload
            />
            <div>
              <h1 className={styles.title}><T>{doctor.name}</T></h1>
              <p className={styles.role}><T>{doctor.designation}</T></p>
              <p className={styles.lead}>
                {doctor.degrees}. <T>{doctor.experience}</T>.
              </p>
              <div className={styles.actions}>
                <BookButton department={doctor.departmentSlug} className={`${shared.button} ${shared.navy}`}>
                  <T>Book an appointment</T>
                </BookButton>
                <a href={tel(HOSPITAL_INFO.bookingPhone)} className={`${shared.button} ${shared.outlineAction}`}>
                  <T>Call the booking desk</T>
                </a>
              </div>
              <VisitCard timing={doctor.opdTimings} />
            </div>
          </div>
        </div>
      </div>

      <section className={styles.section} aria-labelledby="about">
        <div className={`${shared.container} ${styles.split}`}>
          <h2 id="about" className={styles.heading}>
            <T>About the doctor</T>
          </h2>
          <p className={styles.prose}><T>{doctor.about}</T></p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="treats">
        <div className={`${shared.container} ${styles.split}`}>
          <div>
            <h2 id="treats" className={styles.heading}>
              <T>What they treat</T>
            </h2>
            {department && (
              <p className={styles.headingNote}>
                <T
                  department={
                    <Link href={`/departments/${department.slug}`} className={styles.textLink}>
                      <T>{department.name.replace(/ Department$/, "")}</T>
                    </Link>
                  }
                >
                  {"Part of the {department} department."}
                </T>
              </p>
            )}
          </div>
          <ul className={styles.list}>
            {doctor.services.map((s) => (
              <li key={s}><T>{s}</T></li>
            ))}
          </ul>
        </div>
      </section>

      {articles.length > 0 && (
        <section className={styles.section} aria-labelledby="read">
          <div className={`${shared.container} ${styles.split}`}>
            <div>
              <h2 id="read" className={styles.heading}>
                <T>Read about it first</T>
              </h2>
              <p className={styles.headingNote}><T>Plain guides from Maya Wellness, our health blog.</T></p>
            </div>
            <ArticleLinks articles={articles.slice(0, 6)} />
          </div>
        </section>
      )}

      <BookBand department={doctor.departmentSlug} />
    </SitePage>
  );
}
