import BookButton from "@/components/booking/BookButton";
import { PHONE, tel } from "@/components/lander/content";
import { SOCIAL, WHATSAPP } from "@/components/lander/socialLinks";
import styles from "./MobileBar.module.css";

/** Call, WhatsApp and Book, always within thumb reach on phones. */
export default function MobileBar() {
  return (
    <nav className={styles.bar} aria-label="Contact Maya Hospital">
      <a href={tel(PHONE.booking)} className={styles.item}>
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.1 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.8.7a2 2 0 0 1 1.7 2Z" />
        </svg>
        Call
      </a>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.item}>
        <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
          {SOCIAL[0].icon}
        </svg>
        WhatsApp
      </a>
      <BookButton className={`${styles.item} ${styles.book}`}>Book</BookButton>
    </nav>
  );
}
