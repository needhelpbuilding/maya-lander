"use client";

import { useBooking } from "@/components/booking/BookingProvider";
import LanderHeader from "./LanderHeader";
import Hero from "./Hero";
import Departments from "./Departments";
import Approach from "./Approach";
import Recognition from "./Recognition";
import GoogleReviews from "./GoogleReviews";
import Faq from "./Faq";
import Wellness from "./Wellness";
import AppPromo from "./AppPromo";
import AppointmentCta from "./AppointmentCta";
import LanderFooter from "./LanderFooter";
import type { GoogleRating } from "@/lib/googleReviews";

/** Home page lander — implements Figma "Maya Hospital" node 100:558. */
export default function HomeLander({ google }: { google: GoogleRating | null }) {
  const openBooking = useBooking();
  const openAppointment = () => openBooking();

  return (
    <>
      <LanderHeader />

      <main>
        <Hero onBook={openAppointment} />
        <Departments />
        <Approach />
        <Recognition onBook={openAppointment} />
        <GoogleReviews google={google} />
        <Faq />
        <Wellness />
        <AppPromo />
        <AppointmentCta onBook={openAppointment} />
      </main>

      <LanderFooter />
    </>
  );
}
