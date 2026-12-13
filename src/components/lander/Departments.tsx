import shared from "./shared.module.css";
import styles from "./Departments.module.css";
import DepartmentCards from "./DepartmentCards";

export default function Departments() {
  return (
    <section id="departments" className={styles.section} aria-labelledby="departments-title">
      <div className={shared.container}>
        <h2 id="departments-title" className={styles.title}>
          What do you need help with?
        </h2>
        <p className={styles.subtitle}>
          Pick a department to book a visit, or ask us if you’re not sure.
        </p>
        <DepartmentCards />
      </div>
    </section>
  );
}
