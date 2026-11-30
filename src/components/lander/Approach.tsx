/* eslint-disable @next/next/no-img-element */
import styles from "./Approach.module.css";
import { ASSETS, PRINCIPLES } from "./content";

export default function Approach() {
  return (
    <section id="approach" className={styles.section} aria-labelledby="approach-title">
      <div className={styles.field}>
        <div className={styles.frame}>
          <img className={styles.ellipseTop} src={ASSETS.ellipseApproach} alt="" width={413} height={413} />
          <img className={styles.ellipseBottom} src={ASSETS.ellipseApproach} alt="" width={413} height={413} />

          <div className={styles.copy}>
            <h2 id="approach-title" className={styles.title}>
              Care that sees{" "}
              <br />
              the person in you.
            </h2>
            <p className={styles.lead}>
              Good care starts with listening. Feel informed,{" "}
              <br />
              supported and involved at every step.
            </p>

            <ol className={styles.principles}>
              {PRINCIPLES.map((p) => (
                <li key={p.n} className={styles.principle}>
                  <span className={styles.rule} aria-hidden="true" />
                  <span className={styles.number}>{p.n}</span>
                  <h3 className={styles.principleTitle}>{p.title}</h3>
                  <p className={styles.principleBody}>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <img
            className={styles.doctor}
            src={ASSETS.approachDoctor}
            alt="Smiling Maya Hospital doctor in a white coat with a stethoscope"
            width={418}
            height={523}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
