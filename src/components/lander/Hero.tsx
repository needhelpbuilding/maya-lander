/* eslint-disable @next/next/no-img-element */
import shared from "./shared.module.css";
import styles from "./Hero.module.css";
import RatingStars from "./RatingStars";
import { ASSETS, MAPS_URL } from "./content";

export default function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media} aria-hidden="true">
        <img
          className={styles.photo}
          src={ASSETS.heroPhoto}
          alt=""
          width={1448}
          height={1086}
          fetchPriority="high"
        />
        <div className={styles.overlay} />
      </div>

      <div className={`${shared.container} ${styles.content}`}>
        <h1 id="hero-title" className={styles.title}>
          Your health is{" "}
          <br />
          our heartfelt{" "}
          <br />
          commitment.
        </h1>
        <p className={styles.subtitle}>
          From your first question to your next step, find care that puts you and your family first.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${shared.button} ${shared.white} ${styles.primary} square-keep`}
            onClick={onBook}
          >
            Book an appointment
          </button>
          <a
            className={`${shared.button} ${shared.outlineWhite} ${styles.secondary}`}
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Google Maps
          </a>
        </div>

        <RatingStars className={styles.rating} textClassName={styles.ratingText} />
      </div>

      <div className={styles.edgeTab} aria-hidden="true" />
    </section>
  );
}
