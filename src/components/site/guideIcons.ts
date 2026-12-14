import { BedDouble, Backpack, House, MapPin, ReceiptIndianRupee, Siren, Stethoscope, TestTube, type LucideIcon } from "lucide-react";
import type { GuideTopicId } from "@/data/patientGuide";

export const GUIDE_ICONS: Record<GuideTopicId | "bring", LucideIcon> = {
  emergency: Siren,
  reaching: MapPin,
  doctor: Stethoscope,
  admission: BedDouble,
  tests: TestTube,
  payment: ReceiptIndianRupee,
  home: House,
  bring: Backpack,
};
