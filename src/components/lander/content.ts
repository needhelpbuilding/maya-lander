import { BLOG_ORIGIN } from "@/config/site";
import { DEPARTMENTS, HOSPITAL_INFO } from "@/data/hospitalData";

/** Static copy and asset paths for the home page lander (Figma node 100:558). */

const A = "/lander";

export const PHONE = {
  emergency: HOSPITAL_INFO.emergencyPhone,
  booking: HOSPITAL_INFO.bookingPhone,
  secondary: HOSPITAL_INFO.secondaryPhone,
};

export const tel = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

/** The hospital's own place on Google Maps, for links that open the app. */
export const MAPS_URL = "https://www.google.com/maps?cid=10088865893109787588";

/** The hospital's Google place (same place as MAPS_URL), for reviews. */
export const GOOGLE_PLACE_ID = "ChIJb1Zbtg81nzkRxOtcoRPaAow";

/** Opens Google's "write a review" box for the hospital. The QR code holds this address. */
export const GOOGLE_WRITE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;

/** Every Google review of the hospital. */
export const GOOGLE_REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${GOOGLE_PLACE_ID}`;

/** The same place as a live map (Google Maps > Share > Embed a map). */
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14100.050083903603!2d80.8001152!3d27.9322614!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399f350fb65b566f%3A0x8c02da13a15cebc4!2sMAYA%20Hospital%20and%20Multi-speciality%20Centre!5e0!3m2!1sen!2sin!4v1797229321444!5m2!1sen!2sin";

export const ASSETS = {
  emblem: `${A}/maya-emblem.webp`,
  emblemWhite: `${A}/maya-emblem-white.webp`,
  emblemWhiteSmall: `${A}/maya-emblem-white-small.webp`,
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
  captionPin: `${A}/caption-pin.svg`,
  locationPin: `${A}/location-pin.svg`,
  emergencyPhone: `${A}/emergency-phone.svg`,
  /** QR code of GOOGLE_WRITE_REVIEW_URL (made with the qrcode npm package, error level M). */
  reviewQr: `${A}/google-review-qr.svg`,
  /* Illustrations in the department-card style, on a 264.96×198.72 board. */
  reviewsArt: `${A}/reviews-art.svg`,
  helpArt: `${A}/help-art.svg`,
  /** White line drawing for the navy contact band. */
  careBandArt: `${A}/care-band-art.svg`,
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
      { label: "About Maya Hospital", href: "/about" },
      { label: "Our doctors", href: "/doctors" },
      { label: "All services", href: "/services" },
      { label: "Reviews and trust", href: "/review" },
      { label: "Recognition", href: "/about#award" },
      { label: "Wellness blog", href: BLOG_ORIGIN },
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
      { label: "Patient guide", href: "/patient-guide" },
      { label: "Preparing for your visit", href: "/consultancy" },
      { label: "Maya Hospital app", href: "/#app" },
      { label: "Contact & location", href: "/#contact" },
    ],
  },
];
