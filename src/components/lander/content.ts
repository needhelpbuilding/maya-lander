import { HOSPITAL_INFO } from "@/data/hospitalData";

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
  emblem: `${A}/maya-emblem.png`,
  emblemWhite: "/White Caduceus Laurel Monogram.png",
  heroPhoto: "/Focused Surgical Team in a Modern Operating Room.png",
  chevron: `${A}/chevron-down.svg`,
  star: `${A}/star.svg`,
  approachDoctor: `${A}/approach-doctor.png`,
  ellipseApproach: `${A}/ellipse-approach.svg`,
  ellipseDoctor: `${A}/ellipse-doctor.svg`,
  award: `${A}/award-felicitation.png`,
  patientConversation: `${A}/patient-conversation.jpg`,
  storeBadges: `${A}/store-badges.jpg`,
  iphoneFrame: `${A}/iphone-frame.png`,
  appScreen: `${A}/app-screen.png`,
  appScreenMask: `${A}/app-screen-mask.svg`,
  monogramTile: `${A}/monogram-pattern-tile.png`,
  facade: `${A}/hospital-facade.png`,
  map: `${A}/hospital-map.png`,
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
  key: string;
  name: string;
  blurb: string;
  linkColor: "deep" | "action";
  borderAlt?: boolean;
  icon: { src: string; w: number; h: number };
  art: ArtLayer[];
  artLabel: string;
}

const layer = (name: string, x: number, y: number, w: number, h: number): ArtLayer => ({
  src: `${A}/${name}.svg`,
  x,
  y,
  w,
  h,
});

export const DEPARTMENT_CARDS: DepartmentCard[] = [
  {
    key: "cardiology",
    name: "Cardiology",
    blurb: "Care for your heart.",
    linkColor: "deep",
    icon: { src: `${A}/cardiology-icon.svg`, w: 42.8457, h: 43.2937 },
    artLabel: "Heart and rhythm",
    art: [
      layer("cardiology-soft-accents", 46.37, 53.24, 166.704, 110.155),
      layer("cardiology-ecg-back", 48.22, 80.76, 159.684, 47.0226),
      layer("cardiology-great-vessels", 85.29, 17.93, 92.1838, 74.5202),
      layer("cardiology-heart-body", 80.78, 67.54, 99.6293, 102.306),
      layer("cardiology-ecg-front", 54.65, 95.21, 166.108, 48.8521),
    ],
  },
  {
    key: "neurology",
    name: "Neurology",
    blurb: "Support for brain and nerve health.",
    linkColor: "action",
    borderAlt: true,
    icon: { src: `${A}/neurology-icon.svg`, w: 42.4978, h: 41.1891 },
    artLabel: "Neural connections",
    art: [
      layer("neurology-support-line", 61.27, 24.67, 134.688, 149.206),
      layer("neurology-brain", 72.61, 45.01, 131.032, 118.059),
      layer("neurology-neural-connections", 145.68, 35.81, 78.0529, 106.867),
    ],
  },
  {
    key: "orthopaedics",
    name: "Orthopaedics",
    blurb: "Move towards feeling better.",
    linkColor: "action",
    icon: { src: `${A}/orthopaedics-icon.svg`, w: 42.7131, h: 48.2022 },
    artLabel: "Freedom of movement",
    art: [
      layer("orthopaedics-motion-ribbon", 48.67, 62.93, 166.868, 98.0103),
      layer("orthopaedics-femur", 101.9, 18.82, 58.4781, 94.9806),
      layer("orthopaedics-fibula", 141.64, 126.31, 23.511, 51.111),
      layer("orthopaedics-tibia", 102.19, 117.38, 55.0172, 62.0256),
      layer("orthopaedics-patella", 157.09, 93.9, 17.8296, 27.8926),
      layer("orthopaedics-foreground-ribbon", 61.82, 105.98, 142.416, 50.3992),
      layer("orthopaedics-movement-accents", 49.68, 37.54, 167.322, 133.584),
    ],
  },
  {
    key: "paediatrics",
    name: "Paediatrics",
    blurb: "Gentle care for growing lives.",
    linkColor: "action",
    icon: { src: `${A}/paediatrics-icon.svg`, w: 42.4612, h: 40.3939 },
    artLabel: "Little lives",
    art: [
      layer("paediatrics-soft-backdrop", 42.98, 44.35, 179.422, 126.532),
      layer("paediatrics-protective-hand", 25.39, 87.2, 67.8357, 68.4481),
      layer("paediatrics-child", 64.03, 28.86, 106.963, 143.909),
      layer("paediatrics-teddy", 135.38, 92.73, 54.9011, 73.9681),
      layer("paediatrics-child-embrace", 66.25, 132.48, 90.9828, 29.808),
      layer("paediatrics-medical-sparkle", 194.3, 47.46, 26.496, 26.496),
    ],
  },
  {
    key: "general-medicine",
    name: "General medicine",
    blurb: "Your first step to better health.",
    linkColor: "action",
    icon: { src: `${A}/general-medicine-icon.svg`, w: 42.8889, h: 51.853 },
    artLabel: "Everyday wellbeing",
    art: [
      layer("general-medicine-clipboard", 90.96, 23.63, 91.8537, 138.221),
      layer("general-medicine-stethoscope", 43.89, 30.48, 173.075, 144.395),
      layer("general-medicine-wellbeing-leaf", 194.86, 38.08, 20.975, 27.6001),
    ],
  },
  {
    key: "diagnostics",
    name: "Diagnostics",
    blurb: "A clearer picture of your health.",
    linkColor: "deep",
    icon: { src: `${A}/diagnostics-icon.svg`, w: 42.6471, h: 57.5424 },
    artLabel: "A clearer picture",
    art: [
      layer("diagnostics-magnification-motif", 64.04, 24.28, 130.272, 130.272),
      layer("diagnostics-microscope", 61.36, 31.19, 104.18, 138.552),
      layer("diagnostics-test-tubes", 170.28, 90.8, 54.648, 76.728),
    ],
  },
];

