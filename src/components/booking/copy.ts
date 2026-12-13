import type { DepartmentKey, Duration, Gender, Lang, Severity } from "./data";

/**
 * Booking-flow copy. English follows the Figma screens, reworded for
 * an enquiry that reception confirms; Hindi is used when the patient picks "हिंदी" on the first page. Arrays are line breaks
 * the design sets explicitly (they collapse into one paragraph on phones).
 */
const en = {
  crumbs: [
    "LANGUAGE",
    "YOUR CONCERN",
    "YOUR SYMPTOMS",
    "PREFERRED TIME",
    "PATIENT DETAILS",
    "REVIEW",
    "ENQUIRY SENT",
  ],
  exitLabel: "Exit booking",
  back: "Move back",
  progress: (n: number, total: number) => `Step ${n} of ${total}`,
  footerNote: "Maya Hospital · Your information stays part of your care journey.",
  footerPreview: "No online payment · Pay at the hospital",
  dialogLabel: "Book an appointment",

  // 02 — department
  deptTitle: "What can we help you with?",
  deptLead: "Choose a department to begin. Not sure? Our reception will guide you.",
  urgentTitle: "Need urgent help?",
  urgentBody: [
    "For severe chest pain, breathing difficulty, stroke symptoms or another emergency,",
    "seek immediate care. Do not wait for an online appointment.",
  ],
  departments: {
    "general-surgery": "General surgery",
    "gynecology-obstetrics": "Gynaecology & maternity",
    urology: "Urology & kidney stones",
    neurosurgery: "Brain & spine",
    "anorectal-surgery": "Piles, fissure & fistula",
    "not-sure": "I’m not sure",
  } as Record<DepartmentKey, string>,
  departmentHelp: {
    "general-surgery": "Gallbladder stones, hernia, appendix",
    "gynecology-obstetrics": "Pregnancy, delivery, women’s health",
    urology: "Kidney stones, prostate, urine problems",
    neurosurgery: "Brain, spine and nerve problems",
    "anorectal-surgery": "Pain or bleeding when passing stool",
    "not-sure": "Tell us the problem, we will guide you",
  } as Record<DepartmentKey, string>,

  // 03 — symptoms
  concernTitle: "Tell us a little about your concern.",
  concernLead: "A few details help your care team prepare. This is not a diagnosis.",
  concernLabel: "What has been troubling you?",
  concernPlaceholder:
    "I’d like to discuss symptoms that keep coming back and understand the right next steps.",
  durationLabel: "How long has this been happening?",
  durations: { lt1w: "Less than a week", w1to2: "1–2 weeks", gt2w: "Over 2 weeks" } as Record<Duration, string>,
  severityLabel: "How much is it affecting your day?",
  severities: { mild: "Mild", moderate: "Moderate", severe: "Severe" } as Record<Severity, string>,
  selected: "Selected:",
  continue: "Continue",
  errDuration: "Choose how long this has been happening.",
  errSeverity: "Choose how much it is affecting your day.",

  // 04 — preferred date & time
  timeTitle: "When would you like to come?",
  timeLead: "In person · Maya Hospital · All times are Indian Standard Time (IST).",
  preferredTimes: "PREFERRED TIME",
  slotPrompt: "Choose a time",
  timeNote: "This is your preference. Reception confirms the nearest free slot with you.",
  errTime: "Choose a time to continue.",

  // 05 — patient details
  patientTitle: "Who is this appointment for?",
  patientLead: "Your details help the care team prepare and share appointment updates.",
  forWhomLabel: "Who is this appointment for?",
  myself: "Myself",
  someoneElse: "Someone else",
  nameLabel: "Patient’s full name",
  namePlaceholder: "Aarohi Sharma",
  ageLabel: "Age",
  agePlaceholder: "Age in years",
  years: "years",
  genderLabel: "Gender (optional)",
  genderPlaceholder: "Select",
  genders: { female: "Female", male: "Male", other: "Other", na: "Prefer not to say" } as Record<Gender, string>,
  mobileLabel: "Mobile number",
  mobilePlaceholder: "98765 43210",
  emailLabel: "Email (optional)",
  emailPlaceholder: "aarohi@example.com",
  consent: "I consent to using these details for my care and appointment updates.",
  patientNote: "Only the hospital’s reception and care team see these details.",
  reviewCta: "Review enquiry",
  errName: "Enter the patient’s full name.",
  errAge: "Enter an age between 0 and 120.",
  errMobile: "Enter a 10-digit Indian mobile number.",
  errEmail: "Enter a valid email address.",
  errConsent: "Please give your consent to continue.",

  // 06 — review and send
  reviewTitle: "Everything look right?",
  reviewLead: "Check your details, then send your enquiry to our reception.",
  yourVisit: "YOUR BOOKING ENQUIRY",
  editTime: "Edit time",
  preferredNote: "Preferred date and time",
  reviewPlace: "In person · Maya Hospital, Meerpur, Lakhimpur Kheri",
  editPatient: "Edit patient details",
  noConcern: "Concern not described",
  nextTitle: "WHAT HAPPENS NEXT",
  nextSteps: ["Reception receives your enquiry.", "We contact you and confirm your slot.", "You pay at the hospital."],
  send: "Send enquiry",
  sending: "Sending…",
  errSend: "We could not send your enquiry. Please try again, or contact us directly:",
  errRate: "We already have several enquiries from this number. Please contact us directly:",
  sendOnWhatsapp: "Send on WhatsApp",
  call: "Call",
  whatsappText: (name: string, dept: string, when: string) =>
    `Hello Maya Hospital, I would like to book an appointment.\nPatient: ${name}\nDepartment: ${dept}\nPreferred time: ${when}`,

  // 07 — sent
  sentTitle: "Your booking enquiry has been sent.",
  sentLead: (first: string, mobile: string, whatsapp: boolean) =>
    whatsapp
      ? `${first}, we will reach out to you shortly. A WhatsApp message is on its way to ${mobile}.`
      : `${first}, our reception will reach out to you shortly on ${mobile}.`,
  enquiryRef: (ref: string) => `ENQUIRY · ${ref}`,
  sentPlace: "Maya Hospital · Lakhimpur Kheri",
  payLater: "Pay at the hospital",
  beforeVisit: "Before your visit",
  beforeVisitBody: [
    "Please wait for our confirmation before you travel.",
    "Then bring your previous reports, medicine list and photo ID, and arrive 15 minutes early.",
  ],
  backHome: "Back to Maya Hospital",
};

