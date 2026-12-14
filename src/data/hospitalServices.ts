/**
 * Care without a department page, and the facilities, as listed in the
 * hospital's 2026 brochure. Shown on /about.
 */
export type ServiceId = "laparoscopy" | "laser" | "bones" | "children" | "ent" | "infertility" | "longterm" | "fever";

export interface Service {
  id: ServiceId;
  title: string;
  text: string;
  /** The department that does it, when it has a page. */
  department?: string;
}

export const MORE_SERVICES: Service[] = [
  { id: "laparoscopy", title: "Keyhole surgery", text: "Operations through small cuts, with a camera.", department: "general-surgery" },
  { id: "laser", title: "Laser treatment", text: "Piles, fistula, pilonidal sinus and varicose veins.", department: "anorectal-surgery" },
  { id: "infertility", title: "Infertility", text: "Help for couples who find it hard to conceive.", department: "gynecology-obstetrics" },
  { id: "bones", title: "Bones and joints", text: "Bone problems, and operations with a C-arm machine." },
  { id: "children", title: "Children", text: "Children’s illnesses, with an NICU for newborns." },
  { id: "ent", title: "Ear, nose and throat", text: "Care from an ENT specialist." },
  { id: "longterm", title: "Long-term illness", text: "Sugar, blood pressure, asthma, heart and thyroid." },
  { id: "fever", title: "Fever", text: "All fevers, with dengue, malaria and typhoid." },
];

export type FacilityId = "icu" | "ambulance" | "pharmacy" | "rooms";

/** Emergency care has its own, larger tile on the page. */
export const FACILITIES: { id: FacilityId; title: string; text: string }[] = [
  { id: "ambulance", title: "Free ambulance", text: "Call us and ask for the ambulance. You do not pay for it." },
  { id: "icu", title: "ICU and NICU", text: "Close care for very ill patients and for newborn babies." },
  { id: "pharmacy", title: "Pharmacy and pathology", text: "Medicines and tests inside the hospital." },
  { id: "rooms", title: "Private rooms", text: "With AC, without AC and deluxe, with central oxygen." },
];
