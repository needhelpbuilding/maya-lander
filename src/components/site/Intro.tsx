"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";
import { ASSETS } from "@/components/lander/content";
import { readSaved, setLanguage, showLanguageTip, type Lang } from "@/i18n/language";
import LanguageCards from "./LanguageCards";
import styles from "./Intro.module.css";

// In step with Intro.module.css.
const LOGO_MS = 850; // how long the logo is on screen at least
const LIFT_MS = 900; // the cover slides up

// Search engines and speed tests read the page as it is.
const READER = /bot|crawl|spider|lighthouse|google-inspectiontool/i;

/**
 * The opening of the website: the logo on navy slides up and, on a first visit,
 * a dialog asks for the language. Without JavaScript the stylesheet lifts the
 * cover by itself.
 */
export default function Intro() {
  const [covered, setCovered] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const { dataset } = document.documentElement;
    const left = Math.max(0, LOGO_MS - performance.now());
    // Hindi is now in place under the cover: let it lift.
    const lift = window.setTimeout(() => {
      if (dataset.intro === "wait") dataset.intro = "lift";
    }, left);
    const ask = window.setTimeout(() => {
      if (readSaved() || READER.test(navigator.userAgent)) return;
      dialog.current?.showModal();
      // On the question, so that neither language looks chosen already.
      dialog.current?.querySelector("h2")?.focus();
    }, left + LIFT_MS * 0.7);
    const gone = window.setTimeout(() => setCovered(false), left + LIFT_MS + 100);
    return () => [lift, ask, gone].forEach(window.clearTimeout);
  }, []);

  const choose = useCallback((lang: Lang) => {
    setLanguage(lang);
    dialog.current?.close();
    showLanguageTip(true);
  }, []);

  return (
    <>
      {covered && (
        <div className={styles.cover}>
          <div className={styles.logo}>
            <img className={styles.emblem} src={ASSETS.emblemWhiteSmall} alt="" width={96} height={110} fetchPriority="high" />
            <p className={styles.wordmark}>
              <span className={styles.name}>Maya Hospital</span>
              <span className={styles.sub}>AND MULTI-SPECIALITY CENTRE</span>
            </p>
          </div>
        </div>
      )}

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="language-question"
        // Esc keeps the page as it is.
        onCancel={(e) => {
          e.preventDefault();
          choose("en");
        }}
      >
        <h2 id="language-question" className={styles.title} tabIndex={-1}>
          <span lang="hi">अपनी भाषा चुनें</span>
          <span lang="en">Choose your language</span>
        </h2>
        <LanguageCards onChoose={choose} />
      </dialog>
    </>
  );
}
