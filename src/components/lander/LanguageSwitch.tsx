"use client";

import { useEffect, useRef } from "react";
import { LANGUAGES } from "@/components/site/LanguageCards";
import T, { useT } from "@/i18n/T";
import { setLanguage, showLanguageTip, useLanguage, useLanguageTip } from "@/i18n/language";
import styles from "./LanguageSwitch.module.css";

/** The languages by their own names, with the one in use marked. Stands in the header dropdown and in the phone menu. */
export function LanguageOptions({ className }: { className?: string }) {
  const lang = useLanguage();
  const t = useT();
  return (
    <div role="group" aria-label={t("Language")} className={`${styles.options} ${className ?? ""}`}>
      {LANGUAGES.map((l) => (
        <button
          key={l.lang}
          type="button"
          lang={l.lang}
          aria-pressed={lang === l.lang}
          onClick={() => {
            showLanguageTip(false);
            setLanguage(l.lang);
          }}
        >
          {l.name}
        </button>
      ))}
    </div>
  );
}

/**
 * The hint after the first choice (site/Intro.tsx), under the control it stands
 * beside: the language icon, or the menu button on phones. Closes with any tap
 * elsewhere or Esc.
 */
export function LanguageTip({ children }: { children: string }) {
  const tip = useLanguageTip();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tip) return;
    const onPointer = (e: PointerEvent) => {
      // The header holds a tip for wide screens and one for phones; only one is seen.
      const box = root.current;
      if (box?.offsetParent && !box.contains(e.target as Node)) showLanguageTip(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && showLanguageTip(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [tip]);

  if (!tip) return null;
  return (
    <>
      <span className={styles.arrow} aria-hidden="true" />
      <div ref={root} className={styles.tip} role="status">
        <p>
          <T>{children}</T>
        </p>
        <button type="button" onClick={() => showLanguageTip(false)}>
          <T>Got it</T>
        </button>
      </div>
    </>
  );
}
