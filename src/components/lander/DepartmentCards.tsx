/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import shared from "./shared.module.css";
import styles from "./DepartmentCards.module.css";
import BookButton from "@/components/booking/BookButton";
import { getDepartmentBySlug, visitingHours } from "@/data/hospitalData";
import { DEPARTMENT_CARDS } from "./content";

/**
 * What each department treats, when the doctor sits, and one tap to book.
 * The whole card opens the department page; "Not sure?" only opens the enquiry.
 */
export default function DepartmentCards() {
  return (
    <ul className={styles.grid}>
      {DEPARTMENT_CARDS.map(({ slug, name, blurb, tone, art }) => {
        const department = slug ? getDepartmentBySlug(slug) : undefined;
        return (
          <li key={name} className={styles.card} data-tone={tone}>
            <div className={styles.top}>
              <div>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.blurb}>{blurb}</p>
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
                <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                {visitingHours(department.timing)}
              </p>
            )}

            <div className={styles.actions}>
              <BookButton
                department={slug ?? undefined}
                label={slug ? `Book a visit: ${name}` : undefined}
                className={`${shared.button} ${shared.navy} ${styles.action}`}
              >
                {slug ? "Book a visit" : "Ask us"}
              </BookButton>
              {slug && (
                <Link
                  href={`/departments/${slug}`}
                  aria-label={`See details: ${name}`}
                  className={`${shared.button} ${shared.white} ${styles.action} ${styles.details}`}
                >
                  See details
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
