/** Search title, page heading and Hindi line for each department page, keyed by slug. */
export interface DepartmentCopy {
  /** Browser and Google title, at most 60 characters. */
  title: string;
  heading: string;
  hindi: string;
}

export const DEPARTMENT_COPY: Record<string, DepartmentCopy> = {
  urology: {
    title: "Urologist in Lakhimpur Kheri | Maya Hospital",
    heading: "Urology and kidney stone care",
    hindi: "पथरी, प्रोस्टेट और पेशाब की समस्याओं का इलाज",
  },
  neurosurgery: {
    title: "Neurosurgeon in Lakhimpur Kheri | Maya Hospital",
    heading: "Brain and spine surgery",
    hindi: "दिमाग, रीढ़ और नस की समस्याओं का इलाज",
  },
  "gynecology-obstetrics": {
    title: "Delivery & Women's Health in Lakhimpur Kheri | Maya Hospital",
    heading: "Pregnancy, delivery and women’s health",
    hindi: "गर्भावस्था, प्रसव और महिलाओं के रोगों का इलाज",
  },
  "anorectal-surgery": {
    title: "Piles & Fistula Doctor in Lakhimpur Kheri | Maya Hospital",
    heading: "Piles, fissure and fistula care",
    hindi: "बवासीर, फिशर और भगन्दर का इलाज",
  },
  "general-surgery": {
    title: "General Surgeon in Lakhimpur Kheri | Maya Hospital",
    heading: "General surgery",
    hindi: "पित्त की पथरी, हर्निया और अपेंडिक्स का ऑपरेशन",
  },
};
