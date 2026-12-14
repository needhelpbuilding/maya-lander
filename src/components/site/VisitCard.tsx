import { HOSPITAL_INFO } from "@/data/hospitalData";
import { MAPS_URL, tel } from "@/components/lander/content";
import styles from "./site.module.css";
import T from "@/i18n/T";

/** When, where and whom to call: the facts people open a hospital page for. */
export default function VisitCard({ timing }: { timing: string }) {
  return (
    <dl className={styles.visit}>
      <div>
        <dt><T>Timings</T></dt>
        <dd><T>{timing}</T></dd>
      </div>
      <div>
        <dt><T>Booking desk</T></dt>
        <dd>
          <a href={tel(HOSPITAL_INFO.bookingPhone)}>{HOSPITAL_INFO.bookingPhone}</a>
        </dd>
      </div>
      <div>
        <dt><T>Emergency, 24 hours</T></dt>
        <dd>
          <a href={tel(HOSPITAL_INFO.emergencyPhone)}>{HOSPITAL_INFO.emergencyPhone}</a>
        </dd>
      </div>
      <div>
        <dt><T>Address</T></dt>
        <dd>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            <T>Aira Road, Meerpur, Lakhimpur Kheri 262701</T>
          </a>
        </dd>
      </div>
    </dl>
  );
}
