/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import shared from "./shared.module.css";
import styles from "./Departments.module.css";
import { DEPARTMENT_CARDS } from "./content";

export default function Departments() {
  return (
    <section id="departments" className={styles.section} aria-labelledby="departments-title">
      <div className={shared.container}>
        <h2 id="departments-title" className={styles.title}>
          Browse Our Departments
        </h2>
        <p className={styles.subtitle}>
          Specialist care for every stage of life, all under one roof in Lakhimpur Kheri.
        </p>

        <ul className={styles.grid}>
          {DEPARTMENT_CARDS.map((dept) => (
            <li key={dept.key}>
              <Link
                href="/departments"
                className={styles.card}
                data-dept={dept.key}
                data-border={dept.borderAlt ? "alt" : undefined}
              >
                <img
                  className={styles.icon}
                  src={dept.icon.src}
                  alt=""
                  width={dept.icon.w}
                  height={dept.icon.h}
                />
                <h3 className={styles.cardTitle}>{dept.name}</h3>
                <p className={styles.cardBlurb}>{dept.blurb}</p>
                <span className={styles.cardLink} data-tone={dept.linkColor}>
                  Explore department&nbsp;&nbsp;<span className={styles.arrow}>→</span>
                </span>

                <span className={styles.medallion} aria-hidden="true" />
                <span
                  className={styles.art}
                  role="img"
                  aria-label={`${dept.name} illustration: ${dept.artLabel}`}
                >
                  {dept.art.map((l) => (
                    <img
                      key={l.src}
                      src={l.src}
                      alt=""
                      width={l.w}
                      height={l.h}
                      style={{ left: l.x, top: l.y }}
                    />
                  ))}
                </span>
                <span className={styles.arrowDot} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
