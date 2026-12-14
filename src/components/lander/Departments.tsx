import shared from "./shared.module.css";
import styles from "./Departments.module.css";
import DepartmentCards from "./DepartmentCards";
import T from "@/i18n/T";

export default function Departments() {
  return (
    <section id="departments" className={styles.section} aria-labelledby="departments-title">
      <div className={shared.container}>
        <h2 id="departments-title" className={styles.title}>
          <T>What do you need help with?</T>
        </h2>
        <p className={styles.subtitle}>
          <T>Pick a department to book a visit, or ask us if you’re not sure.</T>
        </p>
        <DepartmentCards />
      </div>
    </section>
  );
}
