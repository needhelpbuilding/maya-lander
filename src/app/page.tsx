"use client";

import { useState } from "react";
import AppointmentModal from "@/components/AppointmentModal";
import SchemaMarkup from "@/components/SchemaMarkup";
import LanderHeader from "@/components/lander/LanderHeader";
import Hero from "@/components/lander/Hero";
import Departments from "@/components/lander/Departments";
import Approach from "@/components/lander/Approach";
import Doctors from "@/components/lander/Doctors";
import Recognition from "@/components/lander/Recognition";
import PatientStories from "@/components/lander/PatientStories";
import AppPromo from "@/components/lander/AppPromo";
import AppointmentCta from "@/components/lander/AppointmentCta";
import LanderFooter from "@/components/lander/LanderFooter";

/** Home page lander — implements Figma "Maya Hospital" node 100:558. */
export default function Home() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const openAppointment = () => setAppointmentOpen(true);

  return (
    <>
      <SchemaMarkup />

      <LanderHeader onBook={openAppointment} />

      <main>
        <Hero onBook={openAppointment} />
        <Departments />
        <Approach />
        <Doctors />
        <Recognition onBook={openAppointment} />
        <PatientStories />
        <AppPromo />
        <AppointmentCta onBook={openAppointment} />
      </main>

      <LanderFooter onBook={openAppointment} />

      <AppointmentModal isOpen={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
    </>
  );
}
