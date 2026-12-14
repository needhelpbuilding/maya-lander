"use client";

import { useSyncExternalStore } from "react";
import { LANGUAGE_KEY } from "./languageKey";

/**
 * The site's language. Pages are built in English (what search engines read);
 * after loading, they follow the visitor's saved choice.
 */
export type Lang = "en" | "hi";

let saved: Lang | null | undefined;
let tip = false;
const listeners = new Set<() => void>();

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
const changed = () => listeners.forEach((fn) => fn());

/** The chosen language, or null while the visitor has not chosen one. */
export function readSaved(): Lang | null {
  if (saved === undefined) {
    saved = null;
    try {
      const value = localStorage.getItem(LANGUAGE_KEY);
      if (value === "en" || value === "hi") saved = value;
    } catch {
      // Storage is blocked: the choice lasts until the page is closed.
    }
  }
  return saved;
}

export function setLanguage(lang: Lang) {
  saved = lang;
  try {
    localStorage.setItem(LANGUAGE_KEY, lang);
  } catch {
    // As above.
  }
  document.documentElement.lang = lang;
  changed();
}

/** The chosen language, or null while the visitor has not chosen one. */
export const useChosenLanguage = (): Lang | null => useSyncExternalStore(subscribe, readSaved, () => null);

export const useLanguage = (): Lang => useChosenLanguage() ?? "en";

/** The "you can change the language here" hint beside the language button. */
export function showLanguageTip(show: boolean) {
  if (tip === show) return;
  tip = show;
  changed();
}

export const useLanguageTip = (): boolean => useSyncExternalStore(subscribe, () => tip, () => false);
