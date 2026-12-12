import type { BlogArticle } from "@/data/blog";
import styles from "./site.module.css";

/** Links into the blog. Plain <a>: the blog is a separate app behind /blog. */
export default function ArticleLinks({ articles }: { articles: BlogArticle[] }) {
  return (
    <ul className={styles.articles}>
      {articles.map((a) => (
        <li key={a.slug}>
          <a href={`/blog/${a.slug}`}>
            {a.title}
            <span aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
