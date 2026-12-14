"use client";

import { useT } from "@/i18n/T";
import { useLanguage } from "@/i18n/language";
import { MAP_EMBED } from "./content";

/** The live Google map with the hospital's pin, in the visitor's language. Fills its box. */
export default function HospitalMap({ className }: { className?: string }) {
  const t = useT();
  const lang = useLanguage();
  return (
    <iframe
      className={className}
      src={lang === "hi" ? MAP_EMBED.replaceAll("!1sen!", "!1shi!") : MAP_EMBED}
      title={t("Map of Maya Hospital, Meerpur, Lakhimpur Kheri")}
      loading="lazy"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
