import BookButton from "@/components/booking/BookButton";
import shared from "@/components/lander/shared.module.css";
import { tel } from "@/components/lander/content";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import styles from "./site.module.css";
import T from "@/i18n/T";

/** Closing band: send an enquiry or call. */
export default function BookBand({ department }: { department?: string }) {
  return (
    <section className={styles.bandSection} aria-labelledby="book-title">
      <div className={shared.container}>
        <div className={styles.band}>
          <div>
            <h2 id="book-title" className={styles.bandTitle}>
              <T>Ask for an appointment</T>
            </h2>
            <p className={styles.bandText}>
              <T>Tell us the day and time that suit you. Reception will call or message you to confirm.</T>
            </p>
          </div>
          <div className={styles.actions}>
            <BookButton department={department} className={`${shared.button} ${shared.white}`}>
              <T>Book an appointment</T>
            </BookButton>
            <a href={tel(HOSPITAL_INFO.bookingPhone)} className={`${shared.button} ${shared.outlineWhite}`}>
              <T phone={HOSPITAL_INFO.bookingPhone}>{"Call {phone}"}</T>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
