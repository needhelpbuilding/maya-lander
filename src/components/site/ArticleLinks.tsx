import { BLOG_ORIGIN } from "@/config/site";
import type { BlogArticle } from "@/data/blog";
import styles from "./site.module.css";
import T from "@/i18n/T";

/** Links into the blog. */
export default function ArticleLinks({ articles }: { articles: BlogArticle[] }) {
  return (
    <ul className={styles.articles}>
      {articles.map((a) => (
        <li key={a.slug}>
          <a href={`${BLOG_ORIGIN}/${a.slug}`}>
            <T>{a.title}</T>
          </a>
        </li>
      ))}
    </ul>
  );
}
