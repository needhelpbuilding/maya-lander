export interface Doctor {
  id: string;
  slug: string;
  name: string;
  degrees: string;
  shortDegrees?: string;
  designation: string;
  department: string;
  departmentSlug: string;
  experience: string;
  image: string;
  availability: string;
  opdTimings: string;
  specialties: string[];
  about: string;
  services: string[];
  phone?: string;
  consultationFee?: string;
}

export interface Department {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  iconClass: string;
  image: string;
  services: string[];
  headDoctor?: string;
  doctorIds: string[];
  timing: string;
  emergencySupport: boolean;
  badges: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  source: string;
  location: string;
}

export interface HealthPackage {
  id: string;
  name: string;
  tagline: string;
  price: string;
  discountedPrice?: string;
  testsCount: number;
  includes: string[];
  recommendedFor: string;
}

export const HOSPITAL_INFO = {
  name: "Maya Hospital & Multi Speciality Centre",
  shortName: "Maya Hospital",
  tagline: "Dedicated to Excellence in Patient-Centred Healthcare",
  subtagline: "Comprehensive 24x7 Multi-Speciality Care, Advanced Surgery, and Emergency Diagnostics in Meerpur, Lakhimpur Kheri",
  established: "2021",
  rating: "5.0",
  reviewCount: "51+",
  hours: "Open 24 Hours / 7 Days a Week",
  emergencyPhone: "+91 9839752108",
  bookingPhone: "+91 9161103325",
  secondaryPhone: "+91 7897576583",
  landlinePhone: "+91 7897576583",
  ambulancePhone: "+91 9839752108",
  allPhones: [
    { label: "24x7 Emergency Helpline", number: "+91 9839752108", raw: "9839752108", isEmergency: true },
    { label: "OPD Booking & Reception", number: "+91 9161103325", raw: "9161103325", isEmergency: false },
    { label: "Patient Care & Enquiry", number: "+91 7897576583", raw: "7897576583", isEmergency: false }
  ],
  phoneDisplayList: "+91 9839752108 (Emergency) • +91 9161103325 • +91 7897576583",
  freeAmbulance: "Free Ambulance Service (फ्री एम्बुलेंस सुविधा)",
  fullAddress: "556, Maya HOSPITAL & Multispeciality Center, Near Children's Academy School, Aira Road Near Children's Academy Meerpur, Meerpur, Lakhimpur Kheri-262701, Uttar Pradesh",
  shortAddress: "Near Children's Academy School, Aira Road, Meerpur, Lakhimpur Kheri, UP - 262701",
  mapCoordinates: {
    lat: 27.9324587,
    lng: 80.8090101
  },
  whatsappPhone: "+91 9161103325",
  social: {
    facebook: "https://www.facebook.com/61569927977171",
    instagram: "https://www.instagram.com/maya.hospital_/",
  },
  justdialUrl: "https://jsdl.in/DT-99V4R2A1WW9",
  paymentMethods: ["Cash", "UPI / QR Code", "Debit & Credit Cards", "Net Banking", "Cheque / DD", "Ayushman Bharat / Insurance"],
};

