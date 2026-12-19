/**
 * Questions answered on the home page (FAQ section and its FAQPage JSON-LD).
 * Written the way people in Lakhimpur Kheri ask them, so the answers can be
 * found and quoted by search and AI answers. Facts come from hospitalData.ts,
 * hospitalServices.ts and the patient guide; nothing here is new.
 * {emergency} and {booking} become phone numbers. Hindi is in i18n/hindi.ts.
 */
export interface HomeQuestion {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

export const HOME_FAQ: HomeQuestion[] = [
  {
    q: "Is Maya Hospital open 24 hours in Lakhimpur?",
    a: "Yes. Maya Hospital in Meerpur, Lakhimpur Kheri is open 24 hours a day, 7 days a week, with emergency care at any hour. In an emergency, call {emergency} or come straight to the hospital. You do not need an appointment.",
  },
  {
    q: "Is there a free ambulance?",
    a: "Call {emergency} and ask for the ambulance. It is free. Tell us a landmark near you and keep your phone on.",
  },
  {
    q: "Which treatments are available at Maya Hospital?",
    a: "General and keyhole surgery, women’s health and deliveries, urology, brain and spine surgery (neurosurgery), and laser treatment for piles, fissure and fistula. We also treat children, with an NICU for newborns, bones and joints, ear, nose and throat problems, fevers and long-term illness.",
    link: { label: "See our departments", href: "/departments" },
  },
  {
    q: "Is there an ICU?",
    a: "Yes. There is an ICU for very ill patients and an NICU for newborn babies who need extra care.",
  },
  {
    q: "Where is Maya Hospital in Lakhimpur Kheri?",
    a: "On Aira Road in Meerpur, near Children’s Academy School, Lakhimpur Kheri 262701. Reception can guide you on the phone.",
    link: { label: "Open in Google Maps", href: "map" },
  },
  {
    q: "How do I get an appointment?",
    a: "Send an enquiry from this website or call {booking}. Reception confirms the doctor, day and time. Please wait for that before you travel.",
  },
  {
    q: "Can I use Ayushman Bharat or insurance?",
    a: "Yes. Bring the card and a photo ID, and ask reception before the treatment what is covered.",
  },
  {
    q: "Are tests and medicines available in the hospital?",
    a: "Yes. The hospital has its own pathology for tests and a pharmacy for medicines, both inside the building.",
  },
  {
    q: "How can I review Maya Hospital on Google?",
    a: "Scan the QR code in the reviews section with your phone camera, or tap “Write a review”. It opens our Google page, where you can give stars and write about your visit.",
  },
];
