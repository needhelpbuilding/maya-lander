import shared from "./shared.module.css";
import { ASSETS } from "./content";
import T from "@/i18n/T";

interface RatingStarsProps {
  className?: string;
  textClassName?: string;
}

/** "★★★★★ 5.0 stars on Justdial" proof line. */
export default function RatingStars({ className, textClassName }: RatingStarsProps) {
  return (
    <div className={`${shared.rating} ${className ?? ""}`}>
      <div className={shared.stars} aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={shared.star}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.star} alt="" width={15.2169} height={14.4721} />
          </span>
        ))}
      </div>
      <p className={`${shared.ratingText} ${textClassName ?? ""}`}>
        <span className={shared.visuallyHidden}>
          <T>{"Rated "}</T>
        </span>
        <T>5.0 stars on Justdial</T>
      </p>
    </div>
  );
}
