import ArticleLinks from "@/components/site/ArticleLinks";
import site from "@/components/site/site.module.css";
import { BLOG_ENABLED, HOME_ARTICLES } from "@/data/blog";
import shared from "./shared.module.css";

/** Links into the health blog. Hidden until the blog is connected (BLOG_ORIGIN). */
export default function Wellness() {
  if (!BLOG_ENABLED) return null;
  return (
    <section id="wellness" className={site.section} aria-labelledby="wellness-title">
      <div className={`${shared.container} ${site.split}`}>
        <div>
          <h2 id="wellness-title" className={site.heading}>
            Health advice you can use at home
          </h2>
          <p className={site.headingNote}>
            Short guides from Maya Wellness, our health blog.{" "}
            <a href="/blog" className={site.textLink}>
              See all articles
            </a>
          </p>
        </div>
        <ArticleLinks articles={HOME_ARTICLES} />
      </div>
    </section>
  );
}
