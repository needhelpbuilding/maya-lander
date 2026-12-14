import { Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { MAPS_URL, PHONE, tel } from "@/components/lander/content";
import shared from "@/components/lander/shared.module.css";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import BringList from "@/components/site/BringList";
import GuideNav from "@/components/site/GuideNav";
import SitePage from "@/components/site/SitePage";
import styles from "@/components/site/guide.module.css";
import { GUIDE_ICONS } from "@/components/site/guideIcons";
import site from "@/components/site/site.module.css";
import { BLOG_ORIGIN } from "@/config/site";
import { GUIDE_TOPICS } from "@/data/patientGuide";
import T from "@/i18n/T";
import { breadcrumbNode, clip, graph, hospitalNode, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Patient Guide | Maya Hospital, Lakhimpur Kheri",
  description: clip(
    "What to do in an emergency, how to reach Maya Hospital, see a doctor, get admitted, pay the bill and go home. With a list of what to bring.",
  ),
  path: "/patient-guide",
});

const TRAIL: [string, string][] = [
  ["Home", "/"],
  ["Patient guide", "/patient-guide"],
];

// The packing list stands with the topics, after getting admitted.
const BRING_TOPIC = { id: "bring", title: "What to bring" } as const;
const TOPICS = GUIDE_TOPICS.flatMap((topic) => (topic.id === "admission" ? [topic, BRING_TOPIC] : [topic]));

const phones = {
  emergency: <a href={tel(PHONE.emergency)}>{PHONE.emergency}</a>,
  booking: <a href={tel(PHONE.booking)}>{PHONE.booking}</a>,
  secondary: <a href={tel(PHONE.secondary)}>{PHONE.secondary}</a>,
};

const hrefOf = (href: string) =>
  href === "map" ? MAPS_URL : href.startsWith("blog:") ? `${BLOG_ORIGIN}/${href.slice(5)}` : href;

export default function PatientGuidePage() {
  return (
    <SitePage>
      <JsonLd data={graph(hospitalNode(), breadcrumbNode(TRAIL))} />

      <div className={`${site.hero} ${styles.hero}`}>
        <div className={shared.container}>
          <Breadcrumbs trail={TRAIL} />
          <div className={styles.heroGrid}>
            <div>
              <h1 className={site.title}>
                <T>Patient guide</T>
              </h1>
              <p className={site.lead}>
                <T>From the first call to going home. Choose what you need, or read it before you come.</T>
              </p>
            </div>
            <a className={styles.urgent} href={tel(PHONE.emergency)}>
              <span className={styles.urgentIcon}>
                <Phone size={26} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span>
                <span className={styles.urgentTitle}>
                  <T>Emergency? Do not read, call us.</T>
                </span>
                <span className={styles.urgentPhone}>{PHONE.emergency}</span>
                <span className={styles.urgentNote}>
                  <T>Open 24 hours. The ambulance is free.</T>
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className={`${shared.container} ${styles.layout}`}>
        <GuideNav topics={TOPICS.map(({ id, title }) => ({ id, title }))} />

        <div className={styles.topics}>
          {TOPICS.map((topic) => {
            const Icon = GUIDE_ICONS[topic.id];
            return (
              <section key={topic.id} id={topic.id} className={styles.topic} aria-labelledby={`${topic.id}-title`}>
                <div className={styles.topicHead}>
                  <span className={styles.topicIcon}>
                    <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 id={`${topic.id}-title`}>
                      <T>{topic.title}</T>
                    </h2>
                    <p>
                      <T>{"intro" in topic ? topic.intro : "Tap each thing as you pack it."}</T>
                    </p>
                  </div>
                </div>

                {"questions" in topic ? (
                  <div className={styles.questions}>
                    {topic.questions.map((item, i) => (
                      <details key={item.q} open={i === 0}>
                        <summary>
                          <T>{item.q}</T>
                        </summary>
                        <div className={styles.answer}>
                          <p>
                            <T {...phones}>{item.a}</T>
                          </p>
                          {item.link && (
                            <Link href={hrefOf(item.link.href)} className={site.textLink}>
                              <T>{item.link.label}</T>
                            </Link>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                ) : (
                  <BringList />
                )}
              </section>
            );
          })}

          <p className={styles.more}>
            <strong>
              <T>Still have a question?</T>
            </strong>{" "}
            <T phone={phones.booking}>{"Reception answers on {phone}."}</T>
          </p>
        </div>
      </div>

      <BookBand />
    </SitePage>
  );
}
