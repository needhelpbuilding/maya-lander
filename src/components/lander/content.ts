import { BLOG_ENABLED } from "@/data/blog";
import { DEPARTMENTS, HOSPITAL_INFO } from "@/data/hospitalData";

/** Static copy and asset paths for the home page lander (Figma node 100:558). */

const A = "/lander";

export const PHONE = {
  emergency: HOSPITAL_INFO.emergencyPhone,
  booking: HOSPITAL_INFO.bookingPhone,
  secondary: HOSPITAL_INFO.secondaryPhone,
};

export const tel = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Maya+Hospital+Meerpur+Lakhimpur+Kheri+262701";

export const ASSETS = {
  emblem: `${A}/maya-emblem.webp`,
  emblemWhite: `${A}/maya-emblem-white.webp`,
  heroPhoto: `${A}/hero-surgery.webp`,
  chevron: `${A}/chevron-down.svg`,
  star: `${A}/star.svg`,
  approachDoctor: `${A}/approach-doctor.webp`,
  ellipseApproach: `${A}/ellipse-approach.svg`,
  award: `${A}/award-felicitation.webp`,
  storeBadges: `${A}/store-badges.jpg`,
  iphoneFrame: `${A}/iphone-frame.png`,
  appScreen: `${A}/app-screen.webp`,
  appScreenMask: `${A}/app-screen-mask.svg`,
  monogramTile: `${A}/monogram-pattern-tile.webp`,
  facade: `${A}/hospital-facade.webp`,
  map: `${A}/hospital-map.webp`,
  captionPin: `${A}/caption-pin.svg`,
  locationPin: `${A}/location-pin.svg`,
  emergencyPhone: `${A}/emergency-phone.svg`,
};

/** One positioned SVG layer of a department illustration (px within a 264.96×198.72 artboard). */
export interface ArtLayer {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DepartmentCard {
  /** Department page and booking key, or null for "Not sure?". */
  slug: string | null;
  name: string;
  /** What people come with, in everyday words. */
  blurb: string;
  /** Card background, named after the gradient token it uses. */
  tone: "cardiology" | "neurology" | "orthopaedics" | "paediatrics" | "general-medicine" | "diagnostics";
  art: ArtLayer[];
}

const layer = (name: string, x = 0, y = 0, w = 264.96, h = 198.72): ArtLayer => ({
  src: `${A}/${name}.svg`,
  x,
  y,
  w,
  h,
});

export const DEPARTMENT_CARDS: DepartmentCard[] = [
  {
    slug: "general-surgery",
    name: "General surgery",
    blurb: "Gallbladder stones, hernia, appendix.",
    tone: "cardiology",
    art: [
      layer("general-medicine-clipboard", 90.96, 23.63, 91.8537, 138.221),
      layer("general-medicine-stethoscope", 43.89, 30.48, 173.075, 144.395),
      layer("general-medicine-wellbeing-leaf", 194.86, 38.08, 20.975, 27.6001),
    ],
  },
  {
    slug: "gynecology-obstetrics",
    name: "Women & maternity",
    blurb: "Pregnancy, delivery, women’s health.",
    tone: "paediatrics",
    art: [layer("gynecology-obstetrics-art")],
  },
  {
    slug: "urology",
    name: "Urology",
    blurb: "Kidney stones, prostate, urine problems.",
    tone: "orthopaedics",
    art: [layer("urology-art")],
  },
  {
    slug: "neurosurgery",
    name: "Neurosurgery",
    blurb: "Brain, spine and nerve problems.",
    tone: "neurology",
    art: [
      layer("neurology-support-line", 61.27, 24.67, 134.688, 149.206),
      layer("neurology-brain", 72.61, 45.01, 131.032, 118.059),
      layer("neurology-neural-connections", 145.68, 35.81, 78.0529, 106.867),
    ],
  },
  {
    slug: "anorectal-surgery",
    name: "Anorectal surgery",
    blurb: "Piles, fissure and fistula.",
    tone: "general-medicine",
    art: [layer("anorectal-surgery-art")],
  },
  {
    slug: null,
    name: "Not sure?",
    blurb: "Tell us the problem. We will guide you.",
    tone: "diagnostics",
    art: [layer("not-sure-art")],
  },
];

export const PRINCIPLES = [
  { n: "01", title: "Time to listen", body: "Your questions come first." },
  { n: "02", title: "Clarity at every step", body: "Know your options and what comes next." },
  { n: "03", title: "Care, together", body: "For you and your family." },
];

export const APP_FEATURES = [
  "Access prescriptions",
  "Book consultations",
  "Manage patient records",
  "Consult online",
];

export interface FooterLink {
  label: string;
  href: string;
  /** When set, the link opens the appointment dialog instead of navigating. */
  action?: "book";
}

export const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "About Maya Hospital", href: "/#approach" },
      { label: "Our doctors", href: "/doctors" },
      { label: "Recognition", href: "/#recognition" },
      ...(BLOG_ENABLED ? [{ label: "Wellness blog", href: "/blog" }] : []),
      { label: "Careers", href: "/#contact" },
    ],
  },
  {
    title: "Departments",
    links: DEPARTMENTS.map((d) => ({
      label: d.name.replace(/ Department$/, ""),
      href: `/departments/${d.slug}`,
    })),
  },
  {
    title: "For patients",
    links: [
      { label: "Book an appointment", href: "#book", action: "book" as const },
      { label: "Preparing for your visit", href: "/consultancy" },
      { label: "Maya Hospital app", href: "/#app" },
      { label: "Contact & location", href: "/#contact" },
    ],
  },
];
