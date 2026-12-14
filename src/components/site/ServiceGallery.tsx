"use client";
/* eslint-disable @next/next/no-img-element */

import { Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BOOKING_DEPARTMENTS } from "@/components/booking/data";
import { DEPARTMENT_CARDS } from "@/components/lander/content";
import { getDepartmentBySlug, getDoctorsByDepartment, visitingHours } from "@/data/hospitalData";
import T from "@/i18n/T";
import styles from "./about.module.css";

/** The departments side by side: the one under the pointer opens up, and each leads to its page. */
export default function ServiceGallery() {
  const [active, setActive] = useState(0);
  return (
    <ul className={styles.gallery}>
      {DEPARTMENT_CARDS.filter((c) => c.slug).map((card, i) => {
        const department = getDepartmentBySlug(card.slug!)!;
        const doctor = getDoctorsByDepartment(department.slug)[0];
        const icon = BOOKING_DEPARTMENTS.find((b) => b.key === department.slug)?.icon;
        return (
          <li key={department.slug} className={styles.panel} data-active={active === i || undefined}>
            <Link
              href={`/departments/${department.slug}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <Image className={styles.panelPhoto} src={doctor.image} alt="" width={1080} height={1350} sizes="(max-width: 1100px) 100vw, 560px" />
              <span className={styles.panelText}>
                <span className={styles.panelIcon}>{icon && <img src={icon.src} alt="" width={26} height={26} />}</span>
                <span className={styles.panelName}>
                  <T>{card.name}</T>
                </span>
                <span className={styles.panelMore}>
                  <span>
                    <span className={styles.panelBlurb}>
                      <T>{card.blurb}</T>
                    </span>
                    <span className={styles.panelDoctor}>
                      <T>{doctor.name}</T>
                    </span>
                    <span className={styles.panelHours}>
                      <Clock size={18} aria-hidden="true" />
                      <T>{visitingHours(department.timing)}</T>
                    </span>
                  </span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
