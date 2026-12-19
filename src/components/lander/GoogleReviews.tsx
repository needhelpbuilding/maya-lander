"use client";
/* eslint-disable @next/next/no-img-element */
import shared from "./shared.module.css";
import styles from "./GoogleReviews.module.css";
import { ASSETS, GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL } from "./content";
import type { GoogleRating, GoogleReview } from "@/lib/googleReviews";
import T, { useT } from "@/i18n/T";

/** Five stars filled to `value` (0–5), e.g. 4.6 fills four and most of the fifth. */
function Stars({ value, size = 16 }: { value: number; size?: number }) {
  const row = (
    <span className={styles.starRow}>
      {Array.from({ length: 5 }, (_, i) => (
        <img key={i} src={ASSETS.star} alt="" width={size} height={size} />
      ))}
    </span>
  );
  return (
    <span className={styles.stars} aria-hidden="true">
      <span className={styles.starsEmpty}>{row}</span>
      <span className={styles.starsFull} style={{ width: `${(Math.max(0, Math.min(5, value)) / 5) * 100}%` }}>
        {row}
      </span>
    </span>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const t = useT();
  const initial = review.author.trim().charAt(0).toUpperCase();
  return (
    <li className={styles.card}>
      <div className={styles.cardHead}>
        {review.photo ? (
          <img
            className={styles.avatar}
            src={review.photo}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className={styles.avatar} aria-hidden="true">
            {initial}
          </span>
        )}
        <div className={styles.who}>
          {review.authorUrl ? (
            <a className={styles.author} href={review.authorUrl} target="_blank" rel="noopener noreferrer nofollow">
              {review.author}
            </a>
          ) : (
            <span className={styles.author}>{review.author}</span>
          )}
          <span className={styles.meta}>
            <Stars value={review.rating} size={13} />
            <span className={shared.visuallyHidden}>{t("{n} out of 5 stars").replace("{n}", String(review.rating))}</span>
            {review.when && (
              <time className={styles.when} dateTime={review.published}>
                {review.when}
              </time>
            )}
          </span>
        </div>
      </div>
      <blockquote className={styles.text}>
        <p>{review.text}</p>
      </blockquote>
      {review.url && (
        <a className={styles.cardLink} href={review.url} target="_blank" rel="noopener noreferrer nofollow">
          <T>Read on Google</T>
        </a>
      )}
    </li>
  );
}

/**
 * Patient reviews from Google, with a QR code and a link to write one.
 * `google` is null when the Places API key is not set or Google did not answer:
 * the panel to review us still shows, and no review is shown in its place.
 */
export default function GoogleReviews({ google }: { google: GoogleRating | null }) {
  const t = useT();
  const reviews = google?.reviews ?? [];

  return (
    <section id="reviews" className={styles.section} aria-labelledby="reviews-title">
      <div className={`${shared.container} ${styles.inner}`}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <T>PATIENT REVIEWS</T>
          </p>
          <h2 id="reviews-title" className={styles.title}>
            <T>What our patients say on Google</T>
          </h2>
          <p className={styles.lead}>
            <T>Real words from families we have cared for. Your review helps the next family in Lakhimpur Kheri choose with confidence.</T>
          </p>
        </header>

        <div className={styles.grid}>
          <aside className={styles.panel} aria-label={t("Review Maya Hospital on Google")}>
            <p className={styles.panelSource}>
              <span className={styles.gMark} aria-hidden="true">G</span>
              <T>Google reviews</T>
            </p>

            {google ? (
              <div className={styles.score}>
                <p className={styles.scoreNumber}>{google.rating.toFixed(1)}</p>
                <div>
                  <Stars value={google.rating} size={20} />
                  <p className={styles.scoreCount}>
                    <T n={String(google.count)}>{"Based on {n} reviews"}</T>
                  </p>
                </div>
              </div>
            ) : (
              <p className={styles.panelLead}>
                <T>Been to Maya Hospital? Tell other families how it went.</T>
              </p>
            )}

            <div className={styles.qrCard}>
              <img
                className={styles.qr}
                src={ASSETS.reviewQr}
                alt={t("QR code to review Maya Hospital on Google")}
                width={148}
                height={148}
                loading="lazy"
              />
              <div className={styles.qrCopy}>
                <p className={styles.qrTitle}><T>Scan to review us</T></p>
                <p className={styles.qrNote}>
                  <T>Point your phone camera at the code. Google opens with the stars ready to tap.</T>
                </p>
              </div>
            </div>

            <div className={styles.panelActions}>
              <a
                className={`${shared.button} ${shared.white} ${styles.panelButton}`}
                href={GOOGLE_WRITE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <T>Write a review</T>
              </a>
              <a
                className={`${shared.button} ${shared.outlineWhite} ${styles.panelButton}`}
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <T>Read all reviews</T>
              </a>
            </div>
          </aside>

          {reviews.length > 0 ? (
            <div className={styles.reviews}>
              <ul className={styles.list}>
                {reviews.map((r) => (
                  <ReviewCard key={`${r.author}-${r.published ?? r.when}`} review={r} />
                ))}
              </ul>
              <p className={styles.attribution}>
                <T>Shown as written on Google, chosen by Google. Updated every day.</T>
              </p>
            </div>
          ) : (
            <div className={styles.empty}>
              <p className={styles.emptyTitle}><T>Read what patients wrote about us</T></p>
              <p className={styles.emptyBody}>
                <T>Every review is on our Google page, in the patients’ own words.</T>
              </p>
              <a
                className={`${shared.button} ${shared.action} ${styles.emptyButton}`}
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <T>Open Google reviews</T>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
