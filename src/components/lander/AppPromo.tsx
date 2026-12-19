"use client";
/* eslint-disable @next/next/no-img-element */
import { CalendarCheck, FolderHeart, Pill, Video, type LucideIcon } from "lucide-react";
import shared from "./shared.module.css";
import styles from "./AppPromo.module.css";
import { APP_FEATURES, ASSETS } from "./content";
import T, { useT } from "@/i18n/T";

/** A drawing for each app feature, in the order of APP_FEATURES. */
const FEATURE_ICONS: LucideIcon[] = [Pill, CalendarCheck, FolderHeart, Video];

export default function AppPromo() {
  const t = useT();
  return (
    <section id="app" className={styles.section} aria-labelledby="app-title">
      <div className={shared.container}>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <h2 id="app-title" className={styles.title}>
              <T>{"Download the Maya\nHospital app,"}</T>
            </h2>
            <p className={styles.soon}><T>Coming Soon on the Google PlayStore!</T></p>

            <ul className={styles.features}>
              {APP_FEATURES.map((f, i) => {
                const Icon = FEATURE_ICONS[i];
                return (
                  <li key={f}>
                    <span className={styles.tick} aria-hidden="true">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <T>{f}</T>
                  </li>
                );
              })}
            </ul>

            <div className={styles.badges}>
              <span className={styles.badge} role="img" aria-label={t("Coming soon to Google Play")}>
                <img
                  className={styles.badgePlay}
                  src={ASSETS.storeBadges}
                  alt=""
                  width={341}
                  height={220}
                  loading="lazy"
                />
              </span>
              <span className={`${styles.badge} ${styles.badgeAppStoreSlot}`} role="img" aria-label={t("Coming soon to the App Store")}>
                <img
                  className={styles.badgeAppStore}
                  src={ASSETS.storeBadges}
                  alt=""
                  width={341}
                  height={220}
                  loading="lazy"
                />
              </span>
            </div>

            <p className={styles.note}><T>App preview · Not available to download yet</T></p>
          </div>

          <div className={styles.visual} aria-hidden="true">
            <div className={styles.appIcon}>
              <img src={ASSETS.emblemWhite} alt="" width={1171} height={1343} loading="lazy" />
            </div>
            <img
              className={styles.phoneFrame}
              src={ASSETS.iphoneFrame}
              alt=""
              width={285}
              height={722}
              loading="lazy"
            />
            <div className={styles.screen}>
              <img src={ASSETS.appScreen} alt="" width={1170} height={2532} loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
