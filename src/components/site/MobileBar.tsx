import { Phone } from "lucide-react";
import BookButton from "@/components/booking/BookButton";
import { PHONE, tel } from "@/components/lander/content";
import { SOCIAL, WHATSAPP } from "@/components/lander/socialLinks";
import styles from "./MobileBar.module.css";

/** Call, WhatsApp and Book, always within thumb reach on phones. */
export default function MobileBar() {
  return (
    <nav className={styles.bar} aria-label="Contact Maya Hospital">
      <a href={tel(PHONE.booking)} className={styles.item}>
        <Phone size={20} aria-hidden="true" />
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
