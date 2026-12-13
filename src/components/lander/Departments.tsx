/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import shared from "./shared.module.css";
import styles from "./Departments.module.css";
import { DEPARTMENT_COPY } from "@/data/departmentCopy";
import { DEPARTMENT_CARDS } from "./content";

const PROBLEMS = Object.entries(DEPARTMENT_COPY).flatMap(([slug, d]) => d.problems.map((name) => ({ name, href: `/departments/${slug}` })));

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

        <h3 className={styles.problemsTitle}>What do you need help with?</h3>
        <ul className={styles.problems}>
          {PROBLEMS.map((p) => (
            <li key={p.name}>
              <Link href={p.href} className={styles.problem}>
                {p.name}
              </Link>
            </li>
          ))}
        </ul>

        <ul className={styles.grid}>
          {DEPARTMENT_CARDS.map((dept) => {
            // "#book" must be a plain link: next/link changes the hash without the
            // hashchange event that opens the booking enquiry.
            const Card = dept.href.startsWith("#") ? "a" : Link;
            return (
            <li key={dept.href}>
              <Card
                href={dept.href}
                className={styles.card}
                data-tone={dept.tone}
                data-border={dept.tone === "neurology" ? "alt" : undefined}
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
                  {dept.linkText}&nbsp;&nbsp;<span className={styles.arrow}>→</span>
                </span>

                <span className={styles.medallion} aria-hidden="true" />
                <span
                  className={styles.art}
                  role="img"
                  aria-label={`Illustration: ${dept.artLabel}`}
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
              </Card>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
