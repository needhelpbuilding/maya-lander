import LanderFooter from "@/components/lander/LanderFooter";
import LanderHeader from "@/components/lander/LanderHeader";

/** Header, main and footer shared by every page except the home page. */
export default function SitePage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LanderHeader />
      <main>{children}</main>
      <LanderFooter />
    </>
  );
}
