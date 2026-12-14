/* eslint-disable @next/next/no-img-element */
import { Ambulance, Baby, BedDouble, BookOpen, Bone, CalendarCheck, Camera, Ear, HeartHandshake, HeartPulse, Hospital, MapPin, MessageCircle, Phone, Pill, Siren, Stethoscope, Thermometer, UsersRound, Zap, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import BookButton from "@/components/booking/BookButton";
import { ASSETS, MAPS_URL, PHONE, tel } from "@/components/lander/content";
import HospitalMap from "@/components/lander/HospitalMap";
import shared from "@/components/lander/shared.module.css";
import { WHATSAPP } from "@/components/lander/socialLinks";
import BookBand from "@/components/site/BookBand";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Reveal from "@/components/site/Reveal";
import ServiceGallery from "@/components/site/ServiceGallery";
import SitePage from "@/components/site/SitePage";
import styles from "@/components/site/about.module.css";
import site from "@/components/site/site.module.css";
import { BLOG_ORIGIN } from "@/config/site";
import { HOSPITAL_INFO, getDoctorBySlug } from "@/data/hospitalData";
import { FACILITIES, MORE_SERVICES, type FacilityId, type ServiceId } from "@/data/hospitalServices";
import T from "@/i18n/T";
import { aboutNode, breadcrumbNode, clip, graph, hospitalNode, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Maya Hospital | Meerpur, Lakhimpur Kheri",
  description: clip(
    "Maya Hospital in Meerpur, Lakhimpur Kheri: founded in 2021 by Dr. Brijendra Kumar Verma. Services, facilities, free ambulance, 24-hour emergency and how to reach us.",
  ),
  path: "/about",
});

const TRAIL: [string, string][] = [
  ["Home", "/"],
  ["About us", "/about"],
];

const FACTS = [
  { label: "Opened in", value: HOSPITAL_INFO.established },
  { label: "Emergency care", value: "24 hours" },
  { label: "Ambulance", value: "Free" },
  { label: "Rating on Justdial", value: "5.0 stars" },
];

const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  laparoscopy: Camera,
  laser: Zap,
  infertility: HeartHandshake,
  bones: Bone,
  children: Baby,
  ent: Ear,
  longterm: HeartPulse,
  fever: Thermometer,
};

const FACILITY_ICONS: Record<FacilityId, LucideIcon> = {
  ambulance: Ambulance,
  icu: HeartPulse,
  pharmacy: Pill,
  rooms: BedDouble,
};

const NEXT: { label: string; note: string; href: string; icon: LucideIcon }[] = [
  { label: "Departments", note: "Treatments and departments", href: "/departments", icon: Hospital },
  { label: "Our doctors", note: "Names, degrees and visiting days", href: "/doctors", icon: UsersRound },
  { label: "Book a visit", note: "How booking works and what to bring", href: "/consultancy", icon: CalendarCheck },
  { label: "Patient guide", note: "Admission, tests, payment and going home", href: "/patient-guide", icon: Stethoscope },
  { label: "Wellness blog", note: "Simple health articles", href: BLOG_ORIGIN, icon: BookOpen },
];

const founder = getDoctorBySlug("dr-brijendra-verma")!;

