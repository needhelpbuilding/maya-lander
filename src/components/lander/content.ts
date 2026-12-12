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
  patientConversation: `${A}/patient-conversation.jpg`,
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
  /** Department page, or "#book" to open the booking enquiry. */
  href: string;
  name: string;
  blurb: string;
  linkText: string;
  linkColor: "deep" | "action";
  /** Card background, named after the gradient token it uses. */
  tone: "cardiology" | "neurology" | "orthopaedics" | "paediatrics" | "general-medicine" | "diagnostics";
  icon: { src: string; w: number; h: number };
  art: ArtLayer[];
  artLabel: string;
}

const layer = (name: string, x = 0, y = 0, w = 264.96, h = 198.72): ArtLayer => ({
  src: `${A}/${name}.svg`,
  x,
  y,
  w,
  h,
});

const EXPLORE = "Explore department";

export const DEPARTMENT_CARDS: DepartmentCard[] = [
  {
    href: "/departments/general-surgery",
    name: "General surgery",
    blurb: "Gallstones, hernia, appendix.",
    linkText: EXPLORE,
    linkColor: "deep",
    tone: "cardiology",
    icon: { src: `${A}/general-medicine-icon.svg`, w: 42.8889, h: 51.853 },
    artLabel: "clipboard and stethoscope",
    art: [
      layer("general-medicine-clipboard", 90.96, 23.63, 91.8537, 138.221),
      layer("general-medicine-stethoscope", 43.89, 30.48, 173.075, 144.395),
      layer("general-medicine-wellbeing-leaf", 194.86, 38.08, 20.975, 27.6001),
    ],
  },
  {
    href: "/departments/gynecology-obstetrics",
    name: "Women & maternity",
    blurb: "Pregnancy, delivery, women’s health.",
    linkText: EXPLORE,
    linkColor: "action",
    tone: "paediatrics",
    icon: { src: `${A}/gynecology-obstetrics-icon.svg`, w: 46, h: 46 },
    artLabel: "sleeping newborn",
    art: [layer("gynecology-obstetrics-art")],
  },
  {
    href: "/departments/urology",
    name: "Urology",
    blurb: "Kidney stones, prostate, urine problems.",
    linkText: EXPLORE,
    linkColor: "action",
    tone: "orthopaedics",
    icon: { src: `${A}/urology-icon.svg`, w: 46, h: 46 },
    artLabel: "kidneys and bladder",
    art: [layer("urology-art")],
  },
  {
    href: "/departments/neurosurgery",
    name: "Neurosurgery",
    blurb: "Brain, spine and nerve problems.",
    linkText: EXPLORE,
    linkColor: "action",
    tone: "neurology",
    icon: { src: `${A}/neurology-icon.svg`, w: 42.4978, h: 41.1891 },
    artLabel: "brain and nerves",
    art: [
      layer("neurology-support-line", 61.27, 24.67, 134.688, 149.206),
      layer("neurology-brain", 72.61, 45.01, 131.032, 118.059),
      layer("neurology-neural-connections", 145.68, 35.81, 78.0529, 106.867),
    ],
  },
  {
    href: "/departments/anorectal-surgery",
    name: "Anorectal surgery",
    blurb: "Piles, fissure and fistula.",
    linkText: EXPLORE,
    linkColor: "action",
    tone: "general-medicine",
    icon: { src: `${A}/anorectal-surgery-icon.svg`, w: 46, h: 46 },
    artLabel: "large intestine",
    art: [layer("anorectal-surgery-art")],
  },
  {
    href: "#book",
    name: "Not sure?",
    blurb: "Tell us the problem. We will guide you.",
    linkText: "Ask us",
    linkColor: "deep",
    tone: "diagnostics",
    icon: { src: `${A}/not-sure-icon.svg`, w: 46, h: 46 },
    artLabel: "speech bubbles",
    art: [layer("not-sure-art")],
  },
];

export const PRINCIPLES = [
  { n: "01", title: "Time to listen", body: "Your questions come first." },
  { n: "02", title: "Clarity at every step", body: "Know your options and what comes next." },
  { n: "03", title: "Care, together", body: "For you and your family." },
];

export const PATIENT_STORIES = [
  "“I felt listened to, not rushed. Every step was explained in a way I could understand.”",
  "“From the first conversation, I felt more at ease about what would happen next.”",
  "“Having time to ask my questions made the conversation feel more personal.”",
  "“Clear explanations helped our family feel more prepared for the next step.”",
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
      { label: "Patient stories", href: "/#patient-stories" },
      { label: "Maya Hospital app", href: "/#app" },
      { label: "Contact & location", href: "/#contact" },
    ],
  },
];
