/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import styles from "./Doctors.module.css";
import { ASSETS, DOCTOR_SPOTLIGHTS } from "./content";

export default function Doctors() {
  return (
    <section id="doctors" className={styles.section} aria-label="Our doctors">
      <ul className={styles.list}>
        {DOCTOR_SPOTLIGHTS.map((doc, i) => (
          <li
            key={doc.photo}
            className={styles.row}
            style={
              {
                "--photo-h": `${doc.photoH}px`,
                "--row-h": `${doc.rowH}px`,
                "--gap-before": `${doc.gapBefore}px`,
                "--photo-left": `${doc.photoLeft}px`,
                "--card-left": `${doc.cardLeft}px`,
              } as React.CSSProperties
            }
          >
            <Link href="/doctors" className={styles.card}>
              <img className={styles.ellipse} src={ASSETS.ellipseDoctor} alt="" width={413} height={413} />
              <h3 className={styles.name}>{doc.name}</h3>
              <p className={styles.department}>{doc.department}</p>
              <p className={styles.qualification}>{doc.qualification}</p>
              <p className={styles.experience}>{doc.experience}</p>
            </Link>
            <img
              className={styles.photo}
              src={doc.photo}
              alt={`Portrait of ${doc.name}`}
              width={368}
              height={doc.photoH}
              loading={i === 0 ? "eager" : "lazy"}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