export default function AboutPage() {
  return (
    <SitePage>
      <JsonLd data={graph(hospitalNode(true), aboutNode(), breadcrumbNode(TRAIL))} />

      <div className={`${site.hero} ${styles.hero}`}>
        <div className={shared.container}>
          <Breadcrumbs trail={TRAIL} />
          <div className={styles.heroGrid}>
            <div>
              <h1 className={site.title}>
                <T>{"A hospital for\nLakhimpur Kheri."}</T>
              </h1>
              <p className={site.lead}>
                <T>Maya Hospital and Multispeciality Centre brings surgery, maternity care and 24-hour emergency care together on Aira Road, Meerpur.</T>
              </p>
              <div className={site.actions}>
                <BookButton className={`${shared.button} ${shared.navy}`}>
                  <T>Book an appointment</T>
                </BookButton>
                <a href="#services" className={`${shared.button} ${shared.outlineAction}`}>
                  <T>See our services</T>
                </a>
              </div>
            </div>
            <div className={styles.heroPhoto}>
              <img src={ASSETS.facade} alt="Maya Hospital building in Meerpur, lit up in the evening" width={1254} height={1254} fetchPriority="high" />
            </div>
          </div>

          <dl className={styles.facts}>
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt>
                  <T>{f.label}</T>
                </dt>
                <dd>
                  <T>{f.value}</T>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section id="story" className={`${styles.section} ${styles.story}`} aria-labelledby="story-title">
        <Reveal className={shared.container}>
          <div className={styles.founder}>
            <div className={styles.founderPhoto}>
              <Image src={founder.image} alt="Photo of Dr. Brijendra Kumar Verma" width={1080} height={1350} sizes="(max-width: 800px) 100vw, 440px" />
            </div>
            <div className={styles.founderText}>
              <h2 id="story-title" className={styles.founderTitle}>
                <T>Started by a surgeon who still sees patients every day.</T>
              </h2>
              <p>
                <T founder={<T>{founder.name}</T>}>
                  {"{founder} opened Maya Hospital in 2021. A general surgeon with more than 20 years of experience, he is its founder and managing director, and patients can still meet him any day of the week."}
                </T>
              </p>
              <p>
                <T
                  departments={
                    <Link href="/departments">
                      <T>five departments</T>
                    </Link>
                  }
                  doctors={
                    <Link href="/doctors">
                      <T>Our doctors</T>
                    </Link>
                  }
                >
                  {"Today {departments} work under one roof. {doctors} look after general surgery, women’s health, kidney and urine problems, the brain and spine, and piles and fistula."}
                </T>
              </p>
              <div className={styles.founderName}>
                <div>
                  <p>
                    <T>{founder.name}</T>
                  </p>
                  <p>
                    <T>Founder and managing director</T>
                    <br />
                    <T>M.S. (General Surgery), 20+ years of experience</T>
                  </p>
                </div>
                <Link href={`/doctors/${founder.slug}`} className={`${shared.button} ${shared.white}`}>
                  <T>Meet the doctor</T>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="services" className={styles.section} aria-labelledby="services-title">
        <div className={shared.container}>
          <Reveal>
            <h2 id="services-title" className={styles.heading}>
              <T>What we can help you with</T>
            </h2>
            <p className={styles.headingNote}>
              <T>Five departments with their own pages. Open one to see the doctor, the days and what is treated.</T>
            </p>
            <ServiceGallery />
          </Reveal>

          <Reveal className={styles.more}>
            <h3 className={styles.subheading}>
              <T>Also treated here</T>
            </h3>
            <ul className={styles.services}>
              {MORE_SERVICES.map((s) => {
                const Icon = SERVICE_ICONS[s.id];
                return (
                  <li key={s.id}>
                    <span className={styles.tileIcon}>
                      <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <h4>
                      {s.department ? (
                        <Link href={`/departments/${s.department}`}>
                          <T>{s.title}</T>
                        </Link>
                      ) : (
                        <T>{s.title}</T>
                      )}
                    </h4>
                    <p>
                      <T>{s.text}</T>
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className={styles.note}>
              <T phone={<a href={tel(PHONE.booking)}>{PHONE.booking}</a>}>
                {"Call reception on {phone} to ask which day the doctor sits."}
              </T>
            </p>
          </Reveal>
        </div>
      </section>

      <section id="facilities" className={`${styles.section} ${styles.washed}`} aria-labelledby="facilities-title">
        <Reveal className={shared.container}>
          <h2 id="facilities-title" className={styles.heading}>
            <T>Ready at any hour</T>
          </h2>
          <p className={styles.headingNote}>
            <T>What the hospital has inside, so that families do not have to run around.</T>
          </p>
          <div className={styles.bento}>
            <div className={styles.emergency}>
              <span className={styles.emergencyIcon}>
                <Siren size={34} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <h3>
                  <T>24-hour emergency</T>
                </h3>
                <p>
                  <T>Accidents, severe pain, trouble breathing or a delivery at night. Come straight in, no appointment needed.</T>
                </p>
                <a href={tel(PHONE.emergency)} className={`${shared.button} ${shared.white}`}>
                  <T phone={PHONE.emergency}>{"Call {phone}"}</T>
                </a>
              </div>
            </div>
            {FACILITIES.map((f) => {
              const Icon = FACILITY_ICONS[f.id];
              return (
                <div key={f.id} className={styles.facility}>
                  <span className={styles.tileIcon}>
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3>
                    <T>{f.title}</T>
                  </h3>
                  <p>
                    <T>{f.text}</T>
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section id="award" className={styles.section} aria-labelledby="award-title">
        <Reveal className={`${shared.container} ${styles.award}`}>
          <div className={styles.awardPhoto}>
            <img src={ASSETS.award} alt="Maya Hospital receiving the Amar Ujala award on stage" width={637} height={707} loading="lazy" />
          </div>
          <div>
            <h2 id="award-title" className={styles.heading}>
              <T>Awarded best hospital in Lakhimpur City</T>
            </h2>
            <p className={site.prose}>
              <T>Maya Hospital received this recognition on stage from Amar Ujala. We share it with every patient and family who trusted us.</T>
            </p>
            <a href={HOSPITAL_INFO.justdialUrl} target="_blank" rel="noopener noreferrer" className={`${shared.button} ${shared.outlineAction} ${styles.awardLink}`}>
              <T>Reviews on Justdial</T>
            </a>
          </div>
        </Reveal>
      </section>

      <section id="reach" className={`${styles.section} ${styles.washed}`} aria-labelledby="reach-title">
        <Reveal className={shared.container}>
          <h2 id="reach-title" className={styles.heading}>
            <T>Where to find us</T>
          </h2>
          <div className={styles.reach}>
            <HospitalMap className={styles.map} />
            <ul className={styles.contacts}>
              <li>
                <MapPin size={24} strokeWidth={1.5} aria-hidden="true" />
                <p>
                  <span>
                    <T>Address</T>
                  </span>
                  <T>Near Children’s Academy School, Aira Road, Meerpur, Lakhimpur Kheri 262701</T>
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={site.textLink}>
                    <T>Open in Google Maps</T>
                  </a>
                </p>
              </li>
              <li>
                <Siren size={24} strokeWidth={1.5} aria-hidden="true" />
                <p>
                  <span>
                    <T>Emergency and ambulance, 24 hours</T>
                  </span>
                  <a href={tel(PHONE.emergency)}>{PHONE.emergency}</a>
                </p>
              </li>
              <li>
                <Phone size={24} strokeWidth={1.5} aria-hidden="true" />
                <p>
                  <span>
                    <T>Booking and reception</T>
                  </span>
                  <a href={tel(PHONE.booking)}>{PHONE.booking}</a>
                  <a href={tel(PHONE.secondary)}>{PHONE.secondary}</a>
                </p>
              </li>
              <li>
                <MessageCircle size={24} strokeWidth={1.5} aria-hidden="true" />
                <p>
                  <span>WhatsApp</span>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                    <T>Message us on WhatsApp</T>
                  </a>
                </p>
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      <section className={styles.section} aria-labelledby="next-title">
        <Reveal className={shared.container}>
          <h2 id="next-title" className={styles.heading}>
            <T>Plan your visit</T>
          </h2>
          <ul className={styles.next}>
            {NEXT.map(({ label, note, href, icon: Icon }) => (
              <li key={href}>
                <Link href={href}>
                  <span className={styles.tileIcon}>
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>
                    <span className={styles.nextLabel}>
                      <T>{label}</T>
                    </span>
                    <span className={styles.nextNote}>
                      <T>{note}</T>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <BookBand />
    </SitePage>
  );
}
