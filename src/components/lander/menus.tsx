/* eslint-disable @next/next/no-img-element */
import { Ambulance, Award, Hospital, MapPin, Stethoscope } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { BOOKING_DEPARTMENTS } from "@/components/booking/data";
import { DEPARTMENTS, DOCTORS } from "@/data/hospitalData";
import { GUIDE_TOPICS } from "@/data/patientGuide";
import { GUIDE_ICONS } from "@/components/site/guideIcons";
import { DEPARTMENT_CARDS } from "./content";

export interface MenuItem {
  label: string;
  note?: string;
  href: string;
  icon: ReactNode;
}

export interface Menu {
  label: string;
  href: string;
  items: MenuItem[];
}

const line = { size: 24, strokeWidth: 1.5, "aria-hidden": true } as const;

/** The dropdowns of the menu bar. The phone menu shows their names only. */
export const MENUS: Menu[] = [
  {
    label: "About us",
    href: "/about",
    items: [
      { label: "Our hospital", note: "Our story and founder", href: "/about#story", icon: <Hospital {...line} /> },
      { label: "Our services", note: "Treatments and departments", href: "/about#services", icon: <Stethoscope {...line} /> },
      { label: "Facilities", note: "Emergency, ICU, ambulance, pharmacy", href: "/about#facilities", icon: <Ambulance {...line} /> },
      { label: "Our award", note: "Amar Ujala recognition", href: "/about#award", icon: <Award {...line} /> },
      { label: "Contact and location", note: "Phone numbers and map", href: "/about#reach", icon: <MapPin {...line} /> },
    ],
  },
  {
    label: "Departments",
    href: "/departments",
    items: DEPARTMENTS.map((d) => {
      const card = DEPARTMENT_CARDS.find((c) => c.slug === d.slug);
      const icon = BOOKING_DEPARTMENTS.find((b) => b.key === d.slug)?.icon;
      return {
        label: card?.name ?? d.shortName,
        note: card?.blurb,
        href: `/departments/${d.slug}`,
        icon: icon && <img src={icon.src} alt="" width={26} height={26} />,
      };
    }),
  },
  {
    label: "Our doctors",
    href: "/doctors",
    items: DOCTORS.map((d) => ({
      label: d.name,
      note: d.department,
      href: `/doctors/${d.slug}`,
      icon: <Image src={d.image} alt="" width={44} height={44} sizes="44px" data-photo="" />,
    })),
  },
  {
    label: "Patient guide",
    href: "/patient-guide",
    items: GUIDE_TOPICS.map((topic) => {
      const Icon = GUIDE_ICONS[topic.id];
      return { label: topic.title, href: `/patient-guide#${topic.id}`, icon: <Icon {...line} /> };
    }),
  },
];
