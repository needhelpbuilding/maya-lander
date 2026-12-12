import Link from "next/link";
import styles from "./site.module.css";

/** `trail` ends with the current page, which is not a link. */
export default function Breadcrumbs({ trail }: { trail: [name: string, path: string][] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.crumbs}>
        {trail.map(([name, path], i) => (
          <li key={path}>
            {i === trail.length - 1 ? <span aria-current="page">{name}</span> : <Link href={path}>{name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
