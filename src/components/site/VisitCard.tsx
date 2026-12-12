import { HOSPITAL_INFO } from "@/data/hospitalData";
import { MAPS_URL, tel } from "@/components/lander/content";
import styles from "./site.module.css";

/** When, where and whom to call: the facts people open a hospital page for. */
export default function VisitCard({ timing }: { timing: string }) {
  return (
    <dl className={styles.visit}>
      <div>
        <dt>Timings</dt>
        <dd>{timing}</dd>
      </div>
      <div>
        <dt>Booking desk</dt>
        <dd>
          <a href={tel(HOSPITAL_INFO.bookingPhone)}>{HOSPITAL_INFO.bookingPhone}</a>
        </dd>
      </div>
      <div>
        <dt>Emergency, 24 hours</dt>
        <dd>
          <a href={tel(HOSPITAL_INFO.emergencyPhone)}>{HOSPITAL_INFO.emergencyPhone}</a>
        </dd>
      </div>
      <div>
        <dt>Address</dt>
        <dd>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            Aira Road, Meerpur, Lakhimpur Kheri 262701
          </a>
        </dd>
      </div>
    </dl>
  );
}
