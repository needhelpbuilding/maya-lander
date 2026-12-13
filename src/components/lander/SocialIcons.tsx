import { SOCIAL } from "./socialLinks";
import styles from "./LanderFooter.module.css";

export default function SocialIcons() {
  return (
    <ul className={styles.social}>
      {SOCIAL.map(({ label, href, icon }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" aria-hidden="true">
              {icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
