/* eslint-disable @next/next/no-img-element */
import shared from "./shared.module.css";
import styles from "./AppointmentCta.module.css";
import RatingStars from "./RatingStars";
import { ASSETS, MAPS_URL } from "./content";

/** Staggered monogram wallpaper behind the CTA (86.77×99.5 tiles, alternate columns offset by half). */
function MonogramPattern() {
  return (
    <svg className={styles.pattern} aria-hidden="true" focusable="false">
      <defs>
        <pattern
          id="maya-monogram-pattern"
          x="-13.4"
          y="8.2"
          width="172"
          height="99.5"
          patternUnits="userSpaceOnUse"
        >
          <image href={ASSETS.monogramTile} x="0" y="0" width="86.77" height="99.5" />
          <image href={ASSETS.monogramTile} x="86" y="49.75" width="86.77" height="99.5" />
          <image href={ASSETS.monogramTile} x="86" y="-49.75" width="86.77" height="99.5" />
        </pattern>
        <mask id="maya-monogram-mask">
          <rect width="100%" height="100%" fill="url(#maya-monogram-pattern)" />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="var(--maya-color-pattern-monogram)"
        mask="url(#maya-monogram-mask)"
      />
    </svg>
  );
}

export default function AppointmentCta({ onBook }: { onBook: () => void }) {
  return (
    <section id="contact" className={styles.section} aria-labelledby="cta-title">
      <MonogramPattern />

      <div className={`${shared.container} ${styles.inner}`}>
        <div id="patient-guide" className={styles.band}>
          <div className={styles.bandCopy}>
            <h2 id="cta-title" className={styles.title}>
              Let’s find the right{" "}
              <br />
              care for you.
            </h2>
            <p className={styles.lead}>Begin with a conversation. We’re here to help you move forward.</p>
          </div>
          <div className={styles.bandAction}>
            <button
              type="button"
              className={`${shared.button} ${styles.bookButton} square-keep`}
              onClick={onBook}
            >
              Book an appointment&nbsp;&nbsp;<span className={styles.arrow}>→</span>
            </button>
            <p className={styles.bandNote}>For you. For your family. For better health.</p>
          </div>
        </div>

        <div className={styles.contactCard}>
          <div className={styles.place}>
            <div className={styles.facade}>
              <img
                src={ASSETS.facade}
                alt="Maya Hospital & Multi Speciality Centre building entrance in Meerpur"
                width={1254}
                height={1254}
                loading="lazy"
              />
            </div>
            <div className={styles.placeCaption}>
              <p className={styles.placeName}>Maya Hospital and Multispeciality Centre</p>
              <img className={styles.placePin} src={ASSETS.captionPin} alt="" width={19.0796} height={22} />
              <p className={styles.placeAddress}>Meerpur, Lakhimpur Kheri, 262701</p>
              <RatingStars className={styles.placeRating} textClassName={styles.placeRatingText} />
            </div>
          </div>

          <a
            className={styles.map}
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Maya Hospital, Meerpur, Lakhimpur Kheri in Google Maps"
          >
            <img src={ASSETS.map} alt="" width={1477} height={631} loading="lazy" />
          </a>
        </div>
      </div>
    </section>
  );
}
