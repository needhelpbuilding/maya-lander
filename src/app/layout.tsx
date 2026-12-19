import type { Metadata } from "next";
import "@/styles/maya-theme.css";
import "./globals.css";
// Shared buttons and containers load before every section's own styles, which
// override them. Check any change here in `next build`: `next dev` hides it.
import "@/components/lander/shared.module.css";
import BookingProvider from "@/components/booking/BookingProvider";
import Intro from "@/components/site/Intro";
import MobileBar from "@/components/site/MobileBar";
import PageViews from "@/components/site/PageViews";
import ScrollTop from "@/components/site/ScrollTop";
import { introScript } from "@/components/site/introScript";
import { brandFontVariables } from "@/theme/fonts";
import { CANONICAL_ORIGIN } from "@/config/site";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  // Homepage title, description, canonical and Open Graph (page.tsx is a client
  // component). Every other route segment sets its own, which overrides these.
  ...pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // introScript may set lang and data-intro before React starts.
    <html lang="en" className={brandFontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Intro />
        <BookingProvider>
          {children}
          <MobileBar />
          <ScrollTop />
        </BookingProvider>
        <PageViews />
      </body>
    </html>
  );
}
