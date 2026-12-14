"use client";
/* eslint-disable @next/next/no-img-element */
import styles from "./Approach.module.css";
import { ASSETS, PRINCIPLES } from "./content";
import T, { useT } from "@/i18n/T";

export default function Approach() {
  const t = useT();
  return (
    <section id="approach" className={styles.section} aria-labelledby="approach-title">
      <div className={styles.field}>
        <div className={styles.frame}>
          <img className={styles.ellipseTop} src={ASSETS.ellipseApproach} alt="" width={413} height={413} />
          <img className={styles.ellipseBottom} src={ASSETS.ellipseApproach} alt="" width={413} height={413} />

          <div className={styles.copy}>
            <h2 id="approach-title" className={styles.title}>
              <T>{"Care that sees\nthe person in you."}</T>
            </h2>
            <p className={styles.lead}>
              <T>{"Good care starts with listening. Feel informed,\nsupported and involved at every step."}</T>
            </p>

            <ol className={styles.principles}>
              {PRINCIPLES.map((p) => (
                <li key={p.n} className={styles.principle}>
                  <span className={styles.rule} aria-hidden="true" />
                  <span className={styles.number}>{p.n}</span>
                  <h3 className={styles.principleTitle}><T>{p.title}</T></h3>
                  <p className={styles.principleBody}><T>{p.body}</T></p>
                </li>
              ))}
            </ol>
          </div>

          <img
            className={styles.doctor}
            src={ASSETS.approachDoctor}
            alt={t("Smiling Maya Hospital doctor in a white coat with a stethoscope")}
            width={418}
            height={523}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
