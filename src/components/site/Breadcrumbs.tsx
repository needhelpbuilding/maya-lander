import { ChevronRight } from "lucide-react";
import Link from "next/link";
import styles from "./site.module.css";
import T from "@/i18n/T";

/** `trail` ends with the current page, which is not a link. */
export default function Breadcrumbs({ trail }: { trail: [name: string, path: string][] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={styles.crumbs}>
        {trail.map(([name, path], i) => (
          <li key={path}>
            {i > 0 && <ChevronRight size={16} aria-hidden="true" />}
            {i === trail.length - 1 ? (
              <span aria-current="page">
                <T>{name}</T>
              </span>
            ) : (
              <Link href={path}>
                <T>{name}</T>
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
