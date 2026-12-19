import SchemaMarkup from "@/components/SchemaMarkup";
import HomeLander from "@/components/lander/HomeLander";
import { getGoogleRating } from "@/lib/googleReviews";

// Built ahead of time, and rebuilt at most once a day so the Google rating and
// reviews stay current. Must match ONE_DAY in lib/googleReviews.ts.
export const revalidate = 86400;

export default async function Home() {
  const google = await getGoogleRating();
  return (
    <>
      <SchemaMarkup />
      <HomeLander google={google} />
    </>
  );
}