export const PRINCIPLES = [
  { n: "01", title: "Time to listen", body: "Your questions come first." },
  { n: "02", title: "Clarity at every step", body: "Know your options and what comes next." },
  { n: "03", title: "Care, together", body: "For you and your family." },
];

/**
 * Doctor spotlight cards. `gapBefore` / `rowH` reproduce the design's row
 * spacing (the last portrait runs past its card and is clipped by the section). Copy is the placeholder text from the Figma design —
 * replace with real doctor details before launch.
 */
export const DOCTOR_SPOTLIGHTS = [
  {
    photo: `${A}/doctor-1.png`,
    gapBefore: 38,
    rowH: 462,
    photoH: 462,
    photoLeft: 0,
    cardLeft: 157,
    name: "Dr. ABC Kumar",
    department: "XYZ DEPARTMENT",
    qualification: "P.hd in Yapping",
    experience: "5+ Years Experience, Oxford University",
  },
  {
    photo: `${A}/doctor-2.png`,
    gapBefore: 49,
    rowH: 462,
    photoH: 462,
    photoLeft: 15,
    cardLeft: 206,
    name: "Dr. ABC Kumar",
    department: "XYZ DEPARTMENT",
    qualification: "P.hd in Yapping",
    experience: "5+ Years Experience, Oxford University",
  },
  {
    photo: `${A}/doctor-3.png`,
    gapBefore: 47,
    rowH: 460,
    photoH: 460,
    photoLeft: 22,
    cardLeft: 206,
    name: "Dr. ABC Kumar",
    department: "XYZ DEPARTMENT",
    qualification: "P.hd in Yapping",
    experience: "5+ Years Experience, Oxford University",
  },
  {
    photo: `${A}/doctor-4.png`,
    gapBefore: 171,
    rowH: 392,
    photoH: 403,
    photoLeft: 0,
    cardLeft: 206,
    name: "Dr. ABC Kumar",
    department: "XYZ DEPARTMENT",
    qualification: "P.hd in Yapping",
    experience: "5+ Years Experience, Oxford University",
  },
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
      { label: "About Maya Hospital", href: "#approach" },
      { label: "Our doctors", href: "/doctors" },
      { label: "Our approach", href: "#approach" },
      { label: "Recognition", href: "#recognition" },
      { label: "Careers", href: "#contact" },
      { label: "Social", href: HOSPITAL_INFO.justdialUrl },
    ],
  },
  {
    title: "Departments",
    links: DEPARTMENT_CARDS.map((d) => ({ label: d.name, href: "/departments" })),
  },
  {
    title: "For patients",
    links: [
      { label: "Book an appointment", href: "#book", action: "book" as const },
      { label: "Preparing for your visit", href: "#patient-guide" },
      { label: "Patient stories", href: "#patient-stories" },
      { label: "Maya Hospital app", href: "#app" },
      { label: "Contact & location", href: "#contact" },
    ],
  },
];
