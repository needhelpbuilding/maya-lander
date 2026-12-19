// The hospital's rating and latest reviews, read from Google (Places API, New).
// Runs on the server only: the key never reaches the browser.
//
// Needs GOOGLE_PLACES_API_KEY (Google Cloud → APIs & Services → Credentials,
// with "Places API (New)" enabled). Without it, or if Google does not answer,
// this returns null and the page shows the "review us on Google" panel only:
// no review is ever written by hand or made up.
//
// Google returns at most five reviews, chosen by Google ("most relevant").
// Its terms ask that they are shown with the author's name and link, and with
// Google named as the source; GoogleReviews.tsx does both.
import { GOOGLE_PLACE_ID } from "@/components/lander/content";

export interface GoogleReview {
  author: string;
  /** The author's Google Maps profile. */
  authorUrl?: string;
  photo?: string;
  rating: number;
  /** As Google words it, e.g. "2 months ago". */
  when: string;
  /** ISO date, for sorting and for <time>. */
  published?: string;
  text: string;
  /** The review itself on Google Maps. */
  url?: string;
}

export interface GoogleRating {
  rating: number;
  count: number;
  reviews: GoogleReview[];
}

/** Refresh from Google once a day. */
const ONE_DAY = 86400;

interface PlaceResponse {
  rating?: number;
  userRatingCount?: number;
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    publishTime?: string;
    googleMapsUri?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
}

export async function getGoogleRating(): Promise<GoogleRating | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${GOOGLE_PLACE_ID}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews",
      },
      next: { revalidate: ONE_DAY },
    });
    if (!res.ok) {
      console.error(`Google reviews: Places API answered ${res.status}`);
      return null;
    }
    const place = (await res.json()) as PlaceResponse;
    if (typeof place.rating !== "number" || !place.userRatingCount) return null;
    const reviews = (place.reviews ?? [])
      .map((r): GoogleReview | null => {
        // The patient's own words; Google's translation only when there is no original.
        const text = (r.originalText?.text ?? r.text?.text ?? "").trim();
        const author = r.authorAttribution?.displayName?.trim();
        if (!text || !author || typeof r.rating !== "number") return null;
        return {
          author,
          authorUrl: r.authorAttribution?.uri,
          photo: r.authorAttribution?.photoUri,
          rating: r.rating,
          when: r.relativePublishTimeDescription ?? "",
          published: r.publishTime,
          text,
          url: r.googleMapsUri,
        };
      })
      .filter((r): r is GoogleReview => r !== null);
    return { rating: place.rating, count: place.userRatingCount, reviews };
  } catch (err) {
    console.error("Google reviews: could not reach the Places API", err);
    return null;
  }
}
