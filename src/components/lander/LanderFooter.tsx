/* eslint-disable @next/next/no-img-element */
import { Star } from "lucide-react";
import BookButton from "@/components/booking/BookButton";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import shared from "./shared.module.css";
import styles from "./LanderFooter.module.css";
import SocialIcons from "./SocialIcons";
import { ASSETS, FOOTER_COLUMNS, PHONE, tel } from "./content";

export default function LanderFooter() {
  return (
    <div role="contentinfo" className={styles.footer}>
      <div className={shared.container}>
        <div className={styles.top}>
          <div className={styles.about}>
            <div className={styles.brand}>
              <img className={styles.emblem} src={ASSETS.emblemWhite} alt="" width={43} height={50} />
              <p className={styles.wordmark}>
                <span className={styles.wordmarkTitle}>Maya Hospital</span>
                <span className={styles.wordmarkSub}>AND MULTI-SPECIALITY CENTRE</span>
              </p>
            </div>
            <p className={styles.tagline}>
              Thoughtful care.{" "}
              <br />
              A more reassuring journey.
            </p>

            <address className={styles.contact}>
              <div className={styles.contactRow}>
                <img className={styles.contactIcon} src={ASSETS.locationPin} alt="" width={24} height={24} />
                <div>
                  <p className={styles.contactLabel}>Address:</p>
                  <p className={styles.address}>{HOSPITAL_INFO.fullAddress}</p>
                </div>
              </div>

              <div className={`${styles.contactRow} ${styles.emergencyRow}`}>
                <img className={styles.contactIcon} src={ASSETS.emergencyPhone} alt="" width={24} height={24} />
                <div>
                  <p className={styles.contactLabel}>
                    24×7 Emergency (<span className={styles.hindi} lang="hi">अस्पताल हेल्पलाइन</span>):
                  </p>
                  <a className={styles.emergencyPhone} href={tel(PHONE.emergency)}>
                    {PHONE.emergency}
                  </a>
                  <p className={styles.opd}>
                    <span>OPD and reception:</span>
                    <a href={tel(PHONE.booking)}>{PHONE.booking}</a>
                    <a href={tel(PHONE.secondary)}>{PHONE.secondary}</a>
                  </p>
                </div>
              </div>
            </address>

            <div className={styles.pills}>
              <a
                className={`${styles.pill} ${styles.pillSolid}`}
                href={HOSPITAL_INFO.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                JUSTDIAL PROFILE 5.0
                <Star size={14} fill="currentColor" aria-hidden="true" />
              </a>
              <a className={`${styles.pill} ${styles.pillOutline}`} href={tel(PHONE.booking)}>
                CONTACT US
              </a>
            </div>

            <SocialIcons />
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} className={styles.column} aria-label={col.title}>
              <p className={styles.columnTitle}>{col.title}</p>
              <ul className={styles.columnList}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.action === "book" ? (
                      <BookButton className={styles.columnLink}>{link.label}</BookButton>
                    ) : (
                      <a className={styles.columnLink} href={link.href}>
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>MAYA HOSPITAL AND MULTISPECIALITY CENTRE | ALL RIGHTS RESERVED</p>
          <p className={styles.credit}>
            Built with Love and Care by{" "}
            <a href="https://needhelpbuilding.com" target="_blank" rel="noopener noreferrer">
              Team NHB
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
