/**
 * The patient guide (/patient-guide). Facts come from hospitalData.ts and the
 * hospital's brochure; anything the hospital has not confirmed, such as visiting
 * times, sends the reader to reception instead. {emergency}, {booking} and
 * {secondary} become phone numbers.
 */
export type GuideTopicId = "emergency" | "reaching" | "doctor" | "admission" | "tests" | "payment" | "home";

export interface GuideQuestion {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

export interface GuideTopic {
  id: GuideTopicId;
  title: string;
  intro: string;
  questions: GuideQuestion[];
}

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: "emergency",
    title: "In an emergency",
    intro: "Emergency care is open day and night, all year.",
    questions: [
      {
        q: "Who should I call?",
        a: "Call {emergency}. The line is open 24 hours. Say where the patient is and what has happened.",
      },
      {
        q: "How do I get the ambulance?",
        a: "Call {emergency} and ask for the ambulance. It is free. Tell us a landmark near you and keep your phone on.",
      },
      {
        q: "Do I need an appointment?",
        a: "No. Come straight to the hospital at any hour.",
      },
      {
        q: "What should I do while I wait?",
        a: "Stay with the patient and keep them still. Do not give food or drink, in case an operation is needed. Keep old reports and current medicines ready to bring.",
      },
    ],
  },
  {
    id: "reaching",
    title: "Reaching the hospital",
    intro: "We are on Aira Road in Meerpur, near Children’s Academy School.",
    questions: [
      {
        q: "What is the address?",
        a: "Maya Hospital, near Children’s Academy School, Aira Road, Meerpur, Lakhimpur Kheri 262701.",
        link: { label: "Open in Google Maps", href: "map" },
      },
      {
        q: "Who can help me find the way?",
        a: "Call reception on {booking} or {secondary} and they will guide you.",
      },
      {
        q: "Is the hospital open at night?",
        a: "Yes, the hospital is open 24 hours, every day. Each doctor has fixed visiting hours, so check the timings before a normal visit.",
        link: { label: "See doctor timings", href: "/consultancy#timings" },
      },
    ],
  },
  {
    id: "doctor",
    title: "Seeing a doctor",
    intro: "Ask for a time first, so that you do not have to wait for long.",
    questions: [
      {
        q: "How do I get an appointment?",
        a: "Send an enquiry from this website or call {booking}. Reception confirms the doctor, day and time. Please wait for that before you travel.",
        link: { label: "How booking works", href: "/consultancy" },
      },
      {
        q: "Which doctor should I see?",
        a: "Look for your problem under our departments. If you are not sure, choose “I’m not sure” in the enquiry and reception will guide you.",
        link: { label: "See our departments", href: "/departments" },
      },
      {
        q: "Which days do the doctors sit?",
        a: "Some doctors sit every day. The urologist and the neurosurgeon come on certain Sundays.",
        link: { label: "See our doctors", href: "/doctors" },
      },
      {
        q: "When should I reach?",
        a: "About 15 minutes before your time, with your old reports and medicines.",
      },
      {
        q: "What if I cannot come?",
        a: "Call {booking} as early as you can. Reception will look for another time.",
      },
    ],
  },
  {
    id: "admission",
    title: "Getting admitted",
    intro: "What to know before a stay or an operation.",
    questions: [
      {
        q: "Which rooms are there?",
        a: "Private rooms with AC, without AC and deluxe rooms. Ask reception which are free and what they cost.",
      },
      {
        q: "Is there an ICU?",
        a: "Yes. There is an ICU for very ill patients and an NICU for newborn babies who need extra care.",
      },
      {
        q: "Can family stay or visit?",
        a: "Ask reception or the ward staff about visiting times and who may stay with the patient, above all in the ICU and NICU.",
      },
      {
        q: "How do I get ready for an operation?",
        a: "Follow what your doctor tells you about food, water and your usual medicines. Our health blog has a simple list for families.",
        link: { label: "How to prepare for surgery", href: "blog:prepare-for-surgery" },
      },
    ],
  },
  {
    id: "tests",
    title: "Tests and medicines",
    intro: "Both are inside the hospital.",
    questions: [
      {
        q: "Can I get tests done here?",
        a: "Yes, the hospital has its own pathology. Bring the doctor’s paper, and ask reception whether you should come without eating.",
      },
      {
        q: "When do I get my report?",
        a: "It depends on the test. Ask when you give the sample, and bring the report to your next visit.",
      },
      {
        q: "Where can I buy medicines?",
        a: "At the pharmacy in the hospital. Show the doctor’s prescription, and ask how and when to take each medicine.",
      },
    ],
  },
  {
    id: "payment",
    title: "Paying the bill",
    intro: "You pay at the hospital, never on this website.",
    questions: [
      {
        q: "How can I pay?",
        a: "Cash, UPI or QR code, debit or credit card, net banking, cheque or demand draft.",
      },
      {
        q: "Can I use Ayushman Bharat or insurance?",
        a: "Yes. Bring the card and a photo ID, and ask reception before the treatment what is covered.",
      },
      {
        q: "How do I know the cost before?",
        a: "Ask reception for the doctor’s fee, and for an estimate before an operation or a stay.",
      },
    ],
  },
  {
    id: "home",
    title: "Going home",
    intro: "Leave with clear answers, and know when to come back.",
    questions: [
      {
        q: "What should I ask before I leave?",
        a: "Which medicines to take and for how long, what to eat, how to look after the wound, when to start work again and when to come for the next visit.",
      },
      {
        q: "When should I come back at once?",
        a: "With fever, bleeding, growing pain, vomiting that does not stop or trouble breathing. Call {emergency} or come straight to the hospital.",
      },
      {
        q: "Which papers should I keep?",
        a: "The discharge summary, prescriptions, reports and bills. Bring them to every visit.",
      },
    ],
  },
];

/** The "What to bring" list, ticked off on the page. */
export const BRING: { id: string; title: string; items: string[] }[] = [
  {
    id: "visit",
    title: "For a visit",
    items: [
      "Old reports, scans and prescriptions",
      "The medicines you take now, or a list of them",
      "Photo ID",
      "Ayushman Bharat or insurance card, if you have one",
      "Your questions, written down",
    ],
  },
  {
    id: "stay",
    title: "For a stay",
    items: [
      "Photo ID of the patient and of one family member",
      "Ayushman Bharat or insurance card, if you have one",
      "Old reports, scans and prescriptions",
      "The medicines you take now, or a list of them",
      "Loose clothes, slippers and a towel",
      "Soap, toothbrush and other daily things",
      "Phone and charger",
      "Leave jewellery and other valuables at home",
    ],
  },
];
