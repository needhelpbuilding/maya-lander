import { Ambulance, Award, Clock, FlaskConical, ShieldCheck, Stethoscope, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL } from "@/components/lander/content";
import GoogleReviews from "@/components/lander/GoogleReviews";
import shared from "@/components/lander/shared.module.css";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import SitePage from "@/components/site/SitePage";
import site from "@/components/site/site.module.css";
import styles from "@/components/site/trust.module.css";
import { REVIEW_STEPS, TRUST_POINTS, type TrustId } from "@/data/servicesPage";
import T from "@/i18n/T";
import { getGoogleRating } from "@/lib/googleReviews";
import { breadcrumbNode, clip, graph, hospitalNode, pageMetadata } from "@/lib/seo";

// Google's rating and reviews are fetched again once a day.
export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: "Review Maya Hospital on Google | Lakhimpur Kheri",
  description: clip(
    "Share your experience of Maya Hospital, Meerpur, Lakhimpur Kheri on Google, read what patients wrote, and see why families trust us: 24-hour emergency, free ambulance and specialist doctors.",
  ),
  path: "/review",
});

const TRAIL: [string, string][] = [
  ["Home", "/"],
  ["Reviews and trust", "/review"],
];

const TRUST_ICONS: Record<TrustId, LucideIcon> = {
  award: Award,
  emergency: Clock,
  ambulance: Ambulance,
  doctors: Stethoscope,
  inside: FlaskConical,
  payment: ShieldCheck,
};

const TONES = ["cardiology", "neurology", "orthopaedics", "paediatrics", "general-medicine", "diagnostics"] as const;

export default async function ReviewPage() {
  const google = await getGoogleRating();
  return (
    <SitePage>
      <JsonLd data={graph(hospitalNode(), breadcrumbNode(TRAIL))} />

      <div className={site.hero}>
        <div className={shared.container}>
          <Breadcrumbs trail={TRAIL} />
          <div className={styles.heroGrid}>
            <div>
              <h1 className={site.title}>
                <T>Tell other families about your visit</T>
              </h1>
              <p className={site.lead}>
                <T>Your review on Google helps the next family in Lakhimpur Kheri choose with confidence. It takes a minute, and we read every one.</T>
              </p>
              <div className={site.actions} style={{ marginTop: 32 }}>
                <a
                  href={GOOGLE_WRITE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${shared.button} ${shared.navy}`}
                >
                  <T>Write a review</T>
                </a>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${shared.button} ${shared.white} ${styles.outlined}`}
                >
                  <T>Read all reviews</T>
                </a>
              </div>
            </div>
            <ol className={styles.stepsCard} aria-label="How to write a review">
              {REVIEW_STEPS.map((step) => (
                <li key={step.title}>
                  <div>
                    <p className={styles.stepTitle}>
                      <T>{step.title}</T>
                    </p>
                    <p className={styles.stepText}>
                      <T>{step.text}</T>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <GoogleReviews google={google} />

      <section className={styles.section} aria-labelledby="trust-title">
        <div className={shared.container}>
          <h2 id="trust-title" className={styles.sectionTitle}>
            <T>Why families trust Maya Hospital</T>
          </h2>
          <p className={styles.sectionNote}>
            <T>Maya Hospital has cared for families in Meerpur, Lakhimpur Kheri since 2021.</T>
          </p>
          <ul className={styles.tiles}>
            {TRUST_POINTS.map((p, i) => {
              const Icon = TRUST_ICONS[p.id];
              return (
                <li key={p.id} className={styles.tile} data-tone={TONES[i % TONES.length]}>
                  <span className={styles.tileIcon}>
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className={styles.tileTitle}>
                    {p.href ? (
                      <Link href={p.href}>
                        <T>{p.title}</T>
                      </Link>
                    ) : (
                      <T>{p.title}</T>
                    )}
                  </h3>
                  <p className={styles.tileText}>
                    <T>{p.text}</T>
                  </p>
                </li>
              );
            })}
          </ul>
          <div className={styles.center}>
            <Link href="/services" className={`${shared.button} ${shared.navy}`}>
              <T>See all services</T>
            </Link>
            <Link href="/doctors" className={`${shared.button} ${shared.white} ${styles.outlined}`}>
              <T>Our doctors</T>
            </Link>
          </div>
        </div>
      </section>

      <BookBand />
    </SitePage>
  );
}
