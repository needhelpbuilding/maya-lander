"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState } from "react";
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

export default function LanderHeader() {
  const openBooking = useBooking();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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
          <Link href="/" className={styles.brand} aria-label="Maya Hospital home">
            <img className={styles.emblem} src={ASSETS.emblem} alt="" width={45} height={52} />
            <span className={styles.wordmark}>
              <span className={styles.wordmarkTitle}>Maya Hospital</span>
              <span className={styles.wordmarkSub}>AND MULTI-SPECIALITY CENTRE</span>
            </span>
          </Link>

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
            aria-expanded={open}
            aria-controls="lander-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.menuBars} data-open={open} />
          </button>
        </div>

        <div id="lander-mobile-menu" className={styles.mobileMenu} data-open={open} hidden={!open}>
          <Link href="/#approach" onClick={() => setOpen(false)}>
            About us
          </Link>
          <Link href="/departments" onClick={() => setOpen(false)}>
            Departments
          </Link>
          <Link href="/doctors" onClick={() => setOpen(false)}>
            Our doctors
          </Link>
          <Link href="/#patient-guide" onClick={() => setOpen(false)}>
            Patient guide
          </Link>
          {BLOG_ENABLED && <a href="/blog">Wellness blog</a>}
          <button
            type="button"
            className={`${shared.button} ${shared.navy} square-keep`}
            onClick={() => {
              setOpen(false);
              openBooking();
            }}
          >
            Book an appointment
          </button>
        </div>
      </nav>
    </div>
  );
}
