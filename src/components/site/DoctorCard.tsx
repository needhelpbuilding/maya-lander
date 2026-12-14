import Image from "next/image";
import Link from "next/link";
import type { Doctor } from "@/data/hospitalData";
import styles from "./site.module.css";
import T from "@/i18n/T";

export default function DoctorCard({ doctor, level = 3 }: { doctor: Doctor; level?: 2 | 3 }) {
  const Name = `h${level}` as const;
  return (
    <article className={styles.doctor}>
      <Image
        className={styles.doctorPhoto}
        src={doctor.image}
        alt={`Photo of ${doctor.name}`}
        width={1080}
        height={1350}
        sizes="(max-width: 640px) 120px, 220px"
      />
      <div className={styles.doctorText}>
        <p className={styles.label}><T>{doctor.department}</T></p>
        <Name className={styles.doctorName}>
          <Link href={`/doctors/${doctor.slug}`}><T>{doctor.name}</T></Link>
        </Name>
        <p className={styles.doctorDegrees}>{doctor.shortDegrees || doctor.degrees}</p>
        <p className={styles.doctorTiming}><T>{doctor.opdTimings}</T></p>
      </div>
    </article>
  );
}
