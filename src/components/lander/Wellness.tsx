/* eslint-disable @next/next/no-img-element */
import shared from "./shared.module.css";
import styles from "./Wellness.module.css";
import { DEPARTMENT_CARDS } from "./content";
import BookButton from "@/components/booking/BookButton";
import { BLOG_ORIGIN } from "@/config/site";
import { HOME_ARTICLES } from "@/data/blog";
import T from "@/i18n/T";

/** Each article wears its department's card colour and illustration. */
const cardFor = (department: string) =>
  DEPARTMENT_CARDS.find((c) => c.slug === department) ?? DEPARTMENT_CARDS[DEPARTMENT_CARDS.length - 1];

/** Links into the health blog. */
export default function Wellness() {
  return (
    <section id="wellness" className={styles.section} aria-labelledby="wellness-title">
      <div className={shared.container}>
        <h2 id="wellness-title" className={shared.sectionTitle}>
          <T>Health advice you can use at home</T>
        </h2>
        <p className={shared.sectionSubtitle}>
          <T link="">{"Short guides from Maya Wellness, our health blog. {link}"}</T>
        </p>

        <ul className={styles.grid}>
          {HOME_ARTICLES.map((a) => {
            const { tone, art } = cardFor(a.department);
            return (
              <li key={a.slug}>
                <a className={styles.card} data-tone={tone} href={`${BLOG_ORIGIN}/${a.slug}`}>
                  <span className={styles.title}><T>{a.title}</T></span>
                  <span className={styles.medallion} aria-hidden="true">
                    <span className={styles.art}>
                      {art.map((l) => (
                        <img key={l.src} src={l.src} alt="" width={l.w} height={l.h} style={{ left: l.x, top: l.y }} />
                      ))}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className={styles.actions}>
          <a className={`${shared.button} ${shared.navy} ${styles.action}`} href={BLOG_ORIGIN}>
            <T>See all articles</T>
          </a>
          <BookButton className={`${shared.button} ${shared.white} ${styles.action}`}>
            <T>Book an appointment</T>
          </BookButton>
        </div>
      </div>
    </section>
  );
}
