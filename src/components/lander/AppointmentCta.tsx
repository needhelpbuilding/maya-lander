"use client";
/* eslint-disable @next/next/no-img-element */
import shared from "./shared.module.css";
import styles from "./AppointmentCta.module.css";
import RatingStars from "./RatingStars";
import HospitalMap from "./HospitalMap";
import { ASSETS, PHONE, tel } from "./content";
import T, { useT } from "@/i18n/T";

export default function AppointmentCta({ onBook }: { onBook: () => void }) {
  const t = useT();
  return (
    <section id="contact" className={styles.section} aria-labelledby="cta-title">
      <div className={`${shared.container} ${styles.inner}`}>
        <div id="patient-guide" className={styles.band}>
          <div className={styles.bandCopy}>
            <h2 id="cta-title" className={styles.title}>
              <T>{"Let’s find the right\ncare for you."}</T>
            </h2>
            <p className={styles.lead}><T>Begin with a conversation. We’re here to help you move forward.</T></p>
          </div>
          <img className={styles.bandArt} src={ASSETS.careBandArt} alt="" width={240} height={180} loading="lazy" />
          <div className={styles.bandAction}>
            <button
              type="button"
              className={`${shared.button} ${shared.white} ${styles.bandButton} square-keep`}
              onClick={onBook}
            >
              <T>Book an appointment</T>
            </button>
            <a className={`${shared.button} ${shared.outlineWhite} ${styles.bandButton}`} href={tel(PHONE.booking)}>
              <T phone={PHONE.booking}>{"Call {phone}"}</T>
            </a>
            <p className={styles.bandNote}><T>For you. For your family. For better health.</T></p>
          </div>
        </div>

        <div className={styles.contactCard}>
          <div className={styles.place}>
            <div className={styles.facade}>
              <img
                src={ASSETS.facade}
                alt={t("Maya Hospital & Multi Speciality Centre building entrance in Meerpur")}
                width={1254}
                height={1254}
                loading="lazy"
              />
            </div>
            <div className={styles.placeCaption}>
              <p className={styles.placeName}><T>Maya Hospital and Multispeciality Centre</T></p>
              <img className={styles.placePin} src={ASSETS.captionPin} alt="" width={19.0796} height={22} />
              <p className={styles.placeAddress}><T>Meerpur, Lakhimpur Kheri, 262701</T></p>
              <RatingStars className={styles.placeRating} textClassName={styles.placeRatingText} />
            </div>
          </div>

          <HospitalMap className={styles.map} />
        </div>
      </div>
    </section>
  );
}
