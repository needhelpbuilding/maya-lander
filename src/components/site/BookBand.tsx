import BookButton from "@/components/booking/BookButton";
import shared from "@/components/lander/shared.module.css";
import { tel } from "@/components/lander/content";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import styles from "./site.module.css";

/** Closing band: send an enquiry or call. */
export default function BookBand({ department }: { department?: string }) {
  return (
    <section className={styles.bandSection} aria-labelledby="book-title">
      <div className={shared.container}>
        <div className={styles.band}>
          <div>
            <h2 id="book-title" className={styles.bandTitle}>
              Ask for an appointment
            </h2>
            <p className={styles.bandText}>
              Tell us the day and time that suit you. Reception will call or message you to confirm.
            </p>
          </div>
          <div className={styles.actions}>
            <BookButton department={department} className={`${shared.button} ${shared.white}`}>
              Book an appointment
            </BookButton>
            <a href={tel(HOSPITAL_INFO.bookingPhone)} className={`${shared.button} ${shared.outlineWhite}`}>
              Call {HOSPITAL_INFO.bookingPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
