"use client";

import { useBooking } from "@/components/booking/BookingProvider";
import SchemaMarkup from "@/components/SchemaMarkup";
import LanderHeader from "@/components/lander/LanderHeader";
import Hero from "@/components/lander/Hero";
import Departments from "@/components/lander/Departments";
import Approach from "@/components/lander/Approach";
import Recognition from "@/components/lander/Recognition";
import PatientStories from "@/components/lander/PatientStories";
import Wellness from "@/components/lander/Wellness";
import AppPromo from "@/components/lander/AppPromo";
import AppointmentCta from "@/components/lander/AppointmentCta";
import LanderFooter from "@/components/lander/LanderFooter";

/** Home page lander — implements Figma "Maya Hospital" node 100:558. */
export default function Home() {
  const openBooking = useBooking();
  const openAppointment = () => openBooking();

  return (
    <>
      <SchemaMarkup />

      <LanderHeader />

      <main>
        <Hero onBook={openAppointment} />
        <Departments />
        <Approach />
        <Recognition onBook={openAppointment} />
        <PatientStories />
        <Wellness />
        <AppPromo />
        <AppointmentCta onBook={openAppointment} />
      </main>

      <LanderFooter />
    </>
  );
}
