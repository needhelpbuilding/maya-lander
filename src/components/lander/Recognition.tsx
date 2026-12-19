"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Ambulance, CalendarHeart, Clock3, ShieldCheck } from "lucide-react";
import shared from "./shared.module.css";
import styles from "./Recognition.module.css";
import { ASSETS } from "./content";
import T, { useT } from "@/i18n/T";

/* Facts only, each one already stated elsewhere on the site. */
const FACTS = [
  { icon: CalendarHeart, value: "Since 2021", label: "Caring for Lakhimpur Kheri", tone: "cardiology" },
  { icon: Clock3, value: "24×7", label: "Emergency care, every day", tone: "neurology" },
  { icon: Ambulance, value: "Free", label: "Ambulance service", tone: "orthopaedics" },
  { icon: ShieldCheck, value: "Ayushman", label: "Bharat and insurance accepted", tone: "paediatrics" },
] as const;

export default function Recognition({ onBook }: { onBook: () => void }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="recognition" className={styles.section} aria-labelledby="recognition-title">
      <div className={styles.inner}>
        <h2 id="recognition-title" className={shared.sectionTitle}>
          <T>Awarded best hospital in Lakhimpur City</T>
        </h2>
        <p className={shared.sectionSubtitle}>
          <T>Maya Hospital received this recognition on stage from Amar Ujala. We share it with every patient and family who trusted us.</T>
        </p>

        <div ref={ref} className={styles.grid} data-inview={inView}>
          <figure className={styles.photoCard}>
            <img
              className={styles.photo}
              src={ASSETS.award}
              alt={t("Maya Hospital receiving the Amar Ujala award on stage")}
              width={637}
              height={707}
              loading="lazy"
            />
            <figcaption className={styles.badge}>
              <span className={styles.badgeMedal} aria-hidden="true">
                <img src={ASSETS.awardArt} alt="" width={265} height={199} />
              </span>
              <span>
                <span className={styles.badgeTitle}><T>Best Hospital, Lakhimpur City</T></span>
                <span className={styles.badgeSub}><T>Amar Ujala recognition</T></span>
              </span>
            </figcaption>
          </figure>

          <div className={styles.side}>
            <ul className={styles.facts}>
              {FACTS.map(({ icon: Icon, value, label, tone }, i) => (
                <li
                  key={label}
                  className={`${styles.fact} ${styles.animate}`}
                  data-tone={tone}
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  <span className={styles.factIcon} aria-hidden="true">
                    <Icon size={22} strokeWidth={1.75} />
                  </span>
                  <span className={styles.factValue}><T>{value}</T></span>
                  <span className={styles.factLabel}><T>{label}</T></span>
                </li>
              ))}
            </ul>

            <div className={styles.promise}>
              <p className={styles.promiseText}>
                <T>Good care starts with listening. We believe you should feel informed, supported and involved at every step.</T>
              </p>
              <div className={styles.actions}>
                <button
                  type="button"
                  className={`${shared.button} ${shared.navy} ${styles.action} square-keep`}
                  onClick={onBook}
                >
                  <T>Book an appointment</T>
                </button>
                <Link href="/about" className={`${shared.button} ${shared.white} ${styles.action}`}>
                  <T>Learn more</T>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
