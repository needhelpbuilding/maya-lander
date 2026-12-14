"use client";
/* eslint-disable @next/next/no-img-element */

import { ChevronDown, Languages, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { BLOG_ORIGIN } from "@/config/site";
import T, { useT } from "@/i18n/T";
import { showLanguageTip } from "@/i18n/language";
import shared from "./shared.module.css";
import styles from "./LanderHeader.module.css";
import { LanguageOptions, LanguageTip } from "./LanguageSwitch";
import { ASSETS, PHONE, tel } from "./content";
import { MENUS, type Menu } from "./menus";

/** Opens under the pointer or on focus. Choosing something in it closes it, also when the page stays the same. */
function Dropdown({ className = "", children }: { className?: string; children: ReactNode }) {
  const [closed, setClosed] = useState(false);
  return (
    <div
      className={`${styles.dropdown} ${className}`}
      data-closed={closed || undefined}
      onPointerEnter={() => setClosed(false)}
      onFocus={() => setClosed(false)}
      onClick={(e) => {
        if (!(e.target as Element).closest("a, [aria-pressed]")) return;
        (document.activeElement as HTMLElement | null)?.blur();
        setClosed(true);
      }}
    >
      {children}
    </div>
  );
}

function NavDropdown({ label, href, items }: Menu) {
  return (
    <Dropdown>
      <Link href={href} className={styles.navLink}>
        <T>{label}</T>
        <ChevronDown size={16} className={styles.chevron} aria-hidden="true" />
      </Link>
      <div className={styles.menu}>
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.menuLink}>
                <span className={styles.menuIcon}>{item.icon}</span>
                <span>
                  <span className={styles.menuLabel}>
                    <T>{item.label}</T>
                  </span>
                  {item.note && (
                    <span className={styles.menuNote}>
                      <T>{item.note}</T>
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Dropdown>
  );
}

function Brand() {
  const t = useT();
  return (
    <Link href="/" className={styles.brand} aria-label={t("Maya Hospital home")}>
      <img className={styles.emblem} src={ASSETS.emblem} alt="" width={45} height={52} />
      <span className={styles.wordmark}>
        <span className={styles.wordmarkTitle}>Maya Hospital</span>
        <span className={styles.wordmarkSub}>AND MULTI-SPECIALITY CENTRE</span>
      </span>
    </Link>
  );
}

const phoneLink = (phone: string) => (
  <a href={tel(phone)} className={styles.utilityPhone}>
    {phone}
  </a>
);

export default function LanderHeader() {
  const openBooking = useBooking();
  const t = useT();
  const menu = useRef<HTMLDialogElement>(null);

  // The full menu bar is back from 1281px, so the phone menu has no place there.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1281px)");
    const onChange = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <div role="banner" className={styles.header}>
      <div className={styles.utilityBar}>
        <div className={`${shared.container} ${styles.utilityInner}`}>
          <p className={styles.utilityLeft}>
            <T>MAYA HOSPITAL AND MULTISPECIALITY CENTRE, LAKHIMPUR KHERI, 262701</T>
          </p>
          <p className={styles.utilityRight}>
            <T
              emergency={
                <a href={tel(PHONE.emergency)} className={styles.utilityUnderline}>
                  <T>EMERGENCY SERVICES</T>
                </a>
              }
              lead={
                <span className={styles.utilityLead}>
                  <T>, CONTACT ON:</T>
                </span>
              }
              numbers={
                <span className={styles.utilityNumbers}>
                  <T first={phoneLink(PHONE.emergency)} second={phoneLink(PHONE.secondary)}>
                    {"{first} OR {second}"}
                  </T>
                </span>
              }
            >
              {"FOR {emergency} OR BOOKING ENQUIRIES{lead} {numbers}"}
            </T>
          </p>
        </div>
      </div>

      <nav className={styles.nav} aria-label={t("Main")}>
        <div className={`${shared.container} ${styles.navInner}`}>
          <Brand />

          <div className={styles.links}>
            {MENUS.map((m) => (
              <NavDropdown key={m.href} {...m} />
            ))}
            <a href={BLOG_ORIGIN} className={styles.navLink}>
              <T>Wellness blog</T>
            </a>
          </div>

          <div className={styles.language}>
            <Dropdown>
              <button
                type="button"
                className={styles.languageIcon}
                aria-label={t("Change language")}
                onPointerEnter={() => showLanguageTip(false)}
              >
                <Languages size={24} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <div className={`${styles.menu} ${styles.languageMenu}`}>
                <LanguageOptions />
              </div>
            </Dropdown>
            <LanguageTip>You can change the language here any time.</LanguageTip>
          </div>

          <button
            type="button"
            className={`${shared.button} ${shared.navy} ${styles.cta} square-keep`}
            onClick={() => openBooking()}
          >
            <T>Book an appointment</T>
          </button>

          <div className={styles.toggle}>
            <button
              type="button"
              className={`${styles.menuToggle} square-keep`}
              aria-haspopup="dialog"
              aria-label={t("Open menu")}
              onClick={() => menu.current?.showModal()}
            >
              <span className={styles.menuBars} />
            </button>
            <LanguageTip>You can change the language in this menu any time.</LanguageTip>
          </div>
        </div>

        <dialog
          ref={menu}
          className={styles.mobileMenu}
          aria-label={t("Menu")}
          onClick={(e) => (e.target as Element).closest("a") && menu.current?.close()}
        >
          <div className={styles.mobileMenuPage}>
            <div className={`${shared.container} ${styles.navInner}`}>
              <Brand />
              <button
                type="button"
                className={`${styles.menuToggle} square-keep`}
                aria-label={t("Close menu")}
                onClick={() => menu.current?.close()}
              >
                <X size={28} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.mobileLinks}>
              {MENUS.map((m) => (
                <Link key={m.href} href={m.href}>
                  <T>{m.label}</T>
                </Link>
              ))}
              <a href={BLOG_ORIGIN}>
                <T>Wellness blog</T>
              </a>
              <button
                type="button"
                className={`${shared.button} ${shared.navy} square-keep`}
                onClick={() => {
                  menu.current?.close();
                  openBooking();
                }}
              >
                <T>Book an appointment</T>
              </button>
              <LanguageOptions className={styles.mobileLanguage} />
            </div>
          </div>
        </dialog>
      </nav>
    </div>
  );
}
