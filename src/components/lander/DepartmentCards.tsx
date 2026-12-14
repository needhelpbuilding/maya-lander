"use client";
/* eslint-disable @next/next/no-img-element */
import { Clock } from "lucide-react";
import Link from "next/link";
import shared from "./shared.module.css";
import styles from "./DepartmentCards.module.css";
import BookButton from "@/components/booking/BookButton";
import { getDepartmentBySlug, visitingHours } from "@/data/hospitalData";
import { DEPARTMENT_CARDS } from "./content";
import T, { useT } from "@/i18n/T";

/**
 * What each department treats, when the doctor sits, and one tap to book.
 * The whole card opens the department page; "Not sure?" only opens the enquiry.
 */
export default function DepartmentCards() {
  const t = useT();
  return (
    <ul className={styles.grid}>
      {DEPARTMENT_CARDS.map(({ slug, name, blurb, tone, art }) => {
        const department = slug ? getDepartmentBySlug(slug) : undefined;
        return (
          <li key={name} className={styles.card} data-tone={tone}>
            <div className={styles.top}>
              <div>
                <h3 className={styles.name}><T>{name}</T></h3>
                <p className={styles.blurb}><T>{blurb}</T></p>
              </div>
              <span className={styles.medallion} aria-hidden="true">
                <span className={styles.art}>
                  {art.map((l) => (
                    <img key={l.src} src={l.src} alt="" width={l.w} height={l.h} style={{ left: l.x, top: l.y }} />
                  ))}
                </span>
              </span>
            </div>

            {department && (
              <p className={styles.hours}>
                <Clock size={20} aria-hidden="true" />
                <T>{visitingHours(department.timing)}</T>
              </p>
            )}

            <div className={styles.actions}>
              <BookButton
                department={slug ?? undefined}
                about={slug ? name : undefined}
                className={`${shared.button} ${shared.navy} ${styles.action}`}
              >
                <T>{slug ? "Book a visit" : "Ask us"}</T>
              </BookButton>
              {slug && (
                <Link
                  href={`/departments/${slug}`}
                  aria-label={`${t("See details")}: ${t(name)}`}
                  className={`${shared.button} ${shared.white} ${styles.action} ${styles.details}`}
                >
                  <T>See details</T>
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
