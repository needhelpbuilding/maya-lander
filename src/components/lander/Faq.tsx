"use client";
/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import Link from "next/link";
import { MapPin, Siren } from "lucide-react";
import shared from "./shared.module.css";
import styles from "./Faq.module.css";
import { ASSETS, MAPS_URL, PHONE, tel } from "./content";
import { HOME_FAQ } from "@/data/homeFaq";
import T from "@/i18n/T";

const phoneLink = (phone: string) => (
  <a className={styles.inlineLink} href={tel(phone)}>
    {phone}
  </a>
);

/** Home page questions. The same questions are in the page's FAQPage JSON-LD (lib/seo.ts). */
export default function Faq() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={shared.container}>
        <h2 id="faq-title" className={shared.sectionTitle}>
          <T>Questions patients ask us</T>
        </h2>
        <p className={shared.sectionSubtitle}>
          <T>Quick answers about emergency care, the ambulance, treatments and payment at Maya Hospital, Lakhimpur Kheri.</T>
        </p>

        <div className={styles.grid}>
          <div className={styles.list}>
            {HOME_FAQ.map((item, i) => (
              <details key={item.q} className={styles.item} open={i === 0}>
                <summary className={styles.question}>
                  <span><T>{item.q}</T></span>
                  <span className={styles.icon} aria-hidden="true" />
                </summary>
                <div className={styles.answer}>
                  <p>
                    <T emergency={phoneLink(PHONE.emergency)} booking={phoneLink(PHONE.booking)}>
                      {item.a}
                    </T>
                  </p>
                  {item.link && (
                    <Fragment>
                      {item.link.href === "map" ? (
                        <a className={styles.answerLink} href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                          <T>{item.link.label}</T>
                        </a>
                      ) : (
                        <Link className={styles.answerLink} href={item.link.href}>
                          <T>{item.link.label}</T>
                        </Link>
                      )}
                    </Fragment>
                  )}
                </div>
              </details>
            ))}
          </div>

          <aside className={styles.askCard} aria-labelledby="faq-ask">
            <span className={styles.artFrame} aria-hidden="true">
              <img src={ASSETS.helpArt} alt="" width={265} height={199} loading="lazy" />
            </span>
            <p id="faq-ask" className={styles.askTitle}><T>Still have a question?</T></p>
            <p className={styles.askBody}>
              <T>Reception will help you on the phone, in Hindi or English.</T>
            </p>
            <ul className={styles.askFacts}>
              <li>
                <span className={styles.factIcon} aria-hidden="true"><Siren size={20} strokeWidth={1.8} /></span>
                <span>
                  <T>Emergency, 24 hours</T>
                  <a className={styles.factValue} href={tel(PHONE.emergency)}>{PHONE.emergency}</a>
                </span>
              </li>
              <li>
                <span className={styles.factIcon} aria-hidden="true"><MapPin size={20} strokeWidth={1.8} /></span>
                <span>
                  <T>Open 24 hours. The ambulance is free.</T>
                  <a className={styles.factValue} href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                    <T>Meerpur, Lakhimpur Kheri, 262701</T>
                  </a>
                </span>
              </li>
            </ul>
            <div className={styles.askActions}>
              <a className={`${shared.button} ${shared.navy} ${styles.askButton}`} href={tel(PHONE.booking)}>
                <T phone={PHONE.booking}>{"Call {phone}"}</T>
              </a>
              <Link className={`${shared.button} ${shared.white} ${styles.askButton}`} href="/patient-guide">
                <T>Read the patient guide</T>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
