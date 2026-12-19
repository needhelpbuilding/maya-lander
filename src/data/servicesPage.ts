/**
 * Words for /services and /review. Everything here restates what the department
 * data, the 2026 brochure (hospitalServices.ts) and HOSPITAL_INFO already say,
 * in plain words. Nothing new is claimed.
 */

/** What each department treats, keyed by department slug. From DEPARTMENTS[].services. */
export const DEPARTMENT_TREATS: Record<string, string[]> = {
  "general-surgery": [
    "Stomach and abdominal problems",
    "Gallbladder stones",
    "Hernia and appendicitis",
    "Lumps and tumours",
    "Head injuries",
    "Operations of the uterus",
  ],
  "gynecology-obstetrics": [
    "Check-ups through pregnancy",
    "Normal and caesarean delivery, with the labour room open 24 hours",
    "Help for couples who find it hard to conceive",
    "Repeated miscarriages",
    "Irregular periods and white discharge",
    "Fibroids, cysts and lumps in the uterus",
    "Removal of the uterus (hysterectomy)",
  ],
  urology: [
    "Kidney and urine stones, removed through an endoscope (PCNL, URSL)",
    "Enlarged prostate, with TURP surgery when needed",
    "Urine infections",
    "Men’s reproductive health",
  ],
  neurosurgery: [
    "Brain and spine operations",
    "Surgery through an endoscope (neuro-endoscopy)",
    "Slipped disc and back pain, with keyhole spine surgery",
    "Head and spine injuries",
  ],
  "anorectal-surgery": [
    "Piles and warts",
    "Fistula and fissure",
    "Fissure operations (fissurectomy, sphincterotomy)",
    "Pilonidal sinus",
    "Varicose veins",
  ],
};

/** From HOSPITAL_INFO.paymentMethods. */
export const PAYMENT_METHODS = [
  "Cash",
  "UPI",
  "Debit and credit cards",
  "Net banking",
  "Cheque or demand draft",
  "Ayushman Bharat and health insurance",
];

export type TrustId = "award" | "emergency" | "ambulance" | "doctors" | "inside" | "payment";

/** Reasons to trust the hospital, each one stated elsewhere on the site. */
export const TRUST_POINTS: { id: TrustId; title: string; text: string; href?: string }[] = [
  {
    id: "award",
    title: "Awarded best hospital in Lakhimpur City",
    text: "Maya Hospital received this recognition on stage from Amar Ujala.",
    href: "/about#award",
  },
  { id: "emergency", title: "Open 24 hours", text: "Emergency care at any hour. Come straight in, no appointment needed." },
  { id: "ambulance", title: "Free ambulance", text: "Call us and ask for the ambulance. You do not pay for it." },
  {
    id: "doctors",
    title: "Specialist doctors",
    text: "Surgeons with M.S., M.Ch and DrNB degrees. See each doctor’s days and qualifications.",
    href: "/doctors",
  },
  { id: "inside", title: "Tests and medicines inside", text: "Pathology and pharmacy in the hospital, so families do not have to run around." },
  { id: "payment", title: "Ayushman Bharat accepted", text: "Pay by cash, UPI or card. Ayushman Bharat and health insurance are accepted." },
];

/** Three steps on /review. */
export const REVIEW_STEPS = [
  { title: "Tap “Write a review”", text: "Google opens on our page. Sign in with your Google account if it asks." },
  { title: "Choose the stars", text: "One star is poor, five stars is excellent." },
  { title: "Write a line and post", text: "Say what went well or what we should do better. Then tap Post." },
];
