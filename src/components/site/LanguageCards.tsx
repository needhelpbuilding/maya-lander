import shared from "@/components/lander/shared.module.css";
import type { Lang } from "@/i18n/language";
import styles from "./LanguageCards.module.css";

export const LANGUAGES: { lang: Lang; name: string; action: string; letter: string }[] = [
  { lang: "hi", name: "हिंदी", action: "हिंदी में देखें", letter: "अ" },
  { lang: "en", name: "English", action: "View in English", letter: "A" },
];

/** An open book that speaks the language, drawn like the department illustrations. */
function Illustration({ letter }: { letter: string }) {
  return (
    <svg viewBox="0 0 112 112" width="112" height="112" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="20" cy="46" r="4" fill="#E7F3FF" />
      <circle cx="93" cy="62" r="3" fill="#E7F3FF" />
      <path d="M92 33v8M88 37h8" stroke="#0070D7" strokeWidth="1.6" />
      <path d="M56 91C47 84 34 82 22 85V65C34 62 47 64 56 71C65 64 78 62 90 65V85C78 82 65 84 56 91Z" fill="#E7F3FF" stroke="#12314E" strokeWidth="1.4" />
      <path d="M56 71V91" stroke="#12314E" strokeWidth="1.4" />
      <path d="M30 70.500C36 70 42 71 48 73.500M30 76.500C36 76 42 77 48 79.500M82 70.500C76 70 70 71 64 73.500M82 76.500C76 76 70 77 64 79.500" stroke="#0070D7" strokeWidth="1.4" />
      <path d="M41 18H71C77 18 81 22 81 28V44C81 50 77 54 71 54H62L56 61L50 54H41C35 54 31 50 31 44V28C31 22 35 18 41 18Z" fill="#0070D7" stroke="#12314E" strokeWidth="1.4" />
      <text x="56" y="46" textAnchor="middle" fill="#fff" className={styles.letter}>
        {letter}
      </text>
    </svg>
  );
}

/** One card per language, coloured like the department cards. The whole card is the button. */
export default function LanguageCards({ onChoose }: { onChoose: (lang: Lang) => void }) {
  return (
    <div className={styles.cards}>
      {LANGUAGES.map(({ lang, name, action, letter }) => (
        <button key={lang} type="button" lang={lang} className={styles.card} onClick={() => onChoose(lang)}>
          <span className={styles.medallion}>
            <Illustration letter={letter} />
          </span>
          <span className={styles.name}>{name}</span>
          <span className={`${shared.button} ${shared.navy} ${styles.action}`}>{action}</span>
        </button>
      ))}
    </div>
  );
}