export const DOCTORS: Doctor[] = [
  {
    id: "dr-krishna-kumar-bhandari",
    slug: "dr-krishna-kumar-bhandari",
    name: "Dr. Krishna Kumar Bhandari",
    degrees: "M.B.B.S. (Grant Medical College Mumbai), M.S., M.Ch (Gold Medal) Urology, KGMU Lucknow",
    shortDegrees: "MBBS (Grant MC Mumbai), MS, M.Ch Urology (KGMU)",
    designation: "Chief Consultant Urologist & Andrologist",
    department: "Urology",
    departmentSlug: "urology",
    experience: "15+ Years Experience",
    image: "/hospital-assets/doctors/krishnakumarbhandari.jpeg",
    availability: "Every Sunday from 10:00 AM to 04:00 PM",
    opdTimings: "Every Sunday: 10:00 AM - 04:00 PM",
    specialties: [
      "PCNL & URSL Endoscopic Stone Surgery",
      "TURP Prostate Enlargement (गदूद) Surgery",
      "Male Reproductive Issues & Andrology",
      "Urinary Tract Infections (UTIs)",
      "Kidney & Bladder Calculi Laser Care"
    ],
    about: "Dr. Krishna Kumar Bhandari is a urologist and andrologist. He trained at Grant Medical College, Mumbai, and won the gold medal for his M.Ch in Urology at King George's Medical University (KGMU), Lucknow. At Maya Hospital he treats kidney and urinary stones with endoscopic surgery (PCNL and URSL), enlarged prostate (TURP) and male infertility.",
    services: [
      "Endoscopic surgery for kidney and urinary stones (PCNL and URSL)",
      "Treatment and endoscopic surgery (TURP) for an enlarged prostate (गदूद)",
      "Management of male reproductive issues and andrology disorders",
      "Comprehensive treatment for recurrent urinary tract infections (UTIs)"
    ],
    phone: HOSPITAL_INFO.bookingPhone,
    consultationFee: "₹500"
  },
  {
    id: "dr-shiv-narayan-pandey",
    slug: "dr-shiv-narayan-pandey",
    name: "Dr. Shiv Narayan Pandey",
    degrees: "MBBS, DrNB Neurosurgery, Neuro Endoscopy (Brain and Spine), FMISS (Minimal Invasive Spine), Global Spine Diploma (AO Spine), Consultant Brain and Spine Surgeon",
    shortDegrees: "MBBS, DrNB Neurosurgery, FMISS, AO Spine",
    designation: "Consultant Brain and Spine Surgeon, Neurosurgeon",
    department: "Neurosurgery",
    departmentSlug: "neurosurgery",
    experience: "14+ Years Experience",
    image: "/hospital-assets/doctors/shivnarayanpandey.jpeg",
    availability: "Second and fourth Sunday of every month from 10:00 AM to 04:00 PM",
    opdTimings: "2nd & 4th Sunday: 10:00 AM - 04:00 PM",
    specialties: [
      "Advanced Brain & Spine Surgeries",
      "Neuro Endoscopy (Brain & Spine)",
      "Minimally Invasive Spine Surgery (FMISS)",
      "Global Spine Diploma (AO Spine) Care",
      "Head Injury & Neuro-Trauma Care"
    ],
    about: "Dr. Shiv Narayan Pandey is a brain and spine surgeon. He holds a DrNB in Neurosurgery, a fellowship in minimally invasive spine surgery (FMISS) and the AO Spine diploma. He treats slipped discs, spondylitis, pressure on the spinal cord, brain tumours and head injuries, with keyhole surgery where it suits the patient.",
    services: [
      "Brain and spine surgeries with advanced micro-surgical instrumentation",
      "Neuro endoscopy for minimally invasive brain and spinal decompression",
      "Minimally invasive spine surgery (FMISS) for faster rehabilitation",
      "Advanced neurological care for trauma, tumor excisions, and spinal disorders"
    ],
    phone: HOSPITAL_INFO.bookingPhone,
    consultationFee: "₹600"
  },
  {
    id: "dr-apoorva-shrivastava",
    slug: "dr-apoorva-shrivastava",
    name: "Dr. Apoorva Shrivastava",
    degrees: "M.B.B.S.",
    shortDegrees: "M.B.B.S.",
    designation: "Consultant Obstetrician & Gynecologist",
    department: "Gynecology and Obstetrics",
    departmentSlug: "gynecology-obstetrics",
    experience: "10+ Years Experience",
    image: "/hospital-assets/doctors/apoorvasrivastava.jpeg",
    availability: "Every day",
    opdTimings: "Monday to Sunday: 09:30 AM - 05:00 PM (Emergency 24x7)",
    specialties: [
      "Antenatal Care & High-Risk Pregnancy",
      "Normal & Cesarean (C-Section) Deliveries",
      "Infertility Evaluation & Couple Counseling",
      "Hysterectomy (Complete Uterus Removal)",
      "Uterine Fibroids, Cysts & Pelvic Tumors"
    ],
    about: "Dr. Apoorva Shrivastava sees women at Maya Hospital every day. The work covers check-ups through pregnancy, normal and caesarean deliveries, repeated miscarriages, fibroids and period problems.",
    services: [
      "Comprehensive care and treatment for pregnant women across all trimesters",
      "Normal deliveries and emergency / elective Cesarean deliveries (C-Section)",
      "Infertility treatments and ovulation workups for couples struggling to conceive",
      "Comprehensive management of recurrent miscarriages and high-risk pregnancies",
      "Hysterectomy (surgical removal of the uterus)",
      "Examination and treatment of cervical wounds, erosion, and ulcers",
      "Treatment for uterine fibroids, ovarian cysts, and benign tumors",
      "Clinical treatment for irregular menstrual cycles and hormonal imbalances",
      "Specialized therapy for leucorrhea (chronic white discharge) and vaginal infections"
    ],
    phone: HOSPITAL_INFO.bookingPhone,
    consultationFee: "₹400"
  },
  {
    id: "dr-surbhi-mishra",
    slug: "dr-surbhi-mishra",
    name: "Dr. Surbhi Mishra",
    degrees: "B.A.M.S.",
    shortDegrees: "B.A.M.S.",
    designation: "Consultant Women's Health & Gynaecological Care",
    department: "Gynecology and Obstetrics",
    departmentSlug: "gynecology-obstetrics",
    experience: "8+ Years Experience",
    image: "/hospital-assets/doctors/surbhimishra.jpeg",
    availability: "Every day",
    opdTimings: "Monday to Sunday: 10:00 AM - 04:30 PM",
    specialties: [
      "Comprehensive Maternal & Prenatal Counseling",
      "Holistic Infertility & Conception Support",
      "Irregular Menstrual Cycles & PCOD/PCOS",
      "Chronic Leucorrhea (White Discharge) Care",
      "Cervical Wounds & Ulcer Treatments"
    ],
    about: "Dr. Surbhi Mishra sees women at Maya Hospital every day. The work covers advice in pregnancy, recovery after birth, irregular periods, white discharge (leucorrhea) and support for couples trying to conceive.",
    services: [
      "Comprehensive maternal care and nutritional counseling for pregnant women",
      "Holistic support for normal delivery preparation and post-natal mother care",
      "Infertility counseling and natural cycle optimization for couples struggling to conceive",
      "Management of recurrent miscarriages and hormonal irregularities",
      "Treatment for irregular, painful, or prolonged menstrual cycles",
      "Examination and conservative treatment of cervical wounds and ulcers",
      "Management and relief from leucorrhea (white discharge) and chronic pelvic inflammation",
      "Collaborative care for women requiring uterine fibroid and cyst evaluations"
    ],
    phone: HOSPITAL_INFO.bookingPhone,
    consultationFee: "₹350"
  },
  {
    id: "dr-raviraj-singh",
    slug: "dr-raviraj-singh",
    name: "Dr. Raviraj Singh",
    degrees: "M.S., Anorectal Surgeon",
    shortDegrees: "M.S. (Anorectal Surgery)",
    designation: "Senior Consultant Anorectal Surgeon & Proctologist",
    department: "Anorectal Surgery",
    departmentSlug: "anorectal-surgery",
    experience: "12+ Years Experience",
    image: "/hospital-assets/doctors/rajivsingh.jpeg",
    availability: "Every day",
    opdTimings: "Monday to Sunday: 10:00 AM - 05:00 PM",
    specialties: [
      "Piles Treatment",
      "Laser Hemorrhoids & Anorectal Warts Therapy",
      "Fistula (भगन्दर) Cure & Ksharasutra / Laser",
      "Fissurectomy & Lateral Internal Sphincterotomy",
      "Pilonidal Sinus & Varicose Veins Laser Therapy"
    ],
    about: "Dr. Raviraj Singh (Dr. Rajiv Singh) is an anorectal surgeon who sees patients at Maya Hospital every day. The work covers piles, fistula (भगन्दर), fissures, pilonidal sinus and varicose veins, with laser and other less invasive methods where they suit the patient.",
    services: [
      "Treatment for piles (बवासीर), hemorrhoids and warts",
      "Advanced treatment for complex fistula-in-ano (भगन्दर) and anal fissures",
      "Specialized fissurectomy and sphincterotomy procedures",
      "Minimally invasive treatment for recurrent pilonidal sinus",
      "Treatment for varicose veins, with and without surgery"
    ],
    phone: HOSPITAL_INFO.bookingPhone,
    consultationFee: "₹450"
  },
  {
    id: "dr-brijendra-verma",
    slug: "dr-brijendra-verma",
    name: "Dr. Brijendra Kumar Verma",
    degrees: "M.S. (General Surgeon)",
    shortDegrees: "M.S. (General Surgery)",
    designation: "Founder, Managing Director & Senior Consultant General Surgeon",
    department: "General Surgery",
    departmentSlug: "general-surgery",
    experience: "20+ Years Experience",
    image: "/hospital-assets/doctors/brijendraverma.jpeg",
    availability: "Every day",
    opdTimings: "Monday to Sunday: 09:00 AM - 06:00 PM (24x7 Emergency On-Call)",
    specialties: [
      "Abdominal & Stomach Disorders",
      "Gallbladder Stone Operations (Cholecystectomy)",
      "Operations for All Types of Stones (Kidney, Bladder, Bile)",
      "Tumors, Lumps, Hernias & Appendicitis Surgery",
      "Head Injury & Poly-Trauma Emergency Management",
      "Uterine Surgeries & Complex General Surgical Procedures"
    ],
    about: "Dr. Brijendra Kumar Verma founded Maya Hospital & Multi Speciality Centre and is its managing director. He is a general surgeon with more than 20 years of experience and sees patients every day for stomach problems, gallstones, hernia, appendicitis, lumps and injuries.",
    services: [
      "Clinical diagnosis and surgery for complex abdominal and stomach disorders",
      "24x7 emergency resuscitation, management, and treatment of head injuries",
      "Comprehensive operations for all types of stone conditions across the urinary and biliary systems",
      "Surgical removal and definitive treatment of tumors, lumps, hernias, and appendicitis",
      "Uterine surgeries and treatments",
      "Gallbladder stone operations"
    ],
    phone: HOSPITAL_INFO.emergencyPhone,
    consultationFee: "₹500"
  }
];

