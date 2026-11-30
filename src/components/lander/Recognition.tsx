"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import shared from "./shared.module.css";
import styles from "./Recognition.module.css";
import { ASSETS } from "./content";

export default function Recognition({ onBook }: { onBook: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Plays the Figma entrance motion (staggered slide-up) once the panel is visible.
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="recognition" className={styles.section} aria-labelledby="recognition-title">
      <div className={styles.inner}>
        <div className={styles.photoFrame}>
          <img
            className={styles.photo}
            src={ASSETS.award}
            alt="Maya Hospital receiving the Amar Ujala award on stage"
            width={637}
            height={707}
            loading="lazy"
          />
        </div>

        <div ref={panelRef} className={styles.panel} data-inview={inView}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            RECOGNITION
          </p>
          <h2 id="recognition-title" className={`${styles.title} ${styles.animate}`}>
            Maya Hospital has been awarded as the Best Hospital in Lakhimpur City
          </h2>
          <p className={`${styles.body} ${styles.animate}`}>
            Good care starts with listening. We believe you should feel informed, supported and
            involved at every step.
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className={`${shared.button} ${shared.action} ${styles.primary} ${styles.animate} square-keep`}
              onClick={onBook}
            >
              Book an appointment
            </button>
            <a
              href="#approach"
              className={`${shared.button} ${shared.outlineAction} ${styles.secondary} ${styles.animate}`}
            >
              Learn more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
