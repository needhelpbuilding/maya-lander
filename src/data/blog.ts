/**
 * Maya Wellness, the health blog at /blog. It is a separate app (maya-blog);
 * next.config.ts forwards /blog to it when BLOG_ORIGIN is set, and every link
 * below stays hidden until then. Slugs match that app's content/ files.
 */
export const BLOG_ENABLED = process.env.BLOG_ENABLED === "1";

export interface BlogArticle {
  slug: string;
  title: string;
  department: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  { slug: "gallstones-symptoms-and-treatment", title: "Gallstones: symptoms, surgery and food", department: "general-surgery" },
  { slug: "hernia-signs-and-treatment", title: "Hernia: how to recognise it", department: "general-surgery" },
  { slug: "appendicitis-warning-signs", title: "Appendicitis: early warning signs", department: "general-surgery" },
  { slug: "prepare-for-surgery", title: "How to prepare for surgery", department: "general-surgery" },
  { slug: "keep-your-liver-healthy", title: "How to keep your liver healthy", department: "general-surgery" },
  { slug: "fatty-liver-diet", title: "Fatty liver diet, with an Indian meal plan", department: "general-surgery" },
  { slug: "hepatitis-a-b-and-c", title: "Hepatitis A, B and C: how to stay safe", department: "general-surgery" },
  { slug: "who-can-donate-blood", title: "Who can donate blood in India?", department: "general-surgery" },
  { slug: "before-and-after-blood-donation", title: "Before and after donating blood", department: "general-surgery" },
  { slug: "dengue-fever-warning-signs", title: "Dengue fever: home care and warning signs", department: "general-surgery" },
  { slug: "pregnancy-checkups-by-month", title: "Pregnancy check-ups, month by month", department: "gynecology-obstetrics" },
  { slug: "pregnancy-warning-signs", title: "Pregnancy warning signs", department: "gynecology-obstetrics" },
  { slug: "iron-deficiency-anaemia-in-women", title: "Iron deficiency anaemia in women", department: "gynecology-obstetrics" },
  { slug: "pcos-symptoms-and-care", title: "PCOS or PCOD: what actually helps", department: "gynecology-obstetrics" },
  { slug: "kidney-stone-prevention", title: "Kidney stones, and how to stop them coming back", department: "urology" },
  { slug: "urinary-tract-infection-symptoms", title: "Urinary tract infection: symptoms and treatment", department: "urology" },
  { slug: "enlarged-prostate-symptoms", title: "Enlarged prostate: signs after 50", department: "urology" },
  { slug: "piles-fissure-or-fistula", title: "Piles, fissure or fistula?", department: "anorectal-surgery" },
  { slug: "constipation-relief", title: "Constipation relief: foods and habits", department: "anorectal-surgery" },
  { slug: "back-pain-or-slipped-disc", title: "Back pain or slipped disc?", department: "neurosurgery" },
  { slug: "stroke-signs-act-fast", title: "Stroke signs: act FAST", department: "neurosurgery" },
];

export const articlesFor = (department: string) =>
  BLOG_ENABLED ? BLOG_ARTICLES.filter((a) => a.department === department) : [];

/** Shown on the home page. */
export const HOME_ARTICLES = [
  "who-can-donate-blood",
  "keep-your-liver-healthy",
  "pregnancy-checkups-by-month",
  "kidney-stone-prevention",
  "dengue-fever-warning-signs",
  "piles-fissure-or-fistula",
].map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug)!);