export type BookingCopy = typeof en;

const hi: BookingCopy = {
  crumbs: [
    "भाषा",
    "आपकी समस्या",
    "आपके लक्षण",
    "पसंद का समय",
    "मरीज़ की जानकारी",
    "समीक्षा",
    "पूछताछ भेजी गई",
  ],
  exitLabel: "बुकिंग से बाहर निकलें",
  back: "पीछे बढ़ें",
  progress: (n, total) => `चरण ${n} / ${total}`,
  footerNote: "माया हॉस्पिटल · आपकी जानकारी आपकी देखभाल का हिस्सा रहती है।",
  footerPreview: "कोई ऑनलाइन भुगतान नहीं · अस्पताल में भुगतान करें",
  dialogLabel: "अपॉइंटमेंट बुक करें",

  deptTitle: "हम आपकी किस तरह मदद कर सकते हैं?",
  deptLead: "शुरू करने के लिए एक विभाग चुनें। पक्का नहीं पता? हमारा रिसेप्शन आपकी मदद करेगा।",
  urgentTitle: "तुरंत मदद चाहिए?",
  urgentBody: [
    "सीने में तेज़ दर्द, साँस लेने में तकलीफ़, स्ट्रोक के लक्षण या किसी अन्य आपात स्थिति में,",
    "तुरंत इलाज लें। ऑनलाइन अपॉइंटमेंट का इंतज़ार न करें।",
  ],
  departments: {
    "general-surgery": "जनरल सर्जरी",
    "gynecology-obstetrics": "स्त्री रोग व प्रसूति",
    urology: "यूरोलॉजी व पथरी",
    neurosurgery: "दिमाग व रीढ़",
    "anorectal-surgery": "बवासीर, फिशर व भगन्दर",
    "not-sure": "पक्का नहीं पता",
  },
  departmentHelp: {
    "general-surgery": "पित्त की पथरी, हर्निया, अपेंडिक्स",
    "gynecology-obstetrics": "गर्भावस्था, प्रसव, महिलाओं की सेहत",
    urology: "गुर्दे की पथरी, प्रोस्टेट, पेशाब की समस्या",
    neurosurgery: "दिमाग, रीढ़ और नसों की समस्या",
    "anorectal-surgery": "शौच के समय दर्द या खून आना",
    "not-sure": "समस्या बताएँ, हम सही विभाग बताएँगे",
  },

  concernTitle: "अपनी समस्या के बारे में थोड़ा बताएँ।",
  concernLead: "कुछ जानकारी से आपकी केयर टीम को तैयारी में मदद मिलती है। यह निदान नहीं है।",
  concernLabel: "आपको क्या परेशानी हो रही है?",
  concernPlaceholder: "बार-बार होने वाले लक्षणों के बारे में बात करनी है और सही अगले कदम समझने हैं।",
  durationLabel: "यह कब से हो रहा है?",
  durations: { lt1w: "एक हफ़्ते से कम", w1to2: "1–2 हफ़्ते", gt2w: "2 हफ़्ते से ज़्यादा" },
  severityLabel: "इससे आपकी दिनचर्या पर कितना असर पड़ रहा है?",
  severities: { mild: "हल्का", moderate: "मध्यम", severe: "गंभीर" },
  selected: "चुना गया:",
  continue: "आगे बढ़ें",
  errDuration: "बताएँ कि यह कब से हो रहा है।",
  errSeverity: "बताएँ कि इसका कितना असर पड़ रहा है।",

  timeTitle: "आप कब आना चाहेंगे?",
  timeLead: "अस्पताल में · माया हॉस्पिटल · सभी समय भारतीय मानक समय (IST) में हैं।",
  preferredTimes: "पसंद का समय",
  slotPrompt: "समय चुनें",
  timeNote: "यह आपकी पसंद है। रिसेप्शन आपसे बात करके सबसे नज़दीकी खाली समय पक्का करेगा।",
  errTime: "आगे बढ़ने के लिए समय चुनें।",

  patientTitle: "यह अपॉइंटमेंट किसके लिए है?",
  patientLead: "आपकी जानकारी से केयर टीम तैयारी कर पाती है और अपॉइंटमेंट से जुड़ी सूचना भेज पाती है।",
  forWhomLabel: "यह अपॉइंटमेंट किसके लिए है?",
  myself: "मेरे लिए",
  someoneElse: "किसी और के लिए",
  nameLabel: "मरीज़ का पूरा नाम",
  namePlaceholder: "आरोही शर्मा",
  ageLabel: "उम्र",
  agePlaceholder: "उम्र (वर्ष)",
  years: "वर्ष",
  genderLabel: "लिंग (वैकल्पिक)",
  genderPlaceholder: "चुनें",
  genders: { female: "महिला", male: "पुरुष", other: "अन्य", na: "बताना नहीं चाहते" },
  mobileLabel: "मोबाइल नंबर",
  mobilePlaceholder: "98765 43210",
  emailLabel: "ईमेल (वैकल्पिक)",
  emailPlaceholder: "aarohi@example.com",
  consent: "मैं अपनी देखभाल और अपॉइंटमेंट की सूचना के लिए इन विवरणों के उपयोग की सहमति देता/देती हूँ।",
  patientNote: "यह जानकारी केवल अस्पताल का रिसेप्शन और केयर टीम देखती है।",
  reviewCta: "जानकारी देखें",
  errName: "मरीज़ का पूरा नाम लिखें।",
  errAge: "0 से 120 के बीच उम्र लिखें।",
  errMobile: "10 अंकों का भारतीय मोबाइल नंबर लिखें।",
  errEmail: "सही ईमेल पता लिखें।",
  errConsent: "आगे बढ़ने के लिए सहमति दें।",

  reviewTitle: "क्या सब कुछ सही है?",
  reviewLead: "अपनी जानकारी देख लें, फिर पूछताछ हमारे रिसेप्शन को भेजें।",
  yourVisit: "आपकी बुकिंग पूछताछ",
  editTime: "समय बदलें",
  preferredNote: "पसंद की तारीख़ और समय",
  reviewPlace: "अस्पताल में · माया हॉस्पिटल, मीरपुर, लखीमपुर खीरी",
  editPatient: "मरीज़ की जानकारी बदलें",
  noConcern: "समस्या का विवरण नहीं दिया गया",
  nextTitle: "आगे क्या होगा",
  nextSteps: ["रिसेप्शन को आपकी पूछताछ मिलती है।", "हम आपसे संपर्क करके समय पक्का करते हैं।", "भुगतान अस्पताल में करें।"],
  send: "पूछताछ भेजें",
  sending: "भेजा जा रहा है…",
  errSend: "आपकी पूछताछ नहीं भेजी जा सकी। दोबारा कोशिश करें या सीधे संपर्क करें:",
  errRate: "इस नंबर से हमें पहले ही कई पूछताछ मिल चुकी हैं। कृपया सीधे संपर्क करें:",
  sendOnWhatsapp: "WhatsApp पर भेजें",
  call: "कॉल करें",
  whatsappText: (name, dept, when) =>
    `नमस्ते माया हॉस्पिटल, मुझे अपॉइंटमेंट लेना है।\nमरीज़: ${name}\nविभाग: ${dept}\nपसंद का समय: ${when}`,

  sentTitle: "आपकी बुकिंग पूछताछ भेज दी गई है।",
  sentLead: (first, mobile, whatsapp) =>
    whatsapp
      ? `${first}, हम जल्द ही आपसे संपर्क करेंगे। ${mobile} पर WhatsApp संदेश आ रहा है।`
      : `${first}, हमारा रिसेप्शन जल्द ही ${mobile} पर आपसे संपर्क करेगा।`,
  enquiryRef: (ref) => `पूछताछ · ${ref}`,
  sentPlace: "माया हॉस्पिटल · लखीमपुर खीरी",
  payLater: "भुगतान अस्पताल में",
  beforeVisit: "विज़िट से पहले",
  beforeVisitBody: [
    "आने से पहले हमारी पुष्टि का इंतज़ार करें।",
    "फिर पुरानी रिपोर्ट, दवाइयों की सूची और फ़ोटो पहचान पत्र साथ लाएँ और 15 मिनट पहले पहुँचें।",
  ],
  backHome: "माया हॉस्पिटल पर वापस जाएँ",
};

export const BOOKING_COPY: Record<Lang, BookingCopy> = { en, hi };