export const DEPARTMENTS: Department[] = [
  {
    id: "urology",
    name: "Urology Department",
    shortName: "Urology & Kidney Care",
    slug: "urology",
    shortDesc: "Endoscopic kidney stone surgery (PCNL, URSL, TURP), enlarged prostate care (गदूद), and male reproductive health.",
    fullDesc: "Dr. Krishna Kumar Bhandari (M.Ch Urology, KGMU gold medallist) treats kidney stones, prostate enlargement, urine infections and male infertility. Most stone and prostate operations are done through an endoscope.",
    iconName: "ShieldAlert",
    iconClass: "fa-solid fa-water",
    image: "/hospital-assets/doctors/krishnakumarbhandari.jpeg",
    services: [
      "Endoscopic surgery for kidney and urinary stones (PCNL and URSL)",
      "Treatment and endoscopic surgery (TURP) for an enlarged prostate (गदूद)",
      "Management of male reproductive issues",
      "Treatment for urinary tract infections (UTIs)"
    ],
    headDoctor: "Dr. Krishna Kumar Bhandari (MBBS, MS, M.Ch Urology Gold Medalist)",
    doctorIds: ["dr-krishna-kumar-bhandari"],
    timing: "Every Sunday: 10:00 AM - 04:00 PM (Emergency 24x7)",
    emergencySupport: true,
    badges: ["PCNL / URSL", "TURP Prostate", "Kidney Stones", "Andrology"]
  },
  {
    id: "neurosurgery",
    name: "Neurosurgery Department",
    shortName: "Neurosurgery & Spine Care",
    slug: "neurosurgery",
    shortDesc: "Advanced brain and spine surgery, neuro-endoscopy, minimally invasive spine surgery (FMISS), and trauma care.",
    fullDesc: "Dr. Shiv Narayan Pandey (DrNB Neurosurgery) treats slipped discs, long-lasting back pain, head injuries and brain tumours. Where it suits the patient, surgery is done through a small opening with an endoscope.",
    iconName: "ActivitySquare",
    iconClass: "fa-solid fa-brain",
    image: "/hospital-assets/doctors/shivnarayanpandey.jpeg",
    services: [
      "Brain and spine surgeries",
      "Neuro endoscopy",
      "Minimally invasive spine surgery",
      "Advanced neurological and spinal care"
    ],
    headDoctor: "Dr. Shiv Narayan Pandey (MBBS, DrNB Neurosurgery, FMISS, AO Spine)",
    doctorIds: ["dr-shiv-narayan-pandey"],
    timing: "2nd & 4th Sunday: 10:00 AM - 04:00 PM (Emergency 24x7)",
    emergencySupport: true,
    badges: ["Brain Surgery", "AO Spine", "Neuro Endoscopy", "Slip Disc"]
  },
  {
    id: "gynecology-obstetrics",
    name: "Gynecology and Obstetrics Department",
    shortName: "Gynecology & Maternity",
    slug: "gynecology-obstetrics",
    shortDesc: "Complete maternal wellness, normal & Cesarean deliveries, infertility treatments, hysterectomy, and fibroid care.",
    fullDesc: "Dr. Apoorva Shrivastava (M.B.B.S.) and Dr. Surbhi Mishra (B.A.M.S.) see women every day, from pregnancy check-ups and delivery to period problems, fibroids and difficulty conceiving. The labour room is open 24 hours.",
    iconName: "HeartPulse",
    iconClass: "fa-solid fa-person-breastfeeding",
    image: "/hospital-assets/doctors/apoorvasrivastava.jpeg",
    services: [
      "Comprehensive care and treatment for pregnant women",
      "Normal and Cesarean deliveries",
      "Infertility treatments for couples struggling to conceive",
      "Comprehensive management of recurrent miscarriages",
      "Treatment for irregular menstrual cycles",
      "Hysterectomy (complete removal of the uterus)",
      "Examination and treatment of cervical wounds/ulcers",
      "Treatment for uterine fibroids, cysts, and tumors",
      "Treatment for leucorrhea (white discharge)"
    ],
    headDoctor: "Dr. Apoorva Shrivastava (M.B.B.S.) & Dr. Surbhi Mishra (B.A.M.S.)",
    doctorIds: ["dr-apoorva-shrivastava", "dr-surbhi-mishra"],
    timing: "Open Daily: 09:30 AM - 05:00 PM (Labor & Delivery 24x7)",
    emergencySupport: true,
    badges: ["Normal Delivery", "C-Section OT", "Infertility Clinic", "Hysterectomy", "Fibroid Care"]
  },
  {
    id: "anorectal-surgery",
    name: "Anorectal Surgery Department",
    shortName: "Anorectal & Proctology",
    slug: "anorectal-surgery",
    shortDesc: "Treatment for piles (बवासीर), anal fissure, fistula (भगन्दर), pilonidal sinus and varicose veins.",
    fullDesc: "Dr. Raviraj Singh (M.S., anorectal surgeon) treats piles, fissure, fistula and varicose veins every day. These problems are common and nothing to be shy about. Many people get better without surgery.",
    iconName: "Activity",
    iconClass: "fa-solid fa-hand-holding-medical",
    image: "/hospital-assets/doctors/rajivsingh.jpeg",
    services: [
      "Treatment for piles (बवासीर), hemorrhoids and warts",
      "Treatment for fistula (भगन्दर) and anal fissures",
      "Fissurectomy and sphincterotomy procedures",
      "Treatment for pilonidal sinus",
      "Treatment for varicose veins"
    ],
    headDoctor: "Dr. Raviraj Singh (M.S., Anorectal Surgeon)",
    doctorIds: ["dr-raviraj-singh"],
    timing: "Open Daily: 10:00 AM - 05:00 PM",
    emergencySupport: true,
    badges: ["Piles", "Fistula (भगन्दर)", "Fissure", "Varicose Veins"]
  },
  {
    id: "general-surgery",
    name: "General Surgery Department",
    shortName: "General & Laparoscopic Surgery",
    slug: "general-surgery",
    shortDesc: "Abdominal & stomach surgeries, head injury trauma, stone operations, appendicitis, hernias, and gallbladder stone removal.",
    fullDesc: "Dr. Brijendra Kumar Verma (M.S. General Surgery), the hospital's founder, operates for gallstones, hernia, appendicitis, stomach problems and lumps. Injuries and other emergencies are taken at any hour.",
    iconName: "Stethoscope",
    iconClass: "fa-solid fa-stethoscope",
    image: "/hospital-assets/doctors/brijendraverma.jpeg",
    services: [
      "Abdominal and stomach disorders",
      "Management and treatment of head injuries",
      "Operations for all types of stone conditions",
      "Surgical removal and treatment of tumors, lumps, hernias, and appendicitis",
      "Uterine surgeries and treatments",
      "Gallbladder stone operations"
    ],
    headDoctor: "Dr. Brijendra Kumar Verma (M.S. General Surgeon)",
    doctorIds: ["dr-brijendra-verma"],
    timing: "Open Daily: 09:00 AM - 06:00 PM (Emergency 24x7)",
    emergencySupport: true,
    badges: ["Gallbladder Stone", "Hernia & Appendix", "Head Injuries", "All Stone Surgeries"]
  }
];

