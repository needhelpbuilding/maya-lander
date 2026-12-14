"use client";
/* eslint-disable @next/next/no-img-element */
import { Star } from "lucide-react";
import Link from "next/link";
import BookButton from "@/components/booking/BookButton";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import shared from "./shared.module.css";
import styles from "./LanderFooter.module.css";
import SocialIcons from "./SocialIcons";
import { ASSETS, FOOTER_COLUMNS, PHONE, tel } from "./content";
import T, { useT } from "@/i18n/T";

export default function LanderFooter() {
  const t = useT();
  return (
    <div role="contentinfo" className={styles.footer}>
      <div className={shared.container}>
        <div className={styles.top}>
          <div className={styles.about}>
            <div className={styles.brand}>
              <img className={styles.emblem} src={ASSETS.emblemWhiteSmall} alt="" width={43} height={50} />
              <p className={styles.wordmark}>
                <span className={styles.wordmarkTitle}>Maya Hospital</span>
                <span className={styles.wordmarkSub}>AND MULTI-SPECIALITY CENTRE</span>
              </p>
            </div>
            <p className={styles.tagline}>
              <T>{"Thoughtful care.\nA more reassuring journey."}</T>
            </p>

            <address className={styles.contact}>
              <div className={styles.contactRow}>
                <img className={styles.contactIcon} src={ASSETS.locationPin} alt="" width={24} height={24} />
                <div>
                  <p className={styles.contactLabel}><T>Address:</T></p>
                  <p className={styles.address}><T>{HOSPITAL_INFO.fullAddress}</T></p>
                </div>
              </div>

              <div className={`${styles.contactRow} ${styles.emergencyRow}`}>
                <img className={styles.contactIcon} src={ASSETS.emergencyPhone} alt="" width={24} height={24} />
                <div>
                  <p className={styles.contactLabel}>
                    <T hindi={<span className={styles.hindi} lang="hi">अस्पताल हेल्पलाइन</span>}>
                      {"24×7 Emergency ({hindi}):"}
                    </T>
                  </p>
                  <a className={styles.emergencyPhone} href={tel(PHONE.emergency)}>
                    {PHONE.emergency}
                  </a>
                  <p className={styles.opd}>
                    <span><T>OPD and reception:</T></span>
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
                <T>JUSTDIAL PROFILE 5.0</T>
                <Star size={14} fill="currentColor" aria-hidden="true" />
              </a>
              <a className={`${styles.pill} ${styles.pillOutline}`} href={tel(PHONE.booking)}>
                <T>CONTACT US</T>
              </a>
            </div>

            <SocialIcons />
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} className={styles.column} aria-label={t(col.title)}>
              <p className={styles.columnTitle}><T>{col.title}</T></p>
              <ul className={styles.columnList}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.action === "book" ? (
                      <BookButton className={styles.columnLink}><T>{link.label}</T></BookButton>
                    ) : (
                      <Link className={styles.columnLink} href={link.href}>
                        <T>{link.label}</T>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}><T>MAYA HOSPITAL AND MULTISPECIALITY CENTRE | ALL RIGHTS RESERVED</T></p>
          <p className={styles.credit}>
            <T
              team={
                <a href="https://needhelpbuilding.com" target="_blank" rel="noopener noreferrer">
                  Team NHB
                </a>
              }
            >
              {"Built with Love and Care by {team}"}
            </T>
          </p>
        </div>
      </div>
    </div>
  );
}
