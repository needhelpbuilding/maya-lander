/* eslint-disable @next/next/no-img-element */
import shared from "./shared.module.css";
import styles from "./PatientStories.module.css";
import { ASSETS, PATIENT_STORIES } from "./content";

export default function PatientStories() {
  return (
    <section id="patient-stories" className={styles.section} aria-labelledby="stories-title">
      <div className={shared.container}>
        <p className={styles.eyebrow}>PATIENT VOICES</p>
        <h2 id="stories-title" className={styles.title}>
          Feeling heard makes a difference.
        </h2>
        <p className={styles.subtitle}>Illustrative patient stories • Sample copy for design preview</p>

        <div className={styles.grid}>
          <figure className={styles.figure}>
            <img
              className={styles.image}
              src={ASSETS.patientConversation}
              alt="A doctor listening to a patient during a consultation"
              width={928}
              height={1152}
              loading="lazy"
            />
            <figcaption className={styles.caption}>Illustrative care image</figcaption>
          </figure>

          {PATIENT_STORIES.map((quote) => (
            <blockquote key={quote} className={styles.card}>
              <div className={styles.cardHead}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>
                <span className={styles.sample}>SAMPLE</span>
              </div>
              <p className={styles.quote}>{quote}</p>
              <p className={styles.attribution}>A patient’s perspective</p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