export const HOSPITAL_FACILITIES = [
  {
    id: "emergency-24x7",
    title: "24 Hours Emergency Services",
    subtitle: "24-Hour Trauma & Casualty",
    desc: "Immediate clinical triage, acute resuscitation, accident trauma, and critical injury stabilization round the clock.",
    iconClass: "fa-solid fa-truck-medical",
    badge: "24 Hours Always Open",
    phone: HOSPITAL_INFO.emergencyPhone
  },
  {
    id: "icu-nicu",
    title: "ICU / NICU Facilities",
    subtitle: "Intensive Critical Care Units",
    desc: "Equipped with advanced ventilators, multipara monitors, infant warmers, phototherapy, and dedicated intensive care teams.",
    iconClass: "fa-solid fa-bed-pulse",
    badge: "Level-2 NICU & Adult ICU",
    phone: HOSPITAL_INFO.emergencyPhone
  },
  {
    id: "free-ambulance",
    title: "Free Ambulance Service",
    subtitle: "फ्री एम्बुलेंस सुविधा",
    desc: "Rapid emergency ambulance dispatch equipped with oxygen support and emergency paramedic assistance across Lakhimpur Kheri.",
    iconClass: "fa-solid fa-ambulance",
    badge: "100% Free Ambulance",
    phone: HOSPITAL_INFO.ambulancePhone
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Archita Singh",
    rating: 5,
    date: "April 2026",
    location: "Meerpur, Lakhimpur Kheri",
    source: "Justdial Verified Patient",
    comment: "The doctors and hospital staff at Maya Hospital are exceptionally caring and prompt. My family received outstanding medical attention during an emergency. The premises are very clean and the pharmacy and testing are open 24 hours."
  },
  {
    id: "rev-2",
    author: "SB Maurya",
    rating: 5,
    date: "September 2026",
    location: "Lakhimpur Kheri",
    source: "Justdial Verified Patient",
    comment: "Maya Hospital and Multi-speciality Centre is the best hospital on Aira Road Meerpur. Dr. Verma and the surgical team provided excellent counseling and treatment. Very reasonable fees and genuinely transparent billing."
  },
  {
    id: "rev-3",
    author: "Pranshu Mishra",
    rating: 5,
    date: "December 2025",
    location: "Kheri District",
    source: "Justdial Verified Patient",
    comment: "Best multi-speciality hospital in the Lakhimpur Kheri rural & semi-urban belt. The surgery team and nursing care took care of my uncle's surgery smoothly. Grateful for their 24 hours round the clock support."
  },
  {
    id: "rev-4",
    author: "Mohammad Tariq",
    rating: 5,
    date: "February 2026",
    location: "Meerpur",
    source: "Google & Justdial Review",
    comment: "Prompt emergency response when we arrived late at night. The emergency doctor attended immediately, stabilized the patient, and kept us reassured throughout the recovery."
  }
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: "basic-wellness",
    name: "Essential Health Checkup",
    tagline: "Ideal for regular yearly preventive health monitoring",
    price: "₹999",
    discountedPrice: "₹1,800 Value",
    testsCount: 42,
    includes: [
      "Complete Blood Count (CBC with ESR)",
      "Fasting Blood Sugar (Glucose)",
      "Kidney Function Profile (Urea, Creatinine)",
      "Liver Screening (SGOT, SGPT, Bilirubin)",
      "Urine Routine & Microscopic",
      "Digital Chest X-Ray & ECG",
      "Consultation with Senior Surgeon"
    ],
    recommendedFor: "Men & Women aged 18+"
  },
  {
    id: "comprehensive-cardio-diabetic",
    name: "Cardio-Diabetic Health Package",
    tagline: "Detailed cardiac risk profiling and glycemic health checks",
    price: "₹1,999",
    discountedPrice: "₹3,500 Value",
    testsCount: 65,
    includes: [
      "All Essential Package Investigations",
      "HbA1c (3-Month Glycemic Average)",
      "Complete Lipid Profile (Cholesterol, Triglycerides, HDL, LDL)",
      "Serum Electrolytes (Sodium, Potassium)",
      "Resting 12-Lead Digital ECG",
      "Consultation with Senior Physician / Surgeon",
      "Personalized Diet & Lifestyle Prescription"
    ],
    recommendedFor: "Adults with diabetes, BP or sedentary lifestyle"
  },
  {
    id: "maternal-wellwoman",
    name: "Mother & Well-Woman Wellness",
    tagline: "Focused care for women across hormonal and reproductive phases",
    price: "₹1,499",
    discountedPrice: "₹2,600 Value",
    testsCount: 50,
    includes: [
      "CBC, Blood Grouping & Hemoglobin Electrophoresis",
      "Thyroid Function Panel (Free T3, T4, TSH)",
      "Pelvic Ultrasound / USG Lower Abdomen",
      "Serum Calcium & Vitamin D3 Screen",
      "Blood Sugar Fasting & Post-Meal",
      "Consultation with Senior Gynecologist"
    ],
    recommendedFor: "Women of all age groups & expectant mothers"
  },
  {
    id: "senior-citizen-gold",
    name: "Senior Citizen Comprehensive Care",
    tagline: "Advanced organ assessment and geriatric wellness package",
    price: "₹2,499",
    discountedPrice: "₹4,800 Value",
    testsCount: 74,
    includes: [
      "Comprehensive Liver, Kidney & Metabolic Panel",
      "Whole Abdomen Ultrasound (USG)",
      "Bone Mineral Density & Uric Acid Screening",
      "Digital Chest X-Ray & ECG",
      "Urine Microalbumin & Stool Screen",
      "Consultation with Senior Surgeon & Specialist",
      "Free Home Sample Collection Assistance"
    ],
    recommendedFor: "Seniors aged 55+"
  }
];

