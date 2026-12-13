"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useBooking } from "@/components/booking/BookingProvider";
import { BLOG_ENABLED } from "@/data/blog";
import { DEPARTMENTS, DOCTORS } from "@/data/hospitalData";
import shared from "./shared.module.css";
import styles from "./LanderHeader.module.css";
import { ASSETS, PHONE, tel } from "./content";

const DEPARTMENT_LINKS = DEPARTMENTS.map((d) => ({
  label: d.name.replace(/ Department$/, ""),
  href: `/departments/${d.slug}`,
}));

const DOCTOR_LINKS = DOCTORS.map((d) => ({ label: d.name, href: `/doctors/${d.slug}` }));

function NavDropdown({
  label,
  href,
  items,
}: {
  label: string;
  href: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div className={styles.dropdown}>
      <Link href={href} className={styles.navLink}>
        {label}
        <img className={styles.chevron} src={ASSETS.chevron} alt="" width={12} height={12} />
      </Link>
      <div className={styles.menu}>
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.menuLink}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <Link href="/" className={styles.brand} aria-label="Maya Hospital home">
      <img className={styles.emblem} src={ASSETS.emblem} alt="" width={45} height={52} />
      <span className={styles.wordmark}>
        <span className={styles.wordmarkTitle}>Maya Hospital</span>
        <span className={styles.wordmarkSub}>AND MULTI-SPECIALITY CENTRE</span>
      </span>
    </Link>
  );
}

export default function LanderHeader() {
  const openBooking = useBooking();
  const menu = useRef<HTMLDialogElement>(null);

  // The full menu bar is back from 1201px, so the phone menu has no place there.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1201px)");
    const onChange = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <div role="banner" className={styles.header}>
      <div className={styles.utilityBar}>
        <div className={`${shared.container} ${styles.utilityInner}`}>
          <p className={styles.utilityLeft}>
            MAYA HOSPITAL AND MULTISPECIALITY CENTRE, LAKHIMPUR KHERI, 262701
          </p>
          <p className={styles.utilityRight}>
            FOR{" "}
            <a href={tel(PHONE.emergency)} className={styles.utilityUnderline}>
              EMERGENCY SERVICES
            </a>{" "}
            OR BOOKING ENQUIRIES<span className={styles.utilityLead}>, CONTACT ON:</span>{" "}
            <span className={styles.utilityNumbers}>
              <a href={tel(PHONE.emergency)} className={styles.utilityPhone}>
                {PHONE.emergency}
              </a>{" "}
              OR{" "}
              <a href={tel(PHONE.secondary)} className={styles.utilityPhone}>
                {PHONE.secondary}
              </a>
            </span>
          </p>
        </div>
      </div>

      <nav className={styles.nav} aria-label="Main">
        <div className={`${shared.container} ${styles.navInner}`}>
          <Brand />

          <div className={styles.links}>
            <Link href="/#approach" className={styles.navLink}>
              About us
            </Link>
            <NavDropdown label="Departments" href="/departments" items={DEPARTMENT_LINKS} />
            <NavDropdown label="Our doctors" href="/doctors" items={DOCTOR_LINKS} />
            {BLOG_ENABLED ? (
              <a href="/blog" className={styles.navLink}>
                Wellness blog
              </a>
            ) : (
              <Link href="/#patient-guide" className={styles.navLink}>
                Patient guide
              </Link>
            )}
          </div>

          <button
            type="button"
            className={`${shared.button} ${shared.navy} ${styles.cta} square-keep`}
            onClick={() => openBooking()}
          >
            Book an appointment
          </button>

          <button
            type="button"
            className={`${styles.menuToggle} square-keep`}
            aria-haspopup="dialog"
            aria-label="Open menu"
            onClick={() => menu.current?.showModal()}
          >
            <span className={styles.menuBars} />
          </button>
        </div>

        <dialog
          ref={menu}
          className={styles.mobileMenu}
          aria-label="Menu"
          onClick={(e) => (e.target as Element).closest("a") && menu.current?.close()}
        >
          <div className={styles.mobileMenuPage}>
            <div className={`${shared.container} ${styles.navInner}`}>
              <Brand />
              <button
                type="button"
                className={`${styles.menuToggle} square-keep`}
                aria-label="Close menu"
                onClick={() => menu.current?.close()}
              >
                <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className={styles.mobileLinks}>
              <Link href="/#approach">About us</Link>
              <Link href="/departments">Departments</Link>
              <Link href="/doctors">Our doctors</Link>
              <Link href="/#patient-guide">Patient guide</Link>
              {BLOG_ENABLED && <a href="/blog">Wellness blog</a>}
              <button
                type="button"
                className={`${shared.button} ${shared.navy} square-keep`}
                onClick={() => {
                  menu.current?.close();
                  openBooking();
                }}
              >
                Book an appointment
              </button>
            </div>
          </div>
        </dialog>
      </nav>
    </div>
  );
}
