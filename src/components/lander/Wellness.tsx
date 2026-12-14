import shared from "./shared.module.css";
import ArticleLinks from "@/components/site/ArticleLinks";
import site from "@/components/site/site.module.css";
import { BLOG_ORIGIN } from "@/config/site";
import { HOME_ARTICLES } from "@/data/blog";
import T from "@/i18n/T";

/** Links into the health blog. */
export default function Wellness() {
  return (
    <section id="wellness" className={site.section} aria-labelledby="wellness-title">
      <div className={`${shared.container} ${site.split}`}>
        <div>
          <h2 id="wellness-title" className={site.heading}>
            <T>Health advice you can use at home</T>
          </h2>
          <p className={site.headingNote}>
            <T
              link={
                <a href={BLOG_ORIGIN} className={site.textLink}>
                  <T>See all articles</T>
                </a>
              }
            >
              {"Short guides from Maya Wellness, our health blog. {link}"}
            </T>
          </p>
        </div>
        <ArticleLinks articles={HOME_ARTICLES} />
      </div>
    </section>
  );
}