export const EMERGENCY_FACILITIES = [
  {
    title: "24x7 Emergency & Trauma",
    desc: "Immediate clinical triage, acute resuscitation, accident trauma, and critical injury stabilization.",
    icon: "Truck"
  },
  {
    title: "Level-2 NICU & Pediatric Ward",
    desc: "Phototherapy, incubators, neonatal resuscitation, and specialized neonatal nursing staff.",
    icon: "Baby"
  },
  {
    title: "Modern Modular OTs",
    desc: "Ultra-clean laminar airflow operation theatres equipped with laparoscopic surgical columns.",
    icon: "Activity"
  },
  {
    title: "24-Hour Digital X-Ray & Lab",
    desc: "Rapid diagnostic reporting for biochemistry, pathology, electrolytes, and high-frequency digital X-Rays.",
    icon: "Scan"
  },
  {
    title: "Advanced 2D Echo & USG",
    desc: "Color Doppler ultrasound for abdominal, obstetric, musculoskeletal, and cardiac scans.",
    icon: "ActivitySquare"
  },
  {
    title: "24-Hour In-House Pharmacy",
    desc: "Full inventory of emergency pharmaceuticals, surgical supplies, and pediatric medicines.",
    icon: "Pill"
  }
];

// Helper Functions
export function getDoctorBySlug(slug: string): Doctor | undefined {
  const normalized = slug.toLowerCase().trim();
  // Handle aliases
  if (normalized === "dr-rajiv-singh") {
    return DOCTORS.find((d) => d.slug === "dr-raviraj-singh");
  }
  return DOCTORS.find((d) => d.slug === normalized || d.id === normalized);
}

export function getDepartmentBySlug(slug: string): Department | undefined {
  const normalized = slug.toLowerCase().trim();
  // Handle aliases
  if (normalized === "gynecology" || normalized === "obstetrics-gynaecology" || normalized === "gynaecology-obstetrics") {
    return DEPARTMENTS.find((dept) => dept.slug === "gynecology-obstetrics");
  }
  if (normalized === "general-medicine" || normalized === "medicine") {
    return DEPARTMENTS.find((dept) => dept.slug === "general-surgery");
  }
  return DEPARTMENTS.find((dept) => dept.slug === normalized || dept.id === normalized);
}

export function getDoctorsByDepartment(deptSlugOrId: string): Doctor[] {
  const dept = getDepartmentBySlug(deptSlugOrId);
  if (!dept) return [];
  return DOCTORS.filter((doc) => dept.doctorIds.includes(doc.id) || doc.departmentSlug === dept.slug);
}

export function getAllDoctorSlugs(): string[] {
  return DOCTORS.map((d) => d.slug);
}

export function getAllDepartmentSlugs(): string[] {
  return DEPARTMENTS.map((dept) => dept.slug);
}
